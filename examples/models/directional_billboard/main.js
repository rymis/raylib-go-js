// Port of the raylib-go example: models/directional_billboard/main.go.

const $exampleDir = process.argv.at(-1).replace(/[^/\\]*$/, "");
const $asset = path => !path || /^(?:[A-Za-z]:|[/\\])/.test(path) ? path : $exampleDir + path;
const $defer = (fn, ...args) => () => fn(...args);
function main() {
  const $cleanup = [];
  try {
    // Initialization
    const screenWidth = 800;
    const screenHeight = 450;
    InitWindow(screenWidth, screenHeight, "raylib [models] example - directional billboard");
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
    camera.Position = NewVector3(2.0, 1.0, 2.0);
    camera.Target = NewVector3(0.0, 0.5, 0.0);
    camera.Up = NewVector3(0.0, 1.0, 0.0);
    camera.Fovy = 45.0;
    camera.Projection = CameraPerspective;
    const skillbot = LoadTexture($asset("skillbot.png"));
    let animTimer = 0.0;
    let anim = 0;
    SetTargetFPS(60);
    while (!WindowShouldClose()) {
      UpdateCamera(camera, CameraOrbital);
      animTimer += GetFrameTime();
      if (animTimer > 0.5) {
        animTimer = 0.0;
        anim++;
      }
      if (anim >= 4) {
        anim = 0;
      }
      const angle = Vector2Angle(NewVector2(2.0, 0.0), NewVector2(camera.Position.X, camera.Position.Z));
      let dir = Math.floor(angle / Math.PI * 4.0 + 0.25);
      if (dir < 0.0) {
        dir = 8.0 - Math.abs(dir | 0);
      }
      BeginDrawing();
      ClearBackground(RayWhite);
      BeginMode3D(camera);
      DrawGrid(10, 1.0);
      const sourceRec = NewRectangle(0.0 + anim * 24.0, 0.0 + dir * 24.0, 24.0, 24.0);
      DrawBillboardPro(camera, skillbot, sourceRec, Vector3Zero(), NewVector3(0.0, 1.0, 0.0), Vector2One(), NewVector2(0.5, 0.0), 0.0, White);
      EndMode3D();
      DrawText(`animation: ${Math.trunc(anim)}`, 10, 10, 20, DarkGray);
      DrawText(`direction frame: ${Number(dir).toFixed(0)}`, 10, 40, 20, DarkGray);
      EndDrawing();
    }
    UnloadTexture(skillbot);
  } finally {
    while ($cleanup.length) $cleanup.pop()();
  }
}
main();
