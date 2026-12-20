// Port of the raylib-go example: core/mouse_wheel/main.go.

function main() {
  const screenWidth = 800;
  const screenHeight = 450;
  InitWindow(screenWidth, screenHeight, "raylib [core] example - mouse wheel");
  let boxPositionY = Math.trunc(screenHeight / 2) - 40;
  const scrollSpeed = 4;
  SetTargetFPS(60);
  while (!WindowShouldClose()) {
    boxPositionY -= (GetMouseWheelMove() | 0) * scrollSpeed;
    BeginDrawing();
    ClearBackground(RayWhite);
    DrawRectangle(Math.trunc(screenWidth / 2) - 40, boxPositionY, 80, 80, Maroon);
    DrawText("Use mouse wheel to move the square up and down!", 10, 10, 20, Gray);
    DrawText(`Box position Y: ${Math.trunc(boxPositionY)}`, 10, 40, 20, LightGray);
    EndDrawing();
  }
  CloseWindow();
}
main();
