// Port of the raylib-go example: shapes/bouncing_ball/main.go.

function main() {
  const screenWidth = 1280;
  const screenHeight = 720;
  SetConfigFlags(FlagMsaa4xHint);
  InitWindow(screenWidth, screenHeight, "raylib [shapes] example - bouncing ball");
  const ballPos = NewVector2(screenWidth / 2, screenHeight / 2);
  const ballSpeed = NewVector2(5, 4);
  const ballRadius = 20;
  let pause = false;
  let frames = 0;
  SetTargetFPS(60);
  SetMousePosition(0, 0);
  while (!WindowShouldClose()) {
    if (IsKeyPressed(KeySpace)) {
      pause = !pause;
    }
    if (!pause) {
      ballPos.X += ballSpeed.X;
      ballPos.Y += ballSpeed.Y;
      if (ballPos.X >= screenWidth - ballRadius || ballPos.X <= ballRadius) {
        ballSpeed.X *= -1;
      }
      if (ballPos.Y >= screenHeight - ballRadius || ballPos.Y <= ballRadius) {
        ballSpeed.Y *= -1;
      }
    } else {
      frames++;
    }
    BeginDrawing();
    ClearBackground(RayWhite);
    DrawText("SPACE key to pause", 10, 10, 20, Black);
    DrawCircleV(ballPos, ballRadius, Red);
    if (pause && Math.trunc(frames / 30) % 2 === 0) {
      DrawText("PAUSED", 10, screenHeight - 40, 30, Black);
    }
    DrawFPS(screenWidth - 100, 10);
    EndDrawing();
  }
  CloseWindow();
}
main();
