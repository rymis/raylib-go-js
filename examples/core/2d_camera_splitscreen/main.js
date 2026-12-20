// Port of the raylib-go example: core/2d_camera_splitscreen/main.go.

const $copy = value => value === null || typeof value !== "object" ? value : Array.isArray(value) ? value.map($copy) : Object.fromEntries(Object.entries(value).map(([key, item]) => [key, $copy(item)]));
const screenW = 800;
const screenH = 440;
const playerSize = 40;
const cam1 = {
  Offset: {
    X: 0,
    Y: 0
  },
  Target: {
    X: 0,
    Y: 0
  },
  Rotation: 0,
  Zoom: 0
};
let cam2 = {
  Offset: {
    X: 0,
    Y: 0
  },
  Target: {
    X: 0,
    Y: 0
  },
  Rotation: 0,
  Zoom: 0
};
function main() {
  InitWindow(screenW, screenH, "raylib [core] example - 2d camera split screen");
  const player1 = NewRectangle(200, 200, playerSize, playerSize);
  const player2 = NewRectangle(250, 200, playerSize, playerSize);
  cam1.Target = NewVector2(player1.X, player1.Y);
  cam1.Offset = NewVector2(200, 200);
  cam1.Rotation = 0;
  cam1.Zoom = 1;
  cam2 = $copy(cam1);
  cam2.Target = NewVector2(player2.X, player2.Y);
  const screenCam1 = LoadRenderTexture(Math.trunc(screenW / 2), screenH);
  const screenCam2 = LoadRenderTexture(Math.trunc(screenW / 2), screenH);
  const splitScreenRec = NewRectangle(0, 0, screenCam1.Texture.Width, -screenCam1.Texture.Height);
  SetTargetFPS(60);
  while (!WindowShouldClose()) {
    if (IsKeyDown(KeyS)) {
      player1.Y += 3;
    } else if (IsKeyDown(KeyW)) {
      player1.Y -= 3;
    }
    if (IsKeyDown(KeyD)) {
      player1.X += 3;
    } else if (IsKeyDown(KeyA)) {
      player1.X -= 3;
    }
    if (IsKeyDown(KeyUp)) {
      player2.Y -= 3;
    } else if (IsKeyDown(KeyDown)) {
      player2.Y += 3;
    }
    if (IsKeyDown(KeyRight)) {
      player2.X += 3;
    } else if (IsKeyDown(KeyLeft)) {
      player2.X -= 3;
    }
    cam1.Target = NewVector2(player1.X, player1.Y);
    cam2.Target = NewVector2(player2.X, player2.Y);
    BeginTextureMode(screenCam1);
    ClearBackground(RayWhite);
    BeginMode2D(cam1);
    for (let i = 0; i < Math.trunc(Math.trunc(screenW / (playerSize | 0))) + 1; i++) {
      DrawLineV(NewVector2(playerSize * i, 0), NewVector2(playerSize * i, screenH), LightGray);
    }
    for (let i = 0; i < Math.trunc(Math.trunc(screenH / (playerSize | 0))) + 1; i++) {
      DrawLineV(NewVector2(0, playerSize * i), NewVector2(screenW, playerSize * i), LightGray);
    }
    for (let i = 0; i < Math.trunc(Math.trunc(screenW / (playerSize | 0))); i++) {
      for (let j = 0; j < Math.trunc(Math.trunc(screenH / (playerSize | 0))); j++) {
        DrawText("[" + String(i) + "," + String(j) + "]", 10 + (playerSize * i | 0), 15 + (playerSize * j | 0), 10, LightGray);
      }
    }
    DrawRectangleRec(player1, Red);
    DrawRectangleRec(player2, Blue);
    EndMode2D();
    DrawRectangle(0, 0, Math.trunc(screenW / 2), 30, Fade(RayWhite, 0.6));
    DrawText("PLAYER 1 WASD KEYS", 10, 10, 10, Maroon);
    EndTextureMode();
    BeginTextureMode(screenCam2);
    ClearBackground(RayWhite);
    BeginMode2D(cam2);
    for (let i = 0; i < Math.trunc(Math.trunc(screenW / (playerSize | 0))) + 1; i++) {
      DrawLineV(NewVector2(playerSize * i, 0), NewVector2(playerSize * i, screenH), LightGray);
    }
    for (let i = 0; i < Math.trunc(Math.trunc(screenH / (playerSize | 0))) + 1; i++) {
      DrawLineV(NewVector2(0, playerSize * i), NewVector2(screenW, playerSize * i), LightGray);
    }
    for (let i = 0; i < Math.trunc(Math.trunc(screenW / (playerSize | 0))); i++) {
      for (let j = 0; j < Math.trunc(Math.trunc(screenH / (playerSize | 0))); j++) {
        DrawText("[" + String(i) + "," + String(j) + "]", 10 + (playerSize * i | 0), 15 + (playerSize * j | 0), 10, LightGray);
      }
    }
    DrawRectangleRec(player1, Red);
    DrawRectangleRec(player2, Blue);
    EndMode2D();
    DrawRectangle(0, 0, Math.trunc(screenW / 2), 30, Fade(RayWhite, 0.6));
    DrawText("PLAYER 2 ARROW KEYS", 10, 10, 10, Maroon);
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
