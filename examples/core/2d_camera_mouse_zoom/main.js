// Port of the raylib-go example: core/2d_camera_mouse_zoom/main.go.

const $copy = value => value === null || typeof value !== "object" ? value : Array.isArray(value) ? value.map($copy) : Object.fromEntries(Object.entries(value).map(([key, item]) => [key, $copy(item)]));

// ------------------------------------------------------------------------------------
// Program main entry point
// ------------------------------------------------------------------------------------
function main() {
  // Initialization
  //--------------------------------------------------------------------------------------
  const screenWidth = 800;
  const screenHeight = 450;
  InitWindow(screenWidth, screenHeight, "raylib [core] example - 2d camera mouse zoom");
  const camera = {
    Offset: {
      X: 0,
      Y: 0
    },
    Target: {
      X: 0,
      Y: 0
    },
    Rotation: 0,
    Zoom: 0
  };
  camera.Zoom = 1.0;
  SetTargetFPS(60);
  while (!WindowShouldClose()) {
    if (IsMouseButtonDown(MouseRightButton)) {
      let delta = GetMouseDelta();
      delta = Vector2Scale(delta, -1.0 / camera.Zoom);
      camera.Target = Vector2Add(camera.Target, delta);
    }
    const wheel = GetMouseWheelMove();
    if (wheel !== 0) {
      const mouseWorldPos = GetScreenToWorld2D(GetMousePosition(), camera);
      camera.Offset = GetMousePosition();
      camera.Target = $copy(mouseWorldPos);
      // Zoom increment
      const zoomIncrement = 0.125;
      camera.Zoom += wheel * zoomIncrement;
      if (camera.Zoom < zoomIncrement) {
        camera.Zoom = zoomIncrement;
      }
    }
    BeginDrawing();
    ClearBackground(Black);
    BeginMode2D(camera);
    PushMatrix();
    Translatef(0, 25 * 50, 0);
    Rotatef(90, 1, 0, 0);
    DrawGrid(100, 50);
    PopMatrix();
    DrawCircle(100, 100, 50, Yellow);
    EndMode2D();
    DrawText("Mouse right button drag to move, mouse wheel to zoom", 10, 10, 20, White);
    EndDrawing();
  }
  CloseWindow();
}
main();
