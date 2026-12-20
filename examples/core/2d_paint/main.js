// Port of the raylib-go example: core/2d_paint/main.go.

const $copy = value => value === null || typeof value !== "object" ? value : Array.isArray(value) ? value.map($copy) : Object.fromEntries(Object.entries(value).map(([key, item]) => [key, $copy(item)]));
const colorCount = 23;
function main() {
  const screenWidth = 800;
  const screenHeight = 450;
  InitWindow(screenWidth, screenHeight, "raypaint");
  // Colors to choose from
  const colors = [$copy(RayWhite), $copy(Yellow), $copy(Gold), $copy(Orange), $copy(Pink), $copy(Red), $copy(Maroon), $copy(Green), $copy(Lime), $copy(DarkGreen), $copy(SkyBlue), $copy(Blue), $copy(DarkBlue), $copy(Purple), $copy(Violet), $copy(DarkPurple), $copy(Beige), $copy(Brown), $copy(DarkBrown), $copy(LightGray), $copy(Gray), $copy(DarkGray), $copy(Black)];
  // Define colorsRecs data (for every rectangle)
  const colorRecs = [].concat(Array.from({
    length: 23
  }, () => ({
    X: 0,
    Y: 0,
    Width: 0,
    Height: 0
  })));
  for (let i = 0; i < colorCount; i++) {
    colorRecs[i].X = 10 + 30 * i + 2 * i;
    colorRecs[i].Y = 10;
    colorRecs[i].Width = 30;
    colorRecs[i].Height = 30;
  }
  let colorSelected = 0;
  let colorSelectedPrev = colorSelected;
  let colorMouseHover = 0;
  let brushSize = 20;
  const btnSaveRec = {
    X: 750,
    Y: 10,
    Width: 40,
    Height: 30
  };
  let btnSaveMouseHover = false;
  let showSaveMessage = false;
  let saveMessageCounter = 0;
  const checkSaveHover = function () {
    if (btnSaveMouseHover) {
      return $copy(Red);
    }
    return $copy(Black);
  };
  // Create a RenderTexture2D to use as a canvas
  const target = LoadRenderTexture(screenWidth, screenHeight);
  BeginTextureMode(target);
  ClearBackground(colors[0]);
  EndTextureMode();
  SetTargetFPS(120);
  while (!WindowShouldClose()) {
    const mousePos = GetMousePosition();
    if (IsKeyPressed(KeyRight)) {
      colorSelected++;
    } else if (IsKeyPressed(KeyLeft)) {
      colorSelected--;
    }
    if (colorSelected >= colorCount) {
      colorSelected = colorCount - 1;
    } else if (colorSelected < 0) {
      colorSelected = 0;
    }
    for (let i = 0; i < colorCount; i++) {
      if (CheckCollisionPointRec(mousePos, colorRecs[i])) {
        colorMouseHover = i;
        break;
      } else {
        colorMouseHover = -1;
      }
    }
    if (colorMouseHover >= 0 && IsMouseButtonPressed(MouseLeftButton)) {
      colorSelected = colorMouseHover;
      colorSelectedPrev = colorSelected;
    }
    brushSize += Math.trunc(GetMouseWheelMove() * 5);
    if (brushSize < 2) {
      brushSize = 2;
    }
    if (brushSize > 50) {
      brushSize = 50;
    }
    if (IsKeyPressed(KeyC)) {
      BeginTextureMode(target);
      ClearBackground(colors[0]);
      EndTextureMode();
    }
    if (IsMouseButtonDown(MouseLeftButton) || GetGestureDetected() === GestureDrag) {
      BeginTextureMode(target);
      if (mousePos.Y > 50) {
        DrawCircle(mousePos.X | 0, mousePos.Y | 0, brushSize, colors[colorSelected]);
      }
      EndTextureMode();
    }
    if (IsMouseButtonDown(MouseRightButton)) {
      colorSelected = 0;
      BeginTextureMode(target);
      if (mousePos.Y > 50) {
        DrawCircle(mousePos.X | 0, mousePos.Y | 0, brushSize, colors[0]);
      }
      EndTextureMode();
    } else {
      colorSelected = colorSelectedPrev;
    }
    if (CheckCollisionPointRec(mousePos, btnSaveRec)) {
      btnSaveMouseHover = true;
    } else {
      btnSaveMouseHover = false;
    }
    if (btnSaveMouseHover && IsMouseButtonReleased(MouseLeftButton) || IsKeyPressed(KeyS)) {
      const image = LoadImageFromTexture(target.Texture);
      ImageFlipVertical(image);
      ExportImage(image, "export.png");
      UnloadImage(image);
      showSaveMessage = true;
    }
    if (showSaveMessage) {
      saveMessageCounter++;
      if (saveMessageCounter > 240) {
        showSaveMessage = false;
        saveMessageCounter = 0;
      }
    }
    BeginDrawing();
    ClearBackground(RayWhite);
    DrawTextureRec(target.Texture, {
      X: 0,
      Y: 0,
      Width: target.Texture.Width,
      Height: -target.Texture.Height
    }, {
      X: 0,
      Y: 0
    }, White);
    if (mousePos.Y > 50) {
      if (IsMouseButtonDown(MouseRightButton)) {
        DrawCircleLines(mousePos.X | 0, mousePos.Y | 0, brushSize, Gray);
      } else {
        DrawCircle(GetMouseX(), GetMouseY(), brushSize, colors[colorSelected]);
      }
    }
    DrawRectangle(0, 0, GetScreenWidth() | 0, 50, RayWhite);
    DrawLine(0, 50, GetScreenWidth() | 0, 50, LightGray);
    for (let i = 0; i < colorCount; i++) {
      DrawRectangleRec(colorRecs[i], colors[i]);
    }
    DrawRectangleLines(10, 10, 30, 30, LightGray);
    if (colorMouseHover >= 0) {
      DrawRectangleRec(colorRecs[colorMouseHover], Fade(White, 0.0));
    }
    DrawRectangleLinesEx({
      X: colorRecs[colorSelected].X - 2,
      Y: colorRecs[colorSelected].Y - 2,
      Width: colorRecs[colorSelected].Width + 4,
      Height: colorRecs[colorSelected].Height + 4
    }, 2, Black);
    DrawRectangleLinesEx(btnSaveRec, 2, checkSaveHover());
    DrawText("SAVE!", 755, 20, 10, checkSaveHover());
    if (showSaveMessage) {
      DrawRectangle(0, 0, GetScreenWidth() | 0, GetScreenHeight() | 0, Fade(RayWhite, 0.8));
      DrawRectangle(0, 150, GetScreenWidth() | 0, 80, Black);
      DrawText("IMAGE SAVED:  export.png", 150, 180, 20, RayWhite);
    }
    EndDrawing();
  }
  UnloadRenderTexture(target);
  CloseWindow();
}
main();
