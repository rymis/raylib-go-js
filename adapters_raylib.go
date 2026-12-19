package main

import (
	"fmt"
	"image"
	"image/color"
	"os"
	"reflect"
	"runtime"
	"unsafe"

	rl "github.com/gen2brain/raylib-go/raylib"
	"github.com/go-quickjs/go-quickjs"
)

var raylibAdapters = map[string]raylibAdapter{
	"AttachAudioMixedProcessor":        jsAttachAudioMixedProcessor,
	"AttachAudioStreamProcessor":       jsAttachAudioStreamProcessor,
	"DetachAudioMixedProcessor":        jsDetachAudioMixedProcessor,
	"DetachAudioStreamProcessor":       jsDetachAudioStreamProcessor,
	"SetAudioStreamCallback":           jsSetAudioStreamCallback,
	"SetTraceLogCallback":              jsSetTraceLogCallback,
	"CopyFramebuffer":                  jsCopyFramebuffer,
	"DrawVertexArrayElements":          jsDrawVertexArrayElements,
	"DrawVertexArrayElementsInstanced": jsDrawVertexArrayElementsInstanced,
	"EnableStatePointer":               jsEnableStatePointer,
	"DisableStatePointer":              jsDisableStatePointer,
	"GetPixelColor":                    jsGetPixelColor,
	"SetPixelColor":                    jsSetPixelColor,
	"LoadShaderBuffer":                 jsLoadShaderBuffer,
	"UpdateShaderBuffer":               jsUpdateShaderBuffer,
	"ReadShaderBuffer":                 jsReadShaderBuffer,
	"SetVertexAttributeDefault":        jsSetVertexAttributeDefault,
	"NewAssetFromFS":                   jsNewAssetFromFS,
	"NewImageFromImage":                jsNewImageFromImage,
	"NewImage":                         jsNewImage,
	"NewWave":                          jsNewWave,
	"NewShader":                        jsNewShader,
	"SetShader":                        jsSetShader,
	"UnloadShader":                     jsUnloadShader,
	"GenImageFontAtlas":                jsGenImageFontAtlas,
}

func sliceBytes[T any](items []T) []byte {
	return unsafe.Slice((*byte)(unsafe.Pointer(unsafe.SliceData(items))), uintptr(len(items))*unsafe.Sizeof(*new(T)))
}

func bytePointer(data []byte) unsafe.Pointer { return unsafe.Pointer(unsafe.SliceData(data)) }

func freeRaylibAllocation(ptr unsafe.Pointer) {
	// raylib-go doesn't expose MemFree. UnloadImage frees its Data
	// pointer using the same raylib allocator, independently of metadata.
	rl.UnloadImage(&rl.Image{Data: ptr})
}

func imageDataSize(w, h, levels int32, format rl.PixelFormat) int {
	if w <= 0 || h <= 0 || levels <= 0 || levels > 32 || int64(w)*int64(h) >= 1<<24 {
		return 0
	}
	size := 0
	for range levels {
		n := rl.GetPixelDataSize(w, h, int32(format))
		if n <= 0 || size > (1<<28)-int(n) {
			return 0
		}
		size += int(n)
		w, h = max(1, w/2), max(1, h/2)
	}
	return size
}

func pixelBytes(b *raylibBridge, js quickjs.Value, format rl.PixelFormat) ([]byte, error) {
	if js.IsArray() && js.Len() > 0 && format == rl.UncompressedR8g8b8a8 {
		first, err := js.Index(0)
		if err != nil {
			return nil, err
		}
		if first.IsObject() {
			pixels, err := decodeArg[[]color.RGBA](b, js)
			return sliceBytes(pixels), err
		}
	}
	return decodeArg[[]byte](b, js)
}

func bufferArg(b *raylibBridge, js quickjs.Value, size int64, writable bool) ([]byte, error) {
	if size <= 0 {
		return nil, fmt.Errorf("buffer size must be positive")
	}
	// Copy typed views into Go memory before exposing an address to native
	// code. For output buffers, write back through JS element assignment.
	v, err := decodeArg[[]byte](b, js)
	if err != nil {
		return nil, err
	}
	if int64(len(v)) < size {
		return nil, fmt.Errorf("expected a buffer of at least %d bytes", size)
	}
	if writable {
		kind, err := b.arrayKind.Call(js)
		if err != nil {
			return nil, err
		}
		switch kind.String() {
		case "Array", "Uint8Array", "Uint8ClampedArray":
		default:
			return nil, fmt.Errorf("output requires a byte array or Uint8Array")
		}
	}
	return v[:int(size)], nil
}

func jsGetPixelColor(b *raylibBridge, args []quickjs.Value) (quickjs.Value, error) {
	if err := checkArity(args, 2, false); err != nil {
		return b.undefined, err
	}
	format, err := decodeArg[rl.PixelFormat](b, args[1])
	if err != nil {
		return b.undefined, err
	}
	data, err := bufferArg(b, args[0], int64(imageDataSize(1, 1, 1, format)), false)
	if err != nil {
		return b.undefined, err
	}
	return b.rt.Encode(rl.GetPixelColor(bytePointer(data), int32(format)))
}

func jsSetPixelColor(b *raylibBridge, args []quickjs.Value) (quickjs.Value, error) {
	if err := checkArity(args, 3, false); err != nil {
		return b.undefined, err
	}
	col, err := decodeArg[color.RGBA](b, args[1])
	if err != nil {
		return b.undefined, err
	}
	format, err := decodeArg[rl.PixelFormat](b, args[2])
	if err != nil {
		return b.undefined, err
	}
	data, err := bufferArg(b, args[0], int64(imageDataSize(1, 1, 1, format)), true)
	if err != nil {
		return b.undefined, err
	}
	rl.SetPixelColor(bytePointer(data), col, int32(format))
	return b.undefined, b.writeSlice(args[0], reflect.ValueOf(data))
}

func jsCopyFramebuffer(b *raylibBridge, args []quickjs.Value) (quickjs.Value, error) {
	if err := checkArity(args, 6, false); err != nil {
		return b.undefined, err
	}
	var n [5]int32
	for i := range n {
		var err error
		n[i], err = decodeArg[int32](b, args[i])
		if err != nil {
			return b.undefined, err
		}
	}
	data, err := bufferArg(b, args[5], int64(imageDataSize(n[2], n[3], 1, rl.PixelFormat(n[4]))), true)
	if err != nil {
		return b.undefined, err
	}
	rl.CopyFramebuffer(n[0], n[1], n[2], n[3], n[4], bytePointer(data))
	return b.undefined, b.writeSlice(args[5], reflect.ValueOf(data))
}

func jsLoadShaderBuffer(b *raylibBridge, args []quickjs.Value) (quickjs.Value, error) {
	if err := checkArity(args, 3, false); err != nil {
		return b.undefined, err
	}
	size, err := decodeArg[uint32](b, args[0])
	if err != nil {
		return b.undefined, err
	}
	usage, err := decodeArg[int32](b, args[2])
	if err != nil {
		return b.undefined, err
	}
	var data []byte
	if !args[1].IsNullish() {
		data, err = bufferArg(b, args[1], int64(size), false)
		if err != nil {
			return b.undefined, err
		}
	}
	return b.rt.Encode(rl.LoadShaderBuffer(size, bytePointer(data), usage))
}

func accessShaderBuffer(b *raylibBridge, args []quickjs.Value, read bool) (quickjs.Value, error) {
	if err := checkArity(args, 4, false); err != nil {
		return b.undefined, err
	}
	id, err := decodeArg[uint32](b, args[0])
	if err != nil {
		return b.undefined, err
	}
	count, err := decodeArg[uint32](b, args[2])
	if err != nil {
		return b.undefined, err
	}
	offset, err := decodeArg[uint32](b, args[3])
	if err != nil {
		return b.undefined, err
	}
	data, err := bufferArg(b, args[1], int64(count), read)
	if err != nil {
		return b.undefined, err
	}
	if read {
		rl.ReadShaderBuffer(id, bytePointer(data), count, offset)
		return b.undefined, b.writeSlice(args[1], reflect.ValueOf(data))
	}
	rl.UpdateShaderBuffer(id, bytePointer(data), count, offset)
	return b.undefined, nil
}

func jsReadShaderBuffer(b *raylibBridge, args []quickjs.Value) (quickjs.Value, error) {
	return accessShaderBuffer(b, args, true)
}

func jsUpdateShaderBuffer(b *raylibBridge, args []quickjs.Value) (quickjs.Value, error) {
	return accessShaderBuffer(b, args, false)
}

func drawVertexElements(b *raylibBridge, args []quickjs.Value, instanced bool) (quickjs.Value, error) {
	if err := checkArity(args, 3+boolInt(instanced), false); err != nil {
		return b.undefined, err
	}
	offset, err := decodeArg[int32](b, args[0])
	if err != nil {
		return b.undefined, err
	}
	count, err := decodeArg[int32](b, args[1])
	if err != nil {
		return b.undefined, err
	}
	if offset < 0 || count < 0 {
		return b.undefined, fmt.Errorf("offset and count must not be negative")
	}
	var data []byte
	if !args[2].IsNullish() {
		data, err = vertexBytes(b, args[2], true)
		if err != nil {
			return b.undefined, err
		}
		if int64(len(data)) < (int64(offset)+int64(count))*2 {
			return b.undefined, fmt.Errorf("index buffer too short")
		}
	}
	if instanced {
		instances, err := decodeArg[int32](b, args[3])
		if err != nil {
			return b.undefined, err
		}
		rl.DrawVertexArrayElementsInstanced(offset, count, bytePointer(data), instances)
	} else {
		rl.DrawVertexArrayElements(offset, count, bytePointer(data))
	}
	return b.undefined, nil
}

func jsDrawVertexArrayElements(b *raylibBridge, args []quickjs.Value) (quickjs.Value, error) {
	return drawVertexElements(b, args, false)
}

func jsDrawVertexArrayElementsInstanced(b *raylibBridge, args []quickjs.Value) (quickjs.Value, error) {
	return drawVertexElements(b, args, true)
}

func jsEnableStatePointer(b *raylibBridge, args []quickjs.Value) (quickjs.Value, error) {
	if err := checkArity(args, 2, false); err != nil {
		return b.undefined, err
	}
	t, err := decodeArg[int32](b, args[0])
	if err != nil {
		return b.undefined, err
	}
	data, err := vertexBytes(b, args[1], false)
	if err != nil {
		return b.undefined, err
	}
	var pin runtime.Pinner
	if len(data) != 0 {
		pin.Pin(&data[0])
	}
	rl.EnableStatePointer(t, bytePointer(data))
	if old := b.vertexPins[t]; old != nil {
		old.Unpin()
	}
	b.vertexPins[t] = &pin
	return b.undefined, nil
}

func jsDisableStatePointer(b *raylibBridge, args []quickjs.Value) (quickjs.Value, error) {
	if err := checkArity(args, 1, false); err != nil {
		return b.undefined, err
	}
	t, err := decodeArg[int32](b, args[0])
	if err != nil {
		return b.undefined, err
	}
	rl.DisableStatePointer(t)
	if pin := b.vertexPins[t]; pin != nil {
		pin.Unpin()
		delete(b.vertexPins, t)
	}
	return b.undefined, nil
}

func jsSetVertexAttributeDefault(b *raylibBridge, args []quickjs.Value) (quickjs.Value, error) {
	if err := checkArity(args, 4, false); err != nil {
		return b.undefined, err
	}
	loc, err := decodeArg[int32](b, args[0])
	if err != nil {
		return b.undefined, err
	}
	kind, err := decodeArg[int32](b, args[2])
	if err != nil {
		return b.undefined, err
	}
	count, err := decodeArg[int32](b, args[3])
	if err != nil {
		return b.undefined, err
	}
	data, err := decodeArg[[]float32](b, args[1])
	if err != nil {
		return b.undefined, err
	}
	if count < 1 || count > 4 || len(data) < int(count) {
		return b.undefined, fmt.Errorf("expected 1–4 float components")
	}
	rl.SetVertexAttributeDefault(loc, bytePointer(sliceBytes(data)), kind, count)
	return b.undefined, nil
}

func jsNewAssetFromFS(b *raylibBridge, args []quickjs.Value) (quickjs.Value, error) {
	if err := checkArity(args, 2, false); err != nil {
		return b.undefined, err
	}
	dir, err := decodeArg[string](b, args[0])
	if err != nil {
		return b.undefined, err
	}
	root, err := decodeArg[string](b, args[1])
	if err != nil {
		return b.undefined, err
	}
	return b.encode(reflect.ValueOf(rl.NewAssetFromFS(os.DirFS(dir), root)), "NewAssetFromFS", nil)
}

func jsNewImageFromImage(b *raylibBridge, args []quickjs.Value) (quickjs.Value, error) {
	if err := checkArity(args, 1, false); err != nil {
		return b.undefined, err
	}
	type rgbaImage struct {
		Width, Height int32
		Pixels        []byte
	}
	img, err := decodeArg[rgbaImage](b, args[0])
	if err != nil {
		return b.undefined, err
	}
	n := imageDataSize(img.Width, img.Height, 1, rl.UncompressedR8g8b8a8)
	if n <= 0 || len(img.Pixels) != n {
		return b.undefined, fmt.Errorf("expected Width × Height × 4 bytes in Pixels")
	}
	goImage := &image.RGBA{
		Pix: img.Pixels, Stride: int(img.Width) * 4,
		Rect: image.Rect(0, 0, int(img.Width), int(img.Height)),
	}
	return b.encode(reflect.ValueOf(rl.NewImageFromImage(goImage)), "NewImageFromImage", nil)
}

func jsNewImage(b *raylibBridge, args []quickjs.Value) (quickjs.Value, error) {
	if err := checkArity(args, 5, false); err != nil {
		return b.undefined, err
	}
	var n [4]int32
	for i := range n {
		var err error
		n[i], err = decodeArg[int32](b, args[i+1])
		if err != nil {
			return b.undefined, err
		}
	}
	format := rl.PixelFormat(n[3])
	data, err := bufferArg(b, args[0], int64(imageDataSize(n[0], n[1], n[2], format)), false)
	if err != nil {
		return b.undefined, err
	}
	// The Go constructor borrows data; ImageCopy moves it into memory that
	// raylib can resize and free.
	img := rl.ImageCopy(rl.NewImage(data, n[0], n[1], n[2], format))
	return b.encode(reflect.ValueOf(img), "NewImage", nil)
}

func jsNewWave(b *raylibBridge, args []quickjs.Value) (quickjs.Value, error) {
	if err := checkArity(args, 5, false); err != nil {
		return b.undefined, err
	}
	var n [4]uint32
	for i := range n {
		var err error
		n[i], err = decodeArg[uint32](b, args[i])
		if err != nil {
			return b.undefined, err
		}
	}
	if n[2] != 8 && n[2] != 16 && n[2] != 32 || n[3] < 1 || n[3] > 2 || n[1] == 0 {
		return b.undefined, fmt.Errorf("expected 8-, 16-, or 32-bit mono or stereo wave data")
	}
	data, err := bufferArg(b, args[4], int64(n[0])*int64(n[2]/8)*int64(n[3]), false)
	if err != nil {
		return b.undefined, err
	}
	wave := rl.WaveCopy(rl.NewWave(n[0], n[1], n[2], n[3], data))
	return b.encode(reflect.ValueOf(wave), "NewWave", nil)
}

func shaderLocations(b *raylibBridge, js quickjs.Value) ([]int32, error) {
	if js.IsNullish() {
		return nil, nil
	}
	locs, err := decodeArg[[]int32](b, js)
	if err == nil && len(locs) < rl.MaxShaderLocations {
		err = fmt.Errorf("expected at least %d shader locations", rl.MaxShaderLocations)
	}
	return locs, err
}

func jsNewShader(b *raylibBridge, args []quickjs.Value) (quickjs.Value, error) {
	if err := checkArity(args, 2, false); err != nil {
		return b.undefined, err
	}
	id, err := decodeArg[uint32](b, args[0])
	if err != nil {
		return b.undefined, err
	}
	locs, err := shaderLocations(b, args[1])
	if err != nil {
		return b.undefined, err
	}
	if len(locs) == 0 {
		locs = make([]int32, rl.MaxShaderLocations)
		for i := range locs {
			locs[i] = -1
		}
	}
	var pin runtime.Pinner
	pin.Pin(&locs[0])
	defer pin.Unpin()
	shader := rl.NewShader(id, &locs[0])
	js, err := b.encode(reflect.ValueOf(shader), "NewShader", nil)
	if err != nil {
		return js, err
	}
	h, err := b.find(js)
	if err == nil {
		h.pin.Pin(&locs[0])
	}
	return js, err
}

func jsSetShader(b *raylibBridge, args []quickjs.Value) (quickjs.Value, error) {
	if err := checkArity(args, 2, false); err != nil {
		return b.undefined, err
	}
	id, err := decodeArg[uint32](b, args[0])
	if err != nil {
		return b.undefined, err
	}
	locs, err := shaderLocations(b, args[1])
	if err != nil {
		return b.undefined, err
	}
	if len(locs) == 0 {
		if id != rl.GetShaderIdDefault() {
			return b.undefined, fmt.Errorf("shader locations are required for a non-default shader")
		}
		locs = rl.GetShaderLocsDefault()
	} else {
		b.pinShader.Pin(&locs[0])
		b.shaderPinned = true
	}
	rl.SetShader(id, unsafe.SliceData(locs))
	return b.undefined, nil
}

func jsUnloadShader(b *raylibBridge, args []quickjs.Value) (quickjs.Value, error) {
	if err := checkArity(args, 1, false); err != nil {
		return b.undefined, err
	}
	h, err := b.find(args[0])
	if err != nil {
		return b.undefined, err
	}
	if h != nil && h.source == "NewShader" {
		shader := h.value.Interface().(rl.Shader)
		if shader.ID != 0 && shader.ID != rl.GetShaderIdDefault() {
			// UnloadShader would free the Go-owned location array.
			rl.UnloadShaderProgram(shader.ID)
		}
		b.release(h)
		return b.undefined, nil
	}
	return b.call("UnloadShader", reflect.ValueOf(rl.UnloadShader), args)
}

func jsGenImageFontAtlas(b *raylibBridge, args []quickjs.Value) (quickjs.Value, error) {
	if err := checkArity(args, 5, false); err != nil {
		return b.undefined, err
	}
	glyphs, err := decodeArg[[]rl.GlyphInfo](b, args[0])
	if err != nil {
		return b.undefined, err
	}
	if len(glyphs) == 0 || !args[1].IsArray() {
		return b.undefined, fmt.Errorf("expected nonempty glyphs and an output rectangles array")
	}
	var n [3]int32
	for i := range n {
		n[i], err = decodeArg[int32](b, args[i+2])
		if err != nil {
			return b.undefined, err
		}
	}
	// The native function writes one pointer to a newly allocated C array,
	// not one output pointer per glyph.
	var out [1]*rl.Rectangle
	atlas := rl.GenImageFontAtlas(glyphs, out[:], n[0], n[1], n[2])
	if out[0] != nil {
		defer freeRaylibAllocation(unsafe.Pointer(out[0]))
		rects := unsafe.Slice(out[0], len(glyphs))
		if err := b.writeSlice(args[1], reflect.ValueOf(rects)); err != nil {
			rl.UnloadImage(&atlas)
			return b.undefined, err
		}
	}
	return b.encode(reflect.ValueOf(atlas), "GenImageFontAtlas", nil)
}
