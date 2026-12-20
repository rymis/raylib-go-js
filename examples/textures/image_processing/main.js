// Port of the raylib-go example: textures/image_processing/main.go.

const $exampleDir = process.argv.at(-1).replace(/[^/\\]*$/, "");
const $asset = path => !path || /^(?:[A-Za-z]:|[/\\])/.test(path) ? path : $exampleDir + path;
const $copy = value => value === null || typeof value !== "object" ? value : Array.isArray(value) ? value.map($copy) : Object.fromEntries(Object.entries(value).map(([key, item]) => [key, $copy(item)]));
const numProcesses = 8;
// Process
const None = 0;
const ColorGrayscale = 1;
const ColorTint = 2;
const ColorInvert = 3;
const ColorContrast = 4;
const ColorBrightness = 5;
const FlipVertical = 6;
const FlipHorizontal = 7;
const processText = ["NO PROCESSING", "COLOR GRAYSCALE", "COLOR TINT", "COLOR INVERT", "COLOR CONTRAST", "COLOR BRIGHTNESS", "FLIP VERTICAL", "FLIP HORIZONTAL"];
function main() {
  const screenWidth = 800;
  const screenHeight = 450;
  InitWindow(screenWidth, screenHeight, "raylib [textures] example - image processing");
  let image = LoadImage($asset("parrots.png"));
  ImageFormat(image, UncompressedR8g8b8a8);
  const texture = LoadTextureFromImage(image);
  let currentProcess = None;
  let textureReload = false;
  const selectRecs = Array.from({
    length: numProcesses
  }, () => ({
    X: 0,
    Y: 0,
    Width: 0,
    Height: 0
  }));
  for (let i = 0; i < numProcesses; i++) {
    selectRecs[i] = NewRectangle(40, 50 + 32 * i, 150, 30);
  }
  SetTargetFPS(60);
  while (!WindowShouldClose()) {
    if (IsKeyPressed(KeyDown)) {
      currentProcess++;
      if (currentProcess > 7) {
        currentProcess = 0;
      }
      textureReload = true;
    } else if (IsKeyPressed(KeyUp)) {
      currentProcess--;
      if (currentProcess < 0) {
        currentProcess = 7;
      }
      textureReload = true;
    }
    if (textureReload) {
      UnloadImage(image);
      image = LoadImage($asset("parrots.png"));
      switch (currentProcess) {
        case ColorGrayscale:
          {
            ImageColorGrayscale(image);
            break;
          }
        case ColorTint:
          {
            ImageColorTint(image, Green);
            break;
          }
        case ColorInvert:
          {
            ImageColorInvert(image);
            break;
          }
        case ColorContrast:
          {
            ImageColorContrast(image, -40);
            break;
          }
        case ColorBrightness:
          {
            ImageColorBrightness(image, -80);
            break;
          }
        case FlipVertical:
          {
            ImageFlipVertical(image);
            break;
          }
        case FlipHorizontal:
          {
            ImageFlipHorizontal(image);
            break;
          }
        default:
          {
            break;
          }
      }
      const pixels = LoadImageColors(image);
      UpdateTexture(texture, pixels);
      textureReload = false;
    }
    BeginDrawing();
    ClearBackground(RayWhite);
    DrawText("IMAGE PROCESSING:", 40, 30, 10, DarkGray);
    for (let i = 0; i < numProcesses; i++) {
      if (i === currentProcess) {
        DrawRectangleRec(selectRecs[i], SkyBlue);
        DrawRectangleLines(selectRecs[i].X | 0, selectRecs[i].Y | 0, selectRecs[i].Width | 0, selectRecs[i].Height | 0, Blue);
        DrawText(processText[i], (selectRecs[i].X + selectRecs[i].Width / 2 | 0) - Math.trunc(MeasureText(processText[i], 10) / 2), (selectRecs[i].Y | 0) + 11, 10, DarkBlue);
      } else {
        DrawRectangleRec(selectRecs[i], LightGray);
        DrawRectangleLines(selectRecs[i].X | 0, selectRecs[i].Y | 0, selectRecs[i].Width | 0, selectRecs[i].Height | 0, Gray);
        DrawText(processText[i], (selectRecs[i].X + selectRecs[i].Width / 2 | 0) - Math.trunc(MeasureText(processText[i], 10) / 2), (selectRecs[i].Y | 0) + 11, 10, DarkGray);
      }
    }
    DrawTexture(texture, screenWidth - texture.Width - 60, Math.trunc(screenHeight / 2) - Math.trunc(texture.Height / 2), White);
    DrawRectangleLines(screenWidth - texture.Width - 60, Math.trunc(screenHeight / 2) - Math.trunc(texture.Height / 2), texture.Width, texture.Height, Black);
    EndDrawing();
  }
  UnloadTexture(texture);
  CloseWindow();
}
main();
