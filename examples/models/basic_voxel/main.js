// Port of the raylib-go example: models/basic_voxel/main.go.

const $copy = value => value === null || typeof value !== "object" ? value : Array.isArray(value) ? value.map($copy) : Object.fromEntries(Object.entries(value).map(([key, item]) => [key, $copy(item)]));
const $defer = (fn, ...args) => () => fn(...args);
const worldSize = 8;
function main() {
  const $cleanup = [];
  try {
    // Initialization
    const screenWidth = 800;
    const screenHeight = 450;
    InitWindow(screenWidth, screenHeight, "raylib [models] example - basic voxel");
    $cleanup.push($defer(CloseWindow));
    DisableCursor();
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
    camera.Position = NewVector3(-2.0, 0.0, -2.0);
    camera.Target = NewVector3(0.0, 0.0, 0.0);
    camera.Up = NewVector3(0.0, 1.0, 0.0);
    camera.Fovy = 45.0;
    camera.Projection = CameraPerspective;
    const cubeMesh = GenMeshCube(1.0, 1.0, 1.0);
    const cubeModel = LoadModelFromMesh(cubeMesh);
    $cleanup.push($defer(UnloadModel, cubeModel));
    const voxels = Array.from({
      length: 8
    }, () => Array.from({
      length: 8
    }, () => Array.from({
      length: 8
    }, () => false)));
    for (let x = 0; x < worldSize; x++) {
      for (let y = 0; y < worldSize; y++) {
        for (let z = 0; z < worldSize; z++) {
          voxels[x][y][z] = true;
        }
      }
    }
    SetTargetFPS(60);
    while (!WindowShouldClose()) {
      UpdateCamera(camera, CameraFirstPerson);
      if (IsMouseButtonPressed(MouseButtonLeft)) {
        const screenCenter = NewVector2(GetScreenWidth() / 2.0, GetScreenHeight() / 2.0);
        const ray = GetScreenToWorldRay(screenCenter, camera);
        let closestDistance = 99999.0;
        let closestVoxelPosition = NewVector3(-1, -1, -1);
        let voxelFound = false;
        for (let x = 0; x < worldSize; x++) {
          for (let y = 0; y < worldSize; y++) {
            for (let z = 0; z < worldSize; z++) {
              if (!voxels[x][y][z]) {
                continue;
              }
              const position = NewVector3(x, y, z);
              const box = {
                Min: NewVector3(position.X - 0.5, position.Y - 0.5, position.Z - 0.5),
                Max: NewVector3(position.X + 0.5, position.Y + 0.5, position.Z + 0.5)
              };
              const collision = GetRayCollisionBox(ray, box);
              if (collision.Hit && collision.Distance < closestDistance) {
                closestDistance = collision.Distance;
                closestVoxelPosition = $copy(position);
                voxelFound = true;
              }
            }
          }
        }
        if (voxelFound) {
          voxels[Math.trunc(closestVoxelPosition.X)][Math.trunc(closestVoxelPosition.Y)][Math.trunc(closestVoxelPosition.Z)] = false;
        }
      }
      BeginDrawing();
      ClearBackground(RayWhite);
      BeginMode3D(camera);
      DrawGrid(10, 1.0);
      for (let x = 0; x < worldSize; x++) {
        for (let y = 0; y < worldSize; y++) {
          for (let z = 0; z < worldSize; z++) {
            if (!voxels[x][y][z]) {
              continue;
            }
            const position = NewVector3(x, y, z);
            DrawModel(cubeModel, position, 1.0, Beige);
            DrawCubeWires(position, 1.0, 1.0, 1.0, Black);
          }
        }
      }
      EndMode3D();
      DrawCircle(Math.trunc(GetScreenWidth() / 2) | 0, Math.trunc(GetScreenHeight() / 2) | 0, 4.0, Red);
      DrawText("Left-click a voxel to remove it!", 10, 10, 20, DarkGray);
      DrawText("WASD to move, mouse to look around", 10, 35, 10, Gray);
      EndDrawing();
    }
  } finally {
    while ($cleanup.length) $cleanup.pop()();
  }
}
main();
