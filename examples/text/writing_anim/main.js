// Port of the raylib-go example: text/writing_anim/main.go.

function main() {
  const screenWidth = 800;
  const screenHeight = 450;
  InitWindow(screenWidth, screenHeight, "raylib [text] example - text writing anim");
  const message = "This sample illustrates a text writing\nanimation effect! Check it out! ;)";
  const length = message?.length ?? 0;
  let framesCounter = 0;
  SetTargetFPS(60);
  while (!WindowShouldClose()) {
    if (IsKeyDown(KeySpace)) {
      framesCounter += 8;
    } else {
      framesCounter++;
    }
    if (IsKeyPressed(KeyEnter)) {
      framesCounter = 0;
    }
    if (Math.trunc(framesCounter / 10) > length) {
      framesCounter = length * 10;
    }
    BeginDrawing();
    ClearBackground(RayWhite);
    DrawText(message.slice(0, Math.trunc(framesCounter / 10)), 210, 160, 20, Maroon);
    DrawText("PRESS [ENTER] to RESTART!", 240, 260, 20, LightGray);
    DrawText("PRESS [SPACE] to SPEED UP!", 239, 300, 20, LightGray);
    EndDrawing();
  }
  CloseWindow();
}
main();
