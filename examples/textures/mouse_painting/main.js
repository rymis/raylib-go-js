// Port of the raylib-go example: textures/mouse_painting/main.go.

const $copy = value => value === null || typeof value !== "object" ? value : Array.isArray(value) ? value.map($copy) : Object.fromEntries(Object.entries(value).map(([key, item]) => [key, $copy(item)]));
const screenW = 800;
const screenH = 450;
const colors = [$copy(RayWhite), $copy(Yellow), $copy(Gold), $copy(Pink), $copy(Red), $copy(Maroon), $copy(Green), $copy(Lime), $copy(DarkGreen), $copy(SkyBlue), $copy(Blue), $copy(DarkBlue), $copy(Purple), $copy(Violet), $copy(DarkPurple), $copy(Beige), $copy(Brown), $copy(DarkBrown), $copy(LightGray), $copy(Gray), $copy(DarkGray), $copy(Black)];
let colorRecs = null;
function main() {
  InitWindow(screenW, screenH, "raylib [textures] example - mouse painting");
  for (let i = 0; i < (colors?.length ?? 0); i++) {
    colorRecs = (colorRecs ?? []).concat([NewRectangle(10 + 30 * i + 2 * i, 10, 30, 30)]);
  }
  let [colorSelected, colorMouseHover] = [1, 0];
  let colorPrev = colorSelected;
  let brushSize = 20;
  let mousePressed = false;
  const btnSaveRec = NewRectangle(750, 10, 40, 30);
  let [btnSaveMouseHover, showSaveMsg] = [false, false];
  let saveMsgCount = 0;
  const target = LoadRenderTexture(screenW, screenH);
  BeginTextureMode(target);
  ClearBackground(colors[0]);
  EndTextureMode();
  SetTargetFPS(60);
  while (!WindowShouldClose()) {
    const mousePos = GetMousePosition();
    if (IsKeyPressed(KeyRight)) {
      colorSelected++;
    } else if (IsKeyPressed(KeyLeft)) {
      colorSelected--;
    }
    if (colorSelected >= (colors?.length ?? 0)) {
      colorSelected = (colors?.length ?? 0) - 1;
    } else if (colorSelected < 0) {
      colorSelected = 0;
    }
    for (let i = 0; i < (colorRecs?.length ?? 0); i++) {
      if (CheckCollisionPointRec(mousePos, colorRecs[i])) {
        colorMouseHover = i;
      } else {
        colorMouseHover = -1;
      }
      if (colorMouseHover >= 0 && IsMouseButtonPressed(MouseButtonLeft)) {
        colorSelected = colorMouseHover;
        colorPrev = colorSelected;
      }
    }
    if (IsKeyPressed(KeyUp)) {
      brushSize += 5;
    } else if (IsKeyPressed(KeyDown)) {
      brushSize -= 5;
    }
    brushSize += GetMouseWheelMove() * 5;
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
    if (IsMouseButtonDown(MouseButtonLeft)) {
      BeginTextureMode(target);
      if (mousePos.Y > 50) {
        DrawCircle(mousePos.X | 0, mousePos.Y | 0, brushSize, colors[colorSelected]);
      }
      EndTextureMode();
    }
    if (IsMouseButtonDown(MouseButtonRight)) {
      if (!mousePressed) {
        colorPrev = colorSelected;
        colorSelected = 0;
      }
      mousePressed = true;
      BeginTextureMode(target);
      if (mousePos.Y > 50) {
        DrawCircle(mousePos.X | 0, mousePos.Y | 0, brushSize, colors[0]);
      }
      EndTextureMode();
    } else if (IsMouseButtonReleased(MouseButtonRight) && mousePressed) {
      colorSelected = colorPrev;
      mousePressed = false;
    }
    if (CheckCollisionPointRec(mousePos, btnSaveRec)) {
      btnSaveMouseHover = true;
    } else {
      btnSaveMouseHover = false;
    }
    if (btnSaveMouseHover && IsMouseButtonReleased(MouseButtonLeft) || IsKeyPressed(KeyS)) {
      const image = LoadImageFromTexture(target.Texture);
      ImageFlipVertical(image);
      ExportImage(image, "raylib_mouse_painting.png");
      UnloadImage(image);
      showSaveMsg = true;
    }
    if (showSaveMsg) {
      saveMsgCount++;
      if (saveMsgCount > 240) {
        showSaveMsg = false;
        saveMsgCount = 0;
      }
    }
    BeginDrawing();
    ClearBackground(RayWhite);
    DrawTextureRec(target.Texture, NewRectangle(0, 0, target.Texture.Width, -target.Texture.Height), Vector2Zero(), White);
    if (mousePos.Y > 50) {
      if (IsMouseButtonDown(MouseButtonRight)) {
        DrawCircleLines(mousePos.X | 0, mousePos.Y | 0, brushSize, Gray);
      } else {
        DrawCircle(GetMouseX(), GetMouseY(), brushSize, colors[colorSelected]);
      }
    }
    DrawRectangle(0, 0, GetScreenWidth() | 0, 50, RayWhite);
    DrawLine(0, 50, GetScreenWidth() | 0, 50, LightGray);
    for (let i = 0; i < (colors?.length ?? 0); i++) {
      DrawRectangleRec(colorRecs[i], colors[i]);
    }
    DrawRectangleLines(10, 10, 30, 30, LightGray);
    if (colorMouseHover >= 0) {
      DrawRectangleRec(colorRecs[colorMouseHover], Fade(White, 0.6));
    }
    DrawRectangleLinesEx(NewRectangle(colorRecs[colorSelected].X - 2, colorRecs[colorSelected].Y - 2, colorRecs[colorSelected].Width + 4, colorRecs[colorSelected].Height + 4), 2, Black);
    if (btnSaveMouseHover) {
      DrawRectangleLinesEx(btnSaveRec, 2, Red);
      DrawText("SAVE!", 755, 20, 10, Red);
    } else {
      DrawRectangleLinesEx(btnSaveRec, 2, Black);
      DrawText("SAVE!", 755, 20, 10, Black);
    }
    if (showSaveMsg) {
      DrawRectangle(0, 0, GetScreenWidth() | 0, GetScreenHeight() | 0, Fade(RayWhite, 0.8));
      DrawRectangle(0, Math.trunc(screenH / 2) - 40, GetScreenWidth() | 0, 80, Black);
      const txt = "IMG SAVED";
      const txtlen = MeasureText(txt, 20);
      DrawText(txt, Math.trunc(screenW / 2) - Math.trunc(txtlen / 2), Math.trunc(screenH / 2) - 10, 20, RayWhite);
    }
    DrawText("hold left mouse to draw right mouse to erase | mouse wheel up/down arrows change brush size  |  right/left arrows change color | c key to clear", 10, screenH - 15, 10, Black);
    EndDrawing();
  }
  UnloadRenderTexture(target);
  CloseWindow();
}
main();
