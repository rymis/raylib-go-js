// Port of the raylib-go example: core/world_screen/main.go.

function main() {
  const screenWidth = 800;
  const screenHeight = 450;
  InitWindow(screenWidth, screenHeight, "raylib [core] example - 3d camera free");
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
  const cubePosition = NewVector3(0.0, 0.0, 0.0);
  let cubeScreenPosition = {
    X: 0,
    Y: 0
  };
  SetTargetFPS(60);
  while (!WindowShouldClose()) {
    UpdateCamera(camera, CameraFree);
    cubeScreenPosition = GetWorldToScreen(NewVector3(cubePosition.X, cubePosition.Y + 2.5, cubePosition.Z), camera);
    BeginDrawing();
    ClearBackground(RayWhite);
    BeginMode3D(camera);
    DrawCube(cubePosition, 2.0, 2.0, 2.0, Red);
    DrawCubeWires(cubePosition, 2.0, 2.0, 2.0, Maroon);
    DrawGrid(10, 1.0);
    EndMode3D();
    DrawText("Enemy: 100 / 100", (cubeScreenPosition.X | 0) - Math.trunc(MeasureText("Enemy: 100 / 100", 20) / 2), cubeScreenPosition.Y | 0, 20, Black);
    DrawText("Text is always on top of the cube", Math.trunc((screenWidth - MeasureText("Text is always on top of the cube", 20)) / 2), 25, 20, Gray);
    EndDrawing();
  }
  CloseWindow();
}
main();
