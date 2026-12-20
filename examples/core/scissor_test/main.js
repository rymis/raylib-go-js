// Port of the raylib-go example: core/scissor_test/main.go.

const $rectangleInt = r => ({
  X: Math.trunc(r.X),
  Y: Math.trunc(r.Y),
  Width: Math.trunc(r.Width),
  Height: Math.trunc(r.Height)
});
const screenW = 800;
const screenH = 450;
function main() {
  InitWindow(screenW, screenH, "raylib [core] example - scissor test");
  const scissorArea = NewRectangle(0, 0, 300, 300);
  let scissorMode = true;
  SetTargetFPS(60);
  while (!WindowShouldClose()) {
    if (IsKeyPressed(KeyS)) {
      scissorMode = !scissorMode;
    }
    scissorArea.X = GetMouseX();
    scissorArea.Y = GetMouseY();
    BeginDrawing();
    ClearBackground(RayWhite);
    if (scissorMode) {
      BeginScissorMode($rectangleInt(scissorArea).X, $rectangleInt(scissorArea).Y, $rectangleInt(scissorArea).Width, $rectangleInt(scissorArea).Height);
    }
    DrawRectangle(0, 0, screenW, screenH, Red);
    DrawText("MOVE MOUSE TO REVEAL TEXT", 190, 200, 20, Black);
    if (scissorMode) {
      EndScissorMode();
    }
    DrawRectangleLinesEx(scissorArea, 1, Black);
    DrawText("S KEY TO TOGGLE MODE", 10, 10, 20, Black);
    EndDrawing();
  }
  CloseWindow();
}
main();
