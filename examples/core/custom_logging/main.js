// Port of the raylib-go example: core/custom_logging/main.go.

const screenWidth = 800;
const screenHeight = 450;
function main() {
  SetTraceLogCallback(customLog);
  InitWindow(screenWidth, screenHeight, "raylib [core] example - Custom Logging");
  SetTargetFPS(60);
  while (!WindowShouldClose()) {
    BeginDrawing();
    ClearBackground(RayWhite);
    DrawText("Check the console output to see the custom logger in action!", 60, 200, 20, LightGray);
    EndDrawing();
  }
  CloseWindow();
}

// Custom logging function
function customLog(msgType, text) {
  const now = new Date().toISOString();
  switch (Math.trunc(msgType)) {
    case LogInfo:
      {
        console.log("[INFO] : ", now, text);
        break;
      }
    case LogError:
      {
        console.log("[ERROR] : ", now, text);
        break;
      }
    case LogWarning:
      {
        console.log("[WARNING] : ", now, text);
        break;
      }
    case LogDebug:
      {
        console.log("[DEBUG] : ", now, text);
        break;
      }
    default:
      {
        console.log("[UNKNOWN] : ", now, text);
        break;
      }
  }
}
main();
