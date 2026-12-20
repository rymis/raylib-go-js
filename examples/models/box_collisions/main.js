// Port of the raylib-go example: models/box_collisions/main.go.

const $copy = value => value === null || typeof value !== "object" ? value : Array.isArray(value) ? value.map($copy) : Object.fromEntries(Object.entries(value).map(([key, item]) => [key, $copy(item)]));
function main() {
  const screenWidth = 800;
  const screenHeight = 450;
  InitWindow(screenWidth, screenHeight, "raylib [models] example - box collisions");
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
  const playerPosition = NewVector3(0.0, 1.0, 2.0);
  const playerSize = NewVector3(1.0, 2.0, 1.0);
  let playerColor = $copy(Green);
  const enemyBoxPos = NewVector3(-4.0, 1.0, 0.0);
  const enemyBoxSize = NewVector3(2.0, 2.0, 2.0);
  const enemySpherePos = NewVector3(4.0, 0.0, 0.0);
  const enemySphereSize = 1.5;
  let collision = false;
  SetTargetFPS(60);
  while (!WindowShouldClose()) {
    if (IsKeyDown(KeyRight)) {
      playerPosition.X += 0.2;
    } else if (IsKeyDown(KeyLeft)) {
      playerPosition.X -= 0.2;
    } else if (IsKeyDown(KeyDown)) {
      playerPosition.Z += 0.2;
    } else if (IsKeyDown(KeyUp)) {
      playerPosition.Z -= 0.2;
    }
    collision = false;
    if (CheckCollisionBoxes(NewBoundingBox(NewVector3(playerPosition.X - playerSize.X / 2, playerPosition.Y - playerSize.Y / 2, playerPosition.Z - playerSize.Z / 2), NewVector3(playerPosition.X + playerSize.X / 2, playerPosition.Y + playerSize.Y / 2, playerPosition.Z + playerSize.Z / 2)), NewBoundingBox(NewVector3(enemyBoxPos.X - enemyBoxSize.X / 2, enemyBoxPos.Y - enemyBoxSize.Y / 2, enemyBoxPos.Z - enemyBoxSize.Z / 2), NewVector3(enemyBoxPos.X + enemyBoxSize.X / 2, enemyBoxPos.Y + enemyBoxSize.Y / 2, enemyBoxPos.Z + enemyBoxSize.Z / 2)))) {
      collision = true;
    }
    if (CheckCollisionBoxSphere(NewBoundingBox(NewVector3(playerPosition.X - playerSize.X / 2, playerPosition.Y - playerSize.Y / 2, playerPosition.Z - playerSize.Z / 2), NewVector3(playerPosition.X + playerSize.X / 2, playerPosition.Y + playerSize.Y / 2, playerPosition.Z + playerSize.Z / 2)), enemySpherePos, enemySphereSize)) {
      collision = true;
    }
    if (collision) {
      playerColor = $copy(Red);
    } else {
      playerColor = $copy(Green);
    }
    BeginDrawing();
    ClearBackground(RayWhite);
    BeginMode3D(camera);
    DrawCube(enemyBoxPos, enemyBoxSize.X, enemyBoxSize.Y, enemyBoxSize.Z, Gray);
    DrawCubeWires(enemyBoxPos, enemyBoxSize.X, enemyBoxSize.Y, enemyBoxSize.Z, DarkGray);
    DrawSphere(enemySpherePos, enemySphereSize, Gray);
    DrawSphereWires(enemySpherePos, enemySphereSize, 16, 16, DarkGray);
    DrawCubeV(playerPosition, playerSize, playerColor);
    DrawGrid(10, 1.0);
    EndMode3D();
    DrawText("Move player with cursors to collide", 220, 40, 20, Gray);
    DrawFPS(10, 10);
    EndDrawing();
  }
  CloseWindow();
}
main();
