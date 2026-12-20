// Port of the raylib-go example: textures/image_text/main.go.

const $exampleDir = process.argv.at(-1).replace(/[^/\\]*$/, "");
const $asset = path => !path || /^(?:[A-Za-z]:|[/\\])/.test(path) ? path : $exampleDir + path;
function main() {
  const screenWidth = 800;
  const screenHeight = 450;
  InitWindow(screenWidth, screenHeight, "raylib [textures] example - image text drawing");
  const font = LoadFontEx($asset("fonts/KAISG.ttf"), 64, null);
  const parrots = LoadImage($asset("parrots.png"));
  ImageDrawTextEx(parrots, NewVector2(20, 20), font, "[Parrots font drawing]", font.BaseSize, 0, White);
  const texture = LoadTextureFromImage(parrots);
  UnloadImage(parrots);
  const position = NewVector2(screenWidth / 2 - texture.Width / 2, screenHeight / 2 - texture.Height / 2 - 20);
  let showFont = false;
  SetTargetFPS(60);
  while (!WindowShouldClose()) {
    if (IsKeyDown(KeySpace)) {
      showFont = true;
    } else {
      showFont = false;
    }
    BeginDrawing();
    ClearBackground(RayWhite);
    if (!showFont) {
      DrawTextureV(texture, position, White);
      DrawTextEx(font, "[Parrots font drawing]", NewVector2(position.X + 20, position.Y + 20 + 280), font.BaseSize, 0, White);
    } else {
      DrawTexture(font.Texture, Math.trunc(screenWidth / 2) - Math.trunc(font.Texture.Width / 2), 50, Black);
    }
    DrawText("PRESS SPACE to SEE USED SPRITEFONT ", 290, 420, 10, DarkGray);
    EndDrawing();
  }
  UnloadTexture(texture);
  UnloadFont(font);
  CloseWindow();
}
main();
