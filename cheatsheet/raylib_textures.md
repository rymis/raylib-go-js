# Images and textures

Images and pixel operations use CPU memory. Textures and render targets use GPU memory and need an initialized graphics context.

[Cheatsheet index](README.md) · [Data types](raylib_structs.md)

## Image loading

```typescript
/** Load image from file into CPU memory (RAM) */
declare function LoadImage(fileName: string): Image;

/** Load image from RAW file data */
declare function LoadImageRaw(
  fileName: string,
  width: number,
  height: number,
  format: PixelFormat,
  headerSize: number
): Image;

/**
 * Load an animated image and write its frame count into `frames.value`; raw frame offsets are not
 * exposed.
 */
declare function LoadImageAnim(fileName: string, frames: NumberOut): Image;

/** Load an animated image from bytes and write its frame count into `frames.value`. */
declare function LoadImageAnimFromMemory(
  fileType: string,
  fileData: ByteInput,
  dataSize: number,
  frames: NumberOut
): Image;

/** Decode image bytes; pass a file extension such as `.png` and the number of bytes. */
declare function LoadImageFromMemory(fileType: string, fileData: ByteInput, dataSize: number): Image;

/** Load image from GPU texture data */
declare function LoadImageFromTexture(texture: Texture2D): Image;

/** Load image from screen buffer (screenshot) */
declare function LoadImageFromScreen(): Image;

/** Check if an image is valid (data and parameters) */
declare function IsImageValid(image: Image | null): boolean;

/** Unload image from CPU memory (RAM) */
declare function UnloadImage(image: Image): void;

/** Export image data to file, returns true on success */
declare function ExportImage(image: Image, fileName: string): boolean;

/** Encode an image to bytes in the file format specified by `fileType`. */
declare function ExportImageToMemory(image: Image, fileType: string): Uint8Array | null;
```

C-only entries from the source sheet; **not JavaScript globals**:

- `ExportImageAsCode` — Export image as code file defining an array of bytes, returns true on success

## Image generation

```typescript
/** Generate image: plain color */
declare function GenImageColor(width: number, height: number, col: Color): Image;

/** Generate image: linear gradient, direction in degrees [0..360], 0=Vertical gradient */
declare function GenImageGradientLinear(
  width: number,
  height: number,
  direction: number,
  start: Color,
  end: Color
): Image;

/** Generate image: radial gradient */
declare function GenImageGradientRadial(
  width: number,
  height: number,
  density: number,
  inner: Color,
  outer: Color
): Image;

/** Generate image: square gradient */
declare function GenImageGradientSquare(
  width: number,
  height: number,
  density: number,
  inner: Color,
  outer: Color
): Image;

/** Generate image: checked */
declare function GenImageChecked(
  width: number,
  height: number,
  checksX: number,
  checksY: number,
  col1: Color,
  col2: Color
): Image;

/** Generate image: white noise */
declare function GenImageWhiteNoise(width: number, height: number, factor: number): Image;

/** Generate image: perlin noise */
declare function GenImagePerlinNoise(
  width: number,
  height: number,
  offsetX: number,
  offsetY: number,
  scale: number
): Image;

/** Generate image: cellular algorithm, bigger tileSize means bigger cells */
declare function GenImageCellular(width: number, height: number, tileSize: number): Image;

/** Generate image: grayscale image from text data */
declare function GenImageText(width: number, height: number, text: string): Image;
```

## Image manipulation

Pass the original image handle to operations that change an image in place; the bridge updates its visible size, format, and other metadata.

```typescript
/** Create an image duplicate (useful for transformations) */
declare function ImageCopy(image: Image): Image;

/** Create an image from another image piece */
declare function ImageFromImage(image: Image, rec: Rectangle): Image;

/** Create an image from a selected channel of another image (GRAYSCALE) */
declare function ImageFromChannel(image: Image, selectedChannel: number): Image;

/** Create an image from text (default font) */
declare function ImageText(text: string, fontSize: number, col: Color): Image;

/** Create an image from text (custom sprite font) */
declare function ImageTextEx(font: Font, text: string, fontSize: number, spacing: number, tint: Color): Image;

/** Convert image data to desired format */
declare function ImageFormat(image: Image, newFormat: PixelFormat): void;

/** Convert image to POT (power-of-two) */
declare function ImageToPOT(image: Image, fill: Color): void;

/** Crop an image to a defined rectangle */
declare function ImageCrop(image: Image, crop: Rectangle): void;

/** Crop image depending on alpha value */
declare function ImageAlphaCrop(image: Image, threshold: number): void;

/** Clear alpha channel to desired color */
declare function ImageAlphaClear(image: Image, col: Color, threshold: number): void;

/** Apply alpha mask to image */
declare function ImageAlphaMask(image: Image, alphaMask: Image): void;

/** Premultiply alpha channel */
declare function ImageAlphaPremultiply(image: Image): void;

/** Apply Gaussian blur using a box blur approximation */
declare function ImageBlurGaussian(image: Image, blurSize: number): void;

/** Apply custom square convolution kernel to image */
declare function ImageKernelConvolution(image: Image, kernel: NumericInput): void;

/** Resize image (Bicubic scaling algorithm) */
declare function ImageResize(image: Image, newWidth: number, newHeight: number): void;

/** Resize image (Nearest-Neighbor scaling algorithm) */
declare function ImageResizeNN(image: Image, newWidth: number, newHeight: number): void;

/** Resize canvas and fill with color */
declare function ImageResizeCanvas(
  image: Image,
  newWidth: number,
  newHeight: number,
  offsetX: number,
  offsetY: number,
  fill: Color
): void;

/** Compute all mipmap levels for a provided image */
declare function ImageMipmaps(image: Image): void;

/** Dither image data to 16bpp or lower (Floyd-Steinberg dithering) */
declare function ImageDither(image: Image, rBpp: number, gBpp: number, bBpp: number, aBpp: number): void;

/** Flip image vertically */
declare function ImageFlipVertical(image: Image): void;

/** Flip image horizontally */
declare function ImageFlipHorizontal(image: Image): void;

/** Rotate image by input angle in degrees (-359 to 359) */
declare function ImageRotate(image: Image, degrees: number): void;

/** Rotate image clockwise 90deg */
declare function ImageRotateCW(image: Image): void;

/** Rotate image counter-clockwise 90deg */
declare function ImageRotateCCW(image: Image): void;

/** Modify image color: tint */
declare function ImageColorTint(image: Image, col: Color): void;

/** Modify image color: invert */
declare function ImageColorInvert(image: Image): void;

/** Modify image color: grayscale */
declare function ImageColorGrayscale(image: Image): void;

/** Modify image color: contrast (-100 to 100) */
declare function ImageColorContrast(image: Image, contrast: number): void;

/** Modify image color: brightness (-255 to 255) */
declare function ImageColorBrightness(image: Image, brightness: number): void;

/** Modify image color: replace color */
declare function ImageColorReplace(image: Image, col: Color, replace: Color): void;

/** Read image pixels into an array of RGBA colors. */
declare function LoadImageColors(image: Image): NativeArray<Color, "LoadImageColors"> | null;

/** Return up to `maxPaletteSize` distinct colors from an image. */
declare function LoadImagePalette(
  image: Image,
  maxPaletteSize: number
): NativeArray<Color, "LoadImagePalette"> | null;

/** Free the native colors; pass the original array from `LoadImageColors`. */
declare function UnloadImageColors(colors: NativeArray<Color, "LoadImageColors"> | null): void;

/** Free the native palette; pass the original array from `LoadImagePalette`. */
declare function UnloadImagePalette(colors: NativeArray<Color, "LoadImagePalette"> | null): void;

/** Get image alpha border rectangle */
declare function GetImageAlphaBorder(image: Image, threshold: number): Rectangle;

/** Get image pixel color at (x, y) position */
declare function GetImageColor(image: Image, x: number, y: number): Color;
```

## Image drawing

```typescript
/** Clear image background with provided color */
declare function ImageClearBackground(dst: Image, col: Color): void;

/** Draw pixel within an image */
declare function ImageDrawPixel(dst: Image, posX: number, posY: number, col: Color): void;

/** Draw pixel within an image (Vector version) */
declare function ImageDrawPixelV(dst: Image, position: Vector2, col: Color): void;

/** Draw line within an image */
declare function ImageDrawLine(
  dst: Image,
  startPosX: number,
  startPosY: number,
  endPosX: number,
  endPosY: number,
  col: Color
): void;

/** Draw line within an image (Vector version) */
declare function ImageDrawLineV(dst: Image, start: Vector2, end: Vector2, col: Color): void;

/** Draw a line defining thickness within an image */
declare function ImageDrawLineEx(dst: Image, start: Vector2, end: Vector2, thick: number, col: Color): void;

/** Draw a lines sequence within an image */
declare function ImageDrawLineStrip(dst: Image, points: readonly Vector2[], col: Color): void;

/** Draw triangle within an image */
declare function ImageDrawTriangle(dst: Image, v1: Vector2, v2: Vector2, v3: Vector2, col: Color): void;

/** Draw triangle with interpolated colors within an image */
declare function ImageDrawTriangleGradient(
  dst: Image,
  v1: Vector2,
  v2: Vector2,
  v3: Vector2,
  c1: Color,
  c2: Color,
  c3: Color
): void;

/** Draw triangle outline within an image */
declare function ImageDrawTriangleLines(dst: Image, v1: Vector2, v2: Vector2, v3: Vector2, col: Color): void;

/** Draw a triangle fan defined by points within an image (first vertex is the center) */
declare function ImageDrawTriangleFan(dst: Image, points: readonly Vector2[], col: Color): void;

/** Draw a triangle strip defined by points within an image */
declare function ImageDrawTriangleStrip(dst: Image, points: readonly Vector2[], col: Color): void;

/** Draw rectangle within an image */
declare function ImageDrawRectangle(
  dst: Image,
  posX: number,
  posY: number,
  width: number,
  height: number,
  col: Color
): void;

/** Draw rectangle within an image (Vector version) */
declare function ImageDrawRectangleV(dst: Image, position: Vector2, size: Vector2, col: Color): void;

/** Draw rectangle within an image */
declare function ImageDrawRectangleRec(dst: Image, rec: Rectangle, col: Color): void;

/** Draw a color-filled rectangle with pro parameters within and image */
declare function ImageDrawRectanglePro(
  dst: Image,
  rec: Rectangle,
  origin: Vector2,
  rotation: number,
  col: Color
): void;

/** Draw rectangle lines within an image */
declare function ImageDrawRectangleLines(
  dst: Image,
  posX: number,
  posY: number,
  width: number,
  height: number,
  col: Color
): void;

/** Draw rectangle lines within an image with line thickness */
declare function ImageDrawRectangleLinesEx(dst: Image, rec: Rectangle, thick: number, col: Color): void;

/** Draw rectangle with gradient colors within an image, counter-clockwise color order */
declare function ImageDrawRectangleGradientEx(
  dst: Image,
  rec: Rectangle,
  col1: Color,
  col2: Color,
  col3: Color,
  col4: Color
): void;

/** Draw a filled circle within an image */
declare function ImageDrawCircle(
  dst: Image,
  centerX: number,
  centerY: number,
  radius: number,
  col: Color
): void;

/** Draw a filled circle within an image (Vector version) */
declare function ImageDrawCircleV(dst: Image, center: Vector2, radius: number, col: Color): void;

/** Draw circle outline within an image */
declare function ImageDrawCircleLines(
  dst: Image,
  centerX: number,
  centerY: number,
  radius: number,
  col: Color
): void;

/** Draw circle outline within an image (Vector version) */
declare function ImageDrawCircleLinesV(dst: Image, center: Vector2, radius: number, col: Color): void;

/** Draw a gradient-filled circle within an image */
declare function ImageDrawCircleGradient(
  dst: Image,
  center: Vector2,
  radius: number,
  inner: Color,
  outer: Color
): void;

/** Draw an image within an image */
declare function ImageDrawImage(dst: Image, src: Image, posX: number, posY: number, tint: Color): void;

/** Draw an image with scaling and rotation within an image */
declare function ImageDrawImageEx(
  dst: Image,
  src: Image,
  position: Vector2,
  rotation: number,
  scale: number,
  tint: Color
): void;

/** Draw a part of an image defined by a rectangle within an image */
declare function ImageDrawImageRec(
  dst: Image,
  src: Image,
  srcRec: Rectangle,
  position: Vector2,
  tint: Color
): void;

/**
 * Draw a part of an image defined by a rectangle into destination rectangle, with scaling and
 * rotation, within an image
 */
declare function ImageDrawImagePro(
  dst: Image,
  src: Image,
  srcRec: Rectangle,
  dstRec: Rectangle,
  origin: Vector2,
  rotation: number,
  tint: Color
): void;

/** Draw text (using default font) within an image (destination) */
declare function ImageDrawText(
  dst: Image,
  posX: number,
  posY: number,
  text: string,
  fontSize: number,
  col: Color
): void;

/** Draw text (custom sprite font) within an image (destination) */
declare function ImageDrawTextEx(
  dst: Image,
  position: Vector2,
  font: Font,
  text: string,
  fontSize: number,
  spacing: number,
  tint: Color
): void;

/** Draw text using Font and pro parameters (rotation) */
declare function ImageDrawTextPro(
  dst: Image,
  font: Font,
  text: string,
  position: Vector2,
  origin: Vector2,
  rotation: number,
  fontSize: number,
  spacing: number,
  tint: Color
): void;
```

## Texture loading

```typescript
/** Load texture from file into GPU memory (VRAM) */
declare function LoadTexture(fileName: string): Texture2D;

/** Load texture from image data */
declare function LoadTextureFromImage(image: Image): Texture2D;

/** Load cubemap from image, multiple image cubemap layouts supported */
declare function LoadTextureCubemap(image: Image, layout: number): Texture2D;

/** Load texture for rendering (framebuffer) */
declare function LoadRenderTexture(width: number, height: number): RenderTexture2D;

/** Load texture for rendering (framebuffer), with specific format */
declare function LoadRenderTextureEx(width: number, height: number, format: PixelFormat): RenderTexture2D;

/** Check if texture is valid (loaded in GPU) */
declare function IsTextureValid(texture: Texture2D): boolean;

/** Unload texture from GPU memory (VRAM) */
declare function UnloadTexture(texture: Texture2D): void;

/** Check if render texture is valid (loaded in GPU) */
declare function IsRenderTextureValid(target: RenderTexture2D): boolean;

/** Unload render texture from GPU memory (VRAM) */
declare function UnloadRenderTexture(target: RenderTexture2D): void;

/** Upload a full texture from a packed byte buffer, or an array of colors for RGBA8. */
declare function UpdateTexture(texture: Texture2D, pixels: ByteInput | readonly Color[]): void;

/** Upload a rectangular region from a packed byte buffer, or an array of colors for RGBA8. */
declare function UpdateTextureRec(
  texture: Texture2D,
  rec: Rectangle,
  pixels: ByteInput | readonly Color[]
): void;
```

## Texture configuration

```typescript
/** Generate GPU mipmaps for a texture */
declare function GenTextureMipmaps(texture: Texture2D): void;

/** Set texture scaling filter mode */
declare function SetTextureFilter(texture: Texture2D, filter: TextureFilterMode): void;

/** Set texture wrapping mode */
declare function SetTextureWrap(texture: Texture2D, wrap: TextureWrapMode): void;
```

## Texture drawing

```typescript
/** Draw a Texture2D */
declare function DrawTexture(texture: Texture2D, posX: number, posY: number, tint: Color): void;

/** Draw a Texture2D with position defined as Vector2 */
declare function DrawTextureV(texture: Texture2D, position: Vector2, tint: Color): void;

/** Draw a Texture2D with rotation and scale */
declare function DrawTextureEx(
  texture: Texture2D,
  position: Vector2,
  rotation: number,
  scale: number,
  tint: Color
): void;

/** Draw a part of a texture defined by a rectangle */
declare function DrawTextureRec(texture: Texture2D, source: Rectangle, position: Vector2, tint: Color): void;

/**
 * Draw a part of a texture defined by a source rectangle to destination rectangle, with scaling and
 * rotation
 */
declare function DrawTexturePro(
  texture: Texture2D,
  source: Rectangle,
  dest: Rectangle,
  origin: Vector2,
  rotation: number,
  tint: Color
): void;

/** Draw a texture (or part of it) that stretches or shrinks nicely */
declare function DrawTextureNPatch(
  texture: Texture2D,
  nPatchInfo: NPatchInfo,
  dest: Rectangle,
  origin: Vector2,
  rotation: number,
  tint: Color
): void;
```

## Color/pixel related

```typescript
/** Get color with alpha applied, alpha goes from 0.0f to 1.0f */
declare function Fade(col: Color, alpha: number): Color;

/** Get hexadecimal value for a Color (0xRRGGBBAA) */
declare function ColorToInt(col: Color): number;

/** Get Color normalized as float [0..1] */
declare function ColorNormalize(col: Color): Vector4;

/** Get Color from normalized values [0..1] */
declare function ColorFromNormalized(normalized: Vector4): Color;

/** Get HSV values for a Color, hue [0..360], saturation/value [0..1] */
declare function ColorToHSV(col: Color): Vector3;

/** Get a Color from HSV values, hue [0..360], saturation/value [0..1] */
declare function ColorFromHSV(hue: number, saturation: number, value: number): Color;

/** Get color multiplied with another color */
declare function ColorTint(col: Color, tint: Color): Color;

/** Get color with brightness correction, brightness factor goes from -1.0f to 1.0f */
declare function ColorBrightness(col: Color, factor: number): Color;

/** Get color with contrast correction, contrast values between -1.0f and 1.0f */
declare function ColorContrast(col: Color, contrast: number): Color;

/** Get color with alpha applied, alpha goes from 0.0f to 1.0f */
declare function ColorAlpha(col: Color, alpha: number): Color;

/** Get src alpha-blended into dst color with tint */
declare function ColorAlphaBlend(dst: Color, src: Color, tint: Color): Color;

/** Get color lerp interpolation between two colors, factor [0.0f..1.0f] */
declare function ColorLerp(col1: Color, col2: Color, factor: number): Color;

/** Get Color structure from hexadecimal value */
declare function GetColor(hexValue: number): Color;

/** Read the first pixel from a byte buffer in the given pixel format. */
declare function GetPixelColor(pixel: ByteInput, format: PixelFormat): Color;

/** Write a color into the start of a byte array or writable byte view in the given pixel format. */
declare function SetPixelColor(pixel: ByteOutput, color: Color, format: PixelFormat): void;

/** Get pixel data size in bytes for certain format */
declare function GetPixelDataSize(width: number, height: number, format: number): number;
```

C-only entries from the source sheet; **not JavaScript globals**:

- `ColorIsEqual` — Check if two colors are equal

## Constructors

```typescript
/** Returns new Color */
declare function NewColor(r: number, g: number, b: number, a: number): Color;

/** Create a native image by copying the pixel buffer. Unload the result with `UnloadImage`. */
declare function NewImage(
  data: ByteInput,
  width: number,
  height: number,
  mipmaps: number,
  format: PixelFormat
): Image;

/** Create a native image from width, height, and an RGBA byte buffer. */
declare function NewImageFromImage(image: { Width: number; Height: number; Pixels: ByteInput }): Image;

/** Returns new Rectangle */
declare function NewRectangle(x: number, y: number, width: number, height: number): Rectangle;

/** Returns new RenderTexture2D */
declare function NewRenderTexture2D(id: number, texture: Texture2D, depth: Texture2D): RenderTexture2D;

/** Returns new Texture2D */
declare function NewTexture2D(
  id: number,
  width: number,
  height: number,
  mipmaps: number,
  format: PixelFormat
): Texture2D;
```
