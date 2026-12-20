// Port of the raylib-go example: shaders/custom_uniform/main.go.

const $exampleDir = process.argv.at(-1).replace(/[^/\\]*$/, "");
const $asset = path => !path || /^(?:[A-Za-z]:|[/\\])/.test(path) ? path : $exampleDir + path;
const $copy = value => value === null || typeof value !== "object" ? value : Array.isArray(value) ? value.map($copy) : Object.fromEntries(Object.entries(value).map(([key, item]) => [key, $copy(item)]));
function main() {
  const screenWidth = 800;
  const screenHeight = 450;
  SetConfigFlags(FlagMsaa4xHint);
  InitWindow(screenWidth, screenHeight, "raylib [shaders] example - custom uniform variable");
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
  camera.Position = NewVector3(8.0, 8.0, 8.0);
  camera.Target = NewVector3(0.0, 1.5, 0.0);
  camera.Up = NewVector3(0.0, 1.0, 0.0);
  camera.Fovy = 45.0;
  camera.Projection = CameraPerspective;
  const obj = LoadModel($asset("barracks.obj"));
  const position = NewVector3(0.0, 0.0, 0.0);
  const shader = LoadShader("", $asset("glsl330/swirl.fs"));
  const swirlCenterLoc = GetShaderLocation(shader, "center");
  if (swirlCenterLoc === -1) {
    console.log("Warning: [SHDR] Swirl Center uniform not found on shader");
  }
  const swirlCenter = Array.from({
    length: 2
  }, () => 0);
  swirlCenter[0] = screenWidth / 2;
  swirlCenter[1] = screenHeight / 2;
  const target = LoadRenderTexture(screenWidth, screenHeight);
  SetTargetFPS(60);
  while (!WindowShouldClose()) {
    const mousePosition = GetMousePosition();
    swirlCenter[0] = mousePosition.X;
    swirlCenter[1] = screenHeight - mousePosition.Y;
    SetShaderValue(shader, swirlCenterLoc, swirlCenter, ShaderUniformVec2);
    UpdateCamera(camera, CameraOrbital);
    BeginDrawing();
    ClearBackground(RayWhite);
    BeginTextureMode(target);
    ClearBackground(RayWhite);
    BeginMode3D(camera);
    DrawModel(obj, position, 0.5, White);
    DrawGrid(10, 1.0);
    EndMode3D();
    DrawText("TEXT DRAWN IN RENDER TEXTURE", 200, 10, 30, Red);
    EndTextureMode();
    BeginShaderMode(shader);
    DrawTextureRec(target.Texture, NewRectangle(0, 0, target.Texture.Width, -target.Texture.Height), NewVector2(0, 0), White);
    EndShaderMode();
    DrawText("(c) Barracks 3D model by Alberto Cano", screenWidth - 200, screenHeight - 20, 10, Gray);
    DrawFPS(10, 10);
    EndDrawing();
  }
  UnloadShader(shader);
  UnloadModel(obj);
  UnloadRenderTexture(target);
  CloseWindow();
}
main();
