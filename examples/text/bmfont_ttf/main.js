// Port of the raylib-go example: text/bmfont_ttf/main.go.

const $exampleDir = process.argv.at(-1).replace(/[^/\\]*$/, "");
const $asset = path => !path || /^(?:[A-Za-z]:|[/\\])/.test(path) ? path : $exampleDir + path;
function main() {
  const screenWidth = 800;
  const screenHeight = 450;
  InitWindow(screenWidth, screenHeight, "raylib [text] example - bmfont and ttf sprite fonts loading");
  const msgBm = "THIS IS AN AngelCode SPRITE FONT";
  const msgTtf = "THIS SPRITE FONT has been GENERATED from a TTF";
  const fontBm = LoadFont($asset("fonts/bmfont.fnt"));
  const fontTtf = LoadFont($asset("fonts/pixantiqua.ttf"));
  const fontPosition = {
    X: 0,
    Y: 0
  };
  fontPosition.X = screenWidth / 2 - MeasureTextEx(fontBm, msgBm, fontBm.BaseSize, 0).X / 2;
  fontPosition.Y = screenHeight / 2 - fontBm.BaseSize / 2 - 80;
  SetTargetFPS(60);
  while (!WindowShouldClose()) {
    BeginDrawing();
    ClearBackground(RayWhite);
    DrawTextEx(fontBm, msgBm, fontPosition, fontBm.BaseSize, 0, Maroon);
    DrawTextEx(fontTtf, msgTtf, NewVector2(75.0, 240.0), fontTtf.BaseSize * 0.8, 2, Lime);
    EndDrawing();
  }
  UnloadFont(fontBm);
  UnloadFont(fontTtf);
  CloseWindow();
}
main();
