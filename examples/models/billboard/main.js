// Port of the raylib-go example: models/billboard/main.go.

const $exampleDir = process.argv.at(-1).replace(/[^/\\]*$/, "");
const $asset = path => !path || /^(?:[A-Za-z]:|[/\\])/.test(path) ? path : $exampleDir + path;

/*******************************************************************************************
*
*   raylib [models] example - Drawing billboards
*
*   Example originally created with raylib 1.3, last time updated with raylib 3.5
*
*   Example licensed under an unmodified zlib/libpng license, which is an OSI-certified,
*   BSD-like license that allows static linking with closed source software
*
*   Copyright (c) 2015-2024 Ramon Santamaria (@raysan5)
*
********************************************************************************************/
const screenWidth = 800;
const screenHeight = 450;
function main() {
  InitWindow(screenWidth, screenHeight, "raylib [models] example - drawing billboards");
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
  camera.Position = NewVector3(5.0, 4.0, 5.0);
  camera.Target = NewVector3(0.0, 2.0, 0.0);
  camera.Up = NewVector3(0.0, 1.0, 0.0);
  camera.Fovy = 45.0;
  camera.Projection = CameraPerspective;
  const bill = LoadTexture($asset("billboard.png"));
  const billPositionStatic = NewVector3(0.0, 2.0, 0.0);
  const billPositionRotating = NewVector3(1.0, 2.0, 1.0);
  const source = {
    X: 0,
    Y: 0,
    Width: bill.Width,
    Height: bill.Height
  };
  const billUp = {
    X: 0,
    Y: 1.0,
    Z: 0
  };
  const size = {
    X: source.Width / source.Height,
    Y: 1.0
  };
  const origin = Vector2Scale(size, 0.5);
  // Distance is needed for the correct billboard draw order
  // Larger distance (further away from the camera) should be drawn prior to smaller distance.
  let distanceStatic = 0;
  let distanceRotating = 0;
  let rotation = 0;
  SetTargetFPS(60);
  while (!WindowShouldClose()) {
    UpdateCamera(camera, CameraOrbital);
    rotation += 0.4;
    distanceStatic = Vector3Distance(camera.Position, billPositionStatic);
    distanceRotating = Vector3Distance(camera.Position, billPositionRotating);
    BeginDrawing();
    ClearBackground(RayWhite);
    BeginMode3D(camera);
    DrawGrid(10, 1.0);
    if (distanceStatic > distanceRotating) {
      DrawBillboard(camera, bill, billPositionStatic, 2.0, White);
      DrawBillboardPro(camera, bill, source, billPositionRotating, billUp, size, origin, rotation, White);
    } else {
      DrawBillboardPro(camera, bill, source, billPositionRotating, billUp, size, origin, rotation, White);
      DrawBillboard(camera, bill, billPositionStatic, 2.0, White);
    }
    EndMode3D();
    DrawFPS(10, 10);
    EndDrawing();
  }
  UnloadTexture(bill);
  CloseWindow();
}
main();
