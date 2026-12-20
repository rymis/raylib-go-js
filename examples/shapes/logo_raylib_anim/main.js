// Port of the raylib-go example: shapes/logo_raylib_anim/main.go.

function main() {
  const screenWidth = 800;
  const screenHeight = 450;
  InitWindow(screenWidth, screenHeight, "raylib [shapes] example - raylib logo animation");
  const logoPositionX = Math.trunc(screenWidth / 2) - 128;
  const logoPositionY = Math.trunc(screenHeight / 2) - 128;
  let framesCounter = 0;
  let lettersCount = 0;
  let topSideRecWidth = 16;
  let leftSideRecHeight = 16;
  let bottomSideRecWidth = 16;
  let rightSideRecHeight = 16;
  let state = 0;
  let alpha = 1.0;
  SetTargetFPS(60);
  while (!WindowShouldClose()) {
    if (state === 0) {
      framesCounter++;
      if (framesCounter === 120) {
        state = 1;
        framesCounter = 0;
      }
    } else if (state === 1) {
      topSideRecWidth += 4;
      leftSideRecHeight += 4;
      if (topSideRecWidth === 256) {
        state = 2;
      }
    } else if (state === 2) {
      bottomSideRecWidth += 4;
      rightSideRecHeight += 4;
      if (bottomSideRecWidth === 256) {
        state = 3;
      }
    } else if (state === 3) {
      framesCounter++;
      if (framesCounter % 12 === 0) {
        lettersCount++;
        framesCounter = 0;
      }
      if (lettersCount >= 6) {
        alpha -= 0.02;
        if (alpha <= 0.0) {
          alpha = 0.0;
          state = 4;
        }
      }
    } else if (state === 4) {
      if (IsKeyPressed(KeyR)) {
        framesCounter = 0;
        lettersCount = 0;
        topSideRecWidth = 16;
        leftSideRecHeight = 16;
        bottomSideRecWidth = 16;
        rightSideRecHeight = 16;
        alpha = 1.0;
        state = 0;
      }
    }
    BeginDrawing();
    ClearBackground(RayWhite);
    if (state === 0) {
      if (Math.trunc(framesCounter / 15) % 2 === 0) {
        DrawRectangle(logoPositionX, logoPositionY, 16, 16, Black);
      }
    } else if (state === 1) {
      DrawRectangle(logoPositionX, logoPositionY, topSideRecWidth, 16, Black);
      DrawRectangle(logoPositionX, logoPositionY, 16, leftSideRecHeight, Black);
    } else if (state === 2) {
      DrawRectangle(logoPositionX, logoPositionY, topSideRecWidth, 16, Black);
      DrawRectangle(logoPositionX, logoPositionY, 16, leftSideRecHeight, Black);
      DrawRectangle(logoPositionX + 240, logoPositionY, 16, rightSideRecHeight, Black);
      DrawRectangle(logoPositionX, logoPositionY + 240, bottomSideRecWidth, 16, Black);
    } else if (state === 3) {
      DrawRectangle(logoPositionX, logoPositionY, topSideRecWidth, 16, Fade(Black, alpha));
      DrawRectangle(logoPositionX, logoPositionY + 16, 16, leftSideRecHeight - 32, Fade(Black, alpha));
      DrawRectangle(logoPositionX + 240, logoPositionY + 16, 16, rightSideRecHeight - 32, Fade(Black, alpha));
      DrawRectangle(logoPositionX, logoPositionY + 240, bottomSideRecWidth, 16, Fade(Black, alpha));
      DrawRectangle(Math.trunc(screenWidth / 2) - 112, Math.trunc(screenHeight / 2) - 112, 224, 224, Fade(RayWhite, alpha));
      const text = "raylib";
      const length = (text?.length ?? 0) | 0;
      if (lettersCount > length) {
        lettersCount = length;
      }
      DrawText(text.slice(0, lettersCount), Math.trunc(screenWidth / 2) - 44, Math.trunc(screenHeight / 2) + 48, 50, Fade(Black, alpha));
    } else if (state === 4) {
      DrawText("[R] REPLAY", 340, 200, 20, Gray);
    }
    EndDrawing();
  }
  CloseWindow();
}
main();
