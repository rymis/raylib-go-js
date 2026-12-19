package main

import (
	"fmt"
	"reflect"

	rl "github.com/gen2brain/raylib-go/raylib"
	"github.com/go-quickjs/go-quickjs"
)

type vertexField struct {
	name   string
	kind   int32
	width  int
	count  int
	offset int
}

type vertexLayout struct {
	fields []vertexField
	stride int
	object bool
}

func floatsForVertex(b *raylibBridge, js quickjs.Value) ([]byte, int, error) {
	if js.Kind() == quickjs.KindNumber {
		data, err := decodeArg[float32](b, js)
		return sliceBytes([]float32{data}), 1, err
	}
	if js.IsArray() {
		data, err := decodeArg[[]float32](b, js)
		return sliceBytes(data), len(data), err
	}
	if js.IsObject() {
		keys := js.Keys()
		if len(keys) == 0 || len(keys) > 4 {
			return nil, 0, fmt.Errorf("expected a vector with 1–4 numeric fields")
		}
		data := make([]float32, len(keys))
		for i, k := range keys {
			item, err := js.Get(k)
			if err != nil {
				return nil, 0, err
			}
			data[i], err = decodeArg[float32](b, item)
			if err != nil {
				return nil, 0, err
			}
		}
		return sliceBytes(data), len(data), nil
	}
	return nil, 0, fmt.Errorf("expected a number, vector, or typed array")
}

func vertexFieldBytes(b *raylibBridge, js quickjs.Value) ([]byte, vertexField, error) {
	if data, ok := js.Bytes(); ok {
		tag, err := b.arrayKind.Call(js)
		if err != nil {
			return nil, vertexField{}, err
		}
		f := vertexField{}
		switch tag.String() {
		case "Int8Array":
			f.kind, f.width = rl.Byte, 1
		case "Uint8Array", "Uint8ClampedArray":
			f.kind, f.width = rl.UnsignedByte, 1
		case "Int16Array":
			f.kind, f.width = rl.Short, 2
		case "Uint16Array":
			f.kind, f.width = rl.UnsignedShort, 2
		case "Int32Array":
			f.kind, f.width = rl.Int, 4
		case "Uint32Array":
			f.kind, f.width = rl.UnsignedInt, 4
		case "Float32Array":
			f.kind, f.width = rl.Float, 4
		case "Float64Array":
			f.kind, f.width = rl.Double, 8
		default:
			return nil, f, fmt.Errorf("unsupported vertex typed array")
		}
		f.count = len(data) / f.width
		return data, f, nil
	}
	data, n, err := floatsForVertex(b, js)
	return data, vertexField{kind: rl.Float, width: 4, count: n}, err
}

func packVertices(b *raylibBridge, js quickjs.Value) ([]byte, vertexLayout, error) {
	var layout vertexLayout
	if !js.IsArray() {
		return nil, layout, fmt.Errorf("expected an array of vertex objects or vectors")
	}
	n := js.Len()
	if n == 0 {
		return nil, layout, nil
	}
	first, err := js.Index(0)
	if err != nil {
		return nil, layout, err
	}
	_, isView := first.Bytes()
	layout.object = first.IsObject() && !first.IsArray() && !isView
	var fields []string
	if layout.object {
		fields = first.Keys()
	} else {
		fields = []string{""}
	}
	if len(fields) == 0 {
		return nil, layout, fmt.Errorf("vertex object has no fields")
	}
	align := func(n, width int) int { return (n + width - 1) &^ (width - 1) }
	alignment := 1
	for _, name := range fields {
		fv := first
		if layout.object {
			fv, err = first.Get(name)
			if err != nil {
				return nil, layout, err
			}
		}
		_, f, err := vertexFieldBytes(b, fv)
		if err != nil {
			return nil, layout, err
		}
		if f.count < 1 || f.count > 4 {
			return nil, layout, fmt.Errorf("vertex fields must have 1–4 components")
		}
		f.name, f.offset = name, align(layout.stride, f.width)
		layout.fields = append(layout.fields, f)
		layout.stride = f.offset + f.count*f.width
		alignment = max(alignment, f.width)
	}
	layout.stride = align(layout.stride, alignment)
	if n < 0 || n > (1<<28)/layout.stride {
		return nil, layout, fmt.Errorf("vertex data is too large")
	}
	data := make([]byte, n*layout.stride)
	for i := range n {
		v, err := js.Index(i)
		if err != nil {
			return nil, layout, err
		}
		for _, want := range layout.fields {
			item := v
			if layout.object {
				item, err = v.Get(want.name)
				if err != nil {
					return nil, layout, err
				}
			}
			part, f, err := vertexFieldBytes(b, item)
			if err != nil {
				return nil, layout, err
			}
			if f.kind != want.kind || f.count != want.count {
				return nil, layout, fmt.Errorf("vertex %d field %q does not match the first vertex's layout", i, want.name)
			}
			copy(data[i*layout.stride+want.offset:], part)
		}
	}
	return data, layout, nil
}

func jsSetVertexAttributes(b *raylibBridge, args []quickjs.Value) (quickjs.Value, error) {
	if err := checkArity(args, 2, false); err != nil {
		return b.undefined, err
	}
	attrs, err := decodeArg[[]rl.VertexAttributesConfig](b, args[1])
	if err != nil {
		return b.undefined, err
	}
	_, layout, err := packVertices(b, args[0])
	if err != nil || len(layout.fields) == 0 {
		return b.undefined, err
	}
	bindings := make([]vertexField, len(attrs))
	for i, attr := range attrs {
		for _, f := range layout.fields {
			if !layout.object || attr.Field == f.name {
				bindings[i] = f
				break
			}
		}
		if bindings[i].width == 0 {
			return b.undefined, fmt.Errorf("no vertex field %q", attr.Field)
		}
	}
	for i, attr := range attrs {
		f := bindings[i]
		rl.SetVertexAttribute(attr.Attribute, int32(f.count), f.kind, attr.Normalized, int32(layout.stride), int32(f.offset))
		rl.EnableVertexAttribute(attr.Attribute)
	}
	return b.undefined, nil
}

func packedVertexArg(b *raylibBridge, js quickjs.Value) ([]byte, error) {
	if js.IsArray() && js.Len() != 0 {
		first, err := js.Index(0)
		if err != nil {
			return nil, err
		}
		if first.IsObject() {
			bytes, _, err := packVertices(b, js)
			return bytes, err
		}
	}
	v, err := b.decode(js, reflect.TypeFor[[]float32](), 0)
	if err != nil {
		return nil, err
	}
	return sliceBytes(v.Interface().([]float32)), nil
}
