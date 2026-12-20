// Port of the raylib-go example: models/yaw_pitch_roll/main.go.

const $exampleDir = process.argv.at(-1).replace(/[^/\\]*$/, "");
const $asset = path => !path || /^(?:[A-Za-z]:|[/\\])/.test(path) ? path : $exampleDir + path;

/*******************************************************************************************
*
*   raylib [models] example - Plane rotations (yaw, pitch, roll)
*
*   Example originally created with raylib 1.8, last time updated with raylib 4.0
*
*   Example contributed by Berni (@Berni8k) and reviewed by Ramon Santamaria (@raysan5)
*
*   Example licensed under an unmodified zlib/libpng license, which is an OSI-certified,
*   BSD-like license that allows static linking with closed source software
*
*   Copyright (c) 2017-2024 Berni (@Berni8k) and Ramon Santamaria (@raysan5)
*
********************************************************************************************/
const screenWidth = 800;
const screenHeight = 450;
function main() {
  const title = "raylib [models] example - plane rotations (yaw, pitch, roll)";
  InitWindow(screenWidth, screenHeight, title);
  const camera = {
    Position: {
      X: 0,
      Y: 50.0,
      Z: -120.0
    },
    Target: {
      X: 0,
      Y: 0,
      Z: 0
    },
    Up: {
      X: 0,
      Y: 1.0,
      Z: 0
    },
    Fovy: 30.0,
    Projection: CameraPerspective
  };
  const model = LoadModel($asset("plane.obj"));
  let pitch = 0;
  let roll = 0;
  let yaw = 0;
  SetTargetFPS(60);
  while (!WindowShouldClose()) {
    pitch = controlPlane(pitch, 0.6, KeyDown, KeyUp);
    roll = controlPlane(roll, 1.0, KeyLeft, KeyRight);
    yaw = controlPlane(yaw, 1.0, KeyA, KeyS);
    const rotationV = {
      X: Deg2rad * pitch,
      Y: Deg2rad * yaw,
      Z: Deg2rad * roll
    };
    model.Transform = MatrixRotateXYZ(rotationV);
    BeginDrawing();
    ClearBackground(RayWhite);
    BeginMode3D(camera);
    DrawModel(model, {
      X: 0,
      Y: -8.0,
      Z: 0
    }, 1.0, White);
    DrawGrid(10, 10.0);
    EndMode3D();
    DrawRectangle(30, 370, 260, 70, Fade(Green, 0.5));
    DrawRectangleLines(30, 370, 260, 70, Fade(DarkGreen, 0.5));
    DrawText("Pitch controlled with: KEY_UP / KEY_DOWN", 40, 380, 10, DarkGray);
    DrawText("Roll controlled with: KEY_LEFT / KEY_RIGHT", 40, 400, 10, DarkGray);
    DrawText("Yaw controlled with: KEY_A / KEY_S", 40, 420, 10, DarkGray);
    DrawText("(c) WWI Plane Model created by GiaHanLam", screenWidth - 240, screenHeight - 20, 10, DarkGray);
    EndDrawing();
  }
  UnloadModel(model);
  CloseWindow();
}
function controlPlane(ctrl, value, key1, key2) {
  if (IsKeyDown(key1)) {
    ctrl -= value;
  } else if (IsKeyDown(key2)) {
    ctrl += value;
  } else {
    if (ctrl > 0.0) {
      ctrl -= value / 2;
    } else if (ctrl < 0.0) {
      ctrl += value / 2;
    }
  }
  return ctrl;
}
main();
