// Port of the raylib-go example: shaders/multi_sample2d/main.go.

const $exampleDir = process.argv.at(-1).replace(/[^/\\]*$/, "");
const $asset = path => !path || /^(?:[A-Za-z]:|[/\\])/.test(path) ? path : $exampleDir + path;
function main() {
  const screenWidth = 800;
  const screenHeight = 450;
  SetConfigFlags(FlagMsaa4xHint);
  InitWindow(screenWidth, screenHeight, "raylib [shaders] example - multiple sample2D");
  const imRed = GenImageColor(Math.trunc(screenWidth), Math.trunc(screenHeight), NewColor(255, 0, 0, 255));
  const texRed = LoadTextureFromImage(imRed);
  UnloadImage(imRed);
  const imBlue = GenImageColor(Math.trunc(screenWidth), Math.trunc(screenHeight), NewColor(0, 0, 255, 255));
  const texBlue = LoadTextureFromImage(imBlue);
  UnloadImage(imBlue);
  const shader = LoadShader("", $asset("color_mix.fs"));
  const texBlueLoc = GetShaderLocation(shader, "texture1");
  const dividerLoc = GetShaderLocation(shader, "divider");
  const dividerValue = [0.5];
  SetTargetFPS(60);
  while (!WindowShouldClose()) {
    if (IsKeyDown(KeyRight)) {
      dividerValue[0] += 0.01;
    } else if (IsKeyDown(KeyLeft)) {
      dividerValue[0] -= 0.01;
    }
    if (dividerValue[0] < 0) {
      dividerValue[0] = 0;
    } else if (dividerValue[0] > 1) {
      dividerValue[0] = 1;
    }
    SetShaderValue(shader, dividerLoc, dividerValue, ShaderUniformFloat);
    BeginDrawing();
    ClearBackground(RayWhite);
    BeginShaderMode(shader);
    SetShaderValueTexture(shader, texBlueLoc, texBlue);
    DrawTexture(texRed, 0, 0, White);
    EndShaderMode();
    DrawText("USE LEFT/RIGHT ARROW KEYS TO MIX COLORS", 15, 17, 20, Black);
    DrawText("USE LEFT/RIGHT ARROW KEYS TO MIX COLORS", 16, 16, 20, White);
    EndDrawing();
  }
  UnloadShader(shader);
  UnloadTexture(texRed);
  UnloadTexture(texBlue);
  CloseWindow();
}
main();
