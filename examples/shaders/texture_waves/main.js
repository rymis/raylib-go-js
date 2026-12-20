// Port of the raylib-go example: shaders/texture_waves/main.go.

const $exampleDir = process.argv.at(-1).replace(/[^/\\]*$/, "");
const $asset = path => !path || /^(?:[A-Za-z]:|[/\\])/.test(path) ? path : $exampleDir + path;
function main() {
  const screenWidth = 800;
  const screenHeight = 450;
  InitWindow(screenWidth, screenHeight, "raylib [shaders] example - texture waves");
  const texture = LoadTexture($asset("space.png"));
  const shader = LoadShader("", $asset("wave.fs"));
  const secondsLoc = GetShaderLocation(shader, "seconds");
  const freqXLoc = GetShaderLocation(shader, "freqX");
  const freqYLoc = GetShaderLocation(shader, "freqY");
  const ampXLoc = GetShaderLocation(shader, "ampX");
  const ampYLoc = GetShaderLocation(shader, "ampY");
  const speedXLoc = GetShaderLocation(shader, "speedX");
  const speedYLoc = GetShaderLocation(shader, "speedY");
  const freqX = [25];
  const freqY = [25];
  const ampX = [5];
  const ampY = [5];
  const speedX = [8];
  const speedY = [8];
  const screensize = [GetScreenWidth(), GetScreenHeight()];
  SetShaderValue(shader, GetShaderLocation(shader, "size"), screensize, ShaderUniformVec2);
  SetShaderValue(shader, freqXLoc, freqX, ShaderUniformFloat);
  SetShaderValue(shader, freqYLoc, freqY, ShaderUniformFloat);
  SetShaderValue(shader, ampXLoc, ampX, ShaderUniformFloat);
  SetShaderValue(shader, ampYLoc, ampY, ShaderUniformFloat);
  SetShaderValue(shader, speedXLoc, speedX, ShaderUniformFloat);
  SetShaderValue(shader, speedYLoc, speedY, ShaderUniformFloat);
  const seconds = [0];
  SetTargetFPS(60);
  while (!WindowShouldClose()) {
    seconds[0] += GetFrameTime();
    SetShaderValue(shader, secondsLoc, seconds, ShaderUniformFloat);
    BeginDrawing();
    ClearBackground(RayWhite);
    BeginShaderMode(shader);
    DrawTexture(texture, 0, 0, White);
    DrawTexture(texture, texture.Width, 0, White);
    EndShaderMode();
    EndDrawing();
  }
  UnloadShader(shader);
  UnloadTexture(texture);
  CloseWindow();
}
main();
