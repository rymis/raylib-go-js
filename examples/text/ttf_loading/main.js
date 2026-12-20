// Port of the raylib-go example: text/ttf_loading/main.go.

const $exampleDir = process.argv.at(-1).replace(/[^/\\]*$/, "");
const $asset = path => !path || /^(?:[A-Za-z]:|[/\\])/.test(path) ? path : $exampleDir + path;
const $copy = value => value === null || typeof value !== "object" ? value : Array.isArray(value) ? value.map($copy) : Object.fromEntries(Object.entries(value).map(([key, item]) => [key, $copy(item)]));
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
function main() {
  const screenWidth = 800;
  const screenHeight = 450;
  InitWindow(screenWidth, screenHeight, "raylib [text] example - ttf loading");
  const msg = "TTF Font";
  let font = LoadFontEx($asset("fonts/KAISG.ttf"), 96, null);
  GenTextureMipmaps(font.Texture);
  let fontSize = font.BaseSize;
  const fontPosition = NewVector2(40, screenHeight / 2 + 50);
  let textSize = {
    X: 0,
    Y: 0
  };
  SetTextureFilter(font.Texture, FilterPoint);
  let currentFontFilter = 0;
  let count = 0;
  let droppedFiles = Array.from({
    length: 0
  }, () => "");
  SetTargetFPS(60);
  while (!WindowShouldClose()) {
    fontSize += GetMouseWheelMove() * 4.0 | 0;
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
      droppedFiles = LoadDroppedFiles();
      count = droppedFiles?.length ?? 0;
      if (count === 1) {
        UnloadFont(font);
        font = LoadFontEx($asset(droppedFiles[0]), fontSize, null);
        UnloadDroppedFiles();
      }
    }
    BeginDrawing();
    ClearBackground(RayWhite);
    DrawText("Use mouse wheel to change font size", 20, 20, 10, Gray);
    DrawText("Use KEY_RIGHT and KEY_LEFT to move text", 20, 40, 10, Gray);
    DrawText("Use 1, 2, 3 to change texture filter", 20, 60, 10, Gray);
    DrawText("Drop a new TTF font for dynamic loading", 20, 80, 10, DarkGray);
    DrawTextEx(font, msg, fontPosition, fontSize, 0, Black);
    DrawRectangle(0, screenHeight - 80, screenWidth, 80, LightGray);
    DrawText($format("Font size: %02.02f", fontSize), 20, screenHeight - 50, 10, DarkGray);
    DrawText($format("Text size: [%02.02f, %02.02f]", textSize.X, textSize.Y), 20, screenHeight - 30, 10, DarkGray);
    DrawText("CURRENT TEXTURE FILTER:", 250, 400, 20, Gray);
    if (currentFontFilter === 0) {
      DrawText("POINT", 570, 400, 20, Black);
    } else if (currentFontFilter === 1) {
      DrawText("BILINEAR", 570, 400, 20, Black);
    } else if (currentFontFilter === 2) {
      DrawText("TRILINEAR", 570, 400, 20, Black);
    }
    EndDrawing();
  }
  UnloadFont(font);
  UnloadDroppedFiles();
  CloseWindow();
}
main();
