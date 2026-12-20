// Port of the raylib-go example: shaders/shapes_textures/main.go.

const $exampleDir = process.argv.at(-1).replace(/[^/\\]*$/, "");
const $asset = path => !path || /^(?:[A-Za-z]:|[/\\])/.test(path) ? path : $exampleDir + path;
function main() {
  const screenWidth = 800;
  const screenHeight = 450;
  InitWindow(screenWidth, screenHeight, "raylib [shaders] example - shapes and texture shaders");
  const fudesumi = LoadTexture($asset("fudesumi.png"));
  const shader = LoadShader($asset("glsl330/base.vs"), $asset("glsl330/grayscale.fs"));
  SetTargetFPS(60);
  while (!WindowShouldClose()) {
    BeginDrawing();
    ClearBackground(RayWhite);
    DrawText("USING DEFAULT SHADER", 20, 40, 10, Red);
    DrawCircle(80, 120, 35, DarkBlue);
    DrawCircleGradient({
      X: 80,
      Y: 220
    }, 60, Green, SkyBlue);
    DrawCircleLines(80, 340, 80, DarkBlue);
    BeginShaderMode(shader);
    DrawText("USING CUSTOM SHADER", 190, 40, 10, Red);
    DrawRectangle(250 - 60, 90, 120, 60, Red);
    DrawRectangleGradientH(250 - 90, 170, 180, 130, Maroon, Gold);
    DrawRectangleLines(250 - 40, 320, 80, 60, Orange);
    EndShaderMode();
    DrawText("USING DEFAULT SHADER", 370, 40, 10, Red);
    DrawTriangle(NewVector2(430, 80), NewVector2(430 - 60, 150), NewVector2(430 + 60, 150), Violet);
    DrawTriangleLines(NewVector2(430, 160), NewVector2(430 - 20, 230), NewVector2(430 + 20, 230), DarkBlue);
    DrawPoly(NewVector2(430, 320), 6, 80, 0, Brown);
    BeginShaderMode(shader);
    DrawTexture(fudesumi, 500, -30, White);
    EndShaderMode();
    DrawText("(c) Fudesumi sprite by Eiden Marsal", 380, screenHeight - 20, 10, Gray);
    EndDrawing();
  }
  UnloadShader(shader);
  UnloadTexture(fudesumi);
  CloseWindow();
}
main();
