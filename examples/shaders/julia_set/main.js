// Port of the raylib-go example: shaders/julia_set/main.go.

const $exampleDir = process.argv.at(-1).replace(/[^/\\]*$/, "");
const $asset = path => !path || /^(?:[A-Za-z]:|[/\\])/.test(path) ? path : $exampleDir + path;

// A few good julia sets
const pointsOfInterest = [[-0.348827, 0.607167], [-0.786268, 0.169728], [-0.8, 0.156], [0.285, 0.0], [-0.835, -0.2321], [-0.70176, -0.3842]];
const screenWidth = 800;
const screenHeight = 450;
const zoomSpeed = 1.01;
const offsetSpeedMul = 2.0;
const startingZoom = 0.75;
function main() {
  InitWindow(screenWidth, screenHeight, "raylib [shaders] example - julia set");
  const shader = LoadShader("", $asset("julia_set.fs"));
  const target = LoadRenderTexture(GetScreenWidth() | 0, GetScreenHeight() | 0);
  const cVal = [pointsOfInterest[0][0], pointsOfInterest[0][1]];
  const offset = [0.0, 0.0];
  let zoom = startingZoom;
  const cLoc = GetShaderLocation(shader, "c");
  const zoomLoc = GetShaderLocation(shader, "zoom");
  const offsetLoc = GetShaderLocation(shader, "offset");
  SetShaderValue(shader, cLoc, cVal, ShaderUniformVec2);
  SetShaderValue(shader, zoomLoc, [zoom], ShaderUniformFloat);
  SetShaderValue(shader, offsetLoc, offset, ShaderUniformVec2);
  let incrementSpeed = 0;
  let showControls = true;
  SetTargetFPS(60);
  while (!WindowShouldClose()) {
    if (IsKeyPressed(KeyOne)) {
      cVal[0] = pointsOfInterest[0][0];
      cVal[1] = pointsOfInterest[0][1];
      SetShaderValue(shader, cLoc, cVal, ShaderUniformVec2);
    } else if (IsKeyPressed(KeyTwo)) {
      cVal[0] = pointsOfInterest[1][0];
      cVal[1] = pointsOfInterest[1][1];
      SetShaderValue(shader, cLoc, cVal, ShaderUniformVec2);
    } else if (IsKeyPressed(KeyThree)) {
      cVal[0] = pointsOfInterest[2][0];
      cVal[1] = pointsOfInterest[2][1];
      SetShaderValue(shader, cLoc, cVal, ShaderUniformVec2);
    } else if (IsKeyPressed(KeyFour)) {
      cVal[0] = pointsOfInterest[3][0];
      cVal[1] = pointsOfInterest[3][1];
      SetShaderValue(shader, cLoc, cVal, ShaderUniformVec2);
    } else if (IsKeyPressed(KeyFive)) {
      cVal[0] = pointsOfInterest[4][0];
      cVal[1] = pointsOfInterest[4][1];
      SetShaderValue(shader, cLoc, cVal, ShaderUniformVec2);
    } else if (IsKeyPressed(KeySix)) {
      cVal[0] = pointsOfInterest[5][0];
      cVal[1] = pointsOfInterest[5][1];
      SetShaderValue(shader, cLoc, cVal, ShaderUniformVec2);
    }
    if (IsKeyPressed(KeyR)) {
      zoom = startingZoom;
      offset[0] = 0.0;
      offset[1] = 0.0;
      SetShaderValue(shader, zoomLoc, [zoom], ShaderUniformFloat);
      SetShaderValue(shader, offsetLoc, offset, ShaderUniformVec2);
    }
    if (IsKeyPressed(KeySpace)) {
      incrementSpeed = 0;
    }
    if (IsKeyPressed(KeyF1)) {
      showControls = !showControls;
    }
    if (IsKeyPressed(KeyRight)) {
      incrementSpeed++;
    } else if (IsKeyPressed(KeyLeft)) {
      incrementSpeed--;
    }
    if (IsMouseButtonDown(MouseButtonLeft) || IsMouseButtonDown(MouseButtonRight)) {
      if (IsMouseButtonDown(MouseButtonLeft)) {
        zoom *= zoomSpeed;
      } else {
        zoom *= 1.0 / zoomSpeed;
      }
      const mousePos = GetMousePosition();
      const offsetVelocityX = (mousePos.X / screenWidth - 0.5) * offsetSpeedMul / zoom;
      const offsetVelocityY = (mousePos.Y / screenHeight - 0.5) * offsetSpeedMul / zoom;
      const dt = GetFrameTime();
      offset[0] += dt * offsetVelocityX;
      offset[1] += dt * offsetVelocityY;
      SetShaderValue(shader, zoomLoc, [zoom], ShaderUniformFloat);
      SetShaderValue(shader, offsetLoc, offset, ShaderUniformVec2);
    }
    const dc = GetFrameTime() * incrementSpeed * 0.0005;
    cVal[0] += dc;
    cVal[1] += dc;
    SetShaderValue(shader, cLoc, cVal, ShaderUniformVec2);
    BeginTextureMode(target);
    ClearBackground(Black);
    DrawRectangle(0, 0, GetScreenWidth() | 0, GetScreenHeight() | 0, Black);
    EndTextureMode();
    BeginDrawing();
    ClearBackground(Black);
    BeginShaderMode(shader);
    DrawTextureEx(target.Texture, Vector2Zero(), 0.0, 1.0, White);
    EndShaderMode();
    if (showControls) {
      DrawText("Press Mouse buttons right/left to zoom in/out and move", 10, 15, 10, RayWhite);
      DrawText("Press KEY_F1 to toggle these controls", 10, 30, 10, RayWhite);
      DrawText("Press KEYS [1 - 6] to change point of interest", 10, 45, 10, RayWhite);
      DrawText("Press KEY_LEFT | KEY_RIGHT to change speed", 10, 60, 10, RayWhite);
      DrawText("Press KEY_SPACE to stop movement animation", 10, 75, 10, RayWhite);
      DrawText("Press KEY_R to recenter the camera", 10, 90, 10, RayWhite);
    }
    EndDrawing();
  }
  UnloadShader(shader);
  UnloadRenderTexture(target);
  CloseWindow();
}
main();
