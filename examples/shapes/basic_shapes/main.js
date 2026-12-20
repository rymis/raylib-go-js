// Port of the raylib-go example: shapes/basic_shapes/main.go.

function main() {
  const screenWidth = 800;
  const screenHeight = 450;
  InitWindow(screenWidth, screenHeight, "raylib [shapes] example - basic shapes drawing");
  SetTargetFPS(60);
  while (!WindowShouldClose()) {
    BeginDrawing();
    ClearBackground(RayWhite);
    DrawText("some basic shapes available on raylib", 20, 20, 20, DarkGray);
    DrawLine(18, 42, screenWidth - 18, 42, Black);
    DrawCircle(Math.trunc(screenWidth / 4), 120, 35, DarkBlue);
    DrawCircleGradient({
      X: Math.trunc(screenWidth / 4),
      Y: 220
    }, 60, Green, SkyBlue);
    DrawCircleLines(Math.trunc(screenWidth / 4), 340, 80, DarkBlue);
    DrawRectangle(Math.trunc(screenWidth / 4) * 2 - 60, 100, 120, 60, Red);
    DrawRectangleGradientH(Math.trunc(screenWidth / 4) * 2 - 90, 170, 180, 130, Maroon, Gold);
    DrawRectangleLines(Math.trunc(screenWidth / 4) * 2 - 40, 320, 80, 60, Orange);
    DrawTriangle(NewVector2(screenWidth / 4 * 3, 80), NewVector2(screenWidth / 4 * 3 - 60, 150), NewVector2(screenWidth / 4 * 3 + 60, 150), Violet);
    DrawTriangleLines(NewVector2(screenWidth / 4 * 3, 160), NewVector2(screenWidth / 4 * 3 - 20, 230), NewVector2(screenWidth / 4 * 3 + 20, 230), DarkBlue);
    DrawPoly(NewVector2(screenWidth / 4 * 3, 320), 6, 80, 0, Brown);
    EndDrawing();
  }
  CloseWindow();
}
main();
