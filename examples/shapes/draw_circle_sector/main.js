// Port of the raylib-go example: shapes/draw_circle_sector/main.go.

const $copy = value => value === null || typeof value !== "object" ? value : Array.isArray(value) ? value.map($copy) : Object.fromEntries(Object.entries(value).map(([key, item]) => [key, $copy(item)]));
const screenWidth = 800;
const screenHeight = 450;
// The upstream example uses raygui. These small controls use raylib directly.
function slider(bounds, label, value, min, max) {
  const mouse = GetMousePosition();
  if (CheckCollisionPointRec(mouse, bounds) && IsMouseButtonDown(MouseButtonLeft)) {
    value = min + Clamp((mouse.X - bounds.X) / bounds.Width, 0, 1) * (max - min);
  }
  DrawRectangleRec(bounds, LightGray);
  DrawRectangle(Math.trunc(bounds.X), Math.trunc(bounds.Y), Math.trunc(Clamp((value - min) / (max - min), 0, 1) * bounds.Width), Math.trunc(bounds.Height), SkyBlue);
  DrawRectangleLinesEx(bounds, 1, Gray);
  DrawText(label, Math.trunc(bounds.X - MeasureText(label, 10) - 5), Math.trunc(bounds.Y + 5), 10, DarkGray);
  DrawText(value.toFixed(2), Math.trunc(bounds.X + bounds.Width + 5), Math.trunc(bounds.Y + 5), 10, DarkGray);
  return value;
}
function main() {
  InitWindow(screenWidth, screenHeight, "raylib [shapes] example - draw circle sector");
  const center = {
    X: (screenWidth - 300) / 2.0,
    Y: screenHeight / 2.0
  };
  let outerRadius = 180.0;
  let startAngle = 0.0;
  let endAngle = 180.0;
  let segments = 10.0;
  let minSegments = 4;
  SetTargetFPS(60);
  while (!WindowShouldClose()) {
    BeginDrawing();
    ClearBackground(RayWhite);
    DrawLine(500, 0, 500, screenWidth, Fade(LightGray, 0.6));
    DrawRectangle(500, 0, screenWidth - 500, screenHeight, Fade(LightGray, 0.3));
    DrawCircleSector(center, outerRadius, startAngle, endAngle, segments | 0, Fade(Maroon, 0.3));
    DrawCircleSectorLines(center, outerRadius, startAngle, endAngle, segments | 0, Fade(Maroon, 0.6));
    let r = {
      X: 600,
      Y: 40,
      Width: 120,
      Height: 20
    };
    startAngle = slider(r, "StartAngle", startAngle, 0, 720);
    r = {
      X: 600,
      Y: 70,
      Width: 120,
      Height: 20
    };
    endAngle = slider(r, "EndAngle", endAngle, 0, 720);
    r = {
      X: 600,
      Y: 140,
      Width: 120,
      Height: 20
    };
    outerRadius = slider(r, "Radius", outerRadius, 0, 200);
    r = {
      X: 600,
      Y: 170,
      Width: 120,
      Height: 20
    };
    segments = slider(r, "Segments", segments, 0, 100);
    minSegments = calculateMinSegments(startAngle, endAngle);
    let text = "MODE: AUTO";
    let color = $copy(DarkGray);
    if (segments >= minSegments) {
      text = "MODE: MANUAL";
      color = $copy(Maroon);
    }
    DrawText(text, 600, 200, 10, color);
    DrawFPS(10, 10);
    EndDrawing();
  }
  CloseWindow();
}
function calculateMinSegments(startAngle, endAngle) {
  return Math.trunc(Math.ceil((endAngle - startAngle) / 90));
}
main();
