package main

import (
	"os"
	"runtime"
	"testing"

	"github.com/go-quickjs/go-quickjs"
)

func testRuntime(t *testing.T) *quickjs.Runtime {
	t.Helper()
	rt := quickjs.New()
	t.Cleanup(func() { _ = rt.Close() })
	if err := InstallRaylib(rt); err != nil {
		t.Fatal(err)
	}
	return rt
}

func evalJS(t *testing.T, rt *quickjs.Runtime, src string) {
	t.Helper()
	if _, err := rt.Eval(src); err != nil {
		t.Fatal(err)
	}
}

func TestRaylibExports(t *testing.T) {
	rt := testRuntime(t)
	equal, err := rt.Eval(`(a, b) => JSON.stringify(a) === JSON.stringify(b)`)
	if err != nil {
		t.Fatal(err)
	}
	names := make(map[string]bool)
	for _, e := range raylibFunctions {
		if names[e.name] {
			t.Fatalf("duplicate global %s", e.name)
		}
		names[e.name] = true
		v, err := rt.Get(e.name)
		if err != nil || !v.IsFunction() {
			t.Fatalf("%s is not a function: %v", e.name, err)
		}
	}
	for _, e := range raylibValues {
		if names[e.name] {
			t.Fatalf("duplicate global %s", e.name)
		}
		names[e.name] = true
		got, err := rt.Get(e.name)
		if err != nil {
			t.Fatal(err)
		}
		want, err := rt.Encode(e.value)
		if err != nil {
			t.Fatal(err)
		}
		match, err := equal.Call(got, want)
		if err != nil || !match.Bool() {
			t.Fatalf("%s: got %s, want %s (%v)", e.name, got, want, err)
		}
	}
}

func TestMathAndMutations(t *testing.T) {
	rt := testRuntime(t)
	evalJS(t, rt, `
		const assert = (ok, name) => { if (!ok) throw Error(name) };
		const v = Vector2Add(NewVector2(1, 2), {X: 3, Y: 4});
		assert(v.X === 4 && v.Y === 6, "vector");
		assert(Math.abs(Pi - Math.PI) < 1e-6 && RayWhite.R === 245, "global values");
		const matrix = MatrixToFloatV(MatrixIdentity());
		assert(matrix.length === 16 && matrix[15] === 1, "fixed array");
		assert(PlayAutomationEvent instanceof Function, "array fields");
		const start = { X: 0, Y: 0 }, end = { X: 2, Y: 2 }, out = {};
		assert(CheckCollisionLines(start, end, {X: 0, Y: 2}, {X: 2, Y: 0}, out), "collision");
		assert(out.X === 1 && out.Y === 1, "pointer write-back");
		const angle = {};
		QuaternionToAxisAngle(QuaternionIdentity(), {}, angle);
		assert(angle.value === 0, "scalar pointer write-back");
		const pixels = new Uint8Array(4);
		SetPixelColor(pixels, {R: 10, G: 20, B: 30, A: 255}, UncompressedR8g8b8a8);
		assert(pixels[3] === 255 && GetPixelColor(pixels, UncompressedR8g8b8a8).G === 20, "typed buffer write-back");
	`)
}

func TestImageHandles(t *testing.T) {
	rt := testRuntime(t)
	evalJS(t, rt, `
		const assert = (ok, name) => { if (!ok) throw Error(name) };
		function fails(fn, message) {
			try { fn(); } catch (e) { assert(e.message.includes(message), e.message); return; }
			throw Error("expected exception: " + message);
		}
		const input = new Uint8Array([255, 0, 0, 255]);
		const image = NewImage(input, 1, 1, 1, UncompressedR8g8b8a8);
		input[0] = 0;
		assert(IsImageValid(image) && image.Width === 1, "native handle");
		assert(GetImageColor(image, 0, 0).R === 255, "image owns pixels");
		fails(() => ImageResize({...image}, 2, 2), "handle");
		ImageResize(image, 2, 2);
		assert(image.Width === 2, "native pointer write-back");
		const colors = LoadImageColors(image);
		assert(colors.length === 4 && colors[0].R === 255, "native slice");
		fails(() => UnloadImageColors([...colors]), "owned");
		UnloadImageColors(colors);
		fails(() => UnloadImageColors(colors), "unloaded");
		UnloadImage(image);
		fails(() => IsImageValid(image), "unloaded");
		fails(() => LoadImageFromMemory(".png", input, 99), "count");
		fails(() => InitWindow("wide", 1, ""), "integer");
	`)
}

func TestAudioProcessorIsolation(t *testing.T) {
	rt := testRuntime(t)
	js, err := rt.Eval(`(samples, frames) => { for (let i = 0; i < frames; i++) samples[i] *= 0.5; }`)
	if err != nil {
		t.Fatal(err)
	}
	b, err := newRaylibBridge(rt)
	if err != nil {
		t.Fatal(err)
	}
	audio, fn, err := b.compileAudio(js)
	if err != nil {
		t.Fatal(err)
	}
	a := &audioBinding{role: audioStreamProcessor, rt: audio, callback: fn}
	defer a.replace(nil, quickjs.Value{})
	data := []float32{0.25, 0.5, 0.75}
	a.process(data, 2)
	if a.failure != "" || data[0] != 0.125 || data[1] != 0.25 || data[2] != 0.75 {
		t.Fatalf("unexpected callback result %v (%s)", data, a.failure)
	}
}

func TestVertexLayout(t *testing.T) {
	rt := testRuntime(t)
	js, err := rt.Eval(`[
		{ Position: [1, 2, 3], Color: new Uint8Array([10, 20, 30, 40]) },
		{ Position: [4, 5, 6], Color: new Uint8Array([50, 60, 70, 80]) }
	]`)
	if err != nil {
		t.Fatal(err)
	}
	b, err := newRaylibBridge(rt)
	if err != nil {
		t.Fatal(err)
	}
	data, layout, err := packVertices(b, js)
	if err != nil {
		t.Fatal(err)
	}
	if layout.stride != 16 || len(data) != 32 || data[12] != 10 || data[31] != 80 {
		t.Fatalf("unexpected packed vertex layout: %+v, %v", layout, data)
	}
}

func TestWindowBindings(t *testing.T) {
	if os.Getenv("RAYLIB_TEST_WINDOW") == "" {
		t.Skip("set RAYLIB_TEST_WINDOW=1 on a machine with a graphical display")
	}
	runtime.LockOSThread()
	defer runtime.UnlockOSThread()
	rt := testRuntime(t)
	evalJS(t, rt, `
		SetConfigFlags(FlagWindowHidden);
		InitWindow(320, 200, "raylib binding test");
		if (!IsWindowReady()) throw Error("window failed to initialize");
		try {
			const target = LoadRenderTexture(16, 16);
			try {
				BeginTextureMode(target);
				ClearBackground(Red);
				EndTextureMode();
				const image = LoadImageFromTexture(target.Texture);
				try {
					if (GetImageColor(image, 0, 0).R !== Red.R) throw Error("unexpected pixel");
				} finally { UnloadImage(image); }
			} finally { UnloadRenderTexture(target); }
			BeginDrawing();
			ClearBackground(RayWhite);
			DrawText("raylib", 8, 8, 20, Black);
			EndDrawing();
		} finally { CloseWindow(); }
	`)
}

func TestAudioDeviceBindings(t *testing.T) {
	if os.Getenv("RAYLIB_TEST_AUDIO") == "" {
		t.Skip("set RAYLIB_TEST_AUDIO=1 on a machine with an audio device")
	}
	rt := testRuntime(t)
	evalJS(t, rt, `
		InitAudioDevice();
		if (!IsAudioDeviceReady()) throw Error("audio device failed to initialize");
		try {
			const stream = LoadAudioStream(44100, 32, 1);
			try {
				SetAudioStreamCallback(stream, (samples, frames) => {
					if (samples.length !== frames) throw Error("expected mono");
					samples.fill(0.01);
				});
				const filter = (samples, frames) => {
					if (samples.length !== frames * 2) throw Error("expected stereo");
					for (let i = 0; i < samples.length; i++) samples[i] *= 0.5;
				};
				AttachAudioStreamProcessor(stream, filter);
				AttachAudioMixedProcessor(filter);
				PlayAudioStream(stream);
				WaitTime(0.15);
				DetachAudioMixedProcessor(filter);
				DetachAudioStreamProcessor(stream, filter);
			} finally { UnloadAudioStream(stream); }
		} finally { CloseAudioDevice(); }
	`)
}
