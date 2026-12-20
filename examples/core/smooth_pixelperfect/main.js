// Port of the raylib-go example: core/smooth_pixelperfect/main.go.

const screenW = 1280;
const screenH = 720;
const virtualScreenW = Math.trunc(screenW / 5);
const virtualScreenH = Math.trunc(screenH / 5);
const virtualRatio = screenW / virtualScreenW;
function main() {
  InitWindow(screenW, screenH, "raylib [core] example - smooth pixel-perfect camera");
  const worldSpaceCam = {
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
  worldSpaceCam.Zoom = 1;
  const screenSpaceCam = {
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
  screenSpaceCam.Zoom = 1;
  const target = LoadRenderTexture(virtualScreenW, virtualScreenH);
  const rec1 = NewRectangle(120, 60, 80, 40);
  const rec2 = NewRectangle(130, 70, 90, 30);
  const rec3 = NewRectangle(140, 80, 65, 45);
  const sourceRec = NewRectangle(0, 0, target.Texture.Width, -target.Texture.Height);
  const destRec = NewRectangle(-virtualRatio, -virtualRatio, screenW + virtualRatio * 2, screenH + virtualRatio * 2);
  const origin = NewVector2(0, 0);
  let [rotation, camX, camY] = [0, 0, 0];
  SetTargetFPS(60);
  while (!WindowShouldClose()) {
    rotation += 60 * GetFrameTime();
    camX = Math.sin(GetTime()) * 50;
    camY = Math.cos(GetTime()) * 30;
    screenSpaceCam.Target = NewVector2(camX, camY);
    worldSpaceCam.Target.X = screenSpaceCam.Target.X;
    screenSpaceCam.Target.X -= worldSpaceCam.Target.X;
    screenSpaceCam.Target.X *= virtualRatio;
    worldSpaceCam.Target.Y = screenSpaceCam.Target.Y;
    screenSpaceCam.Target.Y -= worldSpaceCam.Target.Y;
    screenSpaceCam.Target.Y *= virtualRatio;
    BeginTextureMode(target);
    ClearBackground(RayWhite);
    BeginMode2D(worldSpaceCam);
    DrawRectanglePro(rec1, origin, rotation, Black);
    DrawRectanglePro(rec2, origin, -rotation, Red);
    DrawRectanglePro(rec3, origin, rotation + 45, Blue);
    EndMode2D();
    EndTextureMode();
    BeginDrawing();
    ClearBackground(Red);
    BeginMode2D(screenSpaceCam);
    DrawTexturePro(target.Texture, sourceRec, destRec, origin, 0, White);
    EndMode2D();
    DrawText("screen res " + String(screenW) + "x" + String(screenH), 10, 10, 20, Black);
    DrawText("world res " + String(virtualScreenW) + "x" + String(virtualScreenH), 10, 30, 20, Black);
    DrawFPS(screenW - 100, 10);
    EndDrawing();
  }
  UnloadRenderTexture(target);
  CloseWindow();
}
main();
