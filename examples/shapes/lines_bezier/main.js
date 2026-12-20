// Port of the raylib-go example: shapes/lines_bezier/main.go.

function main() {
  const screenWidth = 800;
  const screenHeight = 450;
  InitWindow(screenWidth, screenHeight, "raylib [shapes] example - cubic-bezier lines");
  let start = NewVector2(0, 0);
  let end = NewVector2(screenWidth, screenHeight);
  SetTargetFPS(60);
  while (!WindowShouldClose()) {
    if (IsMouseButtonDown(MouseLeftButton)) {
      start = GetMousePosition();
    } else if (IsMouseButtonDown(MouseRightButton)) {
      end = GetMousePosition();
    }
    BeginDrawing();
    ClearBackground(RayWhite);
    DrawText("USE MOUSE LEFT-RIGHT CLICK to DEFINE LINE START and END POINTS", 15, 20, 20, Gray);
    DrawLineBezier(start, end, 2.0, Red);
    EndDrawing();
  }
  CloseWindow();
}
main();
