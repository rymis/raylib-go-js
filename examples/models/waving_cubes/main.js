// Port of the raylib-go example: models/waving_cubes/main.go.

function main() {
  const screenWidth = 1280;
  const screenHeight = 720;
  InitWindow(screenWidth, screenHeight, "raylib [models] example - waving cubes");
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
  camera.Position = NewVector3(30.0, 20.0, 30.0);
  camera.Target = NewVector3(0.0, 0.0, 0.0);
  camera.Up = NewVector3(0.0, 1.0, 0.0);
  camera.Fovy = 70.0;
  camera.Projection = CameraPerspective;
  const numBloks = 15;
  SetTargetFPS(60);
  while (!WindowShouldClose()) {
    const time = GetTime();
    const scale = (2 + Math.sin(time)) * 0.7;
    const camTime = time * 0.3;
    camera.Position.X = Math.cos(camTime) * 40;
    camera.Position.Z = Math.sin(camTime) * 40;
    BeginDrawing();
    ClearBackground(RayWhite);
    BeginMode3D(camera);
    DrawGrid(10, 5);
    for (let x = 0; x < numBloks; x++) {
      for (let y = 0; y < numBloks; y++) {
        for (let z = 0; z < numBloks; z++) {
          const blockScale = (x + y + z) / 30;
          const scatter = Math.sin(blockScale * 20 + time * 4);
          const cubePos = NewVector3((x - Math.trunc(numBloks / 2)) * (scale * 3) + scatter, (y - Math.trunc(numBloks / 2)) * (scale * 2) + scatter, (z - Math.trunc(numBloks / 2)) * (scale * 3) + scatter);
          const cubeColor = ColorFromHSV((x + y + z) * 18 % 360, 0.75, 0.9);
          const cubeSize = (2.4 - scale) * blockScale;
          DrawCube(cubePos, cubeSize, cubeSize, cubeSize, cubeColor);
        }
      }
    }
    EndMode3D();
    DrawFPS(10, 10);
    EndDrawing();
  }
  CloseWindow();
}
main();
