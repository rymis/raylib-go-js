// Port of the raylib-go example: text/bmfont_unordered/main.go.

const $exampleDir = process.argv.at(-1).replace(/[^/\\]*$/, "");
const $asset = path => !path || /^(?:[A-Za-z]:|[/\\])/.test(path) ? path : $exampleDir + path;
function main() {
  const screenWidth = 800;
  const screenHeight = 450;
  InitWindow(screenWidth, screenHeight, "raylib [text] example - bmfont unordered loading and drawing");
  const msg = "ASCII extended characters:\n¡¢£¤¥¦§¨©ª«¬®¯°±²³´µ¶·¸¹º»¼½¾¿ÀÁÂÃÄÅÆ\nÇÈÉÊËÌÍÎÏÐÑÒÓÔÕÖ×ØÙÚÛÜÝÞßàáâãäåæ\nçèéêëìíîïðñòóôõö÷øùúûüýþÿ";
  const font = LoadFont($asset("fonts/pixantiqua.fnt"));
  SetTargetFPS(60);
  while (!WindowShouldClose()) {
    BeginDrawing();
    ClearBackground(RayWhite);
    DrawText("Font name:       PixAntiqua", 40, 50, 20, Gray);
    DrawText(`Font base size:           ${Math.trunc(font.BaseSize)}`, 40, 80, 20, Gray);
    DrawText(`Font chars number:     ${Math.trunc(font.CharsCount)}`, 40, 110, 20, Gray);
    DrawTextEx(font, msg, NewVector2(40, 180), font.BaseSize, 0, Maroon);
    EndDrawing();
  }
  UnloadFont(font);
  CloseWindow();
}
main();
