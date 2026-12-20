// Port of the raylib-go example: core/input_gamepad/main.go.

const $exampleDir = process.argv.at(-1).replace(/[^/\\]*$/, "");
const $asset = path => !path || /^(?:[A-Za-z]:|[/\\])/.test(path) ? path : $exampleDir + path;
const xbox360NameID = "Xbox 360 Controller";
const ps3NameID = "PLAYSTATION(R)3 Controller";
function main() {
  SetConfigFlags(FlagMsaa4xHint);
  InitWindow(800, 450, "raylib [core] example - gamepad input");
  const texPs3Pad = LoadTexture($asset("ps3.png"));
  const texXboxPad = LoadTexture($asset("xbox.png"));
  SetTargetFPS(60);
  const gamepad = 0;
  while (!WindowShouldClose()) {
    BeginDrawing();
    ClearBackground(RayWhite);
    if (IsGamepadAvailable(gamepad)) {
      DrawText(`GP1: ${GetGamepadName(gamepad)}`, 10, 10, 10, Black);
      if (GetGamepadName(gamepad) === xbox360NameID) {
        DrawTexture(texXboxPad, 0, 0, DarkGray);
        if (IsGamepadButtonDown(gamepad, GamepadButtonMiddle)) {
          DrawCircle(394, 89, 19, Red);
        }
        if (IsGamepadButtonDown(gamepad, GamepadButtonMiddleRight)) {
          DrawCircle(436, 150, 9, Red);
        }
        if (IsGamepadButtonDown(gamepad, GamepadButtonMiddleLeft)) {
          DrawCircle(352, 150, 9, Red);
        }
        if (IsGamepadButtonDown(gamepad, GamepadButtonRightFaceLeft)) {
          DrawCircle(501, 151, 15, Blue);
        }
        if (IsGamepadButtonDown(gamepad, GamepadButtonRightFaceDown)) {
          DrawCircle(536, 187, 15, Lime);
        }
        if (IsGamepadButtonDown(gamepad, GamepadButtonRightFaceRight)) {
          DrawCircle(572, 151, 15, Maroon);
        }
        if (IsGamepadButtonDown(gamepad, GamepadButtonRightFaceUp)) {
          DrawCircle(536, 115, 15, Gold);
        }
        DrawRectangle(317, 202, 19, 71, Black);
        DrawRectangle(293, 228, 69, 19, Black);
        if (IsGamepadButtonDown(gamepad, GamepadButtonLeftFaceUp)) {
          DrawRectangle(317, 202, 19, 26, Red);
        }
        if (IsGamepadButtonDown(gamepad, GamepadButtonLeftFaceDown)) {
          DrawRectangle(317, 202 + 45, 19, 26, Red);
        }
        if (IsGamepadButtonDown(gamepad, GamepadButtonLeftFaceLeft)) {
          DrawRectangle(292, 228, 25, 19, Red);
        }
        if (IsGamepadButtonDown(gamepad, GamepadButtonLeftFaceRight)) {
          DrawRectangle(292 + 44, 228, 26, 19, Red);
        }
        if (IsGamepadButtonDown(gamepad, GamepadButtonLeftTrigger1)) {
          DrawCircle(259, 61, 20, Red);
        }
        if (IsGamepadButtonDown(gamepad, GamepadButtonRightTrigger1)) {
          DrawCircle(536, 61, 20, Red);
        }
        DrawCircle(259, 152, 39, Black);
        DrawCircle(259, 152, 34, LightGray);
        DrawCircle(259 + GetGamepadAxisMovement(gamepad, GamepadAxisLeftX) * 20 | 0, 152 - GetGamepadAxisMovement(gamepad, GamepadAxisLeftY) * 20 | 0, 25, Black);
        DrawCircle(461, 237, 38, Black);
        DrawCircle(461, 237, 33, LightGray);
        DrawCircle(461 + GetGamepadAxisMovement(gamepad, GamepadAxisRightX) * 20 | 0, 237 - GetGamepadAxisMovement(gamepad, GamepadAxisRightY) * 20 | 0, 25, Black);
        DrawRectangle(170, 30, 15, 70, Gray);
        DrawRectangle(604, 30, 15, 70, Gray);
        DrawRectangle(170, 30, 15, (1.0 + GetGamepadAxisMovement(gamepad, GamepadAxisLeftTrigger)) / 2.0 * 70 | 0, Red);
        DrawRectangle(604, 30, 15, (1.0 + GetGamepadAxisMovement(gamepad, GamepadAxisRightTrigger)) / 2.0 * 70 | 0, Red);
      } else if (GetGamepadName(gamepad) === ps3NameID) {
        DrawTexture(texPs3Pad, 0, 0, DarkGray);
        if (IsGamepadButtonDown(gamepad, GamepadButtonMiddle)) {
          DrawCircle(396, 222, 13, Red);
        }
        if (IsGamepadButtonDown(gamepad, GamepadButtonMiddleLeft)) {
          DrawRectangle(328, 170, 32, 13, Red);
        }
        if (IsGamepadButtonDown(gamepad, GamepadButtonMiddleRight)) {
          DrawTriangle(NewVector2(436, 168), NewVector2(436, 185), NewVector2(464, 177), Red);
        }
        if (IsGamepadButtonDown(gamepad, GamepadButtonRightFaceUp)) {
          DrawCircle(557, 144, 13, Lime);
        }
        if (IsGamepadButtonDown(gamepad, GamepadButtonRightFaceRight)) {
          DrawCircle(586, 173, 13, Red);
        }
        if (IsGamepadButtonDown(gamepad, GamepadButtonRightFaceDown)) {
          DrawCircle(557, 203, 13, Violet);
        }
        if (IsGamepadButtonDown(gamepad, GamepadButtonRightFaceLeft)) {
          DrawCircle(527, 173, 13, Pink);
        }
        DrawRectangle(225, 132, 24, 84, Black);
        DrawRectangle(195, 161, 84, 25, Black);
        if (IsGamepadButtonDown(gamepad, GamepadButtonLeftFaceUp)) {
          DrawRectangle(225, 132, 24, 29, Red);
        }
        if (IsGamepadButtonDown(gamepad, GamepadButtonLeftFaceDown)) {
          DrawRectangle(225, 132 + 54, 24, 30, Red);
        }
        if (IsGamepadButtonDown(gamepad, GamepadButtonLeftFaceLeft)) {
          DrawRectangle(195, 161, 30, 25, Red);
        }
        if (IsGamepadButtonDown(gamepad, GamepadButtonLeftFaceRight)) {
          DrawRectangle(195 + 54, 161, 30, 25, Red);
        }
        if (IsGamepadButtonDown(gamepad, GamepadButtonLeftTrigger1)) {
          DrawCircle(239, 82, 20, Red);
        }
        if (IsGamepadButtonDown(gamepad, GamepadButtonRightTrigger1)) {
          DrawCircle(557, 82, 20, Red);
        }
        DrawCircle(319, 255, 35, Black);
        DrawCircle(319, 255, 31, LightGray);
        DrawCircle(319 + GetGamepadAxisMovement(gamepad, GamepadAxisLeftX) * 20 | 0, 255 + GetGamepadAxisMovement(gamepad, GamepadAxisLeftY) * 20 | 0, 25, Black);
        DrawCircle(475, 255, 35, Black);
        DrawCircle(475, 255, 31, LightGray);
        DrawCircle(475 + GetGamepadAxisMovement(gamepad, GamepadAxisRightX) * 20 | 0, 255 + GetGamepadAxisMovement(gamepad, GamepadAxisRightY) * 20 | 0, 25, Black);
        DrawRectangle(169, 48, 15, 70, Gray);
        DrawRectangle(611, 48, 15, 70, Gray);
        DrawRectangle(169, 48, 15, (1.0 - GetGamepadAxisMovement(gamepad, GamepadAxisLeftTrigger)) / 2.0 * 70 | 0, Red);
        DrawRectangle(611, 48, 15, (1.0 - GetGamepadAxisMovement(gamepad, GamepadAxisRightTrigger)) / 2.0 * 70 | 0, Red);
      } else {
        DrawText("- GENERIC GAMEPAD -", 280, 180, 20, Gray);
      }
      DrawText(`DETECTED AXIS [${Math.trunc(GetGamepadAxisCount(gamepad))}]:`, 10, 50, 10, Maroon);
      for (let i = 0; i < GetGamepadAxisCount(gamepad); i++) {
        DrawText(`AXIS ${Math.trunc(i)}: ${Number(GetGamepadAxisMovement(gamepad, i)).toFixed(2)}`, 20, 70 + 20 * i, 10, DarkGray);
      }
      if (GetGamepadButtonPressed() !== -1) {
        DrawText(`DETECTED BUTTON: ${Math.trunc(GetGamepadButtonPressed())}`, 10, 430, 10, Red);
      } else {
        DrawText("DETECTED BUTTON: NONE", 10, 430, 10, Gray);
      }
    } else {
      DrawText("GP1: NOT DETECTED", 10, 10, 10, Gray);
      DrawTexture(texXboxPad, 0, 0, LightGray);
    }
    EndDrawing();
  }
  UnloadTexture(texPs3Pad);
  UnloadTexture(texXboxPad);
  CloseWindow();
}
main();
