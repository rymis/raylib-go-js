// Port of the raylib-go example: others/bunnymark/main.go.

const $exampleDir = process.argv.at(-1).replace(/[^/\\]*$/, "");
const $asset = path => !path || /^(?:[A-Za-z]:|[/\\])/.test(path) ? path : $exampleDir + path;
const $copy = value => value === null || typeof value !== "object" ? value : Array.isArray(value) ? value.map($copy) : Object.fromEntries(Object.entries(value).map(([key, item]) => [key, $copy(item)]));
// This is the maximum amount of elements (quads) per batch
// NOTE: This value is defined in [rlgl] module and can be changed there
const maxBatchElements = 8192;
function main() {
  const screenWidth = 800;
  const screenHeight = 450;
  InitWindow(screenWidth, screenHeight, "raylib [others] example - bunnymark");
  const texture = LoadTexture($asset("wabbit_alpha.png"));
  let bunnies = Array.from({
    length: 0
  }, () => null);
  SetTargetFPS(60);
  while (!WindowShouldClose()) {
    if (IsMouseButtonDown(MouseLeftButton)) {
      for (let i = 0; i < 100; i++) {
        const b = {
          Position: {
            X: 0,
            Y: 0
          },
          Speed: {
            X: 0,
            Y: 0
          },
          Color: {
            R: 0,
            G: 0,
            B: 0,
            A: 0
          }
        };
        b.Position = GetMousePosition();
        b.Speed.X = GetRandomValue(-250, 250) / 60.0;
        b.Speed.Y = GetRandomValue(-250, 250) / 60.0;
        b.Color = NewColor(GetRandomValue(50, 240) & 255, GetRandomValue(80, 240) & 255, GetRandomValue(100, 240) & 255, 255);
        bunnies = (bunnies ?? []).concat([b]);
      }
    }
    for (const b of bunnies ?? []) {
      b.Position.X += b.Speed.X;
      b.Position.Y += b.Speed.Y;
      if (b.Position.X + Math.trunc(texture.Width / 2) > screenWidth || b.Position.X + Math.trunc(texture.Width / 2) < 0) {
        b.Speed.X *= -1;
      }
      if (b.Position.Y + Math.trunc(texture.Height / 2) > screenHeight || b.Position.Y + (Math.trunc(texture.Height / 2) - 40) < 0) {
        b.Speed.Y *= -1;
      }
    }
    BeginDrawing();
    ClearBackground(RayWhite);
    for (const b of bunnies ?? []) {
      DrawTexture(texture, b.Position.X | 0, b.Position.Y | 0, b.Color);
    }
    DrawRectangle(0, 0, screenWidth, 40, Black);
    DrawText(`bunnies: ${Math.trunc(bunnies?.length ?? 0)}`, 120, 10, 20, Green);
    DrawText(`batched draw calls: ${Math.trunc(1 + Math.trunc((bunnies?.length ?? 0) / maxBatchElements))}`, 320, 10, 20, Maroon);
    DrawFPS(10, 10);
    EndDrawing();
  }
  UnloadTexture(texture);
  CloseWindow();
}
main();
