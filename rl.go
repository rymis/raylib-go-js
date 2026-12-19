package main

//go:generate go run ./internal/genraylib

import (
	"fmt"
	"reflect"
	"runtime"
	"strconv"

	rl "github.com/gen2brain/raylib-go/raylib"
	"github.com/go-quickjs/go-quickjs"
)

type raylibExport struct {
	name  string
	value any
}

type nativeValue struct {
	value     reflect.Value
	source    string
	parent    *nativeValue
	dependsOn *nativeValue
	dead      bool
	pin       runtime.Pinner
}

type raylibBridge struct {
	rt           *quickjs.Runtime
	lookup       quickjs.Value
	remember     quickjs.Value
	arrayKind    quickjs.Value
	functionText quickjs.Value
	undefined    quickjs.Value
	handles      map[int]*nativeValue
	nextHandle   int
	automation   *nativeValue
	renderBatch  *nativeValue
	pinEvents    runtime.Pinner
	pinBatch     runtime.Pinner
	pinShader    runtime.Pinner
	shaderPinned bool
	vertexPins   map[int32]*runtime.Pinner
	logs         *traceQueue
	logCallback  quickjs.Value
	drainingLog  bool
	audio        []*audioBinding
	audioDevice  bool
}

func newRaylibBridge(rt *quickjs.Runtime) (*raylibBridge, error) {
	b := &raylibBridge{
		rt: rt, handles: make(map[int]*nativeValue), vertexPins: make(map[int32]*runtime.Pinner),
	}
	helpers, err := rt.Eval(`(() => {
		const handles = new WeakMap();
		const get = handles.get.bind(handles);
		const set = handles.set.bind(handles);
		const isView = ArrayBuffer.isView;
		const isArray = Array.isArray;
		const tag = Object.getOwnPropertyDescriptor(
			Object.getPrototypeOf(Uint8Array.prototype), Symbol.toStringTag).get;
		return [get, set, value => isArray(value) ? "Array" :
			isView(value) ? tag.call(value) : undefined, undefined,
			Function.prototype.call.bind(Function.prototype.toString)];
	})()`)
	if err != nil {
		return nil, err
	}
	for i, dst := range []*quickjs.Value{&b.lookup, &b.remember, &b.arrayKind, &b.undefined, &b.functionText} {
		*dst, err = helpers.Index(i)
		if err != nil {
			return nil, err
		}
	}
	return b, nil
}

// InstallRaylib exposes the Go package's exported functions, constants, and
// palette variables without requiring a JavaScript import.
func InstallRaylib(rt *quickjs.Runtime) error {
	b, err := newRaylibBridge(rt)
	if err != nil {
		return err
	}
	for _, exports := range [][]raylibExport{raylibFunctions, raylibValues} {
		for _, e := range exports {
			v, err := rt.Get(e.name)
			if err != nil {
				return err
			}
			if !v.IsUndefined() {
				return fmt.Errorf("raylib global %q already exists", e.name)
			}
		}
	}
	for _, e := range raylibValues {
		if err := rt.Set(e.name, e.value); err != nil {
			return fmt.Errorf("bind %s: %w", e.name, err)
		}
	}
	for _, e := range raylibFunctions {
		if err := rt.Set(e.name, b.bind(e)); err != nil {
			return fmt.Errorf("bind %s: %w", e.name, err)
		}
	}
	rt.OnClose(b.close)
	return nil
}

// Native structs keep the original value on the Go side. A JS object can
// display their public metadata but cannot fabricate or replace native
// pointers, allocation sizes, or GPU resource IDs by editing properties.
func needsHandle(t reflect.Type) bool {
	switch t.Kind() {
	case reflect.UnsafePointer, reflect.Pointer:
		return true
	case reflect.Struct:
		if t == reflect.TypeFor[rl.Texture2D]() || t == reflect.TypeFor[rl.RenderTexture2D]() {
			return true
		}
		for i := range t.NumField() {
			if !t.Field(i).IsExported() || needsHandle(t.Field(i).Type) {
				return true
			}
		}
	case reflect.Array, reflect.Slice:
		return needsHandle(t.Elem())
	}
	return false
}

func (b *raylibBridge) find(v quickjs.Value) (*nativeValue, error) {
	if !v.IsObject() {
		return nil, nil
	}
	id, err := b.lookup.Call(v)
	if err != nil || id.IsUndefined() {
		return nil, err
	}
	h := b.handles[id.Int()]
	if h == nil {
		return nil, fmt.Errorf("raylib resource has been unloaded")
	}
	for p := h; p != nil; p = p.parent {
		if p.dead {
			return nil, fmt.Errorf("raylib resource has been unloaded")
		}
	}
	return h, nil
}

func (b *raylibBridge) keep(js quickjs.Value, v reflect.Value, source string, parent *nativeValue) error {
	// Copy a struct returned by value into addressable storage, so its pointer
	// and value forms can both be passed back without reconstructing the struct.
	if !v.CanAddr() && v.Kind() == reflect.Struct {
		copy := reflect.New(v.Type()).Elem()
		copy.Set(v)
		v = copy
	}
	b.nextHandle++
	if _, err := b.remember.Call(js, b.nextHandle); err != nil {
		return err
	}
	b.handles[b.nextHandle] = &nativeValue{value: v, source: source, parent: parent}
	return nil
}

var nativeSliceUnloader = map[string]string{
	"LoadFontData":        "UnloadFontData",
	"LoadImageColors":     "UnloadImageColors",
	"LoadImagePalette":    "UnloadImagePalette",
	"LoadModelAnimations": "UnloadModelAnimations",
	"LoadWaveSamples":     "UnloadWaveSamples",
}

func (b *raylibBridge) encode(v reflect.Value, source string, parent *nativeValue) (quickjs.Value, error) {
	switch v.Kind() {
	case reflect.Pointer:
		if v.IsNil() {
			return b.rt.Encode(nil)
		}
		if !needsHandle(v.Type().Elem()) {
			return b.encode(v.Elem(), source, parent)
		}
		obj := b.rt.NewObject()
		if err := b.keep(obj, v, source, parent); err != nil {
			return obj, err
		}
		h, err := b.find(obj)
		if err != nil {
			return obj, err
		}
		return obj, b.writeStruct(obj, v.Elem(), h)
	case reflect.UnsafePointer:
		if v.IsNil() {
			return b.rt.Encode(nil)
		}
		obj := b.rt.NewObject()
		return obj, b.keep(obj, v, source, parent)
	case reflect.Struct:
		obj := b.rt.NewObject()
		if needsHandle(v.Type()) {
			if err := b.keep(obj, v, source, parent); err != nil {
				return obj, err
			}
			var err error
			parent, err = b.find(obj)
			if err != nil {
				return obj, err
			}
		}
		return obj, b.writeStruct(obj, v, parent)
	case reflect.Array, reflect.Slice:
		if v.Kind() == reflect.Slice && v.IsNil() {
			return b.rt.Encode(nil)
		}
		if v.Type() == reflect.TypeFor[[]byte]() {
			return b.rt.NewBytes(v.Bytes()), nil
		}
		// Record the original slice, not the JS copy, for matching free calls.
		arr, err := b.rt.NewArray()
		if err != nil {
			return arr, err
		}
		if v.Kind() == reflect.Slice && v.Len() > 0 && nativeSliceUnloader[source] != "" {
			if err := b.keep(arr, v, source, parent); err != nil {
				return arr, err
			}
			parent, err = b.find(arr)
			if err != nil {
				return arr, err
			}
		}
		for i := range v.Len() {
			item, err := b.encode(v.Index(i), "", parent)
			if err != nil {
				return arr, err
			}
			if err := arr.Set(strconv.Itoa(i), item); err != nil {
				return arr, err
			}
		}
		return arr, nil
	default:
		return b.rt.Encode(v.Interface())
	}
}

func (b *raylibBridge) writeStruct(obj quickjs.Value, v reflect.Value, parent *nativeValue) error {
	for i := range v.NumField() {
		f := v.Type().Field(i)
		switch f.Type.Kind() {
		case reflect.Pointer, reflect.UnsafePointer:
			continue // pointers within native structures aren't standalone resources
		}
		if !f.IsExported() {
			continue
		}
		fv, err := b.encode(v.Field(i), "", parent)
		if err != nil {
			return err
		}
		if err := obj.Set(f.Name, fv); err != nil {
			return err
		}
	}
	return nil
}
