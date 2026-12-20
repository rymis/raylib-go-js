// Port of the raylib-go example: shaders/eratosthenes/main.go.

const $exampleDir = process.argv.at(-1).replace(/[^/\\]*$/, "");
const $asset = path => !path || /^(?:[A-Za-z]:|[/\\])/.test(path) ? path : $exampleDir + path;
function main() {
  const screenWidth = 800;
  const screenHeight = 450;
  InitWindow(screenWidth, screenHeight, "raylib [shaders] example - Eratosthenes");
  const shader = LoadShader("", $asset("eratosthenes.fs"));
  const target = LoadRenderTexture(screenWidth, screenHeight);
  SetTargetFPS(60);
  while (!WindowShouldClose()) {
    BeginTextureMode(target);
    ClearBackground(Black);
    DrawRectangle(0, 0, GetScreenWidth() | 0, GetScreenHeight() | 0, Black);
    EndTextureMode();
    BeginDrawing();
    ClearBackground(RayWhite);
    BeginShaderMode(shader);
    DrawTextureRec(target.Texture, NewRectangle(0, 0, target.Texture.Width, target.Texture.Height), Vector2Zero(), White);
    EndShaderMode();
    EndDrawing();
  }
  UnloadShader(shader);
  UnloadRenderTexture(target);
  CloseWindow();
}
main();
