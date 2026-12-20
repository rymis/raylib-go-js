// Port of the raylib-go example: core/random_values/main.go.

function main() {
  InitWindow(800, 450, "raylib [core] example - generate random values");
  let framesCounter = 0;
  let randValue = GetRandomValue(-8, 5);
  SetTargetFPS(60);
  while (!WindowShouldClose()) {
    framesCounter++;
    if (Math.trunc(framesCounter / 120) % 2 === 1) {
      randValue = GetRandomValue(-8, 5);
      framesCounter = 0;
    }
    BeginDrawing();
    ClearBackground(RayWhite);
    DrawText("Every 2 seconds a new random value is generated:", 130, 100, 20, Maroon);
    DrawText(`${Math.trunc(randValue)}`, 360, 180, 80, LightGray);
    EndDrawing();
  }
  CloseWindow();
}
main();
