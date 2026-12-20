# JavaScript examples

Run an example from the repository root, for example:

```sh
go run . examples/core/2d_camera/main.js
go run . examples/shaders/mandelbrot_set/main.js
go run . examples/pong/pong.js
```

The ports follow the [raylib-go examples](https://github.com/gen2brain/raylib-go/tree/master/examples) directory layout. They use global raylib functions, and assets load relative to the script. The JavaScript examples don't need the `examples-orig` copy. Most examples require a graphical display, and audio demos also require an audio device.

`go test ./...` checks that QuickJS can parse every example. See [TODO.md](../TODO.md) for binding gaps and examples not yet ported.
