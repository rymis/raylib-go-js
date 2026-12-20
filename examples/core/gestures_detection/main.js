// Port of the raylib-go example: core/gestures_detection/main.go.

const $copy = value => value === null || typeof value !== "object" ? value : Array.isArray(value) ? value.map($copy) : Object.fromEntries(Object.entries(value).map(([key, item]) => [key, $copy(item)]));
const maxGestureStrings = 20;
function main() {
  const screenWidth = 800;
  const screenHeight = 450;
  InitWindow(screenWidth, screenHeight, "raylib [core] example - gestures detection");
  let touchPosition = NewVector2(0, 0);
  const touchArea = NewRectangle(220, 10, screenWidth - 230, screenHeight - 20);
  let gestureStrings = Array.from({
    length: 0
  }, () => "");
  let currentGesture = GestureNone;
  let lastGesture = GestureNone;
  SetTargetFPS(60);
  while (!WindowShouldClose()) {
    lastGesture = currentGesture;
    currentGesture = GetGestureDetected();
    touchPosition = GetTouchPosition(0);
    if (CheckCollisionPointRec(touchPosition, touchArea) && currentGesture !== GestureNone) {
      if (currentGesture !== lastGesture) {
        switch (currentGesture) {
          case GestureTap:
            {
              gestureStrings = (gestureStrings ?? []).concat(["GESTURE TAP"]);
              break;
            }
          case GestureDoubletap:
            {
              gestureStrings = (gestureStrings ?? []).concat(["GESTURE DOUBLETAP"]);
              break;
            }
          case GestureHold:
            {
              gestureStrings = (gestureStrings ?? []).concat(["GESTURE HOLD"]);
              break;
            }
          case GestureDrag:
            {
              gestureStrings = (gestureStrings ?? []).concat(["GESTURE DRAG"]);
              break;
            }
          case GestureSwipeRight:
            {
              gestureStrings = (gestureStrings ?? []).concat(["GESTURE SWIPE RIGHT"]);
              break;
            }
          case GestureSwipeLeft:
            {
              gestureStrings = (gestureStrings ?? []).concat(["GESTURE SWIPE LEFT"]);
              break;
            }
          case GestureSwipeUp:
            {
              gestureStrings = (gestureStrings ?? []).concat(["GESTURE SWIPE UP"]);
              break;
            }
          case GestureSwipeDown:
            {
              gestureStrings = (gestureStrings ?? []).concat(["GESTURE SWIPE DOWN"]);
              break;
            }
          case GesturePinchIn:
            {
              gestureStrings = (gestureStrings ?? []).concat(["GESTURE PINCH IN"]);
              break;
            }
          case GesturePinchOut:
            {
              gestureStrings = (gestureStrings ?? []).concat(["GESTURE PINCH OUT"]);
              break;
            }
        }
        if ((gestureStrings?.length ?? 0) >= maxGestureStrings) {
          gestureStrings = Array.from({
            length: 0
          }, () => "");
        }
      }
    }
    BeginDrawing();
    ClearBackground(RayWhite);
    DrawRectangleRec(touchArea, Gray);
    DrawRectangle(225, 15, screenWidth - 240, screenHeight - 30, RayWhite);
    DrawText("GESTURES TEST AREA", screenWidth - 270, screenHeight - 40, 20, Fade(Gray, 0.5));
    for (let i = 0; i < (gestureStrings?.length ?? 0); i++) {
      if (i % 2 === 0) {
        DrawRectangle(10, 30 + 20 * i | 0, 200, 20, Fade(LightGray, 0.5));
      } else {
        DrawRectangle(10, 30 + 20 * i | 0, 200, 20, Fade(LightGray, 0.3));
      }
      if (i < (gestureStrings?.length ?? 0) - 1) {
        DrawText(gestureStrings[i], 35, 36 + 20 * i | 0, 10, DarkGray);
      } else {
        DrawText(gestureStrings[i], 35, 36 + 20 * i | 0, 10, Maroon);
      }
    }
    DrawRectangleLines(10, 29, 200, screenHeight - 50, Gray);
    DrawText("DETECTED GESTURES", 50, 15, 10, Gray);
    if (currentGesture !== GestureNone) {
      DrawCircleV(touchPosition, 30, Maroon);
    }
    EndDrawing();
  }
  CloseWindow();
}
main();
