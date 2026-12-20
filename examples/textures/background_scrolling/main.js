// Port of the raylib-go example: textures/background_scrolling/main.go.

const $exampleDir = process.argv.at(-1).replace(/[^/\\]*$/, "");
const $asset = path => !path || /^(?:[A-Za-z]:|[/\\])/.test(path) ? path : $exampleDir + path;
const screenW = 1280;
const screenH = 500;
function main() {
  InitWindow(screenW, screenH, "raylib [textures] example - background scrolling");
  const background = LoadTexture($asset("cyberpunk_street_background.png"));
  const midground = LoadTexture($asset("cyberpunk_street_midground.png"));
  const foreground = LoadTexture($asset("cyberpunk_street_foreground.png"));
  let scrollBack = 0;
  let scrollMid = 0;
  let scrollFore = 0;
  SetTargetFPS(60);
  while (!WindowShouldClose()) {
    scrollBack -= 0.1;
    scrollMid -= 0.5;
    scrollFore -= 1;
    if (scrollBack <= -background.Width * 2) {
      scrollBack = 0;
    }
    if (scrollMid <= -midground.Width * 2) {
      scrollMid = 0;
    }
    if (scrollFore <= -foreground.Width * 2) {
      scrollFore = 0;
    }
    BeginDrawing();
    ClearBackground(RayWhite);
    DrawTextureEx(background, NewVector2(scrollBack, 20), 0, 2, White);
    DrawTextureEx(background, NewVector2(background.Width * 2 + scrollBack, 20), 0, 2, White);
    DrawTextureEx(midground, NewVector2(scrollMid, 20), 0, 2, White);
    DrawTextureEx(midground, NewVector2(midground.Width * 2 + scrollMid, 20), 0, 2, White);
    DrawTextureEx(foreground, NewVector2(scrollFore, 20), 0, 2, White);
    DrawTextureEx(foreground, NewVector2(foreground.Width * 2 + scrollFore, 20), 0, 2, White);
    let txt = "BACKGROUND SCROLLING & PARALLAX";
    let txtlen = MeasureText(txt, 20);
    DrawText(txt, Math.trunc(screenW / 2) - Math.trunc(txtlen / 2), screenH - 50, 20, Black);
    txt = "(c) Cyberpunk Street Environment by Luis Zuno (@ansimuz)";
    txtlen = MeasureText(txt, 10);
    DrawText(txt, Math.trunc(screenW / 2) - Math.trunc(txtlen / 2), screenH - 25, 10, Black);
    EndDrawing();
  }
  CloseWindow();
}
main();
