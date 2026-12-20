// Port of the raylib-go example: shapes/draw_ring/main.go.

const $copy = value => value === null || typeof value !== "object" ? value : Array.isArray(value) ? value.map($copy) : Object.fromEntries(Object.entries(value).map(([key, item]) => [key, $copy(item)]));
/*******************************************************************************************
*
*   raylib [shapes] example - draw ring (with gui options)
*
*   Example originally created with raylib 2.5, last time updated with raylib 2.5
*
*   Example contributed by Vlad Adrian (@demizdor) and reviewed by Ramon Santamaria (@raysan5)
*
*   Example licensed under an unmodified zlib/libpng license, which is an OSI-certified,
*   BSD-like license that allows static linking with closed source software
*
*   Copyright (c) 2018-2024 Vlad Adrian (@demizdor) and Ramon Santamaria (@raysan5)
*
********************************************************************************************/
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
function checkbox(bounds, label, checked) {
  if (CheckCollisionPointRec(GetMousePosition(), bounds) && IsMouseButtonPressed(MouseButtonLeft)) checked = !checked;
  DrawRectangleLinesEx(bounds, 1, Gray);
  if (checked) DrawRectangleRec(NewRectangle(bounds.X + 4, bounds.Y + 4, bounds.Width - 8, bounds.Height - 8), SkyBlue);
  DrawText(label, Math.trunc(bounds.X + bounds.Width + 5), Math.trunc(bounds.Y + 5), 10, DarkGray);
  return checked;
}
function main() {
  InitWindow(screenWidth, screenHeight, "raylib [shapes] example - draw ring");
  const center = {
    X: (GetScreenWidth() - 300) / 2.0,
    Y: GetScreenHeight() / 2.0
  };
  let innerRadius = 80.0;
  let outerRadius = 190.0;
  let startAngle = 0.0;
  let endAngle = 360;
  let segments = 0.0;
  let [drawRing, drawRingLines, drawSectorLines] = [true, false, false];
  SetTargetFPS(60);
  while (!WindowShouldClose()) {
    BeginDrawing();
    ClearBackground(RayWhite);
    DrawLine(500, 0, 500, GetScreenHeight() | 0, Fade(LightGray, 0.6));
    DrawRectangle(500, 0, (GetScreenWidth() | 0) - 500, GetScreenHeight() | 0, Fade(LightGray, 0.3));
    if (drawRing) {
      DrawRing(center, innerRadius, outerRadius, startAngle, endAngle, segments | 0, Fade(Maroon, 0.3));
    }
    if (drawRingLines) {
      DrawRingLines(center, innerRadius, outerRadius, startAngle, endAngle, segments | 0, Fade(Black, 0.4));
    }
    if (drawSectorLines) {
      DrawCircleSectorLines(center, outerRadius, startAngle, endAngle, segments | 0, Fade(Black, 0.4));
    }
    startAngle = slider(NewRectangle(600, 40, 120, 20), "StartAngle", startAngle, -450, 450);
    endAngle = slider(NewRectangle(600, 70, 120, 20), "EndAngle", endAngle, -450, 450);
    innerRadius = slider(NewRectangle(600, 140, 120, 20), "InnerRadius", innerRadius, 0, 100);
    outerRadius = slider(NewRectangle(600, 170, 120, 20), "OuterRadius", outerRadius, 0, 200);
    segments = slider(NewRectangle(600, 240, 120, 20), "Segments", segments, 0, 100);
    drawRing = checkbox(NewRectangle(600, 320, 20, 20), "Draw Ring", drawRing);
    drawRingLines = checkbox(NewRectangle(600, 350, 20, 20), "Draw Ring Lines", drawRingLines);
    drawSectorLines = checkbox(NewRectangle(600, 380, 20, 20), "Draw Sector Lines", drawSectorLines);
    const minSegments = ceil((endAngle - startAngle) / 90);
    let color = $copy(DarkGray);
    if (segments >= minSegments) {
      color = $copy(Maroon);
    }
    let mode = "AUTO";
    if (segments >= minSegments) {
      mode = "MANUAL";
    }
    DrawText(`MODE: ${mode}`, 600, 270, 10, color);
    DrawFPS(10, 10);
    EndDrawing();
  }
  CloseWindow();
}
function ceil(value) {
  return Math.ceil(value);
}
main();
