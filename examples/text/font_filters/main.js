// Port of the raylib-go example: text/font_filters/main.go.

const $exampleDir = process.argv.at(-1).replace(/[^/\\]*$/, "");
const $asset = path => !path || /^(?:[A-Za-z]:|[/\\])/.test(path) ? path : $exampleDir + path;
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

/*******************************************************************************************
*
*   raylib [text] example - Font filters
*
*   NOTE: After font loading, font texture atlas filter could be configured for a softer
*   display of the font when scaling it to different sizes, that way, it's not required
*   to generate multiple fonts at multiple sizes (as long as the scaling is not very different)
*
*   Example originally created with raylib 1.3, last time updated with raylib 4.2
*
*   Example licensed under an unmodified zlib/libpng license, which is an OSI-certified,
*   BSD-like license that allows static linking with closed source software
*
*   Copyright (c) 2015-2024 Ramon Santamaria (@raysan5)
*
********************************************************************************************/
const screenWidth = 800;
const screenHeight = 450;
function main() {
  InitWindow(screenWidth, screenHeight, "raylib [text] example - font filters");
  const msg = "Loaded Font";
  let font = LoadFontEx($asset("KAISG.ttf"), 96, null, 0);
  GenTextureMipmaps(font.Texture);
  let fontSize = font.BaseSize;
  const fontPosition = {
    X: 40.0,
    Y: screenHeight / 2.0 - 80.0
  };
  let textSize = {
    X: 0,
    Y: 0
  };
  SetTextureFilter(font.Texture, FilterPoint);
  let currentFontFilter = 0;
  SetTargetFPS(60);
  while (!WindowShouldClose()) {
    fontSize += GetMouseWheelMove() * 4.0;
    if (IsKeyPressed(KeyOne)) {
      SetTextureFilter(font.Texture, FilterPoint);
      currentFontFilter = 0;
    } else if (IsKeyPressed(KeyTwo)) {
      SetTextureFilter(font.Texture, FilterBilinear);
      currentFontFilter = 1;
    } else if (IsKeyPressed(KeyThree)) {
      SetTextureFilter(font.Texture, FilterTrilinear);
      currentFontFilter = 2;
    }
    textSize = MeasureTextEx(font, msg, fontSize, 0);
    if (IsKeyDown(KeyLeft)) {
      fontPosition.X -= 10;
    } else if (IsKeyDown(KeyRight)) {
      fontPosition.X += 10;
    }
    if (IsFileDropped()) {
      const droppedFiles = LoadDroppedFiles();
      if ($ext(droppedFiles[0]) === ".ttf") {
        UnloadFont(font);
        font = LoadFontEx($asset(droppedFiles[0]), fontSize | 0, null, 0);
      }
      UnloadDroppedFiles();
    }
    BeginDrawing();
    ClearBackground(RayWhite);
    DrawText("Use mouse wheel to change font size", 20, 20, 10, Gray);
    DrawText("Use KEY_RIGHT and KEY_LEFT to move text", 20, 40, 10, Gray);
    DrawText("Use 1, 2, 3 to change texture filter", 20, 60, 10, Gray);
    DrawText("Drop a new TTF font for dynamic loading", 20, 80, 10, DarkGray);
    DrawTextEx(font, msg, fontPosition, fontSize, 0, Black);
    DrawRectangle(0, screenHeight - 80, screenWidth, 80, LightGray);
    let text = $format("Font size: %02.02f", fontSize);
    DrawText(text, 20, screenHeight - 50, 10, DarkGray);
    text = $format("Text size: [%02.02f, %02.02f]", textSize.X, textSize.Y);
    DrawText(text, 20, screenHeight - 30, 10, DarkGray);
    DrawText("CURRENT TEXTURE FILTER:", 250, 400, 20, Gray);
    switch (currentFontFilter) {
      case 0:
        {
          DrawText("POINT", 570, 400, 20, Black);
          break;
        }
      case 1:
        {
          DrawText("BILINEAR", 570, 400, 20, Black);
          break;
        }
      case 2:
        {
          DrawText("TRILINEAR", 570, 400, 20, Black);
          break;
        }
    }
    EndDrawing();
  }
  UnloadFont(font);
  CloseWindow();
}
main();
