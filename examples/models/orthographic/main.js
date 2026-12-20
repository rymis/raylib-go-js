// Port of the raylib-go example: models/orthographic/main.go.

function main() {
  const fovyPerspective = 45;
  const widthOrthographic = 10;
  const screenWidth = 1280;
  const screenHeight = 800;
  InitWindow(screenWidth, screenHeight, "raylib [models] example - orthographic");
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
  camera.Fovy = fovyPerspective;
  camera.Projection = CameraPerspective;
  SetTargetFPS(60);
  while (!WindowShouldClose()) {
    UpdateCamera(camera, CameraOrbital);
    if (IsKeyPressed(KeySpace)) {
      if (camera.Projection === CameraPerspective) {
        camera.Fovy = widthOrthographic;
        camera.Projection = CameraOrthographic;
      } else {
        camera.Fovy = fovyPerspective;
        camera.Projection = CameraPerspective;
      }
    }
    BeginDrawing();
    ClearBackground(RayWhite);
    BeginMode3D(camera);
    DrawCube(NewVector3(-4, 0, 2), 2, 5, 2, Red);
    DrawCubeWires(NewVector3(-4, 0, 2), 2, 5, 2, Gold);
    DrawCubeWires(NewVector3(-4, 0, -2), 3, 6, 2, Maroon);
    DrawSphere(NewVector3(-1, 0, -2), 1, Green);
    DrawSphereWires(NewVector3(1, 0, 2), 2, 16, 16, Lime);
    DrawCylinder(NewVector3(4, 0, -2), 1, 2, 3, 4, SkyBlue);
    DrawCylinderWires(NewVector3(4, 0, -2), 1, 2, 3, 4, DarkBlue);
    DrawCylinderWires(NewVector3(4.5, -1, 2), 1, 1, 2, 6, Brown);
    DrawCylinder(NewVector3(1, 0, -4), 0, 1.5, 3, 8, Gold);
    DrawCylinderWires(NewVector3(1, 0, -4), 0, 1.5, 3, 8, Pink);
    DrawGrid(10, 1);
    EndMode3D();
    DrawText("PRESS SPACE TO CHANGE CAMERA PROJECTION", 10, 10, 20, Black);
    if (camera.Projection === CameraPerspective) {
      DrawText("CURRENT CAMERA PROJECTION IS PERSPECTIVE", 10, 30, 20, Black);
    } else {
      DrawText("CURRENT CAMERA PROJECTION IS ORTHOGRAPHIC", 10, 30, 20, Black);
    }
    DrawFPS(screenWidth - 100, 10);
    EndDrawing();
  }
  CloseWindow();
}
main();
