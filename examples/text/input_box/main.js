// Port of the raylib-go example: text/input_box/main.go.

const $copy = value => value === null || typeof value !== "object" ? value : Array.isArray(value) ? value.map($copy) : Object.fromEntries(Object.entries(value).map(([key, item]) => [key, $copy(item)]));
/*******************************************************************************************
 *
 *   raylib [text] example - Input Box
 *
 *   Example originally created with raylib 1.7, last time updated with raylib 3.5
 *
 *   Example licensed under an unmodified zlib/libpng license, which is an OSI-certified,
 *   BSD-like license that allows static linking with closed source software
 *
 *   Copyright (c) 2017-2024 Ramon Santamaria (@raysan5)
 *
 ********************************************************************************************/
const screenWidth = 800;
const screenHeight = 450;
const maxInputChars = 9;
function main() {
  InitWindow(screenWidth, screenHeight, "raylib [text] example - input box");
  const name = Array.from({
    length: 9
  }, () => 0);
  let letterCount = 0;
  let framesCounter = 0;
  let mouseOnText = false;
  const textBox = {
    X: screenWidth / 2.0 - 100,
    Y: 180,
    Width: 225,
    Height: 50
  };
  SetTargetFPS(60);
  while (!WindowShouldClose()) {
    mouseOnText = CheckCollisionPointRec(GetMousePosition(), textBox);
    if (mouseOnText) {
      SetMouseCursor(MouseCursorIBeam);
      let key = GetCharPressed();
      while (key > 0) {
        if (key >= 32 && key <= 125 && letterCount < maxInputChars) {
          name[letterCount] = key;
          letterCount++;
        }
        key = GetCharPressed();
      }
      if (IsKeyPressed(KeyBackspace)) {
        letterCount--;
        if (letterCount < 0) {
          letterCount = 0;
        }
        name[letterCount] = 0;
      }
    } else {
      SetMouseCursor(MouseCursorDefault);
    }
    if (mouseOnText) {
      framesCounter++;
    } else {
      framesCounter = 0;
    }
    BeginDrawing();
    ClearBackground(RayWhite);
    DrawText("PLACE MOUSE OVER INPUT BOX!", 240, 140, 20, Gray);
    DrawRectangleRec(textBox, LightGray);
    let col = $copy(DarkGray);
    if (mouseOnText) {
      col = $copy(Red);
    }
    DrawRectangleLines(textBox.X | 0, textBox.Y | 0, textBox.Width | 0, textBox.Height | 0, col);
    DrawText(getString(name), (textBox.X | 0) + 5, (textBox.Y | 0) + 8, 40, Maroon);
    const text = `INPUT CHARS: ${Math.trunc(letterCount)}/${Math.trunc(maxInputChars)}`;
    DrawText(text, 315, 250, 20, DarkGray);
    if (mouseOnText) {
      if (letterCount < maxInputChars) {
        if (Math.trunc(framesCounter / 20) % 2 === 0) {
          const x = (textBox.X | 0) + 8 + MeasureText(getString(name), 40);
          DrawText("_", x, (textBox.Y | 0) + 12, 40, Maroon);
        }
      } else {
        DrawText("Press BACKSPACE to delete chars...", 230, 300, 20, Gray);
      }
    }
    EndDrawing();
  }
  CloseWindow();
}
function getString(r) {
  let s = "";
  for (const char of r ?? []) {
    if (char === 0) {
      return s;
    }
    s += String.fromCodePoint(char);
  }
  return s;
}
main();
