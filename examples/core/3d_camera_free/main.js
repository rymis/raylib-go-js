// Port of the raylib-go example: core/3d_camera_free/main.go.

function main() {
  InitWindow(800, 450, "raylib [core] example - 3d camera free");
  const camera = {
    Position: {
      X: 0,
      Y: 0,
      Z: 0
    },
    Target: {
      X: 0,
      Y: 0,
      Z: 0
    },
    Up: {
      X: 0,
      Y: 0,
      Z: 0
    },
    Fovy: 0,
    Projection: 0
  };
  camera.Position = NewVector3(10.0, 10.0, 10.0);
  camera.Target = NewVector3(0.0, 0.0, 0.0);
  camera.Up = NewVector3(0.0, 1.0, 0.0);
  camera.Fovy = 45.0;
  camera.Projection = CameraPerspective;
  const cubePosition = NewVector3(0.0, 0.0, 0.0);
  SetTargetFPS(60);
  while (!WindowShouldClose()) {
    UpdateCamera(camera, CameraFree);
    if (IsKeyDown(KeyZ)) {
      camera.Target = NewVector3(0.0, 0.0, 0.0);
    }
    BeginDrawing();
    ClearBackground(RayWhite);
    BeginMode3D(camera);
    DrawCube(cubePosition, 2.0, 2.0, 2.0, Red);
    DrawCubeWires(cubePosition, 2.0, 2.0, 2.0, Maroon);
    DrawGrid(10, 1.0);
    EndMode3D();
    DrawRectangle(10, 10, 320, 133, Fade(SkyBlue, 0.5));
    DrawRectangleLines(10, 10, 320, 133, Blue);
    DrawText("Free camera default controls:", 20, 20, 10, Black);
    DrawText("- Mouse Wheel to Zoom in-out", 40, 40, 10, DarkGray);
    DrawText("- Mouse Wheel Pressed to Pan", 40, 60, 10, DarkGray);
    DrawText("- Z to zoom to (0, 0, 0)", 40, 120, 10, DarkGray);
    EndDrawing();
  }
  CloseWindow();
}
main();
