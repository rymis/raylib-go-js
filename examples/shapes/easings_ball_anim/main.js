// Port of the raylib-go example: shapes/easings_ball_anim/main.go.

const $easeCubicOut = (t, b, c, d) => b + c * (1 + (t / d - 1) ** 3);
function $easeElasticIn(t, b, c, d) {
  if (t === 0 || t === d) return t === 0 ? b : b + c;
  const x = t / d - 1;
  return b - c * 2 ** (10 * x) * Math.sin((x - 0.075) * 2 * Math.PI / 0.3);
}
function $easeElasticOut(t, b, c, d) {
  if (t === 0 || t === d) return t === 0 ? b : b + c;
  const x = t / d;
  return b + c + c * 2 ** (-10 * x) * Math.sin((x - 0.075) * 2 * Math.PI / 0.3);
}
function main() {
  const screenWidth = 800;
  const screenHeight = 450;
  SetConfigFlags(FlagMsaa4xHint);
  InitWindow(screenWidth, screenHeight, "raylib [shapes] example - easings ball anim");
  let ballPosX = -100;
  let ballRadius = 20;
  let ballAlpha = 0;
  let state = 0;
  let frames = 0;
  SetTargetFPS(60);
  while (!WindowShouldClose()) {
    if (state === 0) {
      frames++;
      ballPosX = Math.trunc($easeElasticOut(frames, -100, Math.trunc(screenWidth / 2) + 100, 100));
      if (frames >= 100) {
        frames = 0;
        state = 1;
      }
    } else if (state === 1) {
      frames++;
      ballRadius = Math.trunc($easeElasticIn(frames, 20, 500, 150));
      if (frames >= 150) {
        frames = 0;
        state = 2;
      }
    } else if (state === 2) {
      frames++;
      ballAlpha = $easeCubicOut(frames, 0, 1, 150);
      if (frames >= 150) {
        frames = 0;
        state = 3;
      }
    } else if (state === 3) {
      if (IsKeyPressed(KeyEnter)) {
        ballPosX = -100;
        ballRadius = 20;
        ballAlpha = 0;
        state = 0;
      }
    }
    if (IsKeyPressed(KeyR)) {
      frames = 0;
    }
    BeginDrawing();
    ClearBackground(RayWhite);
    if (state >= 2) {
      DrawRectangle(0, 0, screenWidth, screenHeight, Green);
    }
    DrawCircle(ballPosX | 0, 200, ballRadius, Fade(Red, 1 - ballAlpha));
    if (state === 3) {
      const textlen = MeasureText("press ENTER to replay", 20);
      DrawText("press ENTER to replay", Math.trunc(screenWidth / 2) - Math.trunc(textlen / 2), 200, 20, Black);
    }
    EndDrawing();
  }
  CloseWindow();
}
main();
