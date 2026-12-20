// Port of the raylib-go example: textures/blend_modes/main.go.

const $exampleDir = process.argv.at(-1).replace(/[^/\\]*$/, "");
const $asset = path => !path || /^(?:[A-Za-z]:|[/\\])/.test(path) ? path : $exampleDir + path;
const screenW = 1280;
const screenH = 720;
const blendCountMax = 4;
let blendMode = 0;
function main() {
  InitWindow(screenW, screenH, "raylib [textures] example - blend modes");
  const bgImg = LoadImage($asset("cyberpunk_street_background.png"));
  const bgTex = LoadTextureFromImage(bgImg);
  const fgImg = LoadImage($asset("cyberpunk_street_foreground.png"));
  const fgTex = LoadTextureFromImage(fgImg);
  UnloadImage(bgImg);
  UnloadImage(fgImg);
  SetTargetFPS(60);
  while (!WindowShouldClose()) {
    if (IsKeyPressed(KeySpace)) {
      if (blendMode >= blendCountMax - 1) {
        blendMode = 0;
      } else {
        blendMode++;
      }
    }
    BeginDrawing();
    ClearBackground(RayWhite);
    DrawTexture(bgTex, Math.trunc(screenW / 2) - Math.trunc(bgTex.Width / 2), Math.trunc(screenH / 2) - Math.trunc(bgTex.Height / 2), White);
    BeginBlendMode(blendMode | 0);
    DrawTexture(fgTex, Math.trunc(screenW / 2) - Math.trunc(fgTex.Width / 2), Math.trunc(screenH / 2) - Math.trunc(fgTex.Height / 2), White);
    EndBlendMode();
    let txt = "Press SPACE to change blend modes";
    let txtlen = MeasureText(txt, 20);
    DrawText(txt, Math.trunc(screenW / 2) - Math.trunc(txtlen / 2), screenH - 70, 20, Black);
    switch (blendMode | 0) {
      case BlendAlpha:
        {
          txt = "Current rl.BlendAlpha";
          txtlen = MeasureText(txt, 20);
          DrawText(txt, Math.trunc(screenW / 2) - Math.trunc(txtlen / 2), screenH - 50, 20, Black);
          break;
        }
      case BlendAdditive:
        {
          txt = "Current rl.BlendAdditive";
          txtlen = MeasureText(txt, 20);
          DrawText(txt, Math.trunc(screenW / 2) - Math.trunc(txtlen / 2), screenH - 50, 20, Black);
          break;
        }
      case BlendMultiplied:
        {
          txt = "Current rl.BlendMultiplied";
          txtlen = MeasureText(txt, 20);
          DrawText(txt, Math.trunc(screenW / 2) - Math.trunc(txtlen / 2), screenH - 50, 20, Black);
          break;
        }
      case BlendAddColors:
        {
          txt = "Current rl.BlendAddColors";
          txtlen = MeasureText(txt, 20);
          DrawText(txt, Math.trunc(screenW / 2) - Math.trunc(txtlen / 2), screenH - 50, 20, Black);
          break;
        }
    }
    txt = "(c) Cyberpunk Street Environment by Luis Zuno (@ansimuz)";
    txtlen = MeasureText(txt, 10);
    DrawText(txt, Math.trunc(screenW / 2) - Math.trunc(txtlen / 2), screenH - 25, 10, Black);
    EndDrawing();
  }
  UnloadTexture(fgTex);
  UnloadTexture(bgTex);
  CloseWindow();
}
main();
