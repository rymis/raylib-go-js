# Numeric constants

[Cheatsheet index](README.md)

These are global numbers. Combine flags with `|`, for example `FlagWindowResizable | FlagVsyncHint`. Palette objects are listed [separately](raylib_colors.md).

## Cameras

```typescript
declare const CameraCustom: 0;
declare const CameraFirstPerson: 3;
declare const CameraFree: 1;
declare const CameraOrbital: 2;
declare const CameraOrthographic: 1;
declare const CameraPerspective: 0;
declare const CameraThirdPerson: 4;
```

## Font generation

```typescript
declare const FontBitmap: 1; // Bitmap font generation, no anti-aliasing
declare const FontDefault: 0; // Default font generation, anti-aliased
declare const FontSdf: 2; // SDF font generation, requires external shader
```

## Gestures

```typescript
declare const GestureDoubletap: 2;
declare const GestureDrag: 8;
declare const GestureHold: 4;
declare const GestureNone: 0;
declare const GesturePinchIn: 256;
declare const GesturePinchOut: 512;
declare const GestureSwipeDown: 128;
declare const GestureSwipeLeft: 32;
declare const GestureSwipeRight: 16;
declare const GestureSwipeUp: 64;
declare const GestureTap: 1;
```

## Images and textures

```typescript
declare const CompressedAstc4x4Rgba: 23; // 8 bpp
declare const CompressedAstc8x8Rgba: 24; // 2 bpp
declare const CompressedDxt1Rgb: 14; // 4 bpp (no alpha)
declare const CompressedDxt1Rgba: 15; // 4 bpp (1 bit alpha)
declare const CompressedDxt3Rgba: 16; // 8 bpp
declare const CompressedDxt5Rgba: 17; // 8 bpp
declare const CompressedEtc1Rgb: 18; // 4 bpp
declare const CompressedEtc2EacRgba: 20; // 8 bpp
declare const CompressedEtc2Rgb: 19; // 4 bpp
declare const CompressedPvrtRgb: 21; // 4 bpp
declare const CompressedPvrtRgba: 22; // 4 bpp
declare const CubemapLayoutAutoDetect: 0; // Automatically detect layout type
declare const CubemapLayoutCrossFourByThree: 4; // Layout is defined by a 4x3 cross with cubemap faces
declare const CubemapLayoutCrossThreeByFour: 3; // Layout is defined by a 3x4 cross with cubemap faces
declare const CubemapLayoutLineHorizontal: 2; // Layout is defined by a horizontal line with faces
declare const CubemapLayoutLineVertical: 1; // Layout is defined by a vertical line with faces
declare const FilterAnisotropic16x: 5; // Anisotropic filtering 16x
declare const FilterAnisotropic4x: 3; // Anisotropic filtering 4x
declare const FilterAnisotropic8x: 4; // Anisotropic filtering 8x
declare const FilterBilinear: 1; // Linear filtering
declare const FilterPoint: 0; // No filter, pixel approximation
declare const FilterTrilinear: 2; // Trilinear filtering (linear with mipmaps)
declare const NPatchNinePatch: 0; // Npatch layout: 3x3 tiles
declare const NPatchThreePatchHorizontal: 2; // Npatch layout: 3x1 tiles
declare const NPatchThreePatchVertical: 1; // Npatch layout: 1x3 tiles
declare const TextureFilterAnisotropic: 12288; // Anisotropic filter (custom identifier)
declare const TextureFilterLinear: 9729; // GL_LINEAR
declare const TextureFilterLinearMipNearest: 9985; // GL_LINEAR_MIPMAP_NEAREST
declare const TextureFilterMipLinear: 9987; // GL_LINEAR_MIPMAP_LINEAR
declare const TextureFilterMipNearest: 9984; // GL_NEAREST_MIPMAP_NEAREST
declare const TextureFilterNearest: 9728; // GL_NEAREST
declare const TextureFilterNearestMipLinear: 9986; // GL_NEAREST_MIPMAP_LINEAR
declare const TextureWrapClamp: 33071; // GL_CLAMP_TO_EDGE
declare const TextureWrapMirrorClamp: 34626; // GL_MIRROR_CLAMP_EXT
declare const TextureWrapMirrorRepeat: 33648; // GL_MIRRORED_REPEAT
declare const TextureWrapRepeat: 10497; // GL_REPEAT
declare const TextureWrapS: 10242; // Texture parameters (equivalent to OpenGL defines)
declare const TextureWrapT: 10243; // GL_TEXTURE_WRAP_T
declare const UncompressedGrayAlpha: 2; // 8*2 bpp (2 channels)
declare const UncompressedGrayscale: 1; // 8 bit per pixel (no alpha)
declare const UncompressedR16: 11; // 16 bpp (1 channel - half float)
declare const UncompressedR16g16b16: 12; // 16*3 bpp (3 channels - half float)
declare const UncompressedR16g16b16a16: 13; // 16*4 bpp (4 channels - half float)
declare const UncompressedR32: 8; // 32 bpp (1 channel - float)
declare const UncompressedR32g32b32: 9; // 32*3 bpp (3 channels - float)
declare const UncompressedR32g32b32a32: 10; // 32*4 bpp (4 channels - float)
declare const UncompressedR4g4b4a4: 6; // 16 bpp (4 bit alpha)
declare const UncompressedR5g5b5a1: 5; // 16 bpp (1 bit alpha)
declare const UncompressedR5g6b5: 3; // 16 bpp
declare const UncompressedR8g8b8: 4; // 24 bpp
declare const UncompressedR8g8b8a8: 7; // 32 bpp
declare const WrapClamp: 1;
declare const WrapMirrorClamp: 3;
declare const WrapMirrorRepeat: 2;
declare const WrapRepeat: 0;
```

## Keyboard keys

```typescript
declare const KeyA: 65;
declare const KeyApostrophe: 39; // Keyboard Alpha Numeric Keys
declare const KeyB: 66;
declare const KeyBack: 4; // Android keys
declare const KeyBackSlash: 92;
declare const KeyBackspace: 259;
declare const KeyC: 67;
declare const KeyCapsLock: 280;
declare const KeyComma: 44;
declare const KeyD: 68;
declare const KeyDelete: 261;
declare const KeyDown: 264;
declare const KeyE: 69;
declare const KeyEight: 56;
declare const KeyEnd: 269;
declare const KeyEnter: 257;
declare const KeyEqual: 61;
declare const KeyEscape: 256;
declare const KeyF: 70;
declare const KeyF1: 290;
declare const KeyF10: 299;
declare const KeyF11: 300;
declare const KeyF12: 301;
declare const KeyF2: 291;
declare const KeyF3: 292;
declare const KeyF4: 293;
declare const KeyF5: 294;
declare const KeyF6: 295;
declare const KeyF7: 296;
declare const KeyF8: 297;
declare const KeyF9: 298;
declare const KeyFive: 53;
declare const KeyFour: 52;
declare const KeyG: 71;
declare const KeyGrave: 96;
declare const KeyH: 72;
declare const KeyHome: 268;
declare const KeyI: 73;
declare const KeyInsert: 260;
declare const KeyJ: 74;
declare const KeyK: 75;
declare const KeyKbMenu: 348;
declare const KeyKp0: 320; // Keyboard Number Pad Keys
declare const KeyKp1: 321;
declare const KeyKp2: 322;
declare const KeyKp3: 323;
declare const KeyKp4: 324;
declare const KeyKp5: 325;
declare const KeyKp6: 326;
declare const KeyKp7: 327;
declare const KeyKp8: 328;
declare const KeyKp9: 329;
declare const KeyKpAdd: 334;
declare const KeyKpDecimal: 330;
declare const KeyKpDivide: 331;
declare const KeyKpEnter: 335;
declare const KeyKpEqual: 336;
declare const KeyKpMultiply: 332;
declare const KeyKpSubtract: 333;
declare const KeyL: 76;
declare const KeyLeft: 263;
declare const KeyLeftAlt: 342;
declare const KeyLeftBracket: 91;
declare const KeyLeftControl: 341;
declare const KeyLeftShift: 340;
declare const KeyLeftSuper: 343;
declare const KeyM: 77;
declare const KeyMenu: 5;
declare const KeyMinus: 45;
declare const KeyN: 78;
declare const KeyNine: 57;
declare const KeyNull: 0; // KeyNull is used for no key pressed
declare const KeyNumLock: 282;
declare const KeyO: 79;
declare const KeyOne: 49;
declare const KeyP: 80;
declare const KeyPageDown: 267;
declare const KeyPageUp: 266;
declare const KeyPause: 284;
declare const KeyPeriod: 46;
declare const KeyPrintScreen: 283;
declare const KeyQ: 81;
declare const KeyR: 82;
declare const KeyRight: 262;
declare const KeyRightAlt: 346;
declare const KeyRightBracket: 93;
declare const KeyRightControl: 345;
declare const KeyRightShift: 344;
declare const KeyRightSuper: 347;
declare const KeyS: 83;
declare const KeyScrollLock: 281;
declare const KeySemicolon: 59;
declare const KeySeven: 55;
declare const KeySix: 54;
declare const KeySlash: 47;
declare const KeySpace: 32; // Keyboard Function Keys
declare const KeyT: 84;
declare const KeyTab: 258;
declare const KeyThree: 51;
declare const KeyTwo: 50;
declare const KeyU: 85;
declare const KeyUp: 265;
declare const KeyV: 86;
declare const KeyVolumeDown: 25;
declare const KeyVolumeUp: 24;
declare const KeyW: 87;
declare const KeyX: 88;
declare const KeyY: 89;
declare const KeyZ: 90;
declare const KeyZero: 48;
```

## Log levels

```typescript
declare const LogAll: 0; // Display all logs
declare const LogDebug: 2; // Debug logging, used for internal debugging, it should be disabled on release builds
declare const LogError: 5; // Error logging, used on unrecoverable failures
declare const LogFatal: 6; // Fatal logging, used to abort program: exit(EXIT_FAILURE)
declare const LogInfo: 3; // Info logging, used for program execution info
declare const LogNone: 7; // Disable logging
declare const LogTrace: 1; // Trace logging, intended for internal use only
declare const LogWarning: 4; // Warning logging, used on recoverable failures
```

## Math

```typescript
declare const Deg2rad: 0.017453292;
declare const Pi: 3.1415927;
declare const Rad2deg: 57.295776;
```

## Mouse and gamepad input

```typescript
declare const GamepadAxisLeftTrigger: 4; // Gamepad back trigger left, pressure level: [1..-1]
declare const GamepadAxisLeftX: 0; // Gamepad left stick X axis
declare const GamepadAxisLeftY: 1; // Gamepad left stick Y axis
declare const GamepadAxisRightTrigger: 5; // Gamepad back trigger right, pressure level: [1..-1]
declare const GamepadAxisRightX: 2; // Gamepad right stick X axis
declare const GamepadAxisRightY: 3; // Gamepad right stick Y axis
declare const GamepadButtonLeftFaceDown: 3; // Gamepad left DPAD down button
declare const GamepadButtonLeftFaceLeft: 4; // Gamepad left DPAD left button
declare const GamepadButtonLeftFaceRight: 2; // Gamepad left DPAD right button
declare const GamepadButtonLeftFaceUp: 1; // Gamepad left DPAD up button
declare const GamepadButtonLeftThumb: 16; // Gamepad joystick pressed button left
declare const GamepadButtonLeftTrigger1: 9; // Gamepad top/back trigger left (first), it could be a trailing button
declare const GamepadButtonLeftTrigger2: 10; // Gamepad top/back trigger left (second), it could be a trailing button
declare const GamepadButtonMiddle: 14; // Gamepad center buttons, middle one (i.e. PS3: PS, Xbox: XBOX)
declare const GamepadButtonMiddleLeft: 13; // Gamepad center buttons, left one (i.e. PS3: Select)
declare const GamepadButtonMiddleRight: 15; // Gamepad center buttons, right one (i.e. PS3: Start)
declare const GamepadButtonRightFaceDown: 7; // Gamepad right button down (i.e. PS3: Cross, Xbox: A)
declare const GamepadButtonRightFaceLeft: 8; // Gamepad right button left (i.e. PS3: Square, Xbox: X)
declare const GamepadButtonRightFaceRight: 6; // Gamepad right button right (i.e. PS3: Circle, Xbox: B)
declare const GamepadButtonRightFaceUp: 5; // Gamepad right button up (i.e. PS3: Triangle, Xbox: Y)
declare const GamepadButtonRightThumb: 17; // Gamepad joystick pressed button right
declare const GamepadButtonRightTrigger1: 11; // Gamepad top/back trigger right (first), it could be a trailing button
declare const GamepadButtonRightTrigger2: 12; // Gamepad top/back trigger right (second), it could be a trailing button
declare const GamepadButtonUnknown: 0; // Unknown button, just for error checking
declare const MouseButtonBack: 6;
declare const MouseButtonExtra: 4;
declare const MouseButtonForward: 5;
declare const MouseButtonLeft: 0;
declare const MouseButtonMiddle: 2;
declare const MouseButtonRight: 1;
declare const MouseButtonSide: 3;
declare const MouseCursorArrow: 1; // Arrow shape
declare const MouseCursorCrosshair: 3; // Cross shape
declare const MouseCursorDefault: 0; // Default pointer shape
declare const MouseCursorIBeam: 2; // Text writing cursor shape
declare const MouseCursorNotAllowed: 10; // The operation-not-allowed shape
declare const MouseCursorPointingHand: 4; // Pointing hand cursor
declare const MouseCursorResizeAll: 9; // The omni-directional resize/move cursor shape
declare const MouseCursorResizeEW: 5; // Horizontal resize/move arrow shape
declare const MouseCursorResizeNESW: 8; // The top-right to bottom-left diagonal resize/move arrow shape
declare const MouseCursorResizeNS: 6; // Vertical resize/move arrow shape
declare const MouseCursorResizeNWSE: 7; // Top-left to bottom-right diagonal resize/move arrow shape
declare const MouseLeftButton: 0;
declare const MouseMiddleButton: 2;
declare const MouseRightButton: 1;
```

## Shaders and material maps

```typescript
declare const MapAlbedo: 0;
declare const MapBrdf: 10;
declare const MapCubemap: 7;
declare const MapDiffuse: 0;
declare const MapEmission: 5;
declare const MapHeight: 6;
declare const MapIrradiance: 8;
declare const MapMetalness: 1;
declare const MapNormal: 2;
declare const MapOcclusion: 4;
declare const MapPrefilter: 9;
declare const MapRoughness: 3;
declare const MapSpecular: 1;
declare const MaxShaderLocations: 32; // Maximum number of predefined locations stored in shader struct
declare const ShaderAttribFloat: 0;
declare const ShaderAttribVec2: 1;
declare const ShaderAttribVec3: 2;
declare const ShaderAttribVec4: 3;
declare const ShaderLocColorAmbient: 14;
declare const ShaderLocColorDiffuse: 12;
declare const ShaderLocColorSpecular: 13;
declare const ShaderLocMapAlbedo: 15;
declare const ShaderLocMapBrdf: 25;
declare const ShaderLocMapCubemap: 22;
declare const ShaderLocMapDiffuse: 15;
declare const ShaderLocMapEmission: 20;
declare const ShaderLocMapHeight: 21;
declare const ShaderLocMapIrradiance: 23;
declare const ShaderLocMapMetalness: 16;
declare const ShaderLocMapNormal: 17;
declare const ShaderLocMapOcclusion: 19;
declare const ShaderLocMapPrefilter: 24;
declare const ShaderLocMapRoughness: 18;
declare const ShaderLocMapSpecular: 16;
declare const ShaderLocMatrixModel: 9;
declare const ShaderLocMatrixMvp: 6;
declare const ShaderLocMatrixNormal: 10;
declare const ShaderLocMatrixProjection: 8;
declare const ShaderLocMatrixView: 7;
declare const ShaderLocVectorView: 11;
declare const ShaderLocVertexBoneids: 26;
declare const ShaderLocVertexBonetransforms: 28;
declare const ShaderLocVertexBoneweights: 27;
declare const ShaderLocVertexColor: 5;
declare const ShaderLocVertexInstancetransform: 29;
declare const ShaderLocVertexNormal: 3;
declare const ShaderLocVertexPosition: 0;
declare const ShaderLocVertexTangent: 4;
declare const ShaderLocVertexTexcoord01: 1;
declare const ShaderLocVertexTexcoord02: 2;
declare const ShaderUniformFloat: 0; // Shader uniform type: float
declare const ShaderUniformInt: 4; // Shader uniform type: int
declare const ShaderUniformIvec2: 5; // Shader uniform type: ivec2 (2 int)
declare const ShaderUniformIvec3: 6; // Shader uniform type: ivec2 (3 int)
declare const ShaderUniformIvec4: 7; // Shader uniform type: ivec2 (4 int)
declare const ShaderUniformSampler2d: 12; // Shader uniform type: sampler2d
declare const ShaderUniformUint: 8; // Shader uniform type: unsigned int
declare const ShaderUniformUivec2: 9; // Shader uniform type: uivec2 (2 unsigned int)
declare const ShaderUniformUivec3: 10; // Shader uniform type: uivec3 (3 unsigned int)
declare const ShaderUniformUivec4: 11; // Shader uniform type: uivec4 (4 unsigned int)
declare const ShaderUniformVec2: 1; // Shader uniform type: vec2 (2 float)
declare const ShaderUniformVec3: 2; // Shader uniform type: vec3 (3 float)
declare const ShaderUniformVec4: 3; // Shader uniform type: vec4 (4 float)
```

## Window flags

```typescript
declare const FlagBorderlessWindowedMode: 32768; // Set to run program in borderless windowed mode
declare const FlagFullscreenMode: 2; // Set to run program in fullscreen
declare const FlagInterlacedHint: 65536; // Set to try enabling interlaced video format (for V3D)
declare const FlagMsaa4xHint: 32; // Set to try enabling MSAA 4X
declare const FlagVsyncHint: 64; // Set to try enabling V-Sync on GPU
declare const FlagWindowAlwaysRun: 256; // Set to allow windows running while minimized
declare const FlagWindowHidden: 128; // Set to hide window
declare const FlagWindowHighdpi: 8192; // Set to support HighDPI
declare const FlagWindowMaximized: 1024; // Set to maximize window (expanded to monitor)
declare const FlagWindowMinimized: 512; // Set to minimize window (iconify)
declare const FlagWindowMousePassthrough: 16384; // Set to support mouse passthrough, only supported when FLAG_WINDOW_UNDECORATED
declare const FlagWindowResizable: 4; // Set to allow resizable window
declare const FlagWindowTopmost: 4096; // Set to window always on top
declare const FlagWindowTransparent: 16; // Set to allow transparent window
declare const FlagWindowUndecorated: 8; // Set to disable window decoration (frame and buttons)
declare const FlagWindowUnfocused: 2048; // Set to window non focused
```

## Low-level graphics and other constants

```typescript
declare const AttachmentColorChannel0: 0;
declare const AttachmentColorChannel1: 1;
declare const AttachmentColorChannel2: 2;
declare const AttachmentColorChannel3: 3;
declare const AttachmentColorChannel4: 4;
declare const AttachmentColorChannel5: 5;
declare const AttachmentColorChannel6: 6;
declare const AttachmentColorChannel7: 7;
declare const AttachmentCubemapNegativeX: 1;
declare const AttachmentCubemapNegativeY: 3;
declare const AttachmentCubemapNegativeZ: 5;
declare const AttachmentCubemapPositiveX: 0;
declare const AttachmentCubemapPositiveY: 2;
declare const AttachmentCubemapPositiveZ: 4;
declare const AttachmentDepth: 100;
declare const AttachmentRenderbuffer: 200;
declare const AttachmentStencil: 200;
declare const AttachmentTexture2d: 100;
declare const BlendAddColors: 3; // Blend textures adding colors (alternative)
declare const BlendAdditive: 1; // Blend textures adding colors
declare const BlendAlpha: 0; // Blend textures considering alpha (default)
declare const BlendAlphaPremultiply: 5; // Blend premultiplied textures considering alpha
declare const BlendColor: 32773; // GL_BLEND_COLOR
declare const BlendCustom: 6; // Blend textures using custom src/dst factors
declare const BlendCustomSeparate: 7; // Blend textures using custom rgb/alpha separate src/dst factors
declare const BlendDstAlpha: 32970; // GL_BLEND_DST_ALPHA
declare const BlendDstRgb: 32968; // GL_BLEND_DST_RGB
declare const BlendEquation: 32777; // GL_BLEND_EQUATION
declare const BlendEquationAlpha: 34877; // GL_BLEND_EQUATION_ALPHA
declare const BlendEquationRgb: 32777; // GL_BLEND_EQUATION_RGB (Same as BLEND_EQUATION)
declare const BlendMultiplied: 2; // Blend textures multiplying colors
declare const BlendSrcAlpha: 32971; // GL_BLEND_SRC_ALPHA
declare const BlendSrcRgb: 32969; // GL_BLEND_SRC_RGB
declare const BlendSubtractColors: 4; // Blend textures subtracting colors (alternative)
declare const Byte: 5120; // GL equivalent data types
declare const ComputeShader: 37305; // GL_COMPUTE_SHADER
declare const ConstantAlpha: 32771; // GL_CONSTANT_ALPHA
declare const ConstantColor: 32769; // GL_CONSTANT_COLOR
declare const Double: 5130; // GL_DOUBLE
declare const DrawFramebuffer: 36009; // GL_DRAW_FRAMEBUFFER
declare const DstAlpha: 772; // GL_DST_ALPHA
declare const DstColor: 774; // GL_DST_COLOR
declare const DynamicCopy: 35050; // GL_DYNAMIC_COPY
declare const DynamicDraw: 35048; // GL_DYNAMIC_DRAW
declare const DynamicRead: 35049; // GL_DYNAMIC_READ
declare const Float: 5126; // GL_FLOAT
declare const FragmentShader: 35632; // GL Shader type
declare const FuncAdd: 32774; // GL blending functions/equations
declare const FuncReverseSubtract: 32779; // GL_FUNC_REVERSE_SUBTRACT
declare const FuncSubtract: 32778; // GL_FUNC_SUBTRACT
declare const HalfFloat: 5131; // GL_HALF_FLOAT
declare const Int: 5124; // GL_INT
declare const Lines: 1; // Primitive assembly draw modes
declare const Max: 32776; // GL_MAX
declare const MaxMaterialMaps: 12; // Maximum number of texture maps stored in shader struct
declare const Min: 32775; // GL_MIN
declare const Modelview: 5888; // Matrix modes (equivalent to OpenGL)
declare const One: 1; // GL_ONE
declare const OneMinusConstantAlpha: 32772; // GL_ONE_MINUS_CONSTANT_ALPHA
declare const OneMinusConstantColor: 32770; // GL_ONE_MINUS_CONSTANT_COLOR
declare const OneMinusDstAlpha: 773; // GL_ONE_MINUS_DST_ALPHA
declare const OneMinusDstColor: 775; // GL_ONE_MINUS_DST_COLOR
declare const OneMinusSrcAlpha: 771; // GL_ONE_MINUS_SRC_ALPHA
declare const OneMinusSrcColor: 769; // GL_ONE_MINUS_SRC_COLOR
declare const Opengl11: 1;
declare const Opengl21: 2;
declare const Opengl33: 3;
declare const Opengl43: 4;
declare const OpenglEs20: 5;
declare const OpenglEs30: 6;
declare const OpenglSoftware: 0;
declare const Projection: 5889; // GL_PROJECTION
declare const Quads: 7; // GL_QUADS
declare const ReadFramebuffer: 36008; // GL_READ_FRAMEBUFFER
declare const Short: 5122; // GL_SHORT
declare const SrcAlpha: 770; // GL_SRC_ALPHA
declare const SrcAlphaSaturate: 776; // GL_SRC_ALPHA_SATURATE
declare const SrcColor: 768; // GL_SRC_COLOR
declare const StaticCopy: 35046; // GL_STATIC_COPY
declare const StaticDraw: 35044; // GL_STATIC_DRAW
declare const StaticRead: 35045; // GL_STATIC_READ
declare const StreamCopy: 35042; // GL_STREAM_COPY
declare const StreamDraw: 35040; // Buffer usage hint
declare const StreamRead: 35041; // GL_STREAM_READ
declare const Texture: 5890; // GL_TEXTURE
declare const TextureMagFilter: 10240; // GL_TEXTURE_MAG_FILTER
declare const TextureMinFilter: 10241; // GL_TEXTURE_MIN_FILTER
declare const TextureMipmapBiasRatio: 16384; // Texture mipmap bias, percentage ratio (custom identifier)
declare const Triangles: 4; // GL_TRIANGLES
declare const UnsignedByte: 5121; // GL_UNSIGNED_BYTE
declare const UnsignedInt: 5125; // GL_UNSIGNED_INT
declare const UnsignedShort: 5123; // GL_UNSIGNED_SHORT
declare const VertexShader: 35633; // GL_VERTEX_SHADER
declare const Zero: 0; // GL blending factors
```
