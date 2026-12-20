// Port of the raylib-go example: text/codepoints_loading/main.go.

const $exampleDir = process.argv.at(-1).replace(/[^/\\]*$/, "");
const $asset = path => !path || /^(?:[A-Za-z]:|[/\\])/.test(path) ? path : $exampleDir + path;
const $compact = items => items.filter((item, i) => i === 0 || item !== items[i - 1]);
const $sort = items => items.sort((a, b) => a - b);

/*******************************************************************************************
*
*   raylib [text] example - Codepoints loading
*
*   Example originally created with raylib 4.2, last time updated with raylib 2.5
*
*   Example licensed under an unmodified zlib/libpng license, which is an OSI-certified,
*   BSD-like license that allows static linking with closed source software
*
*   Copyright (c) 2022-2024 Ramon Santamaria (@raysan5)
*
********************************************************************************************/
const screenWidth = 800;
const screenHeight = 450;
function main() {
  InitWindow(screenWidth, screenHeight, "raylib [text] example - codepoints loading");
  const text = "いろはにほへと　ちりぬるを\nわかよたれそ　つねならむ\nうゐのおくやま　けふこえて\nあさきゆめみし　ゑひもせす";
  const allCodepoints = Array.from(text, character => character.codePointAt(0));
  $sort(allCodepoints);
  const codepoints = $compact(allCodepoints);
  const codepointsCount = codepoints?.length ?? 0;
  const font = LoadFontEx($asset("DotGothic16-Regular.ttf"), 36, codepoints, codepointsCount | 0);
  SetTextureFilter(font.Texture, FilterBilinear);
  SetTextLineSpacing(20);
  let showFontAtlas = false;
  SetTargetFPS(60);
  while (!WindowShouldClose()) {
    if (IsKeyPressed(KeySpace)) {
      showFontAtlas = !showFontAtlas;
    }
    BeginDrawing();
    ClearBackground(RayWhite);
    DrawRectangle(0, 0, screenWidth, 70, Black);
    let msg = `Total codepoints contained in provided text: ${Math.trunc(allCodepoints?.length ?? 0)}`;
    DrawText(msg, 10, 10, 20, Green);
    msg = `Total codepoints required for font atlas (duplicates excluded): ${Math.trunc(codepointsCount)}`;
    DrawText(msg, 10, 40, 20, Green);
    if (showFontAtlas) {
      DrawTexture(font.Texture, 150, 100, Black);
      DrawRectangleLines(150, 100, font.Texture.Width, font.Texture.Height, Black);
    } else {
      const pos = {
        X: 160,
        Y: 110
      };
      DrawTextEx(font, text, pos, 48, 5, Black);
    }
    msg = "Press SPACE to toggle font atlas view!";
    DrawText(msg, 10, screenHeight - 30, 20, Gray);
    EndDrawing();
  }
  UnloadFont(font);
  CloseWindow();
}
main();
