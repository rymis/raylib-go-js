// Port of the raylib-go example: shapes/easings_box_anim/main.go.

function $easeBounceOut(t, b, c, d) {
  let x = t / d;
  if (x < 1 / 2.75) return b + c * 7.5625 * x * x;
  if (x < 2 / 2.75) {
    x -= 1.5 / 2.75;
    return b + c * (7.5625 * x * x + 0.75);
  }
  if (x < 2.5 / 2.75) {
    x -= 2.25 / 2.75;
    return b + c * (7.5625 * x * x + 0.9375);
  }
  x -= 2.625 / 2.75;
  return b + c * (7.5625 * x * x + 0.984375);
}
const $easeCircOut = (t, b, c, d) => b + c * Math.sqrt(1 - (t / d - 1) ** 2);
function $easeElasticOut(t, b, c, d) {
  if (t === 0 || t === d) return t === 0 ? b : b + c;
  const x = t / d;
  return b + c + c * 2 ** (-10 * x) * Math.sin((x - 0.075) * 2 * Math.PI / 0.3);
}
const $easeQuadOut = (t, b, c, d) => b + c * (1 - (1 - t / d) ** 2);
const $easeSineOut = (t, b, c, d) => b + c * Math.sin(t / d * Math.PI / 2);
const fps = 60;
const screenWidth = 800;
const screenHeight = 450;
function main() {
  InitWindow(screenWidth, screenHeight, "raylib [shapes] example - easings box anim");
  let rec = NewRectangle(Math.trunc(screenWidth / 2), -100, 100, 100);
  let rotation = 0;
  let alpha = 1;
  let state = 0;
  let frames = 0;
  SetTargetFPS(fps);
  while (!WindowShouldClose()) {
    switch (state) {
      case 0:
        {
          frames++;
          rec.Y = $easeElasticOut(frames, -100, Math.trunc(screenHeight / 2) + 100, 120);
          if (frames >= 120) {
            frames = 0;
            state = 1;
          }
          break;
        }
      case 1:
        {
          frames++;
          rec.Height = $easeBounceOut(frames, 100, -90, 120);
          rec.Width = $easeBounceOut(frames, 100, screenWidth, 120);
          if (frames >= 120) {
            frames++;
            state = 2;
          }
          break;
        }
      case 2:
        {
          frames++;
          rotation = $easeQuadOut(frames, 0, 270, 240);
          if (frames >= 240) {
            frames = 0;
            state = 3;
          }
          break;
        }
      case 3:
        {
          frames++;
          rec.Height = $easeCircOut(frames, 10, screenWidth, 120);
          if (frames >= 120) {
            frames = 0;
            state = 4;
          }
          break;
        }
      case 4:
        {
          frames++;
          alpha = $easeSineOut(frames, 1, -1, 160);
          if (frames >= 160) {
            frames = 0;
            state = 5;
          }
          break;
        }
      default:
        {
          break;
        }
    }
    if (IsKeyPressed(KeySpace)) {
      rec = NewRectangle(Math.trunc(screenWidth / 2), -100, 100, 100);
      rotation = 0;
      alpha = 1;
      state = 0;
      frames = 0;
    }
    BeginDrawing();
    ClearBackground(RayWhite);
    DrawRectanglePro(rec, NewVector2(rec.Width / 2, rec.Height / 2), rotation, Fade(Black, alpha));
    if (state === 5) {
      const txtlen = MeasureText("SPACE to replay", 20);
      DrawText("SPACE to replay", Math.trunc(screenWidth / 2) - Math.trunc(txtlen / 2), 200, 20, Black);
    }
    EndDrawing();
  }
  CloseWindow();
}
main();
