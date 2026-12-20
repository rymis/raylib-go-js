# JavaScript API cheatsheet

The names and signatures below describe this interpreter’s globals, based on the pinned raylib-go v0.63.0 package. No imports are needed. The TypeScript declarations are for reference; run plain JavaScript with `go run . path/to/script.js`.

| API | Reference |
| --- | --- |
| Windows, input, cameras, drawing modes, and shaders | [Core](raylib_core.md) |
| 2D shapes, splines, and collisions | [Shapes](raylib_shapes.md) |
| Images, textures, and render targets | [Images and textures](raylib_textures.md) |
| Fonts, text drawing, and glyphs | [Text and fonts](raylib_text.md) |
| 3D drawing, meshes, materials, and animation | [Models](raylib_models.md) |
| Sounds, music, and audio streams | [Audio](raylib_audio.md) |
| Vectors, matrices, and quaternions | [Raymath](raylib_raymath.md) |
| Low-level graphics | [rlgl](raylib_rlgl.md) |
| Struct fields, native handles, and buffer types | [Data types](raylib_structs.md) |
| Flags, keys, and modes | [Numeric constants](raylib_constants.md) |
| Named RGBA colors | [Palette colors](raylib_colors.md) |

```javascript
InitWindow(800, 450, "Hello raylib");
SetTargetFPS(60);
try {
    while (!WindowShouldClose()) {
        BeginDrawing();
        ClearBackground(RayWhite);
        DrawText("Hello from JavaScript", 20, 20, 24, DarkGray);
        EndDrawing();
    }
} finally {
    CloseWindow();
}
```

Some native graphics and window features are backend-dependent; see the [examples](../examples/README.md) for runnable scripts.

Descriptions are adapted from the [raylib cheatsheet](https://www.raylib.com/cheatsheet/cheatsheet.html) and [raylib-go](https://github.com/gen2brain/raylib-go) ([license](../examples/LICENSE.raylib-go)).
