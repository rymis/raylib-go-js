// Port of the raylib-go example: shapes/easings_rectangle_array/main.go.

const $easeLinearIn = (t, b, c, d) => b + c * t / d;
const playTime = 240;
const fps = 60;
const recsW = 50;
const recsH = 50;
const screenWidth = 800;
const screenHeight = 450;
const maxRecsX = Math.trunc(Math.trunc(screenWidth) / recsW);
const maxRecsY = Math.trunc(Math.trunc(screenHeight) / recsH);
function main() {
  InitWindow(screenWidth, screenHeight, "raylib [shapes] example - easings rectangle array");
  const recs = Array.from({
    length: 144
  }, () => ({
    X: 0,
    Y: 0,
    Width: 0,
    Height: 0
  }));
  for (let y = 0; y < maxRecsY; y++) {
    for (let x = 0; x < maxRecsX; x++) {
      recs[y * maxRecsX + x].X = recsW / 2 + recsW * x;
      recs[y * maxRecsX + x].Y = recsH / 2 + recsH * y;
      recs[y * maxRecsX + x].Width = recsW;
      recs[y * maxRecsX + x].Height = recsH;
    }
  }
  let rotation = 0;
  let frameCount = 0;
  let state = 0;
  SetTargetFPS(fps);
  while (!WindowShouldClose()) {
    if (state === 0) {
      frameCount++;
      for (let i = 0; i < maxRecsX * maxRecsY; i++) {
        recs[i].Height = $easeLinearIn(frameCount, recsH, -recsH, playTime);
        recs[i].Width = $easeLinearIn(frameCount, recsW, -recsW, playTime);
        if (recs[i].Height < 0) {
          recs[i].Height = 0;
        }
        if (recs[i].Width < 0) {
          recs[i].Width = 0;
        }
        if (recs[i].Height === 0 && recs[i].Width === 0) {
          state = 1;
        }
        rotation = $easeLinearIn(frameCount, 0, 360, playTime);
      }
    } else if (state === 1 && IsKeyPressed(KeySpace)) {
      frameCount = 0;
      for (let i = 0; i < maxRecsX * maxRecsY; i++) {
        recs[i].Height = recsH;
        recs[i].Width = recsW;
      }
      state = 0;
    }
    BeginDrawing();
    ClearBackground(RayWhite);
    if (state === 0) {
      for (let i = 0; i < maxRecsX * maxRecsY; i++) {
        DrawRectanglePro(recs[i], NewVector2(recs[i].Width / 2, recs[i].Height / 2), rotation, Red);
      }
    } else if (state === 1) {
      const txtlen = MeasureText("SPACE to replay", 20);
      DrawText("SPACE to replay", Math.trunc(screenWidth / 2) - Math.trunc(txtlen / 2), 200, 20, Black);
    }
    EndDrawing();
  }
  CloseWindow();
}
main();
