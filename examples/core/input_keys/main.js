// Port of the raylib-go example: core/input_keys/main.go.

function main() {
  const screenWidth = 800;
  const screenHeight = 450;
  InitWindow(screenWidth, screenHeight, "raylib [core] example - keyboard input");
  const ballPosition = NewVector2(screenWidth / 2, screenHeight / 2);
  SetTargetFPS(60);
  while (!WindowShouldClose()) {
    if (IsKeyDown(KeyRight)) {
      ballPosition.X += 0.8;
    }
    if (IsKeyDown(KeyLeft)) {
      ballPosition.X -= 0.8;
    }
    if (IsKeyDown(KeyUp)) {
      ballPosition.Y -= 0.8;
    }
    if (IsKeyDown(KeyDown)) {
      ballPosition.Y += 0.8;
    }
    BeginDrawing();
    ClearBackground(RayWhite);
    DrawText("move the ball with arrow keys", 10, 10, 20, DarkGray);
    DrawCircleV(ballPosition, 50, Maroon);
    EndDrawing();
  }
  CloseWindow();
}
main();
