// Port of the raylib-go example: shaders/mandelbrot_set/main.go.

const $exampleDir = process.argv.at(-1).replace(/[^/\\]*$/, "");
const $asset = path => !path || /^(?:[A-Za-z]:|[/\\])/.test(path) ? path : $exampleDir + path;

// A few good interesting places
const pointsOfInterest = [[-1.76826775, -0.00422996283, 28435.9238], [0.322004497, -0.0357099883, 56499.7266], [-0.748880744, -0.0562955774, 9237.59082], [-1.78385007, -0.0156200649, 14599.5283], [-0.0985441282, -0.924688697, 26259.8535], [0.317785531, -0.0322612226, 29297.9258]];
const screenWidth = 800;
const screenHeight = 450;
const zoomSpeed = 1.01;
const offsetSpeedMul = 2.0;
const startingZoom = 0.6;
const startingOffset = [-0.5, 0.0];
function main() {
  InitWindow(screenWidth, screenHeight, "raylib [shaders] example - mandelbrot set");
  const shader = LoadShader("", $asset("mandelbrot_set.fs"));
  const target = LoadRenderTexture(GetScreenWidth() | 0, GetScreenHeight() | 0);
  const offset = [startingOffset[0], startingOffset[1]];
  let zoom = startingZoom;
  let maxIterations = 333;
  let maxIterationsMultiplier = 166.5;
  const zoomLoc = GetShaderLocation(shader, "zoom");
  const offsetLoc = GetShaderLocation(shader, "offset");
  const maxIterationsLoc = GetShaderLocation(shader, "maxIterations");
  SetShaderValue(shader, zoomLoc, [zoom], ShaderUniformFloat);
  SetShaderValue(shader, offsetLoc, offset, ShaderUniformVec2);
  SetShaderValue(shader, maxIterationsLoc, new Float32Array(new Int32Array([maxIterations]).buffer), ShaderUniformInt);
  let showControls = true;
  SetTargetFPS(60);
  while (!WindowShouldClose()) {
    let updateShader = false;
    if (IsKeyPressed(KeyOne) || IsKeyPressed(KeyTwo) || IsKeyPressed(KeyThree) || IsKeyPressed(KeyFour) || IsKeyPressed(KeyFive) || IsKeyPressed(KeySix)) {
      let interestIndex = 0;
      if (IsKeyPressed(KeyOne)) {
        interestIndex = 0;
      } else if (IsKeyPressed(KeyTwo)) {
        interestIndex = 1;
      } else if (IsKeyPressed(KeyThree)) {
        interestIndex = 2;
      } else if (IsKeyPressed(KeyFour)) {
        interestIndex = 3;
      } else if (IsKeyPressed(KeyFive)) {
        interestIndex = 4;
      } else if (IsKeyPressed(KeySix)) {
        interestIndex = 5;
      }
      offset[0] = pointsOfInterest[interestIndex][0];
      offset[1] = pointsOfInterest[interestIndex][1];
      zoom = pointsOfInterest[interestIndex][2];
      updateShader = true;
    }
    if (IsKeyPressed(KeyR)) {
      offset[0] = startingOffset[0];
      offset[1] = startingOffset[1];
      zoom = startingZoom;
      updateShader = true;
    }
    if (IsKeyPressed(KeyF1)) {
      showControls = !showControls;
    }
    if (IsKeyPressed(KeyUp)) {
      maxIterationsMultiplier *= 1.4;
      updateShader = true;
    } else if (IsKeyPressed(KeyDown)) {
      maxIterationsMultiplier /= 1.4;
      updateShader = true;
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
      updateShader = true;
    }
    if (updateShader) {
      const inner = 1.0 - Math.sqrt(37.5 * zoom);
      const absInner = Math.abs(inner);
      const sqrtInner = Math.sqrt(absInner);
      const iter = Math.sqrt(2.0 * sqrtInner) * maxIterationsMultiplier;
      maxIterations = iter | 0;
      SetShaderValue(shader, zoomLoc, [zoom], ShaderUniformFloat);
      SetShaderValue(shader, offsetLoc, offset, ShaderUniformVec2);
      SetShaderValue(shader, maxIterationsLoc, new Float32Array(new Int32Array([maxIterations]).buffer), ShaderUniformInt);
    }
    BeginTextureMode(target);
    ClearBackground(Black);
    DrawRectangle(0, 0, GetScreenWidth() | 0, GetScreenHeight() | 0, Black);
    EndTextureMode();
    const BeginDrawing = globalThis.BeginDrawing;
    BeginDrawing();
    ClearBackground(Black);
    BeginShaderMode(shader);
    DrawTextureEx(target.Texture, Vector2Zero(), 0.0, 1.0, White);
    EndShaderMode();
    if (showControls) {
      DrawText("Press Mouse buttons right/left to zoom in/out and move", 10, 15, 10, RayWhite);
      DrawText("Press F1 to toggle these controls", 10, 30, 10, RayWhite);
      DrawText("Press [1 - 6] to change point of interest", 10, 45, 10, RayWhite);
      DrawText("Press UP | DOWN to change number of iterations", 10, 60, 10, RayWhite);
      DrawText("Press R to recenter the camera", 10, 75, 10, RayWhite);
    }
    EndDrawing();
  }
  UnloadRenderTexture(target);
  UnloadShader(shader);
  CloseWindow();
}
main();
