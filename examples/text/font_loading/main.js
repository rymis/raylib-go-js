// Port of the raylib-go example: text/font_loading/main.go.

const $exampleDir = process.argv.at(-1).replace(/[^/\\]*$/, "");
const $asset = path => !path || /^(?:[A-Za-z]:|[/\\])/.test(path) ? path : $exampleDir + path;

/*******************************************************************************************
*
*   raylib [text] example - Font loading
*
*   NOTE: raylib can load fonts from multiple input file formats:
*
*     - TTF/OTF > Sprite font atlas is generated on loading, user can configure
*                 some of the generation parameters (size, characters to include)
*     - BMFonts > Angel code font fileformat, sprite font image must be provided
*                 together with the .fnt file, font generation cna not be configured
*     - XNA Spritefont > Sprite font image, following XNA Spritefont conventions,
*                 Characters in image must follow some spacing and order rules
*
*   Example originally created with raylib 1.4, last time updated with raylib 3.0
*
*   Example licensed under an unmodified zlib/libpng license, which is an OSI-certified,
*   BSD-like license that allows static linking with closed source software
*
*   Copyright (c) 2016-2024 Ramon Santamaria (@raysan5)
*
********************************************************************************************/
const screenWidth = 800;
const screenHeight = 450;
function main() {
  InitWindow(screenWidth, screenHeight, "raylib [text] example - font loading");
  const msg = "!\"#$%&'()*+,-./0123456789:;<=>?@ABCDEFGHI\nJKLMNOPQRSTUVWXYZ[]^_`abcdefghijklmn\nopqrstuvwxyz" + "{|}~¿ÀÁÂÃÄÅÆÇÈÉÊËÌÍÎÏÐÑÒÓ\nÔÕÖ×ØÙÚÛÜÝÞßàáâãäåæçèéêëìíîïðñòóôõö÷\nøùúûüýþÿ";
  const fontBm = LoadFont($asset("pixantiqua.fnt"));
  const fontTtf = LoadFontEx($asset("pixantiqua.ttf"), 32, null, 250);
  SetTextLineSpacing(16);
  let useTtf = false;
  SetTargetFPS(60);
  while (!WindowShouldClose()) {
    useTtf = IsKeyDown(KeySpace);
    BeginDrawing();
    ClearBackground(RayWhite);
    DrawText("Hold SPACE to use TTF generated font", 20, 20, 20, LightGray);
    if (!useTtf) {
      DrawTextEx(fontBm, msg, {
        X: 20.0,
        Y: 100.0
      }, fontBm.BaseSize, 2, Maroon);
      DrawText("Using BMFont (Angelcode) imported", 20, (GetScreenHeight() | 0) - 30, 20, Gray);
    } else {
      DrawTextEx(fontTtf, msg, {
        X: 20.0,
        Y: 100.0
      }, fontTtf.BaseSize, 2, Lime);
      DrawText("Using TTF font generated", 20, (GetScreenHeight() | 0) - 30, 20, Gray);
    }
    EndDrawing();
  }
  UnloadFont(fontBm);
  UnloadFont(fontTtf);
  CloseWindow();
}
main();
