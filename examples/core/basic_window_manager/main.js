// Port of the raylib-go example: core/basic_window_manager/main.go.

const screenW = 1280;
const screenH = 720;
const LOGO = 0;
const TITLE = 1;
const GAMEPLAY = 2;
const ENDING = 3;
function main() {
  InitWindow(screenW, screenH, "raylib [core] example - basic screen manager");
  let currentScreen = 0;
  currentScreen = LOGO;
  let frames = 0;
  SetTargetFPS(60);
  while (!WindowShouldClose()) {
    switch (currentScreen) {
      case LOGO:
        {
          frames++;
          if (frames > 240) {
            currentScreen = TITLE;
          }
          break;
        }
      case TITLE:
        {
          if (IsKeyPressed(KeyEnter)) {
            currentScreen = GAMEPLAY;
          }
          break;
        }
      case GAMEPLAY:
        {
          if (IsKeyPressed(KeyEnter)) {
            currentScreen = ENDING;
          }
          break;
        }
      case ENDING:
        {
          if (IsKeyPressed(KeyEnter)) {
            currentScreen = LOGO;
            frames = 0;
          }
          break;
        }
    }
    BeginDrawing();
    ClearBackground(Black);
    const rec = NewRectangle(0, 0, screenW, screenH);
    switch (currentScreen) {
      case LOGO:
        {
          let txt = "YOUR LOGO GOES HERE";
          let txtlen = MeasureText(txt, 50);
          DrawText(txt, Math.trunc(screenW / 2) - Math.trunc(txtlen / 2) - 3, Math.trunc(screenH / 2) - 50 + 3, 50, Magenta);
          DrawText(txt, Math.trunc(screenW / 2) - Math.trunc(txtlen / 2) - 1, Math.trunc(screenH / 2) - 50 + 1, 50, Black);
          DrawText(txt, Math.trunc(screenW / 2) - Math.trunc(txtlen / 2), Math.trunc(screenH / 2) - 50, 50, White);
          txt = "this message disappears in " + String(240 - frames) + " frames";
          txtlen = MeasureText(txt, 30);
          DrawText(txt, Math.trunc(screenW / 2) - Math.trunc(txtlen / 2) - 3, Math.trunc(screenH / 2) + 3, 30, Magenta);
          DrawText(txt, Math.trunc(screenW / 2) - Math.trunc(txtlen / 2) - 1, Math.trunc(screenH / 2) + 1, 30, Black);
          DrawText(txt, Math.trunc(screenW / 2) - Math.trunc(txtlen / 2), Math.trunc(screenH / 2), 30, White);
          break;
        }
      case TITLE:
        {
          DrawRectangleRec(rec, DarkGreen);
          let txt = "AN AMAZING TITLE GOES HERE";
          let txtlen = MeasureText(txt, 50);
          DrawText(txt, Math.trunc(screenW / 2) - Math.trunc(txtlen / 2) - 2, Math.trunc(screenH / 2) - 50 + 2, 50, Black);
          DrawText(txt, Math.trunc(screenW / 2) - Math.trunc(txtlen / 2), Math.trunc(screenH / 2) - 50, 50, White);
          txt = "press enter to move to next screen";
          txtlen = MeasureText(txt, 30);
          DrawText(txt, Math.trunc(screenW / 2) - Math.trunc(txtlen / 2) - 2, Math.trunc(screenH / 2) + 2, 30, Black);
          DrawText(txt, Math.trunc(screenW / 2) - Math.trunc(txtlen / 2), Math.trunc(screenH / 2), 30, White);
          break;
        }
      case GAMEPLAY:
        {
          DrawRectangleRec(rec, DarkPurple);
          let txt = "FUN GAMEPLAY GOES HERE";
          let txtlen = MeasureText(txt, 50);
          DrawText(txt, Math.trunc(screenW / 2) - Math.trunc(txtlen / 2) - 2, Math.trunc(screenH / 2) - 50 + 2, 50, Black);
          DrawText(txt, Math.trunc(screenW / 2) - Math.trunc(txtlen / 2), Math.trunc(screenH / 2) - 50, 50, White);
          txt = "press enter to move to next screen";
          txtlen = MeasureText(txt, 30);
          DrawText(txt, Math.trunc(screenW / 2) - Math.trunc(txtlen / 2) - 2, Math.trunc(screenH / 2) + 2, 30, Black);
          DrawText(txt, Math.trunc(screenW / 2) - Math.trunc(txtlen / 2), Math.trunc(screenH / 2), 30, White);
          break;
        }
      case ENDING:
        {
          DrawRectangleRec(rec, DarkBlue);
          let txt = "A DRAMATIC ENDING GOES HERE";
          let txtlen = MeasureText(txt, 50);
          DrawText(txt, Math.trunc(screenW / 2) - Math.trunc(txtlen / 2) - 2, Math.trunc(screenH / 2) - 50 + 2, 50, Black);
          DrawText(txt, Math.trunc(screenW / 2) - Math.trunc(txtlen / 2), Math.trunc(screenH / 2) - 50, 50, White);
          txt = "press enter to move to next screen";
          txtlen = MeasureText(txt, 30);
          DrawText(txt, Math.trunc(screenW / 2) - Math.trunc(txtlen / 2) - 2, Math.trunc(screenH / 2) + 2, 30, Black);
          DrawText(txt, Math.trunc(screenW / 2) - Math.trunc(txtlen / 2), Math.trunc(screenH / 2), 30, White);
          break;
        }
    }
    EndDrawing();
  }
  CloseWindow();
}
main();
