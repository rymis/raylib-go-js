package main

import (
	"fmt"
	"reflect"

	rl "github.com/gen2brain/raylib-go/raylib"
	"github.com/go-quickjs/go-quickjs"
)

func decodeArg[T any](b *raylibBridge, js quickjs.Value) (T, error) {
	v, err := b.decode(js, reflect.TypeFor[T](), 0)
	if err != nil {
		var zero T
		return zero, err
	}
	return v.Interface().(T), nil
}

func vertexBytes(b *raylibBridge, value quickjs.Value, index bool) ([]byte, error) {
	if bytes, ok := value.Bytes(); ok {
		return append([]byte(nil), bytes...), nil
	}
	if index {
		data, err := decodeArg[[]uint16](b, value)
		if err != nil {
			return nil, err
		}
		return sliceBytes(data), nil
	}
	return packedVertexArg(b, value)
}

func loadVertices(b *raylibBridge, args []quickjs.Value, index bool) (quickjs.Value, error) {
	if err := checkArity(args, 2, false); err != nil {
		return b.undefined, err
	}
	data, err := vertexBytes(b, args[0], index)
	if err != nil {
		return b.undefined, err
	}
	dynamic, err := decodeArg[bool](b, args[1])
	if err != nil {
		return b.undefined, err
	}
	if index {
		return b.rt.Encode(rl.LoadVertexBufferElement(data, dynamic))
	}
	return b.rt.Encode(rl.LoadVertexBuffer(data, dynamic))
}

func jsLoadVertexBuffer(b *raylibBridge, args []quickjs.Value) (quickjs.Value, error) {
	return loadVertices(b, args, false)
}

func jsLoadVertexBufferElement(b *raylibBridge, args []quickjs.Value) (quickjs.Value, error) {
	return loadVertices(b, args, true)
}

func updateVertices(b *raylibBridge, args []quickjs.Value, index bool) (quickjs.Value, error) {
	if err := checkArity(args, 3, false); err != nil {
		return b.undefined, err
	}
	id, err := decodeArg[uint32](b, args[0])
	if err != nil {
		return b.undefined, err
	}
	data, err := vertexBytes(b, args[1], index)
	if err != nil {
		return b.undefined, err
	}
	offset, err := decodeArg[int32](b, args[2])
	if err != nil {
		return b.undefined, err
	}
	if offset < 0 {
		return b.undefined, fmt.Errorf("offset must not be negative")
	}
	if index {
		rl.UpdateVertexBufferElements(id, data, offset)
	} else {
		rl.UpdateVertexBuffer(id, data, offset)
	}
	return b.undefined, nil
}

func jsUpdateVertexBuffer(b *raylibBridge, args []quickjs.Value) (quickjs.Value, error) {
	return updateVertices(b, args, false)
}

func jsUpdateVertexBufferElements(b *raylibBridge, args []quickjs.Value) (quickjs.Value, error) {
	return updateVertices(b, args, true)
}

func uniformComponents(kind int32) int {
	switch rl.ShaderUniformDataType(kind) {
	case rl.ShaderUniformFloat, rl.ShaderUniformInt, rl.ShaderUniformUint, rl.ShaderUniformSampler2d:
		return 1
	case rl.ShaderUniformVec2, rl.ShaderUniformIvec2, rl.ShaderUniformUivec2:
		return 2
	case rl.ShaderUniformVec3, rl.ShaderUniformIvec3, rl.ShaderUniformUivec3:
		return 3
	case rl.ShaderUniformVec4, rl.ShaderUniformIvec4, rl.ShaderUniformUivec4:
		return 4
	default:
		return 0
	}
}

func setUniform[T float32 | int32 | uint32](b *raylibBridge, args []quickjs.Value, loc, kind, count int32) error {
	data, err := decodeArg[[]T](b, args[1])
	if err != nil {
		return err
	}
	width := uniformComponents(kind)
	if width == 0 || count < 0 || int64(count)*int64(width) > int64(len(data)) {
		return fmt.Errorf("uniform type or count does not match the data")
	}
	rl.SetUniform(loc, data, kind, count)
	return nil
}

func jsSetUniform(b *raylibBridge, args []quickjs.Value) (quickjs.Value, error) {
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
	switch rl.ShaderUniformDataType(kind) {
	case rl.ShaderUniformInt, rl.ShaderUniformIvec2, rl.ShaderUniformIvec3, rl.ShaderUniformIvec4, rl.ShaderUniformSampler2d:
		err = setUniform[int32](b, args, loc, kind, count)
	case rl.ShaderUniformUint, rl.ShaderUniformUivec2, rl.ShaderUniformUivec3, rl.ShaderUniformUivec4:
		err = setUniform[uint32](b, args, loc, kind, count)
	default:
		err = setUniform[float32](b, args, loc, kind, count)
	}
	return b.undefined, err
}

func jsUpdateAudioStream(b *raylibBridge, args []quickjs.Value) (quickjs.Value, error) {
	if err := checkArity(args, 2, false); err != nil {
		return b.undefined, err
	}
	stream, err := decodeArg[rl.AudioStream](b, args[0])
	if err != nil {
		return b.undefined, err
	}
	if stream.Channels == 0 || stream.SampleSize != 16 && stream.SampleSize != 32 {
		return b.undefined, fmt.Errorf("expected a 16-bit or 32-bit stream with at least one channel")
	}
	n := args[1].Len()
	if n == 0 || uint64(n)%uint64(stream.Channels) != 0 {
		return b.undefined, fmt.Errorf("samples must contain a whole, nonzero number of frames")
	}
	if stream.SampleSize == 16 {
		return b.call("UpdateAudioStream", reflect.ValueOf(rl.UpdateAudioStream[int16]), args)
	}
	return b.call("UpdateAudioStream", reflect.ValueOf(rl.UpdateAudioStream[float32]), args)
}

func updateTexture(b *raylibBridge, args []quickjs.Value, region bool) (quickjs.Value, error) {
	if err := checkArity(args, 2+boolInt(region), false); err != nil {
		return b.undefined, err
	}
	texture, err := decodeArg[rl.Texture2D](b, args[0])
	if err != nil {
		return b.undefined, err
	}
	width, height := texture.Width, texture.Height
	var rec rl.Rectangle
	if region {
		rec, err = decodeArg[rl.Rectangle](b, args[1])
		if err != nil {
			return b.undefined, err
		}
		width, height = int32(rec.Width), int32(rec.Height)
	}
	js := args[len(args)-1]
	pixels, err := pixelBytes(b, js, texture.Format)
	if err != nil {
		return b.undefined, err
	}
	if n := imageDataSize(width, height, 1, texture.Format); n <= 0 || len(pixels) < n {
		return b.undefined, fmt.Errorf("pixel buffer is too short for the texture dimensions and format")
	}
	if region {
		rl.UpdateTextureRec(texture, rec, pixels)
	} else {
		rl.UpdateTexture(texture, pixels)
	}
	return b.undefined, nil
}

func boolInt(v bool) int {
	if v {
		return 1
	}
	return 0
}

func jsUpdateTexture(b *raylibBridge, args []quickjs.Value) (quickjs.Value, error) {
	return updateTexture(b, args, false)
}

func jsUpdateTextureRec(b *raylibBridge, args []quickjs.Value) (quickjs.Value, error) {
	return updateTexture(b, args, true)
}
