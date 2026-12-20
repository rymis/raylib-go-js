// Port of the raylib-go example: core/drop_files/main.go.

function main() {
  const screenWidth = 800;
  const screenHeight = 450;
  InitWindow(screenWidth, screenHeight, "raylib [core] example - drop files");
  SetTargetFPS(60);
  let count = 0;
  let droppedFiles = null;
  while (!WindowShouldClose()) {
    if (IsFileDropped()) {
      droppedFiles = LoadDroppedFiles();
      count = droppedFiles?.length ?? 0;
    }
    BeginDrawing();
    ClearBackground(RayWhite);
    if (count === 0) {
      DrawText("Drop your files to this window!", 100, 40, 20, DarkGray);
    } else {
      DrawText("Dropped files:", 100, 40, 20, DarkGray);
      for (let i = 0; i < count; i++) {
        if (i % 2 === 0) {
          DrawRectangle(0, 85 + 40 * i | 0, screenWidth, 40, Fade(LightGray, 0.5));
        } else {
          DrawRectangle(0, 85 + 40 * i | 0, screenWidth, 40, Fade(LightGray, 0.3));
        }
        DrawText(droppedFiles[i], 120, 100 + i * 40 | 0, 10, Gray);
      }
      DrawText("Drop new files...", 100, 150 + count * 40 | 0, 20, DarkGray);
    }
    EndDrawing();
  }
  UnloadDroppedFiles();
  CloseWindow();
}
main();
