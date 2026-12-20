// Port of the raylib-go example: core/custom_frame_control/main.go.

function $format(pattern, ...values) {
  let i = 0;
  return pattern.replace(/%([-+0 ]*)(\d*)(?:\.(\d+))?([%bcdfegiosqvXx])/g, (_, flags, width, precision, kind) => {
    if (kind === "%") return "%";
    const n = values[i++];
    let text;
    switch (kind) {
      case "b":
        text = Math.trunc(n).toString(2);
        break;
      case "c":
        text = String.fromCodePoint(n);
        break;
      case "d":
      case "i":
        text = String(Math.trunc(n));
        break;
      case "f":
        text = Number(n).toFixed(precision === undefined ? 6 : Number(precision));
        break;
      case "e":
        text = Number(n).toExponential(precision === undefined ? 6 : Number(precision));
        break;
      case "g":
        text = precision === undefined ? String(n) : Number(n).toPrecision(Number(precision));
        break;
      case "o":
        text = Math.trunc(n).toString(8);
        break;
      case "x":
        text = Math.trunc(n).toString(16);
        break;
      case "X":
        text = Math.trunc(n).toString(16).toUpperCase();
        break;
      case "q":
        text = JSON.stringify(n);
        break;
      default:
        text = String(n);
        break;
    }
    if (flags.includes("+") && typeof n === "number" && n >= 0) text = "+" + text;
    const fill = flags.includes("0") ? "0" : " ";
    return flags.includes("-") ? text.padEnd(Number(width), fill) : text.padStart(Number(width), fill);
  });
}

/*******************************************************************************************
*
*   raylib [core] example - custom frame control
*
*   NOTE: WARNING: This is an example for advanced users willing to have full control over
*   the frame processes. By default, EndDrawing() calls the following processes:
*       1. Draw remaining batch data: rlDrawRenderBatchActive()
*       2. SwapScreenBuffer()
*       3. Frame time control: WaitTime()
*       4. PollInputEvents()
*
*   To avoid steps 2, 3 and 4, flag SUPPORT_CUSTOM_FRAME_CONTROL can be enabled in
*   config.h (it requires recompiling raylib). This way those steps are up to the user.
*
*   Note that enabling this flag invalidates some functions:
*       - GetFrameTime()
*       - SetTargetFPS()
*       - GetFPS()
*
*   Example originally created with raylib 4.0, last time updated with raylib 4.0
*
*   Example licensed under an unmodified zlib/libpng license, which is an OSI-certified,
*   BSD-like license that allows static linking with closed source software
*
*   Copyright (c) 2021-2024 Ramon Santamaria (@raysan5)
*
********************************************************************************************/
const screenWidth = 800;
const screenHeight = 450;
function main() {
  InitWindow(screenWidth, screenHeight, "raylib [core] example - Custom Frame Control");
  let previousTime = GetTime();
  let currentTime = 0.0;
  let updateDrawTime = 0.0;
  let waitTime = 0.0;
  let deltaTime = 0.0;
  let timeCounter = 0.0;
  let position = 0.0;
  let pause = false;
  let targetFPS = 60;
  while (!WindowShouldClose()) {
    PollInputEvents();
    if (IsKeyPressed(KeySpace)) {
      pause = !pause;
    }
    if (IsKeyPressed(KeyUp)) {
      targetFPS += 20;
    } else if (IsKeyPressed(KeyDown)) {
      targetFPS -= 20;
    }
    if (targetFPS < 0) {
      targetFPS = 0;
    }
    if (!pause) {
      position += 200 * deltaTime;
      if (position >= GetScreenWidth()) {
        position = 0;
      }
      timeCounter += deltaTime;
    }
    BeginDrawing();
    ClearBackground(RayWhite);
    for (let i = 0; i < Math.trunc(GetScreenWidth() / 200); i++) {
      DrawRectangle(200 * (i | 0), 0, 1, GetScreenHeight() | 0, SkyBlue);
    }
    DrawCircle(position | 0, Math.trunc(GetScreenHeight() / 2) - 25 | 0, 50, Red);
    let msg = $format("%03.0f ms", timeCounter * 1000);
    DrawText(msg, position - 40 | 0, Math.trunc(GetScreenHeight() / 2) - 100 | 0, 20, Maroon);
    msg = $format("PosX: %03.0f", position);
    DrawText(msg, position - 50 | 0, Math.trunc(GetScreenHeight() / 2) + 40 | 0, 20, Black);
    msg = "Circle is moving at a constant 200 pixels/sec,\nindependently of the frame rate.";
    DrawText(msg, 10, 10, 20, DarkGray);
    msg = "PRESS SPACE to PAUSE MOVEMENT";
    DrawText(msg, 10, GetScreenHeight() - 60 | 0, 20, Gray);
    msg = "PRESS UP | DOWN to CHANGE TARGET FPS";
    DrawText(msg, 10, GetScreenHeight() - 30 | 0, 20, Gray);
    msg = `TARGET FPS: ${Math.trunc(targetFPS)}`;
    DrawText(msg, GetScreenWidth() - 220 | 0, 10, 20, Lime);
    msg = `CURRENT FPS: ${Math.trunc(Math.trunc(1 / deltaTime))}`;
    DrawText(msg, GetScreenWidth() - 220 | 0, 40, 20, Lime);
    EndDrawing();
    SwapScreenBuffer();
    currentTime = GetTime();
    updateDrawTime = currentTime - previousTime;
    if (targetFPS > 0) {
      waitTime = 1 / targetFPS - updateDrawTime;
      if (waitTime > 0) {
        WaitTime(waitTime);
        currentTime = GetTime();
        deltaTime = currentTime - previousTime;
      }
    } else {
      deltaTime = updateDrawTime;
    }
    previousTime = currentTime;
  }
  CloseWindow();
}
main();
