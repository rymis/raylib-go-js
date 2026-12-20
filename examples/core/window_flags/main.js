// Port of the raylib-go example: core/window_flags/main.go.

/*******************************************************************************************
*
*   raylib [core] example - window flags
*
*   Example originally created with raylib 3.5, last time updated with raylib 3.5
*
*   Example licensed under an unmodified zlib/libpng license, which is an OSI-certified,
*   BSD-like license that allows static linking with closed source software
*
*   Copyright (c) 2020-2024 Ramon Santamaria (@raysan5)
*
********************************************************************************************/
const screenWidth = 800;
const screenHeight = 450;
function main() {
  InitWindow(screenWidth, screenHeight, "raylib [core] example - Window Flags");
  const ballPosition = {
    X: GetScreenWidth() / 2.0,
    Y: GetScreenHeight() / 2.0
  };
  const ballSpeed = {
    X: 5.0,
    Y: 4.0
  };
  const ballRadius = 20.0;
  let framesCounter = 0;
  SetTargetFPS(60);
  while (!WindowShouldClose()) {
    if (IsKeyPressed(KeyF)) {
      ToggleFullscreen();
    }
    if (IsKeyPressed(KeyR)) {
      if (IsWindowState(FlagWindowResizable)) {
        ClearWindowState(FlagWindowResizable);
      } else {
        SetWindowState(FlagWindowResizable);
      }
    }
    if (IsKeyPressed(KeyD)) {
      if (IsWindowState(FlagWindowUndecorated)) {
        ClearWindowState(FlagWindowUndecorated);
      } else {
        SetWindowState(FlagWindowUndecorated);
      }
    }
    if (IsKeyPressed(KeyH)) {
      if (!IsWindowState(FlagWindowHidden)) {
        SetWindowState(FlagWindowHidden);
      }
      framesCounter = 0;
    }
    if (IsWindowState(FlagWindowHidden)) {
      framesCounter++;
      if (framesCounter >= 240) {
        ClearWindowState(FlagWindowHidden);
      }
    }
    if (IsKeyPressed(KeyN)) {
      if (!IsWindowState(FlagWindowMinimized)) {
        MinimizeWindow();
      }
      framesCounter = 0;
    }
    if (IsWindowState(FlagWindowMinimized)) {
      framesCounter++;
      if (framesCounter >= 240) {
        RestoreWindow();
      }
    }
    if (IsKeyPressed(KeyM)) {
      if (IsWindowState(FlagWindowMaximized)) {
        RestoreWindow();
      } else {
        MaximizeWindow();
      }
    }
    if (IsKeyPressed(KeyU)) {
      if (IsWindowState(FlagWindowUnfocused)) {
        ClearWindowState(FlagWindowUnfocused);
      } else {
        SetWindowState(FlagWindowUnfocused);
      }
    }
    if (IsKeyPressed(KeyT)) {
      if (IsWindowState(FlagWindowTopmost)) {
        ClearWindowState(FlagWindowTopmost);
      } else {
        SetWindowState(FlagWindowTopmost);
      }
    }
    if (IsKeyPressed(KeyA)) {
      if (IsWindowState(FlagWindowAlwaysRun)) {
        ClearWindowState(FlagWindowAlwaysRun);
      } else {
        SetWindowState(FlagWindowAlwaysRun);
      }
    }
    if (IsKeyPressed(KeyV)) {
      if (IsWindowState(FlagVsyncHint)) {
        ClearWindowState(FlagVsyncHint);
      } else {
        SetWindowState(FlagVsyncHint);
      }
    }
    ballPosition.X += ballSpeed.X;
    ballPosition.Y += ballSpeed.Y;
    if (ballPosition.X >= GetScreenWidth() - ballRadius || ballPosition.X <= ballRadius) {
      ballSpeed.X *= -1.0;
    }
    if (ballPosition.Y >= GetScreenHeight() - ballRadius || ballPosition.Y <= ballRadius) {
      ballSpeed.Y *= -1.0;
    }
    BeginDrawing();
    if (IsWindowState(FlagWindowTransparent)) {
      ClearBackground(Blank);
    } else {
      ClearBackground(White);
    }
    DrawCircleV(ballPosition, ballRadius, Maroon);
    DrawRectangleLinesEx({
      X: 0,
      Y: 0,
      Width: GetScreenWidth(),
      Height: GetScreenHeight()
    }, 4, White);
    DrawCircleV(GetMousePosition(), 10, DarkBlue);
    DrawFPS(10, 10);
    DrawText(`Screen Size: [${Math.trunc(GetScreenWidth())}, ${Math.trunc(GetScreenHeight())}]`, 10, 40, 10, Green);
    DrawText("Following flags can be set after window creation:", 10, 60, 10, Gray);
    if (IsWindowState(FlagFullscreenMode)) {
      DrawText("[F] FLAG_FULLSCREEN_MODE: on", 10, 80, 10, Lime);
    } else {
      DrawText("[F] FLAG_FULLSCREEN_MODE: off", 10, 80, 10, Maroon);
    }
    if (IsWindowState(FlagWindowResizable)) {
      DrawText("[R] FLAG_WINDOW_RESIZABLE: on", 10, 100, 10, Lime);
    } else {
      DrawText("[R] FLAG_WINDOW_RESIZABLE: off", 10, 100, 10, Maroon);
    }
    if (IsWindowState(FlagWindowUndecorated)) {
      DrawText("[D] FLAG_WINDOW_UNDECORATED: on", 10, 120, 10, Lime);
    } else {
      DrawText("[D] FLAG_WINDOW_UNDECORATED: off", 10, 120, 10, Maroon);
    }
    if (IsWindowState(FlagWindowHidden)) {
      DrawText("[H] FLAG_WINDOW_HIDDEN: on", 10, 140, 10, Lime);
    } else {
      DrawText("[H] FLAG_WINDOW_HIDDEN: off", 10, 140, 10, Maroon);
    }
    if (IsWindowState(FlagWindowMinimized)) {
      DrawText("[N] FLAG_WINDOW_MINIMIZED: on", 10, 160, 10, Lime);
    } else {
      DrawText("[N] FLAG_WINDOW_MINIMIZED: off", 10, 160, 10, Maroon);
    }
    if (IsWindowState(FlagWindowMaximized)) {
      DrawText("[M] FLAG_WINDOW_MAXIMIZED: on", 10, 180, 10, Lime);
    } else {
      DrawText("[M] FLAG_WINDOW_MAXIMIZED: off", 10, 180, 10, Maroon);
    }
    if (IsWindowState(FlagWindowUnfocused)) {
      DrawText("[G] FLAG_WINDOW_UNFOCUSED: on", 10, 200, 10, Lime);
    } else {
      DrawText("[U] FLAG_WINDOW_UNFOCUSED: off", 10, 200, 10, Maroon);
    }
    if (IsWindowState(FlagWindowTopmost)) {
      DrawText("[T] FLAG_WINDOW_TOPMOST: on", 10, 220, 10, Lime);
    } else {
      DrawText("[T] FLAG_WINDOW_TOPMOST: off", 10, 220, 10, Maroon);
    }
    if (IsWindowState(FlagWindowAlwaysRun)) {
      DrawText("[A] FLAG_WINDOW_ALWAYS_RUN: on", 10, 240, 10, Lime);
    } else {
      DrawText("[A] FLAG_WINDOW_ALWAYS_RUN: off", 10, 240, 10, Maroon);
    }
    if (IsWindowState(FlagVsyncHint)) {
      DrawText("[V] FLAG_VSYNC_HINT: on", 10, 260, 10, Lime);
    } else {
      DrawText("[V] FLAG_VSYNC_HINT: off", 10, 260, 10, Maroon);
    }
    DrawText("Following flags can only be set before window creation:", 10, 300, 10, Gray);
    if (IsWindowState(FlagWindowHighdpi)) {
      DrawText("FLAG_WINDOW_HIGHDPI: on", 10, 320, 10, Lime);
    } else {
      DrawText("FLAG_WINDOW_HIGHDPI: off", 10, 320, 10, Maroon);
    }
    if (IsWindowState(FlagWindowTransparent)) {
      DrawText("FLAG_WINDOW_TRANSPARENT: on", 10, 340, 10, Lime);
    } else {
      DrawText("FLAG_WINDOW_TRANSPARENT: off", 10, 340, 10, Maroon);
    }
    if (IsWindowState(FlagMsaa4xHint)) {
      DrawText("FLAG_MSAA_4X_HINT: on", 10, 360, 10, Lime);
    } else {
      DrawText("FLAG_MSAA_4X_HINT: off", 10, 360, 10, Maroon);
    }
    EndDrawing();
  }
  CloseWindow();
}
main();
