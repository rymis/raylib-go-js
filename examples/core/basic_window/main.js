// Port of the raylib-go example: core/basic_window/main.go.

function main() {
  SetConfigFlags(FlagVsyncHint);
  InitWindow(800, 450, "raylib [core] example - basic window");
  while (!WindowShouldClose()) {
    BeginDrawing();
    ClearBackground(RayWhite);
    DrawText("Congrats! You created your first window!", 190, 200, 20, LightGray);
    EndDrawing();
  }
  CloseWindow();
}
main();
