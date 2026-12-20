// Port of the raylib-go example: models/tesseract_view/main.go.

const $copy = value => value === null || typeof value !== "object" ? value : Array.isArray(value) ? value.map($copy) : Object.fromEntries(Object.entries(value).map(([key, item]) => [key, $copy(item)]));
const $defer = (fn, ...args) => () => fn(...args);
function main() {
  const $cleanup = [];
  try {
    // Initialization
    const screenWidth = 800;
    const screenHeight = 450;
    InitWindow(screenWidth, screenHeight, "raylib [models] example - tesseract view");
    $cleanup.push($defer(CloseWindow));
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
    camera.Position = NewVector3(4.0, 4.0, 4.0);
    camera.Target = NewVector3(0.0, 0.0, 0.0);
    camera.Up = NewVector3(0.0, 0.0, 1.0);
    camera.Fovy = 50.0;
    camera.Projection = CameraPerspective;
    const tesseract = [NewVector4(1, 1, 1, 1), NewVector4(1, 1, 1, -1), NewVector4(1, 1, -1, 1), NewVector4(1, 1, -1, -1), NewVector4(1, -1, 1, 1), NewVector4(1, -1, 1, -1), NewVector4(1, -1, -1, 1), NewVector4(1, -1, -1, -1), NewVector4(-1, 1, 1, 1), NewVector4(-1, 1, 1, -1), NewVector4(-1, 1, -1, 1), NewVector4(-1, 1, -1, -1), NewVector4(-1, -1, 1, 1), NewVector4(-1, -1, 1, -1), NewVector4(-1, -1, -1, 1), NewVector4(-1, -1, -1, -1)];
    const transformed = Array.from({
      length: 16
    }, () => ({
      X: 0,
      Y: 0,
      Z: 0
    }));
    const wValues = Array.from({
      length: 16
    }, () => 0);
    SetTargetFPS(60);
    while (!WindowShouldClose()) {
      const rotation = Deg2rad * 45.0 * GetTime();
      for (let i = 0; i < 16; i++) {
        const p = $copy(tesseract[i]);
        const rotXW = Vector2Rotate(NewVector2(p.X, p.W), rotation);
        p.X = rotXW.X;
        p.W = rotXW.Y;
        const c = 3.0 / (3.0 - p.W);
        p.X = c * p.X;
        p.Y = c * p.Y;
        p.Z = c * p.Z;
        transformed[i] = NewVector3(p.X, p.Y, p.Z);
        wValues[i] = p.W;
      }
      BeginDrawing();
      ClearBackground(RayWhite);
      BeginMode3D(camera);
      for (let i = 0; i < 16; i++) {
        DrawSphere(transformed[i], Math.abs(wValues[i] * 0.1), Red);
        for (let j = 0; j < 16; j++) {
          const v1 = $copy(tesseract[i]);
          const v2 = $copy(tesseract[j]);
          let diff = 0;
          if (v1.X === v2.X) {
            diff++;
          }
          if (v1.Y === v2.Y) {
            diff++;
          }
          if (v1.Z === v2.Z) {
            diff++;
          }
          if (v1.W === v2.W) {
            diff++;
          }
          if (diff === 3 && i < j) {
            DrawLine3D(transformed[i], transformed[j], Maroon);
          }
        }
      }
      EndMode3D();
      EndDrawing();
    }
  } finally {
    while ($cleanup.length) $cleanup.pop()();
  }
}
main();
