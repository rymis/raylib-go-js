// Port of the raylib-go example: core/3d_mode/main.go.

function main() {
  InitWindow(800, 450, "raylib [core] example - 3d mode");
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
  camera.Position = NewVector3(0.0, 10.0, 10.0);
  camera.Target = NewVector3(0.0, 0.0, 0.0);
  camera.Up = NewVector3(0.0, 1.0, 0.0);
  camera.Fovy = 45.0;
  camera.Projection = CameraPerspective;
  const cubePosition = NewVector3(0.0, 0.0, 0.0);
  SetTargetFPS(60);
  while (!WindowShouldClose()) {
    BeginDrawing();
    ClearBackground(RayWhite);
    BeginMode3D(camera);
    DrawCube(cubePosition, 2.0, 2.0, 2.0, Red);
    DrawCubeWires(cubePosition, 2.0, 2.0, 2.0, Maroon);
    DrawGrid(10, 1.0);
    EndMode3D();
    DrawText("Welcome to the third dimension!", 10, 40, 20, DarkGray);
    DrawFPS(10, 10);
    EndDrawing();
  }
  CloseWindow();
}
main();
