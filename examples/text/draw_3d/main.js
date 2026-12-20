// Port of the raylib-go example: text/draw_3d/main.go.

const $exampleDir = process.argv.at(-1).replace(/[^/\\]*$/, "");
const $asset = path => !path || /^(?:[A-Za-z]:|[/\\])/.test(path) ? path : $exampleDir + path;
const $copy = value => value === null || typeof value !== "object" ? value : Array.isArray(value) ? value.map($copy) : Object.fromEntries(Object.entries(value).map(([key, item]) => [key, $copy(item)]));
const $ext = path => path.match(/\.[^./\\]*$/)?.[0] ?? "";
function $format(pattern, ...values) {
  let i = 0;
  return pattern.replace(/%([-+0 ]*)(\d*)(?:\.(\d+))?([%bcdfegiosqvXx])/g, (_, flags, width, precision, kind) => {
    if (kind === "%") return "%";
    const n = values[i++];
    let text;
    switch (kind) {
      case "b":
        text = Math.trunc(n).toString(2);
        break;
      case "c":
        text = String.fromCodePoint(n);
        break;
      case "d":
      case "i":
        text = String(Math.trunc(n));
        break;
      case "f":
        text = Number(n).toFixed(precision === undefined ? 6 : Number(precision));
        break;
      case "e":
        text = Number(n).toExponential(precision === undefined ? 6 : Number(precision));
        break;
      case "g":
        text = precision === undefined ? String(n) : Number(n).toPrecision(Number(precision));
        break;
      case "o":
        text = Math.trunc(n).toString(8);
        break;
      case "x":
        text = Math.trunc(n).toString(16);
        break;
      case "X":
        text = Math.trunc(n).toString(16).toUpperCase();
        break;
      case "q":
        text = JSON.stringify(n);
        break;
      default:
        text = String(n);
        break;
    }
    if (flags.includes("+") && typeof n === "number" && n >= 0) text = "+" + text;
    const fill = flags.includes("0") ? "0" : " ";
    return flags.includes("-") ? text.padEnd(Number(width), fill) : text.padStart(Number(width), fill);
  });
}
const $mod = (x, y) => x % y;

/*******************************************************************************************
*
*   raylib [text] example - Draw 3d
*
*   NOTE: Draw a 2D text in 3D space, each letter is drawn in a quad (or 2 quads if back face is set)
*   where the texture coordinates of each quad map to the texture coordinates of the glyphs
*   inside the font texture.
*
*   A more efficient approach, i believe, would be to render the text in a render texture and
*   map that texture to a plane and render that, or maybe a shader but my method allows more
*   flexibility...for example to change position of each letter individually to make some think
*   like a wavy text effect.
*
*   Special thanks to:
*        @Nighten for the DrawTextStyle() code https://github.com/NightenDushi/Raylib_DrawTextStyle
*        Chris Camacho (codifies - http://bedroomcoders.co.uk/) for the alpha discard shader
*
*   Example originally created with raylib 3.5, last time updated with raylib 4.0
*
*   Example contributed by Vlad Adrian (@demizdor) and reviewed by Ramon Santamaria (@raysan5)
*
*   Example licensed under an unmodified zlib/libpng license, which is an OSI-certified,
*   BSD-like license that allows static linking with closed source software
*
*   Copyright (c) 2021-2024 Vlad Adrian (@demizdor)
*
********************************************************************************************/
// Globals
const letterBoundarySize = 0.25;
const textMaxLayers = 32;
const maxTextLength = 64;
const screenWidth = 800;
const screenHeight = 450;
const letterBoundaryColor = $copy(Violet);
let showLetterBoundary = false;
let showTextBoundary = false;
// Program main entry point
function main() {
  SetConfigFlags(FlagMsaa4xHint | FlagVsyncHint);
  InitWindow(screenWidth, screenHeight, "raylib [text] example - draw 2D text in 3D");
  let spin = true;
  let multicolor = false;
  let camera = {
    Position: {
      X: -10.0,
      Y: 15.0,
      Z: -10.0
    },
    Target: {
      X: 0,
      Y: 0,
      Z: 0
    },
    Up: {
      X: 0,
      Y: 1.0,
      Z: 0
    },
    Fovy: 45.0,
    Projection: CameraPerspective
  };
  let cameraMode = CameraOrbital;
  const cubePosition = {
    X: 0,
    Y: 1.0,
    Z: 0
  };
  const cubeSize = {
    X: 2.0,
    Y: 2.0,
    Z: 2.0
  };
  const defaultFont = GetFontDefault();
  let font = defaultFont;
  let fontSize = 8.0;
  let fontSpacing = 0.5;
  let lineSpacing = -1;
  let text = "Hello ~~World~~ in 3D!";
  let tbox = {
    X: 0,
    Y: 0,
    Z: 0
  };
  let layers = 1;
  let quads = 0;
  let layerDistance = 0.01;
  const wcfg = {
    waveRange: {
      X: 0.45,
      Y: 0.45,
      Z: 0.45
    },
    waveSpeed: {
      X: 3,
      Y: 3,
      Z: 0.5
    },
    waveOffset: {
      X: 0.35,
      Y: 0.35,
      Z: 0.35
    }
  };
  let time = 0;
  let [light, dark] = [$copy(Maroon), $copy(Red)];
  const alphaDiscard = LoadShader("", $asset("alpha_discard.fs"));
  // Array filled with multiple random colors (when multicolor mode is set)
  const multi = Array.from({
    length: 32
  }, () => ({
    R: 0,
    G: 0,
    B: 0,
    A: 0
  }));
  DisableCursor();
  SetTargetFPS(60);
  while (!WindowShouldClose()) {
    UpdateCamera(camera, cameraMode);
    if (IsFileDropped()) {
      const droppedFiles = LoadDroppedFiles();
      if (font !== defaultFont) UnloadFont(font);
      if ($ext(droppedFiles[0]) === ".ttf") {
        font = LoadFontEx($asset(droppedFiles[0]), fontSize | 0, null, 0);
      } else if ($ext(droppedFiles[0]) === ".fnt") {
        font = LoadFont($asset(droppedFiles[0]));
        fontSize = font.BaseSize;
      }
      UnloadDroppedFiles();
    }
    if (IsKeyPressed(KeyF1)) {
      showLetterBoundary = !showLetterBoundary;
    }
    if (IsKeyPressed(KeyF2)) {
      showTextBoundary = !showTextBoundary;
    }
    if (IsKeyPressed(KeyF3)) {
      spin = !spin;
      camera = {
        Position: {
          X: 0,
          Y: 0,
          Z: 0
        },
        Target: {
          X: 0,
          Y: 0,
          Z: 0
        },
        Up: {
          X: 0,
          Y: 1.0,
          Z: 0
        },
        Fovy: 45.0,
        Projection: CameraPerspective
      };
      if (spin) {
        camera.Position = {
          X: -10.0,
          Y: 15.0,
          Z: -10.0
        };
        cameraMode = CameraOrbital;
      } else {
        camera.Position = {
          X: 10.0,
          Y: 10.0,
          Z: -10.0
        };
        cameraMode = CameraFree;
      }
    }
    if (IsMouseButtonPressed(MouseButtonLeft)) {
      const ray = GetScreenToWorldRay(GetMousePosition(), camera);
      const v1 = {
        X: cubePosition.X - cubeSize.X / 2,
        Y: cubePosition.Y - cubeSize.Y / 2,
        Z: cubePosition.Z - cubeSize.Z / 2
      };
      const v2 = {
        X: cubePosition.X + cubeSize.X / 2,
        Y: cubePosition.Y + cubeSize.Y / 2,
        Z: cubePosition.Z + cubeSize.Z / 2
      };
      const collision = GetRayCollisionBox(ray, {
        Min: $copy(v1),
        Max: $copy(v2)
      });
      if (collision.Hit) {
        light = generateRandomColor(0.5, 0.78);
        dark = generateRandomColor(0.4, 0.58);
      }
    }
    if (IsKeyPressed(KeyHome) && layers > 1) {
      layers--;
    } else if (IsKeyPressed(KeyEnd) && layers < textMaxLayers) {
      layers++;
    }
    if (IsKeyPressed(KeyLeft)) {
      fontSize -= 0.5;
    } else if (IsKeyPressed(KeyRight)) {
      fontSize += 0.5;
    } else if (IsKeyPressed(KeyUp)) {
      fontSpacing -= 0.1;
    } else if (IsKeyPressed(KeyDown)) {
      fontSpacing += 0.1;
    } else if (IsKeyPressed(KeyPageUp)) {
      lineSpacing -= 0.5;
    } else if (IsKeyPressed(KeyPageDown)) {
      lineSpacing += 0.5;
    } else if (IsKeyDown(KeyInsert)) {
      layerDistance -= 0.001;
    } else if (IsKeyDown(KeyDelete)) {
      layerDistance += 0.001;
    } else if (IsKeyPressed(KeyTab)) {
      multicolor = !multicolor;
      if (multicolor) {
        for (let i = 0; i < textMaxLayers; i++) {
          multi[i] = generateRandomColor(0.5, 0.8);
          multi[i].A = GetRandomValue(0, 255) & 255;
        }
      }
    }
    const ch = GetCharPressed();
    if (IsKeyPressed(KeyBackspace)) {
      text = text.slice(0, (text?.length ?? 0) - 1);
    } else if (IsKeyPressed(KeyEnter)) {
      text += "\n";
    } else if (ch !== 0 && (text?.length ?? 0) < maxTextLength) {
      text += String.fromCodePoint(ch);
    }
    tbox = measureTextWave3D(font, text, fontSize, fontSpacing, lineSpacing);
    quads = 0;
    time += GetFrameTime();
    BeginDrawing();
    ClearBackground(RayWhite);
    BeginMode3D(camera);
    DrawCubeV(cubePosition, cubeSize, dark);
    DrawCubeWires(cubePosition, 2.1, 2.1, 2.1, light);
    DrawGrid(10, 2.0);
    BeginShaderMode(alphaDiscard);
    PushMatrix();
    Rotatef(90.0, 1.0, 0.0, 0.0);
    Rotatef(90.0, 0.0, 0.0, -1.0);
    for (let i = 0; i < layers; i++) {
      let clr = $copy(light);
      if (multicolor) {
        clr = $copy(multi[i]);
      }
      const vec = {
        X: -tbox.X / 2.0,
        Y: layerDistance * i,
        Z: -4.5
      };
      drawTextWave3D(font, text, vec, fontSize, fontSpacing, lineSpacing, true, wcfg, time, clr);
    }
    if (showTextBoundary) {
      DrawCubeWiresV({
        X: 0,
        Y: 0,
        Z: -4.5 + tbox.Z / 2
      }, tbox, dark);
    }
    PopMatrix();
    const slb = showLetterBoundary;
    showLetterBoundary = false;
    PushMatrix();
    Rotatef(180.0, 0.0, 1.0, 0.0);
    let opt = $format("< SIZE: %2.1f >", fontSize);
    quads += (opt?.length ?? 0) | 0;
    let m = measureText3D(defaultFont, opt, 8.0, 1.0, 0.0);
    let pos = {
      X: -m.X / 2.0,
      Y: 0.01,
      Z: 2.0
    };
    drawText3D(defaultFont, opt, pos, 8.0, 1.0, 0.0, false, Blue);
    pos.Z += 0.5 + m.Z;
    opt = $format("< SPACING: %2.1f >", fontSpacing);
    quads += (opt?.length ?? 0) | 0;
    m = measureText3D(defaultFont, opt, 8.0, 1.0, 0.0);
    pos.X = -m.X / 2.0;
    drawText3D(defaultFont, opt, pos, 8.0, 1.0, 0.0, false, Blue);
    pos.Z += 0.5 + m.Z;
    opt = $format("< LINE: %2.1f >", lineSpacing);
    quads += (opt?.length ?? 0) | 0;
    m = measureText3D(defaultFont, opt, 8.0, 1.0, 0.0);
    pos.X = -m.X / 2.0;
    drawText3D(defaultFont, opt, pos, 8.0, 1.0, 0.0, false, Blue);
    pos.Z += 1.0 + m.Z;
    let lbox = "OFF";
    if (slb) {
      lbox = "ON";
    }
    opt = $format("< LBOX: %3s >", lbox);
    quads += (opt?.length ?? 0) | 0;
    m = measureText3D(defaultFont, opt, 8.0, 1.0, 0.0);
    pos.X = -m.X / 2.0;
    drawText3D(defaultFont, opt, pos, 8.0, 1.0, 0.0, false, Red);
    pos.Z += 0.5 + m.Z;
    let tb = "OFF";
    if (showTextBoundary) {
      tb = "ON";
    }
    opt = $format("< TBOX: %3s >", tb);
    quads += (opt?.length ?? 0) | 0;
    m = measureText3D(defaultFont, opt, 8.0, 1.0, 0.0);
    pos.X = -m.X / 2.0;
    drawText3D(defaultFont, opt, pos, 8.0, 1.0, 0.0, false, Red);
    pos.Z += 0.5 + m.Z;
    opt = `< LAYER DISTANCE: ${Number(layerDistance).toFixed(3)} >`;
    quads += (opt?.length ?? 0) | 0;
    m = measureText3D(defaultFont, opt, 8.0, 1.0, 0.0);
    pos.X = -m.X / 2.0;
    drawText3D(defaultFont, opt, pos, 8.0, 1.0, 0.0, false, DarkPurple);
    PopMatrix();
    opt = "All the text displayed here is in 3D";
    quads += 36;
    m = measureText3D(defaultFont, opt, 10.0, 0.5, 0.0);
    pos = {
      X: -m.X / 2.0,
      Y: 0.01,
      Z: 2.0
    };
    drawText3D(defaultFont, opt, pos, 10.0, 0.5, 0.0, false, DarkBlue);
    pos.Z += 1.5 + m.Z;
    opt = "press [Left]/[Right] to change the font size";
    quads += 44;
    m = measureText3D(defaultFont, opt, 6.0, 0.5, 0.0);
    pos.X = -m.X / 2.0;
    drawText3D(defaultFont, opt, pos, 6.0, 0.5, 0.0, false, DarkBlue);
    pos.Z += 0.5 + m.Z;
    opt = "press [Up]/[Down] to change the font spacing";
    quads += 44;
    m = measureText3D(defaultFont, opt, 6.0, 0.5, 0.0);
    pos.X = -m.X / 2.0;
    drawText3D(defaultFont, opt, pos, 6.0, 0.5, 0.0, false, DarkBlue);
    pos.Z += 0.5 + m.Z;
    opt = "press [PgUp]/[PgDown] to change the line spacing";
    quads += 48;
    m = measureText3D(defaultFont, opt, 6.0, 0.5, 0.0);
    pos.X = -m.X / 2.0;
    drawText3D(defaultFont, opt, pos, 6.0, 0.5, 0.0, false, DarkBlue);
    pos.Z += 0.5 + m.Z;
    opt = "press [F1] to toggle the letter boundary";
    quads += 39;
    m = measureText3D(defaultFont, opt, 6.0, 0.5, 0.0);
    pos.X = -m.X / 2.0;
    drawText3D(defaultFont, opt, pos, 6.0, 0.5, 0.0, false, DarkBlue);
    pos.Z += 0.5 + m.Z;
    opt = "press [F2] to toggle the text boundary";
    quads += 37;
    m = measureText3D(defaultFont, opt, 6.0, 0.5, 0.0);
    pos.X = -m.X / 2.0;
    drawText3D(defaultFont, opt, pos, 6.0, 0.5, 0.0, false, DarkBlue);
    showLetterBoundary = slb;
    EndShaderMode();
    EndMode3D();
    const msg = "Drag & drop a font file to change the font!\nType something, see what happens!\n\nPress [F3] to toggle the camera";
    DrawText(msg, 10, 35, 10, Black);
    let cam = "FREE";
    if (spin) {
      cam = "ORBITAL";
    }
    quads += ((text?.length ?? 0) | 0) * 2 * layers;
    let tmp = $format("%2d layer(s) | %s camera | %4d quads (%4d verts)", layers, cam, quads, quads * 4);
    let width = MeasureText(tmp, 10);
    DrawText(tmp, screenWidth - 20 - width, 10, 10, DarkGreen);
    tmp = "[Home]/[End] to add/remove 3D text layers";
    width = MeasureText(tmp, 10);
    DrawText(tmp, screenWidth - 20 - width, 25, 10, DarkGray);
    tmp = "[Insert]/[Delete] to increase/decrease distance between layers";
    width = MeasureText(tmp, 10);
    DrawText(tmp, screenWidth - 20 - width, 40, 10, DarkGray);
    tmp = "click the [CUBE] for a random color";
    width = MeasureText(tmp, 10);
    DrawText(tmp, screenWidth - 20 - width, 55, 10, DarkGray);
    tmp = "[Tab] to toggle multicolor mode";
    width = MeasureText(tmp, 10);
    DrawText(tmp, screenWidth - 20 - width, 70, 10, DarkGray);
    DrawFPS(10, 10);
    EndDrawing();
  }
  if (font !== defaultFont) UnloadFont(font);
  CloseWindow();
}

// Cache scalar metrics instead of touching the font's native glyph arrays.
const glyphMetrics = new WeakMap();
function metricsFor(font, codepoint) {
  let cache = glyphMetrics.get(font);
  if (!cache) glyphMetrics.set(font, cache = new Map());
  if (!cache.has(codepoint)) {
    const glyph = GetGlyphInfo(font, codepoint);
    const rect = GetGlyphAtlasRec(font, codepoint);
    cache.set(codepoint, {
      advance: glyph.AdvanceX || rect.Width,
      glyph,
      rect
    });
  }
  return cache.get(codepoint);
}

// drawTextCodepoint3D draws codepoint at specified position in 3D space
function drawTextCodepoint3D(font, codepoint, position, fontSize, backface, tint) {
  position = {
    ...position
  };
  const scale = fontSize / font.BaseSize;
  const {
    glyph,
    rect
  } = metricsFor(font, codepoint);
  position.X += (glyph.OffsetX - font.CharsPadding) / font.BaseSize * scale;
  position.Z += (glyph.OffsetY - font.CharsPadding) / font.BaseSize * scale;
  const srcRec = {
    X: rect.X - font.CharsPadding,
    Y: rect.Y - font.CharsPadding,
    Width: rect.Width + 2.0 * font.CharsPadding,
    Height: rect.Height + 2.0 * font.CharsPadding
  };
  const width = (rect.Width + 2.0 * font.CharsPadding) / font.BaseSize * scale;
  const height = (rect.Height + 2.0 * font.CharsPadding) / font.BaseSize * scale;
  if (font.Texture.ID > 0) {
    const x = 0;
    const y = 0;
    const z = 0;
    const tx = srcRec.X / font.Texture.Width;
    const ty = srcRec.Y / font.Texture.Height;
    const tw = (srcRec.X + srcRec.Width) / font.Texture.Width;
    const th = (srcRec.Y + srcRec.Height) / font.Texture.Height;
    if (showLetterBoundary) {
      const pos = {
        X: position.X + width / 2,
        Y: position.Y,
        Z: position.Z + height / 2
      };
      const size = {
        X: width,
        Y: letterBoundarySize,
        Z: height
      };
      DrawCubeWiresV(pos, size, letterBoundaryColor);
    }
    let limit = 4;
    if (backface) {
      limit = 8;
    }
    CheckRenderBatchLimit(limit);
    SetTexture(font.Texture.ID);
    PushMatrix();
    Translatef(position.X, position.Y, position.Z);
    Begin(Quads);
    Color4ub(tint.R, tint.G, tint.B, tint.A);
    Normal3f(0.0, 1.0, 0.0);
    TexCoord2f(tx, ty);
    Vertex3f(x, y, z);
    TexCoord2f(tx, th);
    Vertex3f(x, y, z + height);
    TexCoord2f(tw, th);
    Vertex3f(x + width, y, z + height);
    TexCoord2f(tw, ty);
    Vertex3f(x + width, y, z);
    if (backface) {
      Normal3f(0.0, -1.0, 0.0);
      TexCoord2f(tx, ty);
      Vertex3f(x, y, z);
      TexCoord2f(tw, ty);
      Vertex3f(x + width, y, z);
      TexCoord2f(tw, th);
      Vertex3f(x + width, y, z + height);
      TexCoord2f(tx, th);
      Vertex3f(x, y, z + height);
    }
    End();
    PopMatrix();
    SetTexture(0);
  }
}

// drawText3D draws a 2D text in 3D space
function drawText3D(font, text, position, fontSize, fontSpacing, lineSpacing, backface, tint) {
  const length = (text?.length ?? 0) | 0;
  // TextOffsetY : Offset between lines (on line break '\n')
  // TextOffsetX : Offset X to next character to draw
  let textOffsetY = 0;
  let textOffsetX = 0;
  const scale = fontSize / font.BaseSize;
  for (let i = 0; i < length;) {
    let [codepoint, codepointByteCount] = getCodepoint(text, i);
    const index = codepoint;
    if (codepoint === 0x3f) {
      codepointByteCount = 1;
    }
    if (codepoint === 0 || codepoint === 10) {
      textOffsetY += scale + lineSpacing / font.BaseSize * scale;
      textOffsetX = 0.0;
    } else {
      if (codepoint !== 32 && codepoint !== 9) {
        const vec = {
          X: position.X + textOffsetX,
          Y: position.Y,
          Z: position.Z + textOffsetY
        };
        drawTextCodepoint3D(font, codepoint, vec, fontSize, backface, tint);
      }
      textOffsetX += getTextWidth(font, index, fontSpacing, scale);
    }
    i += codepointByteCount;
  }
}

// measureText3D measures a text in 3D. For some reason `MeasureTextEx()`
// just doesn't seem to work, so I had to use this instead.
function measureText3D(font, text, fontSize, fontSpacing, lineSpacing) {
  const length = (text?.length ?? 0) | 0;
  let tempLen = 0;
  let lenCounter = 0;
  let tempTextWidth = 0;
  const scale = fontSize / font.BaseSize;
  let textHeight = scale;
  let textWidth = 0;
  let letter = 0;
  let index = 0;
  for (let i = 0; i < length; i++) {
    lenCounter++;
    let next = 0;
    [letter, next] = getCodepoint(text, i);
    index = letter;
    if (letter === 0x3f) {
      next = 1;
    }
    i += next - 1;
    if (letter !== 0 && letter !== 10) {
      textWidth += getTextWidth(font, index, fontSpacing, scale);
    } else {
      if (tempTextWidth < textWidth) {
        tempTextWidth = textWidth;
      }
      lenCounter = 0;
      textWidth = 0.0;
      textHeight += scale + lineSpacing / font.BaseSize * scale;
    }
    if (tempLen < lenCounter) {
      tempLen = lenCounter;
    }
  }
  if (tempTextWidth < textWidth) {
    tempTextWidth = textWidth;
  }
  const vec = {
    X: tempTextWidth + (tempLen - 1) * fontSpacing / font.BaseSize * scale,
    Y: 0.25,
    Z: textHeight
  };
  return $copy(vec);
}

// drawTextWave3D draws a 2D text in 3D space and wave the parts that start with `~~` and end with `~~`.
// This is a modified version of the original code by @Nighten found here https://github.com/NightenDushi/Raylib_DrawTextStyle
function drawTextWave3D(font, text, position, fontSize, fontSpacing, lineSpacing, backface, config, time, tint) {
  const length = (text?.length ?? 0) | 0;
  // TextOffsetY : Offset between lines (on line break '\n')
  // TextOffsetX : Offset X to next character to draw
  let textOffsetY = 0;
  let textOffsetX = 0;
  let wave = false;
  const scale = fontSize / font.BaseSize;
  for (let [i, k] = [0, 0]; i < length; k++) {
    let [codepoint, codepointByteCount] = getCodepoint(text, i);
    const index = codepoint;
    if (codepoint === 0x3f) {
      codepointByteCount = 1;
    }
    if (codepoint === 0 || codepoint === 10) {
      textOffsetY += scale + lineSpacing / font.BaseSize * scale;
      textOffsetX = 0.0;
      k = 0;
    } else if (codepoint === 126) {
      let r = 0;
      [r, codepointByteCount] = getCodepoint(text, i + 1);
      if (r === 126) {
        codepointByteCount += 1;
        wave = !wave;
      }
    } else {
      if (codepoint !== 32 && codepoint !== 9) {
        const pos = $copy(position);
        if (wave) {
          const kk = k;
          pos.X += sin(time * config.waveSpeed.X - kk * config.waveOffset.X) * config.waveRange.X;
          pos.Y += sin(time * config.waveSpeed.Y - kk * config.waveOffset.Y) * config.waveRange.Y;
          pos.Z += sin(time * config.waveSpeed.Z - kk * config.waveOffset.Z) * config.waveRange.Z;
        }
        const vec = {
          X: pos.X + textOffsetX,
          Y: pos.Y,
          Z: pos.Z + textOffsetY
        };
        drawTextCodepoint3D(font, codepoint, vec, fontSize, backface, tint);
      }
      textOffsetX += getTextWidth(font, index, fontSpacing, scale);
    }
    i += codepointByteCount;
  }
}

// measureTextWave3D measures a text in 3D ignoring the `~~` chars.
function measureTextWave3D(font, text, fontSize, fontSpacing, lineSpacing) {
  const length = (text?.length ?? 0) | 0;
  let tempLen = 0;
  let lenCounter = 0;
  let tempTextWidth = 0.0;
  const scale = fontSize / font.BaseSize;
  let textHeight = scale;
  let textWidth = 0.0;
  let letter = 0;
  let index = 0;
  for (let i = 0; i < length; i++) {
    lenCounter++;
    let next = 0;
    [letter, next] = getCodepoint(text, i);
    index = letter;
    if (letter === 0x3f) {
      next = 1;
    }
    i += next - 1;
    if (letter !== 0 && letter !== 10) {
      const [r] = getCodepoint(text, i + 1);
      if (letter === 126 && r === 126) {
        i++;
      } else {
        textWidth += getTextWidth(font, index, fontSpacing, scale);
      }
    } else {
      if (tempTextWidth < textWidth) {
        tempTextWidth = textWidth;
      }
      lenCounter = 0;
      textWidth = 0.0;
      textHeight += scale + lineSpacing / font.BaseSize * scale;
    }
    if (tempLen < lenCounter) {
      tempLen = lenCounter;
    }
  }
  if (tempTextWidth < textWidth) {
    tempTextWidth = textWidth;
  }
  const vec = {
    X: tempTextWidth + (tempLen - 1) * fontSpacing / font.BaseSize * scale,
    Y: 0.25,
    Z: textHeight
  };
  return $copy(vec);
}

// generateRandomColor generates a nice color with a random hue
function generateRandomColor(s, v) {
  const Phi = 0.618033988749895;
  let h = GetRandomValue(0, 360);
  h = $mod(h + h * Phi, 360.0);
  return ColorFromHSV(h, s, v);
}

// Return the code point and its width in JavaScript UTF-16 code units.
function getCodepoint(text, index) {
  const cp = text.codePointAt(index);
  return cp === undefined ? [0, 0] : [cp, cp > 0xffff ? 2 : 1];
}

// sin is just a convenience function to avoid a bunch of type conversions
function sin(value) {
  return Math.sin(value);
}
function getTextWidth(font, codepoint, spacing, scale) {
  return (metricsFor(font, codepoint).advance + spacing) / font.BaseSize * scale;
}
main();
