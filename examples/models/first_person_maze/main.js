// Port of the raylib-go example: models/first_person_maze/main.go.

const $exampleDir = process.argv.at(-1).replace(/[^/\\]*$/, "");
const $asset = path => !path || /^(?:[A-Za-z]:|[/\\])/.test(path) ? path : $exampleDir + path;
const $copy = value => value === null || typeof value !== "object" ? value : Array.isArray(value) ? value.map($copy) : Object.fromEntries(Object.entries(value).map(([key, item]) => [key, $copy(item)]));

/*******************************************************************************************
*
*   raylib [models] example - first person maze
*
*   This example has been created using raylib-go v0.0.0-20220104071325-2f072dc2d259 (https://github.com/gen2brain/raylib-go)
*   raylib-go is licensed under an unmodified zlib/libpng license (https://github.com/gen2brain/raylib-go/blob/master/LICENSE)
*
*   Original C version for Raylib 2.5 Copyright (c) 2019 Ramon Santamaria (@raysan5)
*   Converted to Go by Michael Redman January 4, 2022
*
********************************************************************************************/
function main() {
  // Initialization
  //--------------------------------------------------------------------------------------
  const screenWidth = 800;
  const screenHeight = 450;
  InitWindow(screenWidth, screenHeight, "raylib [models] example - first person maze");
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
  camera.Position = NewVector3(0.2, 0.4, 0.2);
  camera.Target = NewVector3(0.0, 0.0, 0.0);
  camera.Up = NewVector3(0.0, 1.0, 0.0);
  camera.Fovy = 45.0;
  camera.Projection = CameraPerspective;
  const imMap = LoadImage($asset("cubicmap.png"));
  const cubicmap = LoadTextureFromImage(imMap);
  const mesh = GenMeshCubicmap(imMap, NewVector3(1.0, 1.0, 1.0));
  const material = LoadMaterialDefault();
  const texture = LoadTexture($asset("cubicmap_atlas.png"));
  SetMaterialTexture(material, MapDiffuse, texture);
  const mapPixels = LoadImageColors(imMap);
  UnloadImage(imMap);
  const mapPosition = NewVector3(-16.0, 0.0, -8.0);
  SetTargetFPS(60);
  DisableCursor();
  while (!WindowShouldClose()) {
    const oldCamPos = $copy(camera.Position);
    UpdateCamera(camera, CameraFirstPerson);
    const playerPos = NewVector2(camera.Position.X, camera.Position.Z);
    const playerRadius = 0.1;
    let playerCellX = Math.trunc(playerPos.X - mapPosition.X + 0.5);
    let playerCellY = Math.trunc(playerPos.Y - mapPosition.Z + 0.5);
    if (playerCellX < 0) {
      playerCellX = 0;
    } else if (playerCellX >= Math.trunc(cubicmap.Width)) {
      playerCellX = Math.trunc(cubicmap.Width) - 1;
    }
    if (playerCellY < 0) {
      playerCellY = 0;
    } else if (playerCellY >= Math.trunc(cubicmap.Height)) {
      playerCellY = Math.trunc(cubicmap.Height) - 1;
    }
    for (let y = 0; y < Math.trunc(cubicmap.Height); y++) {
      for (let x = 0; x < Math.trunc(cubicmap.Width); x++) {
        if (mapPixels[y * Math.trunc(cubicmap.Width) + x].R === 255 && CheckCollisionCircleRec(playerPos, playerRadius, NewRectangle(mapPosition.X - 0.5 + x, mapPosition.Z - 0.5 + y, 1.0, 1.0))) {
          camera.Position = $copy(oldCamPos);
        }
      }
    }
    BeginDrawing();
    ClearBackground(RayWhite);
    BeginMode3D(camera);
    DrawMesh(mesh, material, MatrixTranslate(mapPosition.X, mapPosition.Y, mapPosition.Z));
    EndMode3D();
    DrawTextureEx(cubicmap, NewVector2(GetScreenWidth() - cubicmap.Width * 4.0 - 20, 20.0), 0.0, 4.0, White);
    DrawRectangleLines((GetScreenWidth() | 0) - cubicmap.Width * 4 - 20, 20, cubicmap.Width * 4, cubicmap.Height * 4, Green);
    DrawRectangle(GetScreenWidth() - Math.trunc(cubicmap.Width * 4) - 20 + playerCellX * 4 | 0, 20 + playerCellY * 4 | 0, 4, 4, Red);
    DrawFPS(10, 10);
    EndDrawing();
  }
  UnloadImageColors(mapPixels);
  UnloadTexture(cubicmap);
  UnloadMaterial(material); // Also unloads the material's texture.
  UnloadMesh(mesh);
  CloseWindow();
}
main();
