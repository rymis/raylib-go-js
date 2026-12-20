// Port of the raylib-go example: core/vr_simulator/main.go.

const $exampleDir = process.argv.at(-1).replace(/[^/\\]*$/, "");
const $asset = path => !path || /^(?:[A-Za-z]:|[/\\])/.test(path) ? path : $exampleDir + path;
/*******************************************************************************************
*
*   raylib [core] example - VR Simulator (Oculus Rift CV1 parameters)
*
*   Example originally created with raylib 2.5, last time updated with raylib 4.0
*
*   Example licensed under an unmodified zlib/libpng license, which is an OSI-certified,
*   BSD-like license that allows static linking with closed source software
*
*   Copyright (c) 2017-2024 Ramon Santamaria (@raysan5)
*
********************************************************************************************/
const screenWidth = 800;
const screenHeight = 450;
const glslVersion = 330;
function main() {
  InitWindow(screenWidth, screenHeight, "raylib [core] example - vr simulator");
  const device = {
    HResolution: 2160,
    VResolution: 1200,
    HScreenSize: 0.133793,
    VScreenSize: 0.0669,
    EyeToScreenDistance: 0.041,
    LensSeparationDistance: 0.07,
    InterpupillaryDistance: 0.07,
    LensDistortionValues: [1.0, 0.22, 0.24, 0.0],
    ChromaAbCorrection: [0.996, -0.004, 1.014, 0.0]
  };
  const config = LoadVrStereoConfig(device);
  const fileName = `distortion${Math.trunc(glslVersion)}.fs`;
  const distortion = LoadShader("", $asset(fileName));
  SetShaderValue(distortion, GetShaderLocation(distortion, "leftLensCenter"), config.LeftLensCenter.slice(), ShaderUniformVec2);
  SetShaderValue(distortion, GetShaderLocation(distortion, "rightLensCenter"), config.RightLensCenter.slice(), ShaderUniformVec2);
  SetShaderValue(distortion, GetShaderLocation(distortion, "leftScreenCenter"), config.LeftScreenCenter.slice(), ShaderUniformVec2);
  SetShaderValue(distortion, GetShaderLocation(distortion, "rightScreenCenter"), config.RightScreenCenter.slice(), ShaderUniformVec2);
  SetShaderValue(distortion, GetShaderLocation(distortion, "scale"), config.Scale.slice(), ShaderUniformVec2);
  SetShaderValue(distortion, GetShaderLocation(distortion, "scaleIn"), config.ScaleIn.slice(), ShaderUniformVec2);
  SetShaderValue(distortion, GetShaderLocation(distortion, "deviceWarpParam"), device.LensDistortionValues.slice(), ShaderUniformVec4);
  SetShaderValue(distortion, GetShaderLocation(distortion, "chromaAbParam"), device.ChromaAbCorrection.slice(), ShaderUniformVec4);
  const target = LoadRenderTexture(device.HResolution, device.VResolution);
  const sourceRec = {
    X: 0,
    Y: 0,
    Width: target.Texture.Width,
    Height: -target.Texture.Height
  };
  const destRec = {
    X: 0,
    Y: 0,
    Width: GetScreenWidth(),
    Height: GetScreenHeight()
  };
  const camera = {
    Position: {
      X: 5,
      Y: 2,
      Z: 5
    },
    Target: {
      X: 0,
      Y: 2,
      Z: 0
    },
    Up: {
      X: 0,
      Y: 1,
      Z: 0
    },
    Fovy: 60.0,
    Projection: CameraPerspective
  };
  const cubePosition = {
    X: 0,
    Y: 0,
    Z: 0
  };
  DisableCursor();
  SetTargetFPS(60);
  while (!WindowShouldClose()) {
    UpdateCamera(camera, CameraFirstPerson);
    BeginTextureMode(target);
    ClearBackground(RayWhite);
    BeginVrStereoMode(config);
    BeginMode3D(camera);
    DrawCube(cubePosition, 2.0, 2.0, 2.0, Red);
    DrawCubeWires(cubePosition, 2.0, 2.0, 2.0, Maroon);
    DrawGrid(40, 1.0);
    EndMode3D();
    EndVrStereoMode();
    EndTextureMode();
    BeginDrawing();
    ClearBackground(RayWhite);
    BeginShaderMode(distortion);
    DrawTexturePro(target.Texture, sourceRec, destRec, {
      X: 0,
      Y: 0
    }, 0.0, White);
    EndShaderMode();
    DrawFPS(10, 10);
    EndDrawing();
  }
  UnloadVrStereoConfig(config);
  UnloadRenderTexture(target);
  UnloadShader(distortion);
  CloseWindow();
}
main();
