// Port of the raylib-go example: core/color_select/main.go.

const $copy = value => value === null || typeof value !== "object" ? value : Array.isArray(value) ? value.map($copy) : Object.fromEntries(Object.entries(value).map(([key, item]) => [key, $copy(item)]));
function main() {
  InitWindow(800, 450, "raylib [core] example - color selection (collision detection)");
  const colors = [$copy(DarkGray), $copy(Maroon), $copy(Orange), $copy(DarkGreen), $copy(DarkBlue), $copy(DarkPurple), $copy(DarkBrown), $copy(Gray), $copy(Red), $copy(Gold), $copy(Lime), $copy(Blue), $copy(Violet), $copy(Brown), $copy(LightGray), $copy(Pink), $copy(Yellow), $copy(Green), $copy(SkyBlue), $copy(Purple), $copy(Beige)];
  const colorsRecs = Array.from({
    length: 21
  }, () => ({
    X: 0,
    Y: 0,
    Width: 0,
    Height: 0
  }));
  for (let i = 0; i < 21; i++) {
    const r = {
      X: 0,
      Y: 0,
      Width: 0,
      Height: 0
    };
    r.X = 20 + 100 * (i % 7) + 10 * (i % 7);
    r.Y = 60 + 100 * Math.trunc(i / 7) + 10 * Math.trunc(i / 7);
    r.Width = 100;
    r.Height = 100;
    colorsRecs[i] = $copy(r);
  }
  const selected = Array.from({
    length: 21
  }, () => false);
  let mousePoint = {
    X: 0,
    Y: 0
  };
  SetTargetFPS(60);
  while (!WindowShouldClose()) {
    mousePoint = GetMousePosition();
    for (let i = 0; i < 21; i++) {
      if (CheckCollisionPointRec(mousePoint, colorsRecs[i])) {
        colors[i].A = 120;
        if (IsMouseButtonPressed(MouseLeftButton)) {
          selected[i] = !selected[i];
        }
      } else {
        colors[i].A = 255;
      }
    }
    BeginDrawing();
    ClearBackground(RayWhite);
    for (let i = 0; i < 21; i++) {
      DrawRectangleRec(colorsRecs[i], colors[i]);
      if (selected[i]) {
        DrawRectangle(colorsRecs[i].X | 0, colorsRecs[i].Y | 0, 100, 10, RayWhite);
        DrawRectangle(colorsRecs[i].X | 0, colorsRecs[i].Y | 0, 10, 100, RayWhite);
        DrawRectangle(colorsRecs[i].X + 90 | 0, colorsRecs[i].Y | 0, 10, 100, RayWhite);
        DrawRectangle(colorsRecs[i].X | 0, (colorsRecs[i].Y | 0) + 90, 100, 10, RayWhite);
      }
    }
    EndDrawing();
  }
  CloseWindow();
}
main();
