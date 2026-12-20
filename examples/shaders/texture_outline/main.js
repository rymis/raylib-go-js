// Port of the raylib-go example: shaders/texture_outline/main.go.

const $exampleDir = process.argv.at(-1).replace(/[^/\\]*$/, "");
const $asset = path => !path || /^(?:[A-Za-z]:|[/\\])/.test(path) ? path : $exampleDir + path;
function main() {
  const screenWidth = 800;
  const screenHeight = 450;
  InitWindow(screenWidth, screenHeight, "raylib [shaders] example - texture outline");
  const texture = LoadTexture($asset("gopher.png"));
  const shader = LoadShader("", $asset("outline.fs"));
  const cnt = NewVector2(Math.trunc(screenWidth / 2), Math.trunc(screenHeight / 2));
  const outlineSize = [2];
  const outlineColor = [1, 0, 0, 1];
  const textureSize = [texture.Width, texture.Height];
  const outlineSizeLoc = GetShaderLocation(shader, "outlineSize");
  const outlineColorLoc = GetShaderLocation(shader, "outlineColor");
  const textureSizeLoc = GetShaderLocation(shader, "textureSize");
  SetShaderValue(shader, outlineSizeLoc, outlineSize, ShaderUniformFloat);
  SetShaderValue(shader, outlineColorLoc, outlineColor, ShaderUniformVec4);
  SetShaderValue(shader, textureSizeLoc, textureSize, ShaderUniformVec2);
  SetTargetFPS(60);
  while (!WindowShouldClose()) {
    if (IsKeyPressed(KeyUp)) {
      outlineSize[0]++;
    } else if (IsKeyPressed(KeyDown)) {
      outlineSize[0]--;
      if (outlineSize[0] < 1) {
        outlineSize[0] = 1;
      }
    }
    SetShaderValue(shader, outlineSizeLoc, outlineSize, ShaderUniformFloat);
    BeginDrawing();
    ClearBackground(RayWhite);
    BeginShaderMode(shader);
    DrawTexture(texture, (cnt.X | 0) - Math.trunc(texture.Width / 2), (cnt.Y | 0) - Math.trunc(texture.Height / 2), White);
    EndShaderMode();
    DrawText("UP/DOWN ARROW KEYS INCREASE OUTLINE THICKNESS", 10, 10, 10, Black);
    EndDrawing();
  }
  UnloadShader(shader);
  UnloadTexture(texture);
  CloseWindow();
}
main();
