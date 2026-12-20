// Port of the raylib-go example: textures/image_generation/main.go.

const $copy = value => value === null || typeof value !== "object" ? value : Array.isArray(value) ? value.map($copy) : Object.fromEntries(Object.entries(value).map(([key, item]) => [key, $copy(item)]));
const numTextures = 7;
function main() {
  const screenWidth = 800;
  const screenHeight = 450;
  InitWindow(screenWidth | 0, screenHeight | 0, "raylib [textures] example - procedural images generation");
  const verticalGradient = GenImageGradientLinear(screenWidth, screenHeight, 0, Red, Blue);
  const horizontalGradient = GenImageGradientLinear(screenWidth, screenHeight, 90, Red, Blue);
  const radialGradient = GenImageGradientRadial(screenWidth, screenHeight, 0, White, Black);
  const checked = GenImageChecked(screenWidth, screenHeight, 32, 32, Red, Blue);
  const whiteNoise = GenImageWhiteNoise(screenWidth, screenHeight, 0.5);
  const cellular = GenImageCellular(screenWidth, screenHeight, 32);
  const textures = Array.from({
    length: numTextures
  }, () => null);
  textures[0] = LoadTextureFromImage(verticalGradient);
  textures[1] = LoadTextureFromImage(horizontalGradient);
  textures[2] = LoadTextureFromImage(radialGradient);
  textures[3] = LoadTextureFromImage(checked);
  textures[4] = LoadTextureFromImage(whiteNoise);
  textures[5] = LoadTextureFromImage(cellular);
  UnloadImage(verticalGradient);
  UnloadImage(horizontalGradient);
  UnloadImage(radialGradient);
  UnloadImage(checked);
  UnloadImage(whiteNoise);
  UnloadImage(cellular);
  let currentTexture = 0;
  SetTargetFPS(60);
  while (!WindowShouldClose()) {
    if (IsMouseButtonPressed(MouseLeftButton)) {
      currentTexture = (currentTexture + 1) % numTextures;
    }
    BeginDrawing();
    ClearBackground(RayWhite);
    DrawTexture(textures[currentTexture], 0, 0, White);
    DrawRectangle(30, 400, 325, 30, Fade(SkyBlue, 0.5));
    DrawRectangleLines(30, 400, 325, 30, Fade(White, 0.5));
    DrawText("MOUSE LEFT BUTTON to CYCLE PROCEDURAL TEXTURES", 40, 410, 10, White);
    switch (currentTexture) {
      case 0:
        {
          DrawText("VERTICAL GRADIENT", 560, 10, 20, RayWhite);
          break;
        }
      case 1:
        {
          DrawText("HORIZONTAL GRADIENT", 540, 10, 20, RayWhite);
          break;
        }
      case 2:
        {
          DrawText("RADIAL GRADIENT", 580, 10, 20, LightGray);
          break;
        }
      case 3:
        {
          DrawText("CHECKED", 680, 10, 20, RayWhite);
          break;
        }
      case 4:
        {
          DrawText("WHITE NOISE", 640, 10, 20, Red);
          break;
        }
      case 5:
        {
          DrawText("CELLULAR", 670, 10, 20, RayWhite);
          break;
        }
      default:
        {
          break;
        }
    }
    EndDrawing();
  }
  for (const t of textures ?? []) {
    UnloadTexture(t);
  }
  CloseWindow();
}
main();
