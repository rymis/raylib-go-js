# rlgl

Low-level rendering globals from raylib-go. These names do not have a C-style `rl` prefix. A current graphics context is required for GPU operations; functionality depends on the active backend.

[Cheatsheet index](README.md) · [Data types](raylib_structs.md)

## Framebuffers

```typescript
/** Activate multiple draw color buffers */
declare function ActiveDrawBuffers(count: number): void;

/** Bind framebuffer (FBO) */
declare function BindFramebuffer(target: number, framebuffer: number): void;

/** Blit active framebuffer to main framebuffer */
declare function BlitFramebuffer(
  srcX: number,
  srcY: number,
  srcWidth: number,
  srcHeight: number,
  dstX: number,
  dstY: number,
  dstWidth: number,
  dstHeight: number,
  bufferMask: number
): void;

/** Clear used screen buffers (color and depth) */
declare function ClearScreenBuffers(): void;

/** Color mask control */
declare function ColorMask(r: boolean, g: boolean, b: boolean, a: boolean): void;

/** Copy the specified region into a writable byte buffer on the software rendering backend. */
declare function CopyFramebuffer(
  x: number,
  y: number,
  width: number,
  height: number,
  format: PixelFormat,
  pixels: ByteOutput
): void;

/** Disable render texture (fbo), return to default framebuffer */
declare function DisableFramebuffer(): void;

/** Enable render texture (fbo) */
declare function EnableFramebuffer(id: number): void;

/** Attach texture/renderbuffer to a framebuffer */
declare function FramebufferAttach(
  id: number,
  texId: number,
  attachType: number,
  texType: number,
  mipLevel: number
): void;

/** Verify framebuffer is complete */
declare function FramebufferComplete(id: number): boolean;

/** Get the currently active render texture (fbo), 0 for default framebuffer */
declare function GetActiveFramebuffer(): number;

/** Get default framebuffer height */
declare function GetFramebufferHeight(): number;

/** Get default framebuffer width */
declare function GetFramebufferWidth(): number;

/** Load an empty framebuffer */
declare function LoadFramebuffer(): number;

/**
 * Resize internal framebuffer WARNING: Copy and resize framebuffer functionality only defined for
 * software backend
 */
declare function ResizeFramebuffer(width: number, height: number): void;

/** Set current framebuffer height */
declare function SetFramebufferHeight(height: number): void;

/** Set current framebuffer width */
declare function SetFramebufferWidth(width: number): void;

/** Delete framebuffer from GPU */
declare function UnloadFramebuffer(id: number): void;
```

## Textures and image bindings

```typescript
/** Select and active a texture slot */
declare function ActiveTextureSlot(slot: number): void;

/** Bind image texture */
declare function BindImageTexture(id: number, index: number, format: number, readonly: boolean): void;

/** Disable texture */
declare function DisableTexture(): void;

/** Disable texture cubemap */
declare function DisableTextureCubemap(): void;

/** Enable texture */
declare function EnableTexture(id: number): void;

/** Enable texture cubemap */
declare function EnableTextureCubemap(id: number): void;

/** Get default texture id */
declare function GetTextureIdDefault(): number;

/** Load depth texture/renderbuffer (to be attached to fbo) */
declare function LoadTextureDepth(width: number, height: number, useRenderBuffer: boolean): number;

/** Set current texture for render batch and check buffers limits */
declare function SetTexture(id: number): void;

/** Set texture parameters (filter, wrap) */
declare function TextureParameters(id: number, param: number, value: number): void;
```

## Batches and immediate drawing

```typescript
/** Initialize drawing mode (how to organize vertex) */
declare function Begin(mode: number): void;

/** Check internal buffer overflow for a given number of vertex */
declare function CheckRenderBatchLimit(vCount: number): boolean;

/** Define one vertex (color) - 3 float */
declare function Color3f(x: number, y: number, z: number): void;

/** Define one vertex (color) - 4 float */
declare function Color4f(x: number, y: number, z: number, w: number): void;

/** Define one vertex (color) - 4 byte */
declare function Color4ub(r: number, g: number, b: number, a: number): void;

/** Draw render batch data (Update->Draw->Reset) */
declare function DrawRenderBatch(batch: RenderBatch): void;

/** Update and draw internal render batch */
declare function DrawRenderBatchActive(): void;

/** Finish vertex providing */
declare function End(): void;

/** Load and draw a cube */
declare function LoadDrawCube(): void;

/** Load and draw a quad */
declare function LoadDrawQuad(): void;

/** Load a render batch system */
declare function LoadRenderBatch(numBuffers: number, bufferElements: number): RenderBatch;

/** Define one vertex (normal) - 3 float */
declare function Normal3f(x: number, y: number, z: number): void;

/** Select a render batch, or pass `null` to return to the default batch. */
declare function SetRenderBatchActive(batch: RenderBatch | null): void;

/** Define one vertex (texture coordinate) - 2 float */
declare function TexCoord2f(x: number, y: number): void;

/** Unload render batch system */
declare function UnloadRenderBatch(batch: RenderBatch): void;

/** Define one vertex (position) - 2 float */
declare function Vertex2f(x: number, y: number): void;

/** Define one vertex (position) - 2 int */
declare function Vertex2i(x: number, y: number): void;

/** Define one vertex (position) - 3 float */
declare function Vertex3f(x: number, y: number, z: number): void;
```

## Shaders, uniforms, and storage buffers

```typescript
/** Bind SSBO buffer */
declare function BindShaderBuffer(id: number, index: number): void;

/** Dispatch compute shader (equivalent to *draw* for graphics pilepine) */
declare function ComputeShaderDispatch(groupX: number, groupY: number, groupZ: number): void;

/** Copy SSBO data between buffers */
declare function CopyShaderBuffer(
  destId: number,
  srcId: number,
  destOffset: number,
  srcOffset: number,
  count: number
): void;

/** Disable shader program */
declare function DisableShader(): void;

/** Enable shader program */
declare function EnableShader(id: number): void;

/** Get shader location attribute, requires shader program id */
declare function GetLocationAttrib(id: number, attribName: string): number;

/** Get shader location uniform, requires shader program id */
declare function GetLocationUniform(id: number, uniformName: string): number;

/**
 * Look up a graphics procedure and return an opaque handle, or `null`. The result is not a
 * JavaScript function.
 */
declare function GetProcAddress(procName: string): RaylibHandle<"NativePointer"> | null;

/** Get SSBO buffer size */
declare function GetShaderBufferSize(id: number): number;

/** Get default shader id */
declare function GetShaderIdDefault(): number;

/** Get default shader locations */
declare function GetShaderLocsDefault(): number[] | null;

/** Load shader storage buffer object (SSBO) */
declare function LoadShaderBuffer(size: number, data: ByteInput | null, usageHint: number): number;

/**
 * Load (compile) shader and return shader id (type: [VertexShader], [FragmentShader],
 * [ComputeShader])
 */
declare function LoadShaderId(code: string, shaderType: number): number;

/** Load shader from code strings */
declare function LoadShaderProgram(vsCode: string, fsCode: string): number;

/** Load compute shader program */
declare function LoadShaderProgramCompute(csId: number): number;

/** Load shader program, using already loaded shader ids */
declare function LoadShaderProgramEx(vsId: number, fsId: number): number;

/** Read SSBO buffer data (GPU->CPU) */
declare function ReadShaderBuffer(id: number, dest: ByteOutput, count: number, offset: number): void;

/** Set the active shader and its location array. Pass `null` only for the default shader. */
declare function SetShader(id: number, locs: NumericInput | null): void;

/** Set shader value uniform ([]float32, []int32, []uint32) */
declare function SetUniform(
  locIndex: number,
  value: NumericInput,
  uniformType: ShaderUniformDataType,
  count: number
): void;

/** Set shader value matrices */
declare function SetUniformMatrices(locIndex: number, mat: readonly Matrix[]): void;

/** Set shader value matrix */
declare function SetUniformMatrix(locIndex: number, mat: Matrix): void;

/** Set shader value sampler */
declare function SetUniformSampler(locIndex: number, textureId: number): void;

/** Unload shader storage buffer object (SSBO) */
declare function UnloadShaderBuffer(id: number): void;

/** Unload shader, loaded with [LoadShaderId] */
declare function UnloadShaderId(id: number): void;

/** Unload shader program */
declare function UnloadShaderProgram(id: number): void;

/** Update SSBO buffer data */
declare function UpdateShaderBuffer(id: number, data: ByteInput, dataSize: number, offset: number): void;
```

## Rendering state and context

```typescript
/** Check and log OpenGL error codes */
declare function CheckErrors(): void;

/** Clear color buffer with color */
declare function ClearColor(r: number, g: number, b: number, a: number): void;

/** Set cubemap parameters (filter, wrap) */
declare function CubemapParameters(id: number, param: number, value: number): void;

/** Disable backface culling */
declare function DisableBackfaceCulling(): void;

/** Disable color blending */
declare function DisableColorBlend(): void;

/** Disable depth write */
declare function DisableDepthMask(): void;

/** Disable depth test */
declare function DisableDepthTest(): void;

/** Disable point mode */
declare function DisablePointMode(): void;

/** Disable scissor test */
declare function DisableScissorTest(): void;

/** Disable line aliasing */
declare function DisableSmoothLines(): void;

/** Disable stereo rendering */
declare function DisableStereoRender(): void;

/** Disable wire mode */
declare function DisableWireMode(): void;

/** Enable backface culling */
declare function EnableBackfaceCulling(): void;

/** Enable color blending */
declare function EnableColorBlend(): void;

/** Enable depth write */
declare function EnableDepthMask(): void;

/** Enable depth test */
declare function EnableDepthTest(): void;

/** Enable point mode */
declare function EnablePointMode(): void;

/** Enable scissor test */
declare function EnableScissorTest(): void;

/** Enable line aliasing */
declare function EnableSmoothLines(): void;

/** Enable stereo rendering */
declare function EnableStereoRender(): void;

/** Enable wire mode */
declare function EnableWireMode(): void;

/** Get the line drawing width */
declare function GetLineWidth(): number;

/** Get the point drawing size */
declare function GetPointSize(): number;

/** Get current OpenGL version */
declare function GetVersion(): number;

/** De-inititialize rlgl (buffers, shaders, textures) */
declare function GlClose(): void;

/** Initialize rlgl (buffers, shaders, textures, states) */
declare function GlInit(width: number, height: number): void;

/** Check if stereo render is enabled */
declare function IsStereoRenderEnabled(): boolean;

/** Scissor test */
declare function Scissor(x: number, y: number, width: number, height: number): void;

/** Set blending mode factor and equation (using OpenGL factors) */
declare function SetBlendFactors(glSrcFactor: number, glDstFactor: number, glEquation: number): void;

/** Set blending mode factors and equations separately (using OpenGL factors) */
declare function SetBlendFactorsSeparate(
  glSrcRGB: number,
  glDstRGB: number,
  glSrcAlpha: number,
  glDstAlpha: number,
  glEqRGB: number,
  glEqAlpha: number
): void;

/** Set blending mode */
declare function SetBlendMode(mode: BlendMode): void;

/** Set face culling mode */
declare function SetCullFace(mode: number): void;

/** Set the line drawing width */
declare function SetLineWidth(width: number): void;

/** Set the point drawing size */
declare function SetPointSize(size: number): void;
```

## Vertex arrays and buffers

```typescript
/** Disable a legacy client-side vertex array and release the binding's retained buffer. */
declare function DisableStatePointer(vertexAttribType: number): void;

/** Disable vertex array (VAO, if supported) */
declare function DisableVertexArray(): void;

/** Disable vertex attribute index */
declare function DisableVertexAttribute(index: number): void;

/** Disable vertex buffer (VBO) */
declare function DisableVertexBuffer(): void;

/** Disable vertex buffer element (VBO element) */
declare function DisableVertexBufferElement(): void;

/** Draw vertex array (currently active vao) */
declare function DrawVertexArray(offset: number, count: number): void;

/** Draw vertex array elements */
declare function DrawVertexArrayElements(offset: number, count: number, buffer: ByteInput | null): void;

/** Draw vertex array elements with instancing */
declare function DrawVertexArrayElementsInstanced(
  offset: number,
  count: number,
  buffer: ByteInput | null,
  instances: number
): void;

/** Draw vertex array (currently active vao) with instancing */
declare function DrawVertexArrayInstanced(offset: number, count: number, instances: number): void;

/**
 * Enable a legacy client-side vertex array. The binding retains the buffer until replacement or
 * disable.
 */
declare function EnableStatePointer(vertexAttribType: number, buffer: VertexInput | null): void;

/** Enable vertex array (VAO, if supported) */
declare function EnableVertexArray(vaoId: number): boolean;

/** Enable vertex attribute index */
declare function EnableVertexAttribute(index: number): void;

/** Enable vertex buffer (VBO) */
declare function EnableVertexBuffer(id: number): void;

/** Enable vertex buffer element (VBO element) */
declare function EnableVertexBufferElement(id: number): void;

/** Load vertex array (vao) if supported */
declare function LoadVertexArray(): number;

/** Load a vertex buffer object */
declare function LoadVertexBuffer(buffer: VertexInput, dynamic: boolean): number;

/** Load vertex buffer elements object */
declare function LoadVertexBufferElement(buffer: ByteInput, dynamic: boolean): number;

/** Set vertex attribute data configuration */
declare function SetVertexAttribute(
  index: number,
  compSize: number,
  attrType: number,
  normalized: boolean,
  stride: number,
  offset: number
): void;

/** Set vertex attribute default value, when attribute to provided */
declare function SetVertexAttributeDefault(
  locIndex: number,
  value: NumericInput,
  attribType: ShaderAttributeDataType,
  count: number
): void;

/** Set vertex attribute data divisor */
declare function SetVertexAttributeDivisor(index: number, divisor: number): void;

/**
 * Set up attributes for packed vertex vectors or records. Use the same layout as for
 * `LoadVertexBuffer`.
 */
declare function SetVertexAttributes(
  vertices: readonly Vertex[],
  attributes: readonly VertexAttributesConfig[]
): void;

/** Unload vertex array (vao) */
declare function UnloadVertexArray(vaoId: number): void;

/** Unload vertex buffer object */
declare function UnloadVertexBuffer(vboId: number): void;

/** Update vertex buffer object data on GPU buffer */
declare function UpdateVertexBuffer(bufferId: number, data: VertexInput, offset: number): void;

/** Update vertex buffer elements data on GPU buffer */
declare function UpdateVertexBufferElements(id: number, data: ByteInput, offset: number): void;
```

## Matrices and viewport

```typescript
/** Frustum . */
declare function Frustum(
  left: number,
  right: number,
  bottom: number,
  top: number,
  znear: number,
  zfar: number
): void;

/** Get cull plane distance far */
declare function GetCullDistanceFar(): number;

/** Get cull plane distance near */
declare function GetCullDistanceNear(): number;

/** Get internal modelview matrix */
declare function GetMatrixModelview(): Matrix;

/** Get internal projection matrix */
declare function GetMatrixProjection(): Matrix;

/** Get internal projection matrix for stereo render (selected eye) */
declare function GetMatrixProjectionStereo(eye: number): Matrix;

/** Get internal accumulated transform matrix */
declare function GetMatrixTransform(): Matrix;

/** Get internal view offset matrix for stereo render (selected eye) */
declare function GetMatrixViewOffsetStereo(eye: number): Matrix;

/** Reset current matrix to identity matrix */
declare function LoadIdentity(): void;

/** Choose the current matrix to be transformed */
declare function MatrixMode(mode: number): void;

/** Multiply the current matrix by another matrix */
declare function MultMatrix(m: Matrix): void;

/** Ortho . */
declare function Ortho(
  left: number,
  right: number,
  bottom: number,
  top: number,
  znear: number,
  zfar: number
): void;

/** Pop lattest inserted matrix from stack */
declare function PopMatrix(): void;

/** Push the current matrix to stack */
declare function PushMatrix(): void;

/** Multiply the current matrix by a rotation matrix */
declare function Rotatef(angle: number, x: number, y: number, z: number): void;

/** Multiply the current matrix by a scaling matrix */
declare function Scalef(x: number, y: number, z: number): void;

/** Set clip planes distances */
declare function SetClipPlanes(nearPlane: number, farPlane: number): void;

/** Set a custom modelview matrix (replaces internal modelview matrix) */
declare function SetMatrixModelview(view: Matrix): void;

/** Set a custom projection matrix (replaces internal projection matrix) */
declare function SetMatrixProjection(proj: Matrix): void;

/** Set eyes projection matrices for stereo rendering */
declare function SetMatrixProjectionStereo(right: Matrix, left: Matrix): void;

/** Set eyes view offsets matrices for stereo rendering */
declare function SetMatrixViewOffsetStereo(right: Matrix, left: Matrix): void;

/** Multiply the current matrix by a translation matrix */
declare function Translatef(x: number, y: number, z: number): void;

/** Set the viewport area */
declare function Viewport(x: number, y: number, width: number, height: number): void;
```
