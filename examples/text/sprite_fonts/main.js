// Port of the raylib-go example: text/sprite_fonts/main.go.

const $exampleDir = process.argv.at(-1).replace(/[^/\\]*$/, "");
const $asset = path => !path || /^(?:[A-Za-z]:|[/\\])/.test(path) ? path : $exampleDir + path;
function main() {
  const screenWidth = 800;
  const screenHeight = 450;
  InitWindow(screenWidth, screenHeight, "raylib [text] example - sprite fonts usage");
  const msg1 = "THIS IS A custom SPRITE FONT...";
  const msg2 = "...and this is ANOTHER CUSTOM font...";
  const msg3 = "...and a THIRD one! GREAT! :D";
  const font1 = LoadFont($asset("fonts/custom_mecha.png"));
  const font2 = LoadFont($asset("fonts/custom_alagard.png"));
  const font3 = LoadFont($asset("fonts/custom_jupiter_crash.png"));
  const fontPosition1 = {
    X: 0,
    Y: 0
  };
  const fontPosition2 = {
    X: 0,
    Y: 0
  };
  const fontPosition3 = {
    X: 0,
    Y: 0
  };
  fontPosition1.X = screenWidth / 2 - MeasureTextEx(font1, msg1, font1.BaseSize, -3).X / 2;
  fontPosition1.Y = screenHeight / 2 - font1.BaseSize / 2 - 80;
  fontPosition2.X = screenWidth / 2 - MeasureTextEx(font2, msg2, font2.BaseSize, -2).X / 2;
  fontPosition2.Y = screenHeight / 2 - font2.BaseSize / 2 - 10;
  fontPosition3.X = screenWidth / 2 - MeasureTextEx(font3, msg3, font3.BaseSize, 2).X / 2;
  fontPosition3.Y = screenHeight / 2 - font3.BaseSize / 2 + 50;
  SetTargetFPS(60);
  while (!WindowShouldClose()) {
    BeginDrawing();
    ClearBackground(RayWhite);
    DrawTextEx(font1, msg1, fontPosition1, font1.BaseSize, -3, White);
    DrawTextEx(font2, msg2, fontPosition2, font2.BaseSize, -2, White);
    DrawTextEx(font3, msg3, fontPosition3, font3.BaseSize, 2, White);
    EndDrawing();
  }
  UnloadFont(font1);
  UnloadFont(font2);
  UnloadFont(font3);
  CloseWindow();
}
main();
