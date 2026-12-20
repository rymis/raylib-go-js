// Port of the raylib-go example: models/gltf_loading/main.go.

const $exampleDir = process.argv.at(-1).replace(/[^/\\]*$/, "");
const $asset = path => !path || /^(?:[A-Za-z]:|[/\\])/.test(path) ? path : $exampleDir + path;
function main() {
  const screenWidth = 1280;
  const screenHeight = 720;
  InitWindow(screenWidth, screenHeight, "raylib [models] example - gltf loading");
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
  camera.Position = NewVector3(5.0, 5.0, 5.0);
  camera.Target = NewVector3(0.0, 2.0, 0.0);
  camera.Up = NewVector3(0.0, 1.0, 0.0);
  camera.Fovy = 45.0;
  camera.Projection = CameraPerspective;
  const model = LoadModel($asset("robot.glb"));
  let animIndex = 0;
  let animCurrentFrame = 0;
  const modelAnims = LoadModelAnimations($asset("robot.glb"));
  const position = NewVector3(0, 0, 0);
  DisableCursor();
  SetTargetFPS(60);
  while (!WindowShouldClose()) {
    UpdateCamera(camera, CameraOrbital);
    if (IsKeyPressed(KeyUp)) {
      animIndex++;
      if (animIndex >= (modelAnims?.length ?? 0)) {
        animIndex = 0;
      }
    }
    if (IsKeyPressed(KeyDown)) {
      animIndex--;
      if (animIndex < 0) {
        animIndex = (modelAnims?.length ?? 0) - 1;
      }
    }
    const animPlaying = modelAnims[animIndex];
    animCurrentFrame = (animCurrentFrame + 1) % Math.trunc(animPlaying.KeyframeCount);
    UpdateModelAnimation(model, animPlaying, animCurrentFrame);
    BeginDrawing();
    ClearBackground(RayWhite);
    BeginMode3D(camera);
    DrawModel(model, position, 0.8, White);
    EndMode3D();
    DrawText(`current animation: ${String.fromCharCode(...animPlaying.Name).split("\0")[0]} [${Math.trunc(animIndex)}]`, 10, 10, 10, Black);
    DrawText("UP/DOWN ARROW KEYS CHANGE ANIMATION", 10, 30, 10, Black);
    EndDrawing();
  }
  UnloadModel(model);
  CloseWindow();
}
main();
