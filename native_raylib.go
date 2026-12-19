package main

import (
	"fmt"
	"reflect"
	"sync"
	"unsafe"

	rl "github.com/gen2brain/raylib-go/raylib"
	"github.com/go-quickjs/go-quickjs"
)

var unloadsHandle = map[string]bool{
	"UnloadAudioStream": true, "UnloadAutomationEventList": true, "UnloadFont": true,
	"UnloadFontData": true, "UnloadImage": true, "UnloadImageColors": true,
	"UnloadImagePalette": true, "UnloadMaterial": true, "UnloadMesh": true,
	"UnloadModel": true, "UnloadModelAnimations": true, "UnloadMusicStream": true,
	"UnloadRenderBatch": true, "UnloadRenderTexture": true, "UnloadShader": true,
	"UnloadSound": true, "UnloadSoundAlias": true, "UnloadTexture": true,
	"UnloadWave": true, "UnloadWaveSamples": true,
}

func validateNativeArgs(name string, in []reflect.Value) error {
	size := func(i, count int, factor int64) error {
		if in[count].Int() < 0 || in[count].Int()*factor > int64(in[i].Len()) {
			return fmt.Errorf("count exceeds argument %d's length", i+1)
		}
		return nil
	}
	for i, v := range in {
		if v.Kind() == reflect.Pointer && v.IsNil() {
			switch name {
			case "SetAutomationEventList", "SetRenderBatchActive", "IsImageValid",
				"CheckCollisionLines":
				continue
			}
			return fmt.Errorf("argument %d cannot be null", i+1)
		}
	}
	switch name {
	case "LoadImageFromMemory", "LoadImageAnimFromMemory", "LoadMusicStreamFromMemory", "LoadWaveFromMemory":
		if in[1].Len() == 0 || in[2].Int() <= 0 {
			return fmt.Errorf("expected nonempty file data")
		}
		return size(1, 2, 1)
	case "DrawMeshInstanced":
		return size(2, 3, 1)
	case "SetWindowIcons":
		return size(0, 1, 1)
	case "LoadFontData":
		if !in[2].IsNil() && in[3].Int() > 0 {
			return size(2, 3, 1)
		}
	case "LoadFontEx":
		if len(in) > 3 && !in[2].IsNil() {
			return size(2, 3, 1)
		}
	case "SetShaderValue", "SetShaderValueV":
		count := int64(1)
		if name == "SetShaderValueV" {
			count = in[4].Int()
		}
		n := uniformComponents(int32(in[3].Int()))
		if count < 0 || n == 0 || count*int64(n) > int64(in[2].Len()) {
			return fmt.Errorf("uniform type or count does not match the data")
		}
	case "UpdateSound":
		sound := in[0].Interface().(rl.Sound)
		return size(1, 2, int64(sound.Stream.Channels)*int64(sound.Stream.SampleSize)/8)
	}
	return nil
}

func (b *raylibBridge) setActive(name string, h *nativeValue, v reflect.Value) error {
	switch name {
	case "SetAutomationEventList":
		ptr := v.Interface().(*rl.AutomationEventList)
		if ptr != nil {
			// Pin the Go struct while raylib keeps its address. Its Events
			// field points to native memory allocated by raylib.
			b.pinEvents.Pin(ptr)
		}
		rl.SetAutomationEventList(ptr)
		b.automation = h
		if ptr == nil {
			b.pinEvents.Unpin()
		}
	case "SetRenderBatchActive":
		ptr := v.Interface().(*rl.RenderBatch)
		if ptr != nil {
			b.pinBatch.Pin(ptr)
		}
		rl.SetRenderBatchActive(ptr)
		b.renderBatch = h
		if ptr == nil {
			b.pinBatch.Unpin()
		}
	}
	return nil
}

func (b *raylibBridge) beforeUnload(h *nativeValue) error {
	for _, other := range b.handles {
		if other.dependsOn == h {
			return fmt.Errorf("unload sound aliases before unloading their source")
		}
	}
	b.detachAudio(h)
	if h == b.automation {
		rl.StopAutomationEventRecording()
		rl.SetAutomationEventList(nil)
		b.automation = nil
		b.pinEvents.Unpin()
	}
	if h == b.renderBatch {
		rl.SetRenderBatchActive(nil)
		b.renderBatch = nil
		b.pinBatch.Unpin()
	}
	return nil
}

func (b *raylibBridge) release(h *nativeValue) {
	h.dead = true
	h.pin.Unpin()
	for id, child := range b.handles {
		for p := child; p != nil; p = p.parent {
			if p == h {
				delete(b.handles, id)
				break
			}
		}
	}
}

func (b *raylibBridge) releaseMemoryMusic() {
	for _, h := range b.handles {
		if h.source == "LoadMusicStreamFromMemory" {
			rl.UnloadMusicStream(h.value.Interface().(rl.Music))
			b.release(h)
		}
	}
}

func (b *raylibBridge) close() {
	b.detachAudio(nil)
	if b.logs != nil {
		b.logs.mu.Lock()
		b.logs.closed = true
		b.logs.messages = nil
		b.logs.mu.Unlock()
	}
	if b.automation != nil {
		rl.StopAutomationEventRecording()
		rl.SetAutomationEventList(nil)
	}
	if b.renderBatch != nil && rl.IsWindowReady() {
		rl.SetRenderBatchActive(nil)
	}
	if b.shaderPinned && rl.IsWindowReady() {
		rl.SetShader(rl.GetShaderIdDefault(), unsafe.SliceData(rl.GetShaderLocsDefault()))
	}
	b.pinEvents.Unpin()
	b.pinBatch.Unpin()
	b.pinShader.Unpin()
	for kind, pin := range b.vertexPins {
		if rl.IsWindowReady() {
			rl.DisableStatePointer(kind)
		}
		pin.Unpin()
	}
	b.releaseMemoryMusic()
	for _, h := range b.handles {
		h.pin.Unpin()
	}
	if b.audioDevice && rl.IsAudioDeviceReady() {
		rl.CloseAudioDevice()
	}
}

type traceMessage struct {
	level int
	text  string
}

type traceQueue struct {
	mu       sync.Mutex
	closed   bool
	messages []traceMessage
}

func jsSetTraceLogCallback(b *raylibBridge, args []quickjs.Value) (quickjs.Value, error) {
	if err := checkArity(args, 1, false); err != nil {
		return b.undefined, err
	}
	if !args[0].IsFunction() && !args[0].IsNullish() {
		return b.undefined, fmt.Errorf("expected a function or null")
	}
	b.logCallback = args[0]
	if b.logs == nil {
		b.logs = &traceQueue{}
		q := b.logs
		// Native threads only append Go data. The JavaScript callback is
		// delivered after raylib returns to the runtime's owning goroutine.
		rl.SetTraceLogCallback(func(level int, text string) {
			q.mu.Lock()
			defer q.mu.Unlock()
			if !q.closed {
				q.messages = append(q.messages, traceMessage{level, text})
			}
		})
	}
	return b.undefined, nil
}

func (b *raylibBridge) drainTrace() error {
	if b.logs == nil || b.drainingLog {
		return nil
	}
	b.drainingLog = true
	defer func() { b.drainingLog = false }()
	b.logs.mu.Lock()
	msgs := b.logs.messages
	b.logs.messages = nil
	b.logs.mu.Unlock()
	for _, msg := range msgs {
		if b.logCallback.IsFunction() {
			if _, err := b.logCallback.Call(msg.level, msg.text); err != nil {
				return err
			}
		}
	}
	return nil
}
