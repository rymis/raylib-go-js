// Port of the raylib-go example: models/vox_loading/main.go.

const $exampleDir = process.argv.at(-1).replace(/[^/\\]*$/, "");
const $asset = path => !path || /^(?:[A-Za-z]:|[/\\])/.test(path) ? path : $exampleDir + path;
const $copy = value => value === null || typeof value !== "object" ? value : Array.isArray(value) ? value.map($copy) : Object.fromEntries(Object.entries(value).map(([key, item]) => [key, $copy(item)]));
function main() {
  const screenWidth = 1280;
  const screenHeight = 720;
  InitWindow(screenWidth, screenHeight, "raylib [models] example - voxel loading");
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
  camera.Position = NewVector3(10.0, 10.0, 10.0);
  camera.Target = NewVector3(0.0, 0.0, 0.0);
  camera.Up = NewVector3(0.0, 1.0, 0.0);
  camera.Fovy = 45.0;
  camera.Projection = CameraPerspective;
  const voxFiles = ["knight.vox", "sword.vox", "monument.vox"];
  let models = null;
  for (let i = 0; i < (voxFiles?.length ?? 0); i++) {
    models = (models ?? []).concat([LoadModel($asset(voxFiles[i]))]);
    const bb = GetModelBoundingBox(models[i]);
    const center = Vector3Zero();
    center.X = bb.Min.X + (bb.Max.X - bb.Min.X) / 2;
    center.Z = bb.Min.Z + (bb.Max.Z - bb.Min.Z) / 2;
    const matTranslate = MatrixTranslate(-center.X, 0, -center.Z);
    models[i].Transform = $copy(matTranslate);
  }
  let currentModel = 0;
  DisableCursor();
  SetTargetFPS(60);
  while (!WindowShouldClose()) {
    UpdateCamera(camera, CameraOrbital);
    if (IsKeyPressed(KeyUp)) {
      currentModel++;
      if (currentModel >= (models?.length ?? 0)) {
        currentModel = 0;
      }
    }
    if (IsKeyPressed(KeyDown)) {
      currentModel--;
      if (currentModel < 0) {
        currentModel = (models?.length ?? 0) - 1;
      }
    }
    BeginDrawing();
    ClearBackground(RayWhite);
    BeginMode3D(camera);
    DrawModel(models[currentModel], Vector3Zero(), 1, White);
    EndMode3D();
    DrawText("current voxel file: " + voxFiles[currentModel], 10, 10, 10, Black);
    DrawText("UP/DOWN ARROW KEYS CHANGE FILE", 10, 30, 10, Black);
    DrawText("MOUSE SCROLL OR KEYPAD + / - TO CHANGE ZOOM", 10, 50, 10, Black);
    EndDrawing();
  }
  for (let i = 0; i < (models?.length ?? 0); i++) {
    UnloadModel(models[i]);
  }
  CloseWindow();
}
main();
