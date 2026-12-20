// Port of the raylib-go example: core/3d_camera_splitscreen/main.go.

const screenW = 800;
const screenH = 450;
const cam1 = {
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
const cam2 = {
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
function main() {
  InitWindow(screenW, screenH, "raylib [core] example - 3d camera split screen");
  cam1.Fovy = 45;
  cam1.Up.Y = 1;
  cam1.Target.Y = 1;
  cam1.Position.Z = -3;
  cam1.Position.Y = 1;
  cam2.Fovy = 45;
  cam2.Up.Y = 1;
  cam2.Target.Y = 3;
  cam2.Position.X = -3;
  cam2.Position.Y = 3;
  const screenCam1 = LoadRenderTexture(Math.trunc(screenW / 2), screenH);
  const screenCam2 = LoadRenderTexture(Math.trunc(screenW / 2), screenH);
  const splitScreenRec = NewRectangle(0, 0, screenCam1.Texture.Width, -screenCam1.Texture.Height);
  const count = 5;
  const spacing = 4;
  SetTargetFPS(60);
  while (!WindowShouldClose()) {
    const frameOffset = 10 * GetFrameTime();
    if (IsKeyDown(KeyW)) {
      cam1.Position.Z += frameOffset;
      cam1.Target.Z += frameOffset;
    } else if (IsKeyDown(KeyS)) {
      cam1.Position.Z -= frameOffset;
      cam1.Target.Z -= frameOffset;
    }
    if (IsKeyDown(KeyUp)) {
      cam2.Position.X += frameOffset;
      cam2.Target.X += frameOffset;
    } else if (IsKeyDown(KeyDown)) {
      cam2.Position.X -= frameOffset;
      cam2.Target.X -= frameOffset;
    }
    BeginTextureMode(screenCam1);
    ClearBackground(SkyBlue);
    BeginMode3D(cam1);
    DrawPlane(Vector3Zero(), NewVector2(50, 50), Beige);
    for (let x = -count * spacing; x <= count * spacing; x += spacing) {
      for (let z = -count * spacing; z <= count * spacing; z += spacing) {
        DrawCube(NewVector3(x - 0.5, 1.5, z), 1, 1, 1, Lime);
        DrawCube(NewVector3(x - 0.5, 0.5, z), 0.25, 1, 0.25, Brown);
      }
    }
    DrawCube(cam1.Position, 1, 1, 1, Red);
    DrawCube(cam2.Position, 1, 1, 1, Blue);
    EndMode3D();
    DrawRectangle(0, 0, Math.trunc(screenW / 2), 40, Fade(RayWhite, 0.8));
    DrawText("PLAYER1: W/S to move", 10, 10, 20, Maroon);
    EndTextureMode();
    BeginTextureMode(screenCam2);
    ClearBackground(SkyBlue);
    BeginMode3D(cam2);
    DrawPlane(Vector3Zero(), NewVector2(50, 50), Beige);
    for (let x = -count * spacing; x <= count * spacing; x += spacing) {
      for (let z = -count * spacing; z <= count * spacing; z += spacing) {
        DrawCube(NewVector3(x, 1.5, z), 1, 1, 1, Lime);
        DrawCube(NewVector3(x, 0.5, z), 0.25, 1, 0.25, Brown);
      }
    }
    DrawCube(cam1.Position, 1, 1, 1, Red);
    DrawCube(cam2.Position, 1, 1, 1, Blue);
    EndMode3D();
    DrawRectangle(0, 0, Math.trunc(screenW / 2), 40, Fade(RayWhite, 0.8));
    DrawText("PLAYER2: UP/DOWN to move", 10, 10, 20, Maroon);
    EndTextureMode();
    BeginDrawing();
    ClearBackground(Black);
    DrawTextureRec(screenCam1.Texture, splitScreenRec, NewVector2(0, 0), White);
    DrawTextureRec(screenCam2.Texture, splitScreenRec, NewVector2(Math.trunc(screenW / 2), 0), White);
    DrawRectangle(Math.trunc(screenW / 2) - 2, 0, 4, screenH, LightGray);
    EndDrawing();
  }
  UnloadRenderTexture(screenCam1);
  UnloadRenderTexture(screenCam2);
  CloseWindow();
}
main();
