RayLib-Go-JS
============

JavaScript interpreter with raylib bindings written in Go using go-quickjs and raylib-go.

```sh
go run . examples/minimal/main.js
```

The demo needs a graphical display. No JavaScript import is needed: functions,
constants, and palette colors use their raylib-go names as globals, including
the `rlgl` and raymath functions. Use
`go doc -all github.com/gen2brain/raylib-go/raylib` to look up the API. This
binds package-level exports, not Go receiver methods.

See [examples](examples/README.md) for running the JavaScript ports and
[TODO.md](TODO.md) for upstream examples blocked by the current bindings.

### JavaScript argument conventions

- Value structs use Go field names, e.g. `{X: 10, Y: 20}` or `NewVector2(10, 20)`.
  Multiple Go results become a JS array. Pointer arguments that update a value
  struct write back to the object you pass. For scalar outputs, pass `{}` and
  read `.value` afterwards.
- Use the original JS objects for native resources and the original arrays for
  `UnloadImageColors`, `UnloadImagePalette`, `UnloadWaveSamples`, `UnloadFontData`,
  and `UnloadModelAnimations`. Copies made with spread or JSON do not carry
  native ownership. Native pointer fields are not exposed as numeric addresses.
- Buffers accept typed arrays; byte output buffers accept `Uint8Array` or a
  plain byte array. `NewImageFromImage` takes `{Width, Height, Pixels}` with RGBA
  bytes. `GenImageFontAtlas` fills the rectangles array passed as its second
  argument. `NewAssetFromFS` takes a directory path in place of a Go `fs.FS`.
- Vertex buffers accept typed arrays or arrays of vertex objects. For interleaved
  vertices, fields use the order of the first object's keys; numbers and plain
  vectors are packed as `float32`, and typed-array fields preserve their type.
  Use the same layout for `LoadVertexBuffer` and `SetVertexAttributes`.
- Audio callbacks run in an isolated runtime. Pass a self-contained synchronous
  function that mutates its `Float32Array` argument in place; closures over the
  script, raylib globals, and stdlib APIs aren't available there. Only one
  stream source callback can be installed at a time; it requires a 32-bit
  float stream. Stream processors and mixed processors detach using the same JS
  function object passed when attaching.

The interpreter is for trusted scripts. Native raylib file operations aren't
restricted by the QuickJS stdlib's read-only `/srv/data` filesystem.

### Development

Regenerate the binding table with `go generate .`; check that it matches the
pinned version with `go run ./internal/genraylib -check`. Run `go test ./...`
for headless checks. Set `RAYLIB_TEST_WINDOW=1` or `RAYLIB_TEST_AUDIO=1` to also
exercise native graphics or audio on a machine with the corresponding device.
