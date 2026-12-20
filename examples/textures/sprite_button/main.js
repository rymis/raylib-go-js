// Port of the raylib-go example: textures/sprite_button/main.go.

const $exampleDir = process.argv.at(-1).replace(/[^/\\]*$/, "");
const $asset = path => !path || /^(?:[A-Za-z]:|[/\\])/.test(path) ? path : $exampleDir + path;

/*******************************************************************************************
*
*   raylib [textures] example - sprite button
*
*   Example originally created with raylib 2.5, last time updated with raylib 2.5
*
*   Example licensed under an unmodified zlib/libpng license, which is an OSI-certified,
*   BSD-like license that allows static linking with closed source software
*
*   Copyright (c) 2019-2024 Ramon Santamaria (@raysan5)
*
********************************************************************************************/
const screenWidth = 800;
const screenHeight = 450;
const numFrames = 3;
function main() {
  InitWindow(screenWidth, screenHeight, "raylib [textures] example - sprite button");
  InitAudioDevice();
  const fxButton = LoadSound($asset("buttonfx.wav"));
  const button = LoadTexture($asset("button.png"));
  const frameHeight = button.Height / numFrames;
  const sourceRec = {
    X: 0,
    Y: 0,
    Width: button.Width,
    Height: frameHeight
  };
  const btnBounds = {
    X: Math.trunc(screenWidth / 2.0) - Math.trunc(button.Width / 2.0),
    Y: Math.trunc(screenHeight / 2.0) - Math.trunc(Math.trunc(button.Height / numFrames) / 2.0),
    Width: button.Width,
    Height: frameHeight
  };
  let btnState = 0;
  let btnAction = false;
  SetTargetFPS(60);
  while (!WindowShouldClose()) {
    const mousePoint = GetMousePosition();
    btnAction = false;
    if (CheckCollisionPointRec(mousePoint, btnBounds)) {
      if (IsMouseButtonDown(MouseButtonLeft)) {
        btnState = 2;
      } else {
        btnState = 1;
      }
      if (IsMouseButtonReleased(MouseButtonLeft)) {
        btnAction = true;
      }
    } else {
      btnState = 0;
    }
    if (btnAction) {
      PlaySound(fxButton);
    }
    sourceRec.Y = btnState * frameHeight;
    BeginDrawing();
    ClearBackground(RayWhite);
    DrawTextureRec(button, sourceRec, {
      X: btnBounds.X,
      Y: btnBounds.Y
    }, White);
    EndDrawing();
  }
  UnloadTexture(button);
  UnloadSound(fxButton);
  CloseAudioDevice();
  CloseWindow();
}
main();
