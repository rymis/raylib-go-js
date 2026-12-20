// Port of the raylib-go example: core/input_mouse/main.go.

const $copy = value => value === null || typeof value !== "object" ? value : Array.isArray(value) ? value.map($copy) : Object.fromEntries(Object.entries(value).map(([key, item]) => [key, $copy(item)]));
function main() {
  InitWindow(800, 450, "raylib [core] example - mouse input");
  SetTargetFPS(60);
  let ballColor = $copy(DarkBlue);
  while (!WindowShouldClose()) {
    const ballPosition = GetMousePosition();
    if (IsMouseButtonPressed(MouseLeftButton)) {
      ballColor = $copy(Maroon);
    } else if (IsMouseButtonPressed(MouseMiddleButton)) {
      ballColor = $copy(Lime);
    } else if (IsMouseButtonPressed(MouseRightButton)) {
      ballColor = $copy(DarkBlue);
    }
    BeginDrawing();
    ClearBackground(RayWhite);
    DrawCircleV(ballPosition, 40, ballColor);
    DrawText("move ball with mouse and click mouse button to change color", 10, 10, 20, DarkGray);
    EndDrawing();
  }
  CloseWindow();
}
main();
