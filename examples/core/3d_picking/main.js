// Port of the raylib-go example: core/3d_picking/main.go.

function main() {
  const screenWidth = 800;
  const screenHeight = 450;
  InitWindow(screenWidth, screenHeight, "raylib [core] example - 3d picking");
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
  const cubePosition = NewVector3(0.0, 1.0, 0.0);
  const cubeSize = NewVector3(2.0, 2.0, 2.0);
  let ray = {
    Position: {
      X: 0,
      Y: 0,
      Z: 0
    },
    Direction: {
      X: 0,
      Y: 0,
      Z: 0
    }
  };
  let collision = {
    Hit: false,
    Distance: 0,
    Point: {
      X: 0,
      Y: 0,
      Z: 0
    },
    Normal: {
      X: 0,
      Y: 0,
      Z: 0
    }
  };
  SetTargetFPS(60);
  while (!WindowShouldClose()) {
    UpdateCamera(camera, CameraFree);
    if (IsMouseButtonPressed(MouseLeftButton)) {
      if (!collision.Hit) {
        ray = GetScreenToWorldRay(GetMousePosition(), camera);
        const min = NewVector3(cubePosition.X - cubeSize.X / 2, cubePosition.Y - cubeSize.Y / 2, cubePosition.Z - cubeSize.Z / 2);
        const max = NewVector3(cubePosition.X + cubeSize.X / 2, cubePosition.Y + cubeSize.Y / 2, cubePosition.Z + cubeSize.Z / 2);
        collision = GetRayCollisionBox(ray, NewBoundingBox(min, max));
      } else {
        collision.Hit = false;
      }
    }
    BeginDrawing();
    ClearBackground(RayWhite);
    BeginMode3D(camera);
    if (collision.Hit) {
      DrawCube(cubePosition, cubeSize.X, cubeSize.Y, cubeSize.Z, Red);
      DrawCubeWires(cubePosition, cubeSize.X, cubeSize.Y, cubeSize.Z, Maroon);
      DrawCubeWires(cubePosition, cubeSize.X + 0.2, cubeSize.Y + 0.2, cubeSize.Z + 0.2, Green);
    } else {
      DrawCube(cubePosition, cubeSize.X, cubeSize.Y, cubeSize.Z, Gray);
      DrawCubeWires(cubePosition, cubeSize.X, cubeSize.Y, cubeSize.Z, DarkGray);
    }
    DrawRay(ray, Maroon);
    DrawGrid(10, 1.0);
    EndMode3D();
    DrawText("Try selecting the box with mouse!", 240, 10, 20, DarkGray);
    if (collision.Hit) {
      DrawText("BOX SELECTED", Math.trunc((screenWidth - MeasureText("BOX SELECTED", 30)) / 2), screenHeight * 0.1 | 0, 30, Green);
    }
    DrawFPS(10, 10);
    EndDrawing();
  }
  CloseWindow();
}
main();
