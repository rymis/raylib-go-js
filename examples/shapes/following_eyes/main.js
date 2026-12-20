// Port of the raylib-go example: shapes/following_eyes/main.go.

function main() {
  const screenWidth = 1280;
  const screenHeight = 720;
  SetConfigFlags(FlagMsaa4xHint);
  InitWindow(screenWidth, screenHeight, "raylib [shapes] example - following eyes");
  const scleraLpos = NewVector2(Math.trunc(screenWidth / 2) - 100, Math.trunc(screenHeight / 2));
  const scleraRpos = NewVector2(Math.trunc(screenWidth / 2) + 100, Math.trunc(screenHeight / 2));
  const scleraRad = 80;
  let irisLpos = NewVector2(Math.trunc(screenWidth / 2) - 100, Math.trunc(screenHeight / 2));
  let irisRpos = NewVector2(Math.trunc(screenWidth / 2) + 100, Math.trunc(screenHeight / 2));
  const irisRad = 24;
  let angle = 0;
  let [dx, dy, dxx, dyy] = [0, 0, 0, 0];
  SetTargetFPS(60);
  SetMousePosition(0, 0);
  while (!WindowShouldClose()) {
    irisLpos = GetMousePosition();
    irisRpos = GetMousePosition();
    if (!CheckCollisionPointCircle(irisLpos, scleraLpos, scleraRad - 20)) {
      dx = irisLpos.X - scleraLpos.X;
      dy = irisLpos.Y - scleraLpos.Y;
      angle = Math.atan2(dy, dx);
      dxx = (scleraRad - irisRad) * Math.cos(angle);
      dyy = (scleraRad - irisRad) * Math.sin(angle);
      irisLpos.X = scleraLpos.X + dxx;
      irisLpos.Y = scleraLpos.Y + dyy;
    }
    if (!CheckCollisionPointCircle(irisRpos, scleraRpos, scleraRad - 20)) {
      dx = irisRpos.X - scleraRpos.X;
      dy = irisRpos.Y - scleraRpos.Y;
      angle = Math.atan2(dy, dx);
      dxx = (scleraRad - irisRad) * Math.cos(angle);
      dyy = (scleraRad - irisRad) * Math.sin(angle);
      irisRpos.X = scleraRpos.X + dxx;
      irisRpos.Y = scleraRpos.Y + dyy;
    }
    BeginDrawing();
    ClearBackground(RayWhite);
    DrawCircleV(scleraLpos, scleraRad, LightGray);
    DrawCircleV(irisLpos, irisRad, Red);
    DrawCircleV(irisLpos, 10, Black);
    DrawCircleV(scleraRpos, scleraRad, LightGray);
    DrawCircleV(irisRpos, irisRad, Orange);
    DrawCircleV(irisRpos, 10, Black);
    DrawFPS(screenWidth - 100, 10);
    EndDrawing();
  }
  CloseWindow();
}
main();
