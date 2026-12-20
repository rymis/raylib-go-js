// Port of the raylib-go example: shapes/rectangle_scaling/main.go.

const mouseScaleMarkSize = 12;
const rec = NewRectangle(100, 100, 200, 80);
let mouseScaleReady = false;
let MouseScaleMode = false;
function main() {
  const screenWidth = 1280;
  const screenHeight = 720;
  InitWindow(screenWidth, screenHeight, "raylib [shapes] example - rectangle scaling mouse");
  SetTargetFPS(60);
  SetMousePosition(0, 0);
  while (!WindowShouldClose()) {
    const mousePos = GetMousePosition();
    if (CheckCollisionPointRec(mousePos, NewRectangle(rec.X + rec.Width - mouseScaleMarkSize, rec.Y + rec.Height - mouseScaleMarkSize, mouseScaleMarkSize, mouseScaleMarkSize))) {
      mouseScaleReady = true;
      if (IsMouseButtonPressed(MouseLeftButton)) {
        MouseScaleMode = true;
      }
    } else {
      mouseScaleReady = false;
    }
    if (MouseScaleMode) {
      mouseScaleReady = true;
      rec.Width = mousePos.X - rec.X;
      rec.Height = mousePos.Y - rec.Y;
      if (rec.Width < mouseScaleMarkSize) {
        rec.Width = rec.Width;
      }
      if (rec.Height < mouseScaleMarkSize) {
        rec.Height = rec.Width;
      }
      if (rec.Width > GetScreenWidth() - rec.X) {
        rec.Width = GetScreenWidth() - rec.X;
      }
      if (rec.Height > GetScreenHeight() - rec.Y) {
        rec.Height = GetScreenHeight() - rec.Y;
      }
      if (IsMouseButtonReleased(MouseLeftButton)) {
        MouseScaleMode = false;
      }
    }
    BeginDrawing();
    ClearBackground(RayWhite);
    DrawText("Scale rectangle dragging from bottom-right corner!", 10, 10, 20, Black);
    DrawRectangleRec(rec, Fade(Green, 0.5));
    if (mouseScaleReady) {
      DrawRectangleLinesEx(rec, 1, Red);
      DrawTriangle(NewVector2(rec.X + rec.Width - mouseScaleMarkSize, rec.Y + rec.Height), NewVector2(rec.X + rec.Width, rec.Y + rec.Height), NewVector2(rec.X + rec.Width, rec.Y + rec.Height - mouseScaleMarkSize), Red);
    }
    EndDrawing();
  }
  CloseWindow();
}
main();
