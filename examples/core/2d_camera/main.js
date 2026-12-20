// Port of the raylib-go example: core/2d_camera/main.go.

const $copy = value => value === null || typeof value !== "object" ? value : Array.isArray(value) ? value.map($copy) : Object.fromEntries(Object.entries(value).map(([key, item]) => [key, $copy(item)]));
const maxBuildings = 100;
function main() {
  const screenWidth = 800;
  const screenHeight = 450;
  InitWindow(screenWidth, screenHeight, "raylib [core] example - 2d camera");
  const player = NewRectangle(400, 280, 40, 40);
  const buildings = Array.from({
    length: maxBuildings
  }, () => ({
    X: 0,
    Y: 0,
    Width: 0,
    Height: 0
  }));
  const buildColors = Array.from({
    length: maxBuildings
  }, () => ({
    R: 0,
    G: 0,
    B: 0,
    A: 0
  }));
  let spacing = 0;
  for (let i = 0; i < maxBuildings; i++) {
    const r = {
      X: 0,
      Y: 0,
      Width: 0,
      Height: 0
    };
    r.Width = GetRandomValue(50, 200);
    r.Height = GetRandomValue(100, 800);
    r.Y = screenHeight - 130 - r.Height;
    r.X = -6000 + spacing;
    spacing += r.Width;
    const c = NewColor(GetRandomValue(200, 240) & 255, GetRandomValue(200, 240) & 255, GetRandomValue(200, 250) & 255, 255);
    buildings[i] = $copy(r);
    buildColors[i] = $copy(c);
  }
  const camera = {
    Offset: {
      X: 0,
      Y: 0
    },
    Target: {
      X: 0,
      Y: 0
    },
    Rotation: 0,
    Zoom: 0
  };
  camera.Target = NewVector2(player.X + 20, player.Y + 20);
  camera.Offset = NewVector2(Math.trunc(screenWidth / 2), Math.trunc(screenHeight / 2));
  camera.Rotation = 0.0;
  camera.Zoom = 1.0;
  SetTargetFPS(60);
  while (!WindowShouldClose()) {
    if (IsKeyDown(KeyRight)) {
      player.X += 2;
    } else if (IsKeyDown(KeyLeft)) {
      player.X -= 2;
    }
    camera.Target = NewVector2(player.X + 20, player.Y + 20);
    if (IsKeyDown(KeyA)) {
      camera.Rotation--;
    } else if (IsKeyDown(KeyS)) {
      camera.Rotation++;
    }
    if (camera.Rotation > 40) {
      camera.Rotation = 40;
    } else if (camera.Rotation < -40) {
      camera.Rotation = -40;
    }
    camera.Zoom += GetMouseWheelMove() * 0.05;
    if (camera.Zoom > 3.0) {
      camera.Zoom = 3.0;
    } else if (camera.Zoom < 0.1) {
      camera.Zoom = 0.1;
    }
    if (IsKeyPressed(KeyR)) {
      camera.Zoom = 1.0;
      camera.Rotation = 0.0;
    }
    BeginDrawing();
    ClearBackground(RayWhite);
    BeginMode2D(camera);
    DrawRectangle(-6000, 320, 13000, 8000, DarkGray);
    for (let i = 0; i < maxBuildings; i++) {
      DrawRectangleRec(buildings[i], buildColors[i]);
    }
    DrawRectangleRec(player, Red);
    DrawRectangle(camera.Target.X | 0, -500, 1, screenHeight * 4, Green);
    DrawRectangle(-500, camera.Target.Y | 0, screenWidth * 4, 1, Green);
    EndMode2D();
    DrawText("SCREEN AREA", 640, 10, 20, Red);
    DrawRectangle(0, 0, screenWidth, 5, Red);
    DrawRectangle(0, 5, 5, screenHeight - 10, Red);
    DrawRectangle(screenWidth - 5, 5, 5, screenHeight - 10, Red);
    DrawRectangle(0, screenHeight - 5, screenWidth, 5, Red);
    DrawRectangle(10, 10, 250, 113, Fade(SkyBlue, 0.5));
    DrawRectangleLines(10, 10, 250, 113, Blue);
    DrawText("Free 2d camera controls:", 20, 20, 10, Black);
    DrawText("- Right/Left to move Offset", 40, 40, 10, DarkGray);
    DrawText("- Mouse Wheel to Zoom in-out", 40, 60, 10, DarkGray);
    DrawText("- A / S to Rotate", 40, 80, 10, DarkGray);
    DrawText("- R to reset Zoom and Rotation", 40, 100, 10, DarkGray);
    EndDrawing();
  }
  CloseWindow();
}
main();
