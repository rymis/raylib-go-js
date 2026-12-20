// Port of the raylib-go example: shapes/collision_area/main.go.

const screenWidth = 1280;
const screenHeight = 720;
let pause = false;
const collision = false;
let boxCollision = {
  X: 0,
  Y: 0,
  Width: 0,
  Height: 0
};
const screenUpperLimit = 40;
let boxAspeedX = 4;
function main() {
  InitWindow(screenWidth, screenHeight, "raylib [shapes] example - collision area");
  SetTargetFPS(60);
  const boxA = NewRectangle(10, Math.trunc(GetScreenHeight() / 2) - 50, 200, 100);
  const boxB = NewRectangle(Math.trunc(GetScreenWidth() / 2) - 30, Math.trunc(GetScreenHeight() / 2) - 30, 60, 60);
  while (!WindowShouldClose()) {
    const mousePos = GetMousePosition();
    if (!pause) {
      boxA.X += boxAspeedX;
    }
    if (boxA.X + boxA.Width >= GetScreenWidth() || boxA.X <= 0) {
      boxAspeedX *= -1;
    }
    boxB.X = mousePos.X - boxB.Width / 2;
    boxB.Y = mousePos.Y - boxB.Height / 2;
    if (boxB.X + boxB.Width >= GetScreenWidth()) {
      boxB.X = GetScreenWidth() - boxB.Width;
    } else if (boxB.X <= 0) {
      boxB.X = 0;
    }
    if (boxB.Y + boxB.Height >= GetScreenHeight()) {
      boxB.Y = GetScreenHeight() - boxB.Height;
    } else if (boxB.X <= screenUpperLimit) {
      boxB.Y = screenUpperLimit;
    }
    const collision = CheckCollisionRecs(boxA, boxB);
    if (collision) {
      boxCollision = GetCollisionRec(boxA, boxB);
    }
    if (IsKeyPressed(KeySpace)) {
      pause = !pause;
    }
    BeginDrawing();
    ClearBackground(RayWhite);
    if (collision) {
      DrawRectangle(0, 0, screenWidth, screenUpperLimit | 0, Red);
      DrawRectangleRec(boxCollision, Lime);
      DrawText("COLLISION", (Math.trunc(GetScreenWidth() / 2) | 0) - Math.trunc(MeasureText("COLLISION", 20) / 2), (screenUpperLimit / 2 | 0) - 10, 20, Black);
      DrawText("Collision Area: " + String(boxCollision.Width * boxCollision.Height), (Math.trunc(GetScreenWidth() / 2) | 0) - 100, screenUpperLimit + 10 | 0, 20, Black);
    } else {
      DrawRectangle(0, 0, screenWidth, screenUpperLimit | 0, Black);
    }
    DrawRectangleRec(boxA, Orange);
    DrawRectangleRec(boxB, Blue);
    DrawText("Press SPACE to PAUSE/RESUME", 20, (GetScreenHeight() | 0) - 35, 20, Black);
    EndDrawing();
  }
  CloseWindow();
}
main();
