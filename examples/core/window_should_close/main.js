// Port of the raylib-go example: core/window_should_close/main.go.

const screenWidth = 850;
const screenHeight = 480;
function main() {
  InitWindow(screenWidth, screenHeight, "raylib [core] example - window should close");
  SetExitKey(KeyNull);
  let exitWindowRequested = false;
  let exitWindow = false;
  SetTargetFPS(60);
  while (!exitWindow) {
    if (WindowShouldClose() || IsKeyPressed(KeyEscape)) {
      exitWindowRequested = true;
    }
    if (exitWindowRequested) {
      if (IsKeyPressed(KeyY)) {
        exitWindow = true;
      } else if (IsKeyPressed(KeyN)) {
        exitWindowRequested = false;
      }
    }
    BeginDrawing();
    ClearBackground(RayWhite);
    if (exitWindowRequested) {
      DrawRectangle(0, 100, screenWidth, 200, Black);
      DrawText("Are you sure you want to exit the program? [Y/N]", 40, 180, 30, White);
    } else {
      DrawText("Try to close the window to get confirmation message!", 120, 200, 20, LightGray);
    }
    EndDrawing();
  }
  CloseWindow();
}
main();
