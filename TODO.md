# Upstream examples blocked by the current bindings

These are paths under `examples-orig/`. The matching JavaScript examples are omitted rather than shipping scripts that fail at runtime.

| Examples | What is missing |
| --- | --- |
| `audio/mixed_processor` | The UI changes the distortion exponent while the audio thread updates a live volume graph. Isolated JS audio callbacks cannot exchange that state with the main script. |
| `core/storage_values` | Needs arbitrary binary file reads **and writes**. The JS filesystem is read-only and the raylib-go binding does not expose `LoadFileData`/`SaveFileData`. |
| `gui/button`, `gui/controls_test_suite`, `gui/icons`, `gui/portable_window`, `gui/scroll_panel` | These demonstrate the separate raygui package, including its controls, styles, and icons. |
| `models/animation`, `models/bone_socket`, `models/iqm_loading`, `models/m3d_loading` | Need native model materials and/or access to evaluated bones, skeletons, and animation frame poses. The bridge exposes neither the underlying pointer arrays nor the Go accessors. |
| `models/mesh_generation` | Its custom triangle constructs a native mesh from vertex, normal, and UV buffers. `UploadMesh` requires an existing native mesh handle. |
| `models/mesh_picking`, `models/obj_loading` | Need access to individual meshes and materials inside loaded models for picking and material changes. |
| `models/skybox` | Needs to assign a cubemap and a custom shader to the loaded model's native material. |
| `others/asset` | Needs `Asset.ReadFile` and a way to expose an embedded asset filesystem to JS. |
| `others/android/example`, `others/ios/example`, `others/wasm/example` | These are host integrations, not desktop scripts. They require mobile entry points or a browser/WASM build of the JS host. |
| `physics/box2d`, `physics/chipmunk`, `physics/physac/{demo,friction,movement,restitution,shatter}` | Depend on Box2D Lite, Chipmunk, or physac, none of which is part of the raylib bindings. |
| `shaders/{basic_lighting,cel_shading,fog_rendering,mesh_instancing,model_shader,pbr,texture_tiling,vertex_displacement}` | Need to assign shaders to native materials or inspect/edit model materials, material maps, and shader location slots. `BeginShaderMode` does not replace a mesh material's shader. |
| `text/font_sdf` | Needs a way to construct a native `Font` from SDF glyphs, atlas rectangles, and a texture. `GenImageFontAtlas` alone doesn't create a usable `Font` handle. |
| `textures/textures_gif_player` | Needs access to each frame's pixel bytes from `LoadImageAnim`, or a binding that uploads a chosen frame. The image's native data pointer is intentionally hidden. |
