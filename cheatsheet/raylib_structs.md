# Data types

[Cheatsheet index](README.md)

These are TypeScript descriptions of JavaScript values, not constructors. Field names are case-sensitive and use the Go spelling (`X`, `Width`, `ID`, and so on).

Plain value structs such as `Vector2`, `Color`, and `Rectangle` can be written as object literals. Functions with value-struct output parameters write fields into the object you pass. Pass `{}` for a `NumberOut` and read `.value` afterward.

Types marked `RaylibHandle` are opaque native resources with visible metadata. The symbol is a documentation-only type marker. Keep and pass the original object; spreading or JSON-serializing it loses its native identity. Native pointer fields and Go receiver methods are not exposed. The read-only fields below are metadata snapshots, not a way to edit native memory.

## Common helper types

```typescript
declare const raylibHandle: unique symbol;
type RaylibHandle<Name extends string> = { readonly [raylibHandle]: Name };

/** An original return array that must be passed back to its matching unloader. */
type NativeArray<T, Source extends string> = T[] & RaylibHandle<Source>;

/** JavaScript numeric arrays or typed views; integer parameters still reject fractional values. */
type NumericInput = readonly number[] | Int8Array | Uint8Array | Uint8ClampedArray
  | Int16Array | Uint16Array | Int32Array | Uint32Array | Float32Array | Float64Array;

/** Raw byte inputs. An ArrayBuffer view supplies its underlying bytes, not its numeric elements. */
type ByteInput = readonly number[] | ArrayBuffer | ArrayBufferView;
type ByteOutput = number[] | Uint8Array | Uint8ClampedArray;
type NumberOut = { value?: number };
type FixedArray<T, N extends number> = T[] & { length: N };

type VertexField = number | NumericInput | Readonly<Record<string, number>>;
type Vertex = NumericInput | Readonly<Record<string, VertexField>>;
type VertexInput = NumericInput | ArrayBuffer | ArrayBufferView | readonly Vertex[];

/** Runs in an isolated runtime; edit the sample buffer in place. */
type AudioCallback = (samples: Float32Array, frames: number) => void;
type TraceLogCallbackFun = (level: TraceLogLevel, message: string) => void;

/** RGBA channels are integers from 0 to 255. */
interface Color {
  R: number;
  G: number;
  B: number;
  A: number;
}
```

## Coordinates and geometry

```typescript
/** Vector2 type */
interface Vector2 {
  X: number;
  Y: number;
}

/** Vector3 type */
interface Vector3 {
  X: number;
  Y: number;
  Z: number;
}

/** Vector4 type */
interface Vector4 {
  X: number;
  Y: number;
  Z: number;
  W: number;
}

/** Matrix type (OpenGL style 4x4 - right handed, column major) */
interface Matrix {
  M0: number;
  M4: number;
  M8: number;
  M12: number;
  M1: number;
  M5: number;
  M9: number;
  M13: number;
  M2: number;
  M6: number;
  M10: number;
  M14: number;
  M3: number;
  M7: number;
  M11: number;
  M15: number;
}

/** Rectangle type */
interface Rectangle {
  X: number;
  Y: number;
  Width: number;
  Height: number;
}

/** Camera3D type, defines a camera position/orientation in 3d space */
interface Camera3D {
  /** Camera position */
  Position: Vector3;
  /** Camera target it looks-at */
  Target: Vector3;
  /** Camera up vector (rotation over its axis) */
  Up: Vector3;
  /**
   * Camera field-of-view aperture in Y (degrees) in perspective, used as near plane height in world
   * units in orthographic
   */
  Fovy: number;
  /** Camera type, controlling projection type, either CameraPerspective or CameraOrthographic. */
  Projection: CameraProjection;
}

/** Camera2D type, defines position/orientation in 2d space */
interface Camera2D {
  /** Camera offset (screen space offset from window origin) */
  Offset: Vector2;
  /** Camera target (world space target point that is mapped to screen space offset) */
  Target: Vector2;
  /** Camera rotation in degrees (pivots around target) */
  Rotation: number;
  /** Camera zoom (scaling around target), must not be set to 0, set to 1.0f for no scale */
  Zoom: number;
}

/** Transform type */
interface Transform {
  Translation: Vector3;
  Rotation: Vector4;
  Scale: Vector3;
}

/** Ray type (useful for raycast) */
interface Ray {
  /** Ray position (origin) */
  Position: Vector3;
  /** Ray direction */
  Direction: Vector3;
}

/** RayCollision type - ray hit information */
interface RayCollision {
  Hit: boolean;
  Distance: number;
  Point: Vector3;
  Normal: Vector3;
}

/** BoundingBox type */
interface BoundingBox {
  /** Minimum vertex box-corner */
  Min: Vector3;
  /** Maximum vertex box-corner */
  Max: Vector3;
}

/** VrDeviceInfo, Head-Mounted-Display device parameters */
interface VrDeviceInfo {
  HResolution: number;
  VResolution: number;
  HScreenSize: number;
  VScreenSize: number;
  EyeToScreenDistance: number;
  LensSeparationDistance: number;
  InterpupillaryDistance: number;
  LensDistortionValues: FixedArray<number, 4>;
  ChromaAbCorrection: FixedArray<number, 4>;
}

/** VrStereoConfig, VR stereo rendering configuration for simulator */
interface VrStereoConfig {
  Projection: FixedArray<Matrix, 2>;
  ViewOffset: FixedArray<Matrix, 2>;
  LeftLensCenter: FixedArray<number, 2>;
  RightLensCenter: FixedArray<number, 2>;
  LeftScreenCenter: FixedArray<number, 2>;
  RightScreenCenter: FixedArray<number, 2>;
  Scale: FixedArray<number, 2>;
  ScaleIn: FixedArray<number, 2>;
}

/** Mat2 type (used for polygon shape rotation matrix) */
interface Mat2 {
  M00: number;
  M01: number;
  M10: number;
  M11: number;
}

/** RectangleInt32 type */
interface RectangleInt32 {
  X: number;
  Y: number;
  Width: number;
  Height: number;
}
```

## Images, textures, and fonts

```typescript
/** Native CPU image; `Format` describes how its pixels are stored. */
interface Image extends RaylibHandle<"Image"> {
  /** Image base width */
  readonly Width: number;
  /** Image base height */
  readonly Height: number;
  /** Mipmap levels, 1 by default */
  readonly Mipmaps: number;
  /** Data format (PixelFormat) */
  readonly Format: PixelFormat;
}

/** Native GPU texture; `Format` describes its pixel format. */
interface Texture2D extends RaylibHandle<"Texture2D"> {
  /** OpenGL texture id */
  readonly ID: number;
  /** Texture base width */
  readonly Width: number;
  /** Texture base height */
  readonly Height: number;
  /** Mipmap levels, 1 by default */
  readonly Mipmaps: number;
  /** Data format (PixelFormat) */
  readonly Format: PixelFormat;
}

/** RenderTexture2D type, for texture rendering */
interface RenderTexture2D extends RaylibHandle<"RenderTexture2D"> {
  /** Render texture (fbo) id */
  readonly ID: number;
  /** Color buffer attachment texture */
  readonly Texture: Texture2D;
  /** Depth buffer attachment texture */
  readonly Depth: Texture2D;
}

/** NPatchInfo type, n-patch layout info */
interface NPatchInfo {
  Source: Rectangle;
  Left: number;
  Top: number;
  Right: number;
  Bottom: number;
  Layout: NPatchLayout;
}

/** Font character info */
interface GlyphInfo extends RaylibHandle<"GlyphInfo"> {
  /** Character value (Unicode) */
  readonly Value: number;
  /** Character offset X when drawing */
  readonly OffsetX: number;
  /** Character offset Y when drawing */
  readonly OffsetY: number;
  /** Character advance position X */
  readonly AdvanceX: number;
  /** Character image data */
  readonly Image: Image;
}

/** Font type, includes texture and charSet array data */
interface Font extends RaylibHandle<"Font"> {
  /** Base size (default chars height) */
  readonly BaseSize: number;
  /** Number of characters */
  readonly CharsCount: number;
  /** Padding around the chars */
  readonly CharsPadding: number;
  /** Characters texture atlas */
  readonly Texture: Texture2D;
}
```

## Models, shaders, and materials

```typescript
/** Vertex data definning a mesh */
interface Mesh extends RaylibHandle<"Mesh"> {
  /** Number of vertices stored in arrays */
  readonly VertexCount: number;
  /** Number of triangles stored (indexed or not) */
  readonly TriangleCount: number;
  /** Number of bones (MAX: 256 bones) */
  readonly BoneCount: number;
  /** OpenGL Vertex Array Object id */
  readonly VaoID: number;
}

/** Shader type (generic shader) */
interface Shader extends RaylibHandle<"Shader"> {
  /** Shader program id */
  readonly ID: number;
}

/** MaterialMap type */
interface MaterialMap extends RaylibHandle<"MaterialMap"> {
  /** Texture */
  readonly Texture: Texture2D;
  /** Color */
  readonly Color: Color;
  /** Value */
  readonly Value: number;
}

/** Material type */
interface Material extends RaylibHandle<"Material"> {
  /** Shader */
  readonly Shader: Shader;
  /** Generic parameters (if required) */
  readonly Params: FixedArray<number, 4>;
}

/** BoneInfo type */
interface BoneInfo {
  Name: FixedArray<number, 32>;
  Parent: number;
}

/** ModelSkeleton, animation bones hierarchy */
interface ModelSkeleton extends RaylibHandle<"ModelSkeleton"> {
  /** Number of bones */
  readonly BoneCount: number;
}

/** Model is struct of model, meshes, materials and animation data */
interface Model extends RaylibHandle<"Model"> {
  /** Local transform matrix */
  Transform: Matrix;
  /** Number of meshes */
  readonly MeshCount: number;
  /** Number of materials */
  readonly MaterialCount: number;
  /** Skeleton for animation */
  readonly Skeleton: ModelSkeleton;
}

/** ModelAnimation, contains a full animation sequence */
interface ModelAnimation extends RaylibHandle<"ModelAnimation"> {
  /** Animation name */
  readonly Name: FixedArray<number, 32>;
  /** Number of bones (per pose) */
  readonly BoneCount: number;
  /** Number of animation key frames */
  readonly KeyframeCount: number;
}
```

## Audio resources

```typescript
/** Wave type, defines audio wave data */
interface Wave extends RaylibHandle<"Wave"> {
  /** Number of samples */
  readonly FrameCount: number;
  /** Frequency (samples per second) */
  readonly SampleRate: number;
  /** Bit depth (bits per sample): 8, 16, 32 (24 not supported) */
  readonly SampleSize: number;
  /** Number of channels (1-mono, 2-stereo) */
  readonly Channels: number;
}

/** AudioStream type NOTE: Useful to create custom audio streams not bound to a specific file */
interface AudioStream extends RaylibHandle<"AudioStream"> {
  /** Frequency (samples per second) */
  readonly SampleRate: number;
  /** Bit depth (bits per sample): 8, 16, 32 (24 not supported) */
  readonly SampleSize: number;
  /** Number of channels (1-mono, 2-stereo) */
  readonly Channels: number;
}

/** Sound source type */
interface Sound extends RaylibHandle<"Sound"> {
  readonly Stream: AudioStream;
  readonly FrameCount: number;
}

/**
 * Music type (file streaming from memory) NOTE: Anything longer than ~10 seconds should be streamed
 */
interface Music extends RaylibHandle<"Music"> {
  readonly Stream: AudioStream;
  readonly FrameCount: number;
  Looping: boolean;
  readonly CtxType: number;
}

interface AudioBuffer extends RaylibHandle<"AudioBuffer"> {
  readonly Converter: RaylibHandle<"AudioConverter">;
  readonly Volume: number;
  readonly Pitch: number;
  readonly Pan: number;
  readonly Playing: boolean;
  readonly Paused: boolean;
  readonly Looping: boolean;
  readonly Usage: number;
  readonly IsSubBufferProcessed: FixedArray<boolean, 2>;
  readonly SizeInFrames: number;
  readonly FrameCursorPos: number;
  readonly FramesProcessed: number;
}

interface AudioProcessor extends RaylibHandle<"AudioProcessor"> {}
```

## Rendering and automation resources

```typescript
/** Automation event */
interface AutomationEvent {
  Frame: number;
  Type: number;
  Params: FixedArray<number, 4>;
}

/** Automation event list */
interface AutomationEventList extends RaylibHandle<"AutomationEventList"> {
  readonly Capacity: number;
  readonly Count: number;
}

/** Asset implements fs.FS interfaces */
interface Asset extends RaylibHandle<"Asset"> {}

/**
 * Draw call type NOTE: Only texture changes register a new draw, other state-change-related elements
 * are not used at this moment (vaoId, shaderId, matrices), raylib forces a batch draw call if any of
 * those state-change happens (this is done in core module)
 */
interface DrawCall {
  Mode: number;
  VertexCount: number;
  VertexAlignment: number;
  TextureId: number;
}

/** RenderBatch type */
interface RenderBatch extends RaylibHandle<"RenderBatch"> {
  readonly BufferCount: number;
  readonly CurrentBuffer: number;
  readonly DrawCounter: number;
  readonly CurrentDepth: number;
}

/**
 * VertexAttributesConfig is used by [SetVertexAttributes] to specify VAO bindings for a slice of
 * structs or arrays.
 */
interface VertexAttributesConfig {
  Field: string;
  Attribute: number;
  Normalized: boolean;
}

/** Dynamic vertex buffers (position + texcoords + colors + indices arrays) */
interface VertexBuffer extends RaylibHandle<"VertexBuffer"> {
  readonly ElementCount: number;
  readonly VaoId: number;
  readonly VboId: FixedArray<number, 5>;
}
```

## Aliases and enum types

Enum values and flags are [numeric globals](raylib_constants.md).

```typescript
type Texture = Texture2D;
type RenderTexture = RenderTexture2D;
type BlendMode = number;
type Camera = Camera3D;
type CameraMode = number;
type CameraProjection = number;
type FramebufferAttachTextureType = number;
type FramebufferAttachType = number;
type Gestures = number;
type GlVersion = number;
type MouseButton = number;
type MouseCursor = number;
type NPatchLayout = number;
type PixelFormat = number;
type Quaternion = Vector4;
type ShaderAttributeDataType = number;
type ShaderUniformDataType = number;
type TextureFilterMode = number;
type TextureWrapMode = number;
type TraceLogLevel = number;
```

`Texture` and `RenderTexture` are shorthand type names for the corresponding Go `*2D` types. There is no `FilePathList` handle in JavaScript: `LoadDroppedFiles` returns strings. The Go-only `AssetFile` and native `ModelAnimPose` pointer are not exposed.
