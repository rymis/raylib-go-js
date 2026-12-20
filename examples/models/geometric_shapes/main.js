// Port of the raylib-go example: models/geometric_shapes/main.go.

function main() {
  const screenWidth = 800;
  const screenHeight = 450;
  InitWindow(screenWidth, screenHeight, "raylib [models] example - geometric shapes");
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
  SetTargetFPS(60);
  while (!WindowShouldClose()) {
    BeginDrawing();
    ClearBackground(RayWhite);
    BeginMode3D(camera);
    DrawCube(NewVector3(-4.0, 0.0, 2.0), 2.0, 5.0, 2.0, Red);
    DrawCubeWires(NewVector3(-4.0, 0.0, 2.0), 2.0, 5.0, 2.0, Gold);
    DrawCubeWires(NewVector3(-4.0, 0.0, -2.0), 3.0, 6.0, 2.0, Maroon);
    DrawSphere(NewVector3(-1.0, 0.0, -2.0), 1.0, Green);
    DrawSphereWires(NewVector3(1.0, 0.0, 2.0), 2.0, 16, 16, Lime);
    DrawCylinder(NewVector3(4.0, 0.0, -2.0), 1.0, 2.0, 3.0, 4, SkyBlue);
    DrawCylinderWires(NewVector3(4.0, 0.0, -2.0), 1.0, 2.0, 3.0, 4, DarkBlue);
    DrawCylinderWires(NewVector3(4.5, -1.0, 2.0), 1.0, 1.0, 2.0, 6, Brown);
    DrawCylinder(NewVector3(1.0, 0.0, -4.0), 0.0, 1.5, 3.0, 8, Gold);
    DrawCylinderWires(NewVector3(1.0, 0.0, -4.0), 0.0, 1.5, 3.0, 8, Pink);
    DrawGrid(10, 1.0);
    EndMode3D();
    DrawFPS(10, 10);
    EndDrawing();
  }
  CloseWindow();
}
main();
