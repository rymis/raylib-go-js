# Text and fonts

Font loading, text drawing, and glyph metrics. Use JavaScript string methods for general string and Unicode manipulation.

[Cheatsheet index](README.md) · [Data types](raylib_structs.md)

## Font loading/unloading

```typescript
/** Get the built-in font. It is borrowed: do not call `UnloadFont` on it. */
declare function GetFontDefault(): Font;

/** Load font from file into GPU memory (VRAM) */
declare function LoadFont(fileName: string): Font;

/**
 * Load a font at the specified pixel height. Pass `null` for the default character set; the optional
 * count overrides the supplied codepoint array length.
 */
declare function LoadFontEx(
  fileName: string,
  fontSize: number,
  codepoints: NumericInput | null,
  codepointCount?: number
): Font;

/** Load font from Image (XNA style) */
declare function LoadFontFromImage(image: Image, key: Color, firstChar: number): Font;

/**
 * Load a font from encoded bytes. Pass a file extension such as `.ttf` and codepoints (or `null` for
 * the default set).
 */
declare function LoadFontFromMemory(
  fileType: string,
  fileData: ByteInput,
  fontSize: number,
  codepoints: NumericInput | null
): Font;

/** Check if font is valid (font data loaded, WARNING: GPU texture not checked) */
declare function IsFontValid(font: Font): boolean;

/**
 * Load glyph data from encoded font bytes. Free the original returned array with `UnloadFontData`.
 */
declare function LoadFontData(
  fileData: ByteInput,
  fontSize: number,
  codepoints: NumericInput | null,
  codepointCount: number,
  kind: number
): NativeArray<GlyphInfo, "LoadFontData"> | null;

/** Build an atlas image and write one rectangle per glyph into `glyphRecs`. */
declare function GenImageFontAtlas(
  glyphs: readonly GlyphInfo[],
  glyphRecs: Rectangle[],
  fontSize: number,
  padding: number,
  packMethod: number
): Image;

/** Free the native glyph data; pass the original array from `LoadFontData`. */
declare function UnloadFontData(glyphs: NativeArray<GlyphInfo, "LoadFontData"> | null): void;

/** Unload font from GPU memory (VRAM) */
declare function UnloadFont(font: Font): void;

/** Returns new CharInfo */
declare function NewGlyphInfo(
  value: number,
  offsetX: number,
  offsetY: number,
  advanceX: number,
  image: Image
): GlyphInfo;
```

C-only entries from the source sheet; **not JavaScript globals**:

- `ExportFontAsCode` — Export font as code file, returns true on success

## Text drawing

```typescript
/** Draw current FPS */
declare function DrawFPS(posX: number, posY: number): void;

/** Draw text (using default font) */
declare function DrawText(text: string, posX: number, posY: number, fontSize: number, col: Color): void;

/** Draw text using font and additional parameters */
declare function DrawTextEx(
  font: Font,
  text: string,
  position: Vector2,
  fontSize: number,
  spacing: number,
  tint: Color
): void;

/** Draw text using Font and pro parameters (rotation) */
declare function DrawTextPro(
  font: Font,
  text: string,
  position: Vector2,
  origin: Vector2,
  rotation: number,
  fontSize: number,
  spacing: number,
  tint: Color
): void;

/** Draw one character (codepoint) */
declare function DrawTextCodepoint(
  font: Font,
  codepoint: number,
  position: Vector2,
  fontSize: number,
  tint: Color
): void;

/** Draw multiple characters (codepoint) */
declare function DrawTextCodepoints(
  font: Font,
  codepoints: NumericInput,
  position: Vector2,
  fontSize: number,
  spacing: number,
  tint: Color
): void;
```

## Text font info

```typescript
/** Set vertical line spacing when drawing with line-breaks */
declare function SetTextLineSpacing(spacing: number): void;

/** Measure string width for default font */
declare function MeasureText(text: string, fontSize: number): number;

/** Measure string size for Font */
declare function MeasureTextEx(font: Font, text: string, fontSize: number, spacing: number): Vector2;

/** Measure string size for an existing array of codepoints for Font */
declare function MeasureTextCodepoints(
  font: Font,
  codepoints: NumericInput,
  fontSize: number,
  spacing: number
): Vector2;

/**
 * Get glyph index position in font for a codepoint (unicode character), fallback to '?' if not found
 */
declare function GetGlyphIndex(font: Font, codepoint: number): number;

/** Get glyph font info data for a codepoint (unicode character), fallback to '?' if not found */
declare function GetGlyphInfo(font: Font, codepoint: number): GlyphInfo;

/**
 * Get glyph rectangle in font atlas for a codepoint (unicode character), fallback to '?' if not
 * found
 */
declare function GetGlyphAtlasRec(font: Font, codepoint: number): Rectangle;
```

## Unicode helpers

C-only entries from the source sheet; **not JavaScript globals**:

- `LoadUTF8` — Load UTF-8 text encoded from codepoints array
- `UnloadUTF8` — Unload UTF-8 text encoded from codepoints array
- `LoadCodepoints` — Load all codepoints from a UTF-8 text string, codepoints count returned by parameter
- `UnloadCodepoints` — Unload codepoints data from memory
- `GetCodepointCount` — Get total number of codepoints in a UTF-8 encoded string
- `GetCodepoint` — Get next codepoint in a UTF-8 encoded string, 0x3f('?') is returned on failure
- `GetCodepointNext` — Get next codepoint in a UTF-8 encoded string, 0x3f('?') is returned on failure
- `GetCodepointPrevious` — Get previous codepoint in a UTF-8 encoded string, 0x3f('?') is returned on failure
- `CodepointToUTF8` — Encode one codepoint into UTF-8 byte array (array length returned as parameter)

## String helpers

C-only entries from the source sheet; **not JavaScript globals**:

- `LoadTextLines` — Load text as separate lines ('\n')
- `UnloadTextLines` — Unload text lines
- `TextCopy` — Copy one string to another, returns bytes copied
- `TextIsEqual` — Check if two text strings are equal
- `TextLength` — Get text length, checks for '\0' ending
- `TextFormat` — Text formatting with variables (sprintf() style)
- `TextSubtext` — Get a piece of a text string
- `TextRemoveSpaces` — Remove text spaces, concat words
- `GetTextBetween` — Get text between two strings
- `TextReplace` — Replace text string with new string
- `TextReplaceAlloc` — Replace text string with new string, memory must be MemFree()
- `TextReplaceBetween` — Replace text between two specific strings
- `TextReplaceBetweenAlloc` — Replace text between two specific strings, memory must be MemFree()
- `TextInsert` — Insert text in a defined byte position
- `TextInsertAlloc` — Insert text in a defined byte position, memory must be MemFree()
- `TextJoin` — Join text strings with delimiter
- `TextSplit` — Split text into multiple strings, using MAX_TEXTSPLIT_COUNT static strings
- `TextAppend` — Append text at specific position and move cursor
- `TextFindIndex` — Find first text occurrence within a string, -1 if not found
- `TextToUpper` — Get upper case version of provided string
- `TextToLower` — Get lower case version of provided string
- `TextToPascal` — Get Pascal case notation version of provided string
- `TextToSnake` — Get Snake case notation version of provided string
- `TextToCamel` — Get Camel case notation version of provided string
- `TextToInteger` — Get integer value from text
- `TextToFloat` — Get float value from text
