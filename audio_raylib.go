package main

import (
	"context"
	"fmt"
	"sync"
	"time"

	rl "github.com/gen2brain/raylib-go/raylib"
	"github.com/go-quickjs/go-quickjs"
)

type audioRole uint8

const (
	audioSource audioRole = iota
	audioStreamProcessor
	audioMixedProcessor
)

type audioBinding struct {
	role   audioRole
	owner  *nativeValue
	stream rl.AudioStream
	js     quickjs.Value // identity in the main runtime; never read by the audio thread
	goFn   rl.AudioCallback

	mu       sync.Mutex
	rt       *quickjs.Runtime
	callback quickjs.Value
	failure  string
}

func (a *audioBinding) process(data []float32, frames int) {
	a.mu.Lock()
	defer a.mu.Unlock()
	if a.role == audioSource {
		clear(data)
	}
	if a.rt == nil || a.failure != "" {
		return
	}
	samples, err := quickjs.NewTypedArray(a.rt, data, quickjs.CopyMemory)
	if err == nil {
		ctx, cancel := context.WithTimeout(context.Background(), 5*time.Millisecond)
		_, err = a.callback.CallContext(ctx, samples, frames)
		cancel()
		if err == nil {
			bytes, ok := samples.Bytes()
			if ok && len(bytes) == len(data)*4 {
				copy(sliceBytes(data), bytes)
			} else {
				err = fmt.Errorf("callback detached or resized its sample buffer")
			}
		}
	}
	if err != nil {
		a.failure = err.Error()
		_ = a.rt.Close()
		a.rt = nil
	}
}

func (b *raylibBridge) audioError() error {
	for _, a := range b.audio {
		a.mu.Lock()
		msg := a.failure
		a.failure = ""
		a.mu.Unlock()
		if msg != "" {
			return fmt.Errorf("audio callback failed: %s", msg)
		}
	}
	return nil
}

func (b *raylibBridge) compileAudio(js quickjs.Value) (*quickjs.Runtime, quickjs.Value, error) {
	if !js.IsFunction() {
		return nil, b.undefined, fmt.Errorf("expected a JavaScript function")
	}
	src, err := b.functionText.Call(js)
	if err != nil {
		return nil, b.undefined, err
	}
	// JS objects (including closures) can't be used by a different runtime.
	// Compile the function's source in a private runtime with only built-ins.
	rt := quickjs.New(quickjs.WithMemoryLimit(8 << 20))
	ctx, cancel := context.WithTimeout(context.Background(), 100*time.Millisecond)
	defer cancel()
	fn, err := rt.EvalContext(ctx, `(() => {
		const fn = (`+src.String()+`);
		if (Object.prototype.toString.call(fn) !== "[object Function]")
			throw new TypeError("expected a synchronous audio callback");
		return fn;
	})()`)
	if err != nil {
		_ = rt.Close()
		return nil, b.undefined, fmt.Errorf("audio callback must be a self-contained synchronous function: %w", err)
	}
	return rt, fn, nil
}

func (a *audioBinding) replace(rt *quickjs.Runtime, fn quickjs.Value) {
	a.mu.Lock()
	defer a.mu.Unlock()
	if a.rt != nil {
		_ = a.rt.Close()
	}
	a.rt, a.callback, a.failure = rt, fn, ""
}

func (b *raylibBridge) audioStream(js quickjs.Value) (rl.AudioStream, *nativeValue, error) {
	h, err := b.find(js)
	if err != nil {
		return rl.AudioStream{}, nil, err
	}
	stream, err := decodeArg[rl.AudioStream](b, js)
	if err != nil {
		return stream, nil, err
	}
	if stream.Buffer == nil || !rl.IsAudioDeviceReady() || !rl.IsAudioStreamValid(stream) {
		return stream, nil, fmt.Errorf("expected a valid stream and an open audio device")
	}
	return stream, h, nil
}

func jsSetAudioStreamCallback(b *raylibBridge, args []quickjs.Value) (quickjs.Value, error) {
	if err := checkArity(args, 2, false); err != nil {
		return b.undefined, err
	}
	stream, owner, err := b.audioStream(args[0])
	if err != nil {
		return b.undefined, err
	}
	if stream.SampleSize != 32 {
		return b.undefined, fmt.Errorf("audio source callbacks require a 32-bit float stream")
	}
	var existing *audioBinding
	for _, a := range b.audio {
		if a.role == audioSource {
			if a.stream.Buffer != stream.Buffer {
				// The cgo backend uses one process-wide source trampoline.
				return b.undefined, fmt.Errorf("only one audio stream source callback can be installed at a time")
			}
			existing = a
		}
	}
	if args[1].IsNullish() {
		if existing != nil {
			existing.replace(nil, b.undefined)
		}
		return b.undefined, nil
	}
	rt, fn, err := b.compileAudio(args[1])
	if err != nil {
		return b.undefined, err
	}
	if existing != nil {
		existing.replace(rt, fn)
		return b.undefined, nil
	}
	a := &audioBinding{role: audioSource, stream: stream, owner: owner, rt: rt, callback: fn}
	a.goFn = a.process
	rl.SetAudioStreamCallback(stream, a.goFn)
	b.audio = append(b.audio, a)
	return b.undefined, nil
}

func audioProcessor(b *raylibBridge, args []quickjs.Value, role audioRole, attach bool) (quickjs.Value, error) {
	want := 1
	if role == audioStreamProcessor {
		want++
	}
	if err := checkArity(args, want, false); err != nil {
		return b.undefined, err
	}
	if !rl.IsAudioDeviceReady() {
		return b.undefined, fmt.Errorf("expected an open audio device")
	}
	var stream rl.AudioStream
	var owner *nativeValue
	if role == audioStreamProcessor {
		var err error
		stream, owner, err = b.audioStream(args[0])
		if err != nil {
			return b.undefined, err
		}
	}
	js := args[want-1]
	if !js.IsFunction() {
		return b.undefined, fmt.Errorf("expected a JavaScript function")
	}
	if !attach {
		for i := len(b.audio) - 1; i >= 0; i-- {
			a := b.audio[i]
			if a.role == role && a.stream.Buffer == stream.Buffer && a.js.StrictEqual(js) {
				b.removeAudio(i)
				break
			}
		}
		return b.undefined, nil
	}
	rt, fn, err := b.compileAudio(js)
	if err != nil {
		return b.undefined, err
	}
	a := &audioBinding{role: role, stream: stream, owner: owner, js: js, rt: rt, callback: fn}
	a.goFn = a.process
	if role == audioMixedProcessor {
		rl.AttachAudioMixedProcessor(a.goFn)
	} else {
		rl.AttachAudioStreamProcessor(stream, a.goFn)
	}
	b.audio = append(b.audio, a)
	return b.undefined, nil
}

func (b *raylibBridge) removeAudio(i int) {
	a := b.audio[i]
	switch a.role {
	case audioMixedProcessor:
		if rl.IsAudioDeviceReady() {
			rl.DetachAudioMixedProcessor(a.goFn)
		}
	case audioStreamProcessor:
		if rl.IsAudioDeviceReady() {
			rl.DetachAudioStreamProcessor(a.stream, a.goFn)
		}
	}
	a.replace(nil, b.undefined)
	b.audio = append(b.audio[:i], b.audio[i+1:]...)
}

func (b *raylibBridge) detachAudio(owner *nativeValue) {
	for i := len(b.audio) - 1; i >= 0; i-- {
		for h := b.audio[i].owner; ; h = h.parent {
			if owner == nil || h == owner {
				b.removeAudio(i)
				break
			}
			if h == nil {
				break
			}
		}
	}
}

func jsAttachAudioMixedProcessor(b *raylibBridge, args []quickjs.Value) (quickjs.Value, error) {
	return audioProcessor(b, args, audioMixedProcessor, true)
}

func jsDetachAudioMixedProcessor(b *raylibBridge, args []quickjs.Value) (quickjs.Value, error) {
	return audioProcessor(b, args, audioMixedProcessor, false)
}

func jsAttachAudioStreamProcessor(b *raylibBridge, args []quickjs.Value) (quickjs.Value, error) {
	return audioProcessor(b, args, audioStreamProcessor, true)
}

func jsDetachAudioStreamProcessor(b *raylibBridge, args []quickjs.Value) (quickjs.Value, error) {
	return audioProcessor(b, args, audioStreamProcessor, false)
}
