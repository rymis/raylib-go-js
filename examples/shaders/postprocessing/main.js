// Port of the raylib-go example: shaders/postprocessing/main.go.

const $exampleDir = process.argv.at(-1).replace(/[^/\\]*$/, "");
const $asset = path => !path || /^(?:[A-Za-z]:|[/\\])/.test(path) ? path : $exampleDir + path;
const $copy = value => value === null || typeof value !== "object" ? value : Array.isArray(value) ? value.map($copy) : Object.fromEntries(Object.entries(value).map(([key, item]) => [key, $copy(item)]));
const MaxPostproShaders = 12;
const FxGrayscale = 0;
const FxPosterization = 1;
const FxDreamVision = 2;
const FxPixelizer = 3;
const FxCrossHatching = 4;
const FxCrossStitching = 5;
const FxPredatorView = 6;
const FxScanlines = 7;
const FxFisheye = 8;
const FxSobel = 9;
const FxBloom = 10;
const FxBlur = 11;
const postproShaderText = ["GRAYSCALE", "POSTERIZATION", "DREAM_VISION", "PIXELIZER", "CROSS_HATCHING", "CROSS_STITCHING", "PREDATOR_VIEW", "SCANLINES", "FISHEYE", "SOBEL", "BLOOM", "BLUR"];
function main() {
  const screenWidth = 800;
  const screenHeight = 450;
  SetConfigFlags(FlagMsaa4xHint);
  InitWindow(screenWidth, screenHeight, "raylib [shaders] example - postprocessing shader");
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
  camera.Position = NewVector3(2.0, 3.0, 2.0);
  camera.Target = NewVector3(0.0, 1.0, 0.0);
  camera.Up = NewVector3(0.0, 1.0, 0.0);
  camera.Fovy = 45.0;
  const obj = LoadModel($asset("church.obj"));
  const position = NewVector3(0.0, 0.0, 0.0);
  const shaders = Array.from({
    length: MaxPostproShaders
  }, () => null);
  shaders[FxGrayscale] = LoadShader("", $asset("glsl330/grayscale.fs"));
  shaders[FxPosterization] = LoadShader("", $asset("glsl330/posterization.fs"));
  shaders[FxDreamVision] = LoadShader("", $asset("glsl330/dream_vision.fs"));
  shaders[FxPixelizer] = LoadShader("", $asset("glsl330/pixelizer.fs"));
  shaders[FxCrossHatching] = LoadShader("", $asset("glsl330/cross_hatching.fs"));
  shaders[FxCrossStitching] = LoadShader("", $asset("glsl330/cross_stitching.fs"));
  shaders[FxPredatorView] = LoadShader("", $asset("glsl330/predator.fs"));
  shaders[FxScanlines] = LoadShader("", $asset("glsl330/scanlines.fs"));
  shaders[FxFisheye] = LoadShader("", $asset("glsl330/fisheye.fs"));
  shaders[FxSobel] = LoadShader("", $asset("glsl330/sobel.fs"));
  shaders[FxBlur] = LoadShader("", $asset("glsl330/blur.fs"));
  shaders[FxBloom] = LoadShader("", $asset("glsl330/bloom.fs"));
  let currentShader = FxGrayscale;
  const target = LoadRenderTexture(screenWidth, screenHeight);
  SetTargetFPS(60);
  while (!WindowShouldClose()) {
    UpdateCamera(camera, CameraOrbital);
    if (IsKeyPressed(KeyRight)) {
      currentShader++;
    } else if (IsKeyPressed(KeyLeft)) {
      currentShader--;
    }
    if (currentShader >= MaxPostproShaders) {
      currentShader = 0;
    } else if (currentShader < 0) {
      currentShader = MaxPostproShaders - 1;
    }
    BeginDrawing();
    ClearBackground(RayWhite);
    BeginTextureMode(target);
    ClearBackground(RayWhite);
    BeginMode3D(camera);
    DrawModel(obj, position, 0.1, White);
    DrawGrid(10, 1.0);
    EndMode3D();
    EndTextureMode();
    BeginShaderMode(shaders[currentShader]);
    DrawTextureRec(target.Texture, NewRectangle(0, 0, target.Texture.Width, -target.Texture.Height), NewVector2(0, 0), White);
    EndShaderMode();
    DrawRectangle(0, 9, 580, 30, Fade(LightGray, 0.7));
    DrawText("(c) Church 3D model by Alberto Cano", screenWidth - 200, screenHeight - 20, 10, DarkGray);
    DrawText("CURRENT POSTPRO SHADER:", 10, 15, 20, Black);
    DrawText(postproShaderText[currentShader], 330, 15, 20, Red);
    DrawText("< >", 540, 10, 30, DarkBlue);
    DrawFPS(700, 15);
    EndDrawing();
  }
  for (let i = 0; i < MaxPostproShaders; i++) {
    UnloadShader(shaders[i]);
  }
  UnloadModel(obj);
  UnloadRenderTexture(target);
  CloseWindow();
}
main();
