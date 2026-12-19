package main

import (
	"fmt"
	"math"
	"reflect"
	"runtime"
	"strconv"
	"unsafe"

	rl "github.com/gen2brain/raylib-go/raylib"
	"github.com/go-quickjs/go-quickjs"
)

type raylibAdapter = func(*raylibBridge, []quickjs.Value) (quickjs.Value, error)

func (b *raylibBridge) bind(e raylibExport) func(...quickjs.Value) (value quickjs.Value, err error) {
	return func(args ...quickjs.Value) (value quickjs.Value, err error) {
		defer func() {
			if p := recover(); p != nil {
				err = fmt.Errorf("%s: %v", e.name, p)
			}
		}()
		adapter := raylibAdapters[e.name]
		if adapter == nil {
			adapter, _ = e.value.(raylibAdapter)
		}
		if adapter != nil {
			value, err = adapter(b, args)
		} else {
			value, err = b.call(e.name, reflect.ValueOf(e.value), args)
		}
		if err == nil {
			err = b.drainTrace()
		}
		if err == nil {
			err = b.audioError()
		}
		if err != nil {
			err = fmt.Errorf("%s: %w", e.name, err)
		}
		return
	}
}

func checkArity(args []quickjs.Value, want int, variadic bool) error {
	if len(args) == want || variadic && len(args) > want {
		return nil
	}
	if variadic {
		return fmt.Errorf("expected at least %d arguments, got %d", want, len(args))
	}
	return fmt.Errorf("expected %d arguments, got %d", want, len(args))
}

type writeBack struct {
	js     quickjs.Value
	value  reflect.Value
	native *nativeValue
}

func (b *raylibBridge) call(name string, fn reflect.Value, args []quickjs.Value) (quickjs.Value, error) {
	t := fn.Type()
	fixed := t.NumIn()
	if t.IsVariadic() {
		fixed--
	}
	if err := checkArity(args, fixed, t.IsVariadic()); err != nil {
		return b.undefined, err
	}
	if name == "IsImageValid" && args[0].IsNullish() {
		return b.rt.Encode(false)
	}
	in := make([]reflect.Value, len(args))
	var updates []writeBack
	var free *nativeValue
	var owner *nativeValue
	for i, arg := range args {
		pt := t.In(min(i, t.NumIn()-1))
		if i >= fixed {
			pt = pt.Elem()
		}
		h, err := b.find(arg)
		if err != nil {
			return b.undefined, err
		}
		if i == 0 && h != nil {
			owner = h
		}
		if i == 0 && unloadsHandle[name] {
			if h == nil {
				if arg.IsNullish() || arg.IsArray() && arg.Len() == 0 {
					return b.undefined, nil
				}
				return b.undefined, fmt.Errorf("expected an owned raylib resource")
			}
			if h.parent != nil || h.source == "GetFontDefault" {
				return b.undefined, fmt.Errorf("cannot unload a borrowed raylib resource")
			}
			if pt.Kind() == reflect.Slice && nativeSliceUnloader[h.source] != name {
				return b.undefined, fmt.Errorf("expected the original array returned by the matching loader")
			}
			if (name == "UnloadSound" && h.source == "LoadSoundAlias") ||
				(name == "UnloadSoundAlias" && h.source != "LoadSoundAlias") {
				return b.undefined, fmt.Errorf("use the unloader that matches the sound or sound alias")
			}
			free = h
		}
		var v reflect.Value
		if i == 0 && free != nil && pt.Kind() == reflect.Slice {
			// The native unloader must get the allocation returned by raylib,
			// regardless of edits to the JavaScript array.
			v = free.value
		} else {
			v, err = b.decode(arg, pt, 0)
		}
		if err != nil {
			return b.undefined, fmt.Errorf("argument %d: %w", i+1, err)
		}
		in[i] = v
		if pt.Kind() == reflect.Pointer && !v.IsNil() {
			updates = append(updates, writeBack{arg, v.Elem(), h})
		}
	}
	if err := validateNativeArgs(name, in); err != nil {
		return b.undefined, err
	}
	var pin runtime.Pinner
	// Music codecs can retain the original compressed input until unload.
	// Transfer the pin to the handle after a successful call.
	if name == "LoadMusicStreamFromMemory" {
		pin.Pin(in[1].Index(0).Addr().Interface())
		defer pin.Unpin()
	}
	if name == "SetAutomationEventList" || name == "SetRenderBatchActive" {
		return b.undefined, b.setActive(name, owner, in[0])
	}
	if name == "CloseAudioDevice" {
		b.detachAudio(nil)
		b.releaseMemoryMusic()
	}
	if free != nil {
		if err := b.beforeUnload(free); err != nil {
			return b.undefined, err
		}
	}
	out := fn.Call(in)
	switch name {
	case "InitAudioDevice":
		b.audioDevice = rl.IsAudioDeviceReady()
	case "CloseAudioDevice":
		b.audioDevice = false
	}
	if free != nil {
		b.release(free)
	} else {
		for _, update := range updates {
			if err := b.writeBack(update); err != nil {
				return b.undefined, err
			}
		}
	}
	switch len(out) {
	case 0:
		return b.undefined, nil
	case 1:
		if name == "LoadModelFromMesh" && owner != nil {
			// The model takes ownership of native mesh allocations.
			b.release(owner)
		}
		if name == "LoadMaterials" && out[0].Len() != 0 {
			v := out[0].Interface().([]rl.Material)
			defer freeRaylibAllocation(unsafe.Pointer(unsafe.SliceData(v)))
			// Each JS material owns its own native fields; only the outer
			// storage allocated for the array is released here.
			out[0] = reflect.ValueOf(append([]rl.Material(nil), v...))
		}
		js, err := b.encode(out[0], name, nil)
		if err == nil && name == "LoadMusicStreamFromMemory" {
			h, findErr := b.find(js)
			if findErr != nil {
				return js, findErr
			}
			if h != nil {
				h.pin.Pin(in[1].Index(0).Addr().Interface())
			}
		}
		if err == nil && name == "LoadSoundAlias" {
			h, findErr := b.find(js)
			if findErr != nil {
				return js, findErr
			}
			if h != nil {
				h.dependsOn = owner
			}
		}
		return js, err
	default:
		items := make([]any, len(out))
		for i, v := range out {
			item, err := b.encode(v, name, nil)
			if err != nil {
				return b.undefined, err
			}
			items[i] = item
		}
		return b.rt.NewArray(items...)
	}
}

func (b *raylibBridge) decode(js quickjs.Value, t reflect.Type, depth int) (reflect.Value, error) {
	dst := reflect.New(t).Elem()
	if depth > 64 {
		return dst, fmt.Errorf("raylib argument nesting is too deep")
	}
	h, err := b.find(js)
	if err != nil {
		return dst, err
	}
	if h != nil && !(t.Kind() == reflect.Slice && h.value.Type() == t && !needsHandle(t.Elem())) {
		v := h.value
		switch {
		case v.Type().AssignableTo(t):
			dst.Set(v)
		case v.Kind() == reflect.Pointer && v.Elem().Type() == t:
			dst.Set(v.Elem())
		case t.Kind() == reflect.Pointer && v.CanAddr() && v.Addr().Type() == t:
			dst.Set(v.Addr())
		default:
			return dst, fmt.Errorf("expected %s, got raylib %s", t, v.Type())
		}
		// These public value fields are meant to be assigned by callers.
		if t == reflect.TypeFor[rl.Music]() || t == reflect.TypeFor[rl.Model]() || t == reflect.TypeFor[*rl.Model]() {
			field := "Looping"
			target := dst
			if t == reflect.TypeFor[*rl.Model]() {
				target = dst.Elem()
			}
			if target.Type() == reflect.TypeFor[rl.Model]() {
				field = "Transform"
			}
			prop, err := js.Get(field)
			if err != nil {
				return dst, err
			}
			v, err := b.decode(prop, target.FieldByName(field).Type(), depth+1)
			if err != nil {
				return dst, err
			}
			target.FieldByName(field).Set(v)
		}
		return dst, nil
	}
	switch t.Kind() {
	case reflect.Pointer:
		if js.IsNullish() {
			return dst, nil
		}
		if needsHandle(t.Elem()) {
			return dst, fmt.Errorf("expected a raylib %s handle", t.Elem())
		}
		if !js.IsObject() {
			return dst, fmt.Errorf("expected an object for %s", t)
		}
		item := js
		if t.Elem().Kind() != reflect.Struct {
			item, err = js.Get("value")
			if err != nil {
				return dst, err
			}
			if item.IsUndefined() {
				dst.Set(reflect.New(t.Elem()))
				return dst, nil
			}
		}
		v, err := b.decode(item, t.Elem(), depth+1)
		if err == nil {
			dst.Set(v.Addr())
		}
		return dst, err
	case reflect.Struct:
		if needsHandle(t) {
			return dst, fmt.Errorf("expected a raylib %s handle", t)
		}
		if !js.IsObject() {
			return dst, fmt.Errorf("expected an object for %s", t)
		}
		for i := range t.NumField() {
			field := t.Field(i)
			property, err := js.Get(field.Name)
			if err != nil {
				return dst, err
			}
			if property.IsUndefined() {
				continue
			}
			v, err := b.decode(property, field.Type, depth+1)
			if err != nil {
				return dst, fmt.Errorf("%s: %w", field.Name, err)
			}
			dst.Field(i).Set(v)
		}
		return dst, nil
	case reflect.Slice, reflect.Array:
		if js.IsNullish() && t.Kind() == reflect.Slice {
			return dst, nil
		}
		if t == reflect.TypeFor[[]byte]() {
			if data, ok := js.Bytes(); ok {
				dst.SetBytes(append([]byte(nil), data...))
				return dst, nil
			}
		}
		kind, err := b.arrayKind.Call(js)
		if err != nil {
			return dst, err
		}
		if kind.IsUndefined() {
			return dst, fmt.Errorf("expected an array or typed array for %s", t)
		}
		n := js.Len()
		if n < 0 || uint64(n)*uint64(t.Elem().Size()) > 1<<28 {
			return dst, fmt.Errorf("array is too large")
		}
		if t.Kind() == reflect.Slice {
			dst.Set(reflect.MakeSlice(t, n, n))
		} else if n != t.Len() {
			return dst, fmt.Errorf("expected %d elements, got %d", t.Len(), n)
		}
		for i := range n {
			item, err := js.Index(i)
			if err != nil {
				return dst, err
			}
			v, err := b.decode(item, t.Elem(), depth+1)
			if err != nil {
				return dst, fmt.Errorf("index %d: %w", i, err)
			}
			dst.Index(i).Set(v)
		}
		return dst, nil
	case reflect.UnsafePointer:
		if js.IsNullish() {
			return dst, nil
		}
		return dst, fmt.Errorf("expected a native pointer handle")
	case reflect.Interface:
		if t.NumMethod() != 0 {
			return dst, fmt.Errorf("expected a native %s", t)
		}
		return dst, js.Decode(dst.Addr().Interface())
	case reflect.Bool:
		if js.Kind() != quickjs.KindBool {
			return dst, fmt.Errorf("expected a boolean")
		}
	case reflect.String:
		if !js.IsString() {
			return dst, fmt.Errorf("expected a string")
		}
	case reflect.Int, reflect.Int8, reflect.Int16, reflect.Int32, reflect.Int64:
		if js.Kind() != quickjs.KindNumber {
			return dst, fmt.Errorf("expected an integer in the %s range", t)
		}
		n := js.Float()
		limit := math.Ldexp(1, t.Bits()-1)
		if math.Trunc(n) != n || n < -limit || n >= limit {
			return dst, fmt.Errorf("expected an integer in the %s range", t)
		}
	case reflect.Uint, reflect.Uint8, reflect.Uint16, reflect.Uint32, reflect.Uint64:
		if js.Kind() != quickjs.KindNumber {
			return dst, fmt.Errorf("expected an integer in the %s range", t)
		}
		n := js.Float()
		if math.Trunc(n) != n || n < 0 || n >= math.Ldexp(1, t.Bits()) {
			return dst, fmt.Errorf("expected an integer in the %s range", t)
		}
	case reflect.Float32, reflect.Float64:
		if js.Kind() != quickjs.KindNumber {
			return dst, fmt.Errorf("expected a number")
		}
	}
	return dst, js.Decode(dst.Addr().Interface())
}

func (b *raylibBridge) writeBack(update writeBack) error {
	if update.value.Kind() == reflect.Struct {
		return b.writeStruct(update.js, update.value, update.native)
	}
	v, err := b.encode(update.value, "", nil)
	if err != nil {
		return err
	}
	return update.js.Set("value", v)
}

func (b *raylibBridge) writeSlice(js quickjs.Value, values reflect.Value) error {
	for i := range values.Len() {
		v, err := b.encode(values.Index(i), "", nil)
		if err != nil {
			return err
		}
		if err := js.Set(strconv.Itoa(i), v); err != nil {
			return err
		}
	}
	return nil
}
