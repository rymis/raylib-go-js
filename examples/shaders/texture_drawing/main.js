// Port of the raylib-go example: shaders/texture_drawing/main.go.

const $exampleDir = process.argv.at(-1).replace(/[^/\\]*$/, "");
const $asset = path => !path || /^(?:[A-Za-z]:|[/\\])/.test(path) ? path : $exampleDir + path;
function main() {
  const screenWidth = 800;
  const screenHeight = 450;
  InitWindow(screenWidth, screenHeight, "raylib [shaders] example - texture drawing");
  const imBlank = GenImageColor(1024, 1024, Blank);
  const texture = LoadTextureFromImage(imBlank);
  UnloadImage(imBlank);
  const shader = LoadShader("", $asset("cubes_panning.fs"));
  let time = [0];
  const timeLoc = GetShaderLocation(shader, "uTime");
  SetShaderValue(shader, timeLoc, time, ShaderUniformFloat);
  SetTargetFPS(60);
  while (!WindowShouldClose()) {
    time = null;
    time = [GetTime()];
    SetShaderValue(shader, timeLoc, time, ShaderUniformFloat);
    BeginDrawing();
    ClearBackground(RayWhite);
    BeginShaderMode(shader);
    DrawTexture(texture, 0, 0, White);
    EndShaderMode();
    DrawText("BACKGROUND is PAINTED and ANIMATED on SHADER!", 10, 10, 20, Maroon);
    EndDrawing();
  }
  UnloadShader(shader);
  CloseWindow();
}
main();
