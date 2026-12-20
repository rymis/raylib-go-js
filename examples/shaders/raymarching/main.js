// Port of the raylib-go example: shaders/raymarching/main.go.

const $exampleDir = process.argv.at(-1).replace(/[^/\\]*$/, "");
const $asset = path => !path || /^(?:[A-Za-z]:|[/\\])/.test(path) ? path : $exampleDir + path;
function main() {
  const screenWidth = 1280;
  const screenHeight = 720;
  SetConfigFlags(FlagMsaa4xHint);
  InitWindow(screenWidth, screenHeight, "raylib [shaders] example - raymarching");
  const camera = {
    Position: {
      X: 0,
      Y: 0,
      Z: 0
    },
    Target: {
      X: 0,
      Y: 0,
      Z: 0
    },
    Up: {
      X: 0,
      Y: 0,
      Z: 0
    },
    Fovy: 0,
    Projection: 0
  };
  camera.Position = NewVector3(2.5, 2.5, 3.0);
  camera.Target = NewVector3(0.0, 0.0, 0.7);
  camera.Up = NewVector3(0.0, 1.0, 0.0);
  camera.Fovy = 65.0;
  const shader = LoadShader("", $asset("raymarching.fs"));
  const viewEyeLoc = GetShaderLocation(shader, "viewEye");
  const viewCenterLoc = GetShaderLocation(shader, "viewCenter");
  const runtTimeLoc = GetShaderLocation(shader, "runTime");
  const resolutionLoc = GetShaderLocation(shader, "resolution");
  const resolution = [screenWidth, screenHeight];
  SetShaderValue(shader, resolutionLoc, resolution, ShaderUniformVec2);
  let runTimer = 0;
  DisableCursor();
  SetTargetFPS(60);
  while (!WindowShouldClose()) {
    UpdateCamera(camera, CameraThirdPerson);
    const camPos = [camera.Position.X, camera.Position.Y, camera.Position.Z];
    const camTarget = [camera.Target.X, camera.Target.Y, camera.Target.Z];
    const deltaTime = GetFrameTime();
    runTimer += deltaTime;
    const runTime = [runTimer];
    SetShaderValue(shader, viewEyeLoc, camPos, ShaderUniformVec3);
    SetShaderValue(shader, viewCenterLoc, camTarget, ShaderUniformVec3);
    SetShaderValue(shader, runtTimeLoc, runTime, ShaderUniformFloat);
    BeginDrawing();
    ClearBackground(RayWhite);
    BeginShaderMode(shader);
    DrawRectangle(0, 0, GetScreenWidth() | 0, GetScreenHeight() | 0, White);
    EndShaderMode();
    DrawText("(c) Raymarching shader by Iñigo Quilez. MIT License.", screenWidth - 280, screenHeight - 20, 10, Black);
    DrawFPS(10, 10);
    EndDrawing();
  }
  UnloadShader(shader);
  CloseWindow();
}
main();
