// Port of the raylib-go example: shapes/logo_raylib/main.go.

function main() {
  const screenWidth = 800;
  const screenHeight = 450;
  InitWindow(screenWidth, screenHeight, "raylib [shapes] example - raylib logo using shapes");
  SetTargetFPS(60);
  while (!WindowShouldClose()) {
    BeginDrawing();
    ClearBackground(RayWhite);
    DrawRectangle(Math.trunc(screenWidth / 2) - 128, Math.trunc(screenHeight / 2) - 128, 256, 256, Black);
    DrawRectangle(Math.trunc(screenWidth / 2) - 112, Math.trunc(screenHeight / 2) - 112, 224, 224, RayWhite);
    DrawText("raylib", Math.trunc(screenWidth / 2) - 44, Math.trunc(screenHeight / 2) + 48, 50, Black);
    DrawText("this is NOT a texture!", 350, 370, 10, Gray);
    EndDrawing();
  }
  CloseWindow();
}
main();
