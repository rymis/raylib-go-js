// Port of the raylib-go example: shaders/color_correction/main.go.

const $exampleDir = process.argv.at(-1).replace(/[^/\\]*$/, "");
const $asset = path => !path || /^(?:[A-Za-z]:|[/\\])/.test(path) ? path : $exampleDir + path;
const $copy = value => value === null || typeof value !== "object" ? value : Array.isArray(value) ? value.map($copy) : Object.fromEntries(Object.entries(value).map(([key, item]) => [key, $copy(item)]));
const maxTextures = 4;
function main() {
  // Initialization
  const screenWidth = 800;
  const screenHeight = 450;
  InitWindow(screenWidth, screenHeight, "raylib [shaders] example - color correction");
  const textures = [LoadTexture($asset("parrots.png")), LoadTexture($asset("cat.png")), LoadTexture($asset("mandrill.png")), LoadTexture($asset("fudesumi.png"))];
  const shdrColorCorrection = LoadShader("", $asset("color_correction.fs"));
  let imageIndex = 0;
  let resetButtonClicked = false;
  let contrast = 0.0;
  let saturation = 0.0;
  let brightness = 0.0;
  const contrastLoc = GetShaderLocation(shdrColorCorrection, "contrast");
  const saturationLoc = GetShaderLocation(shdrColorCorrection, "saturation");
  const brightnessLoc = GetShaderLocation(shdrColorCorrection, "brightness");
  SetShaderValue(shdrColorCorrection, contrastLoc, [contrast], ShaderUniformFloat);
  SetShaderValue(shdrColorCorrection, saturationLoc, [saturation], ShaderUniformFloat);
  SetShaderValue(shdrColorCorrection, brightnessLoc, [brightness], ShaderUniformFloat);
  SetTargetFPS(60);
  while (!WindowShouldClose()) {
    if (IsKeyPressed(KeyOne)) {
      imageIndex = 0;
    } else if (IsKeyPressed(KeyTwo)) {
      imageIndex = 1;
    } else if (IsKeyPressed(KeyThree)) {
      imageIndex = 2;
    } else if (IsKeyPressed(KeyFour)) {
      imageIndex = 3;
    }
    if (IsKeyPressed(KeyR) || resetButtonClicked) {
      contrast = 0.0;
      saturation = 0.0;
      brightness = 0.0;
    }
    SetShaderValue(shdrColorCorrection, contrastLoc, [contrast], ShaderUniformFloat);
    SetShaderValue(shdrColorCorrection, saturationLoc, [saturation], ShaderUniformFloat);
    SetShaderValue(shdrColorCorrection, brightnessLoc, [brightness], ShaderUniformFloat);
    BeginDrawing();
    ClearBackground(RayWhite);
    BeginShaderMode(shdrColorCorrection);
    const currTex = textures[imageIndex];
    const posX = (Math.trunc(580 / 2) | 0) - Math.trunc(currTex.Width / 2);
    const posY = (Math.trunc(GetScreenHeight() / 2) | 0) - Math.trunc(currTex.Height / 2);
    DrawTexture(currTex, posX, posY, White);
    EndShaderMode();
    DrawLine(580, 0, 580, GetScreenHeight() | 0, NewColor(218, 218, 218, 255));
    DrawRectangle(580, 0, GetScreenWidth() | 0, GetScreenHeight() | 0, NewColor(232, 232, 232, 255));
    DrawText("Color Correction", 585, 40, 20, Gray);
    DrawText("Picture", 602, 75, 10, Gray);
    DrawText("Press [1] - [4] to Change Picture", 600, 230, 8, Gray);
    DrawText("Press [R] to Reset Values", 600, 250, 8, Gray);
    drawGuiToggleGroup(NewRectangle(645, 70, 20, 20), ["1", "2", "3", "4"], imageIndex);
    drawGuiSliderBar(NewRectangle(645, 100, 120, 20), "Contrast", `${Number(contrast).toFixed(0)}`, contrast, -100.0, 100.0);
    drawGuiSliderBar(NewRectangle(645, 130, 120, 20), "Saturation", `${Number(saturation).toFixed(0)}`, saturation, -100.0, 100.0);
    drawGuiSliderBar(NewRectangle(645, 160, 120, 20), "Brightness", `${Number(brightness).toFixed(0)}`, brightness, -100.0, 100.0);
    resetButtonClicked = drawGuiButton(NewRectangle(645, 190, 40, 20), "Reset");
    DrawFPS(710, 10);
    EndDrawing();
  }
  for (let i = 0; i < maxTextures; i++) {
    UnloadTexture(textures[i]);
  }
  UnloadShader(shdrColorCorrection);
  CloseWindow();
}
function drawGuiToggleGroup(bounds, options, active) {
  const mousePos = GetMousePosition();
  for (const [i, option] of (options ?? []).entries()) {
    const rec = NewRectangle(bounds.X + i * (bounds.Width + 5), bounds.Y, bounds.Width, bounds.Height);
    const isSelected = active === (i | 0);
    const isHovered = CheckCollisionPointRec(mousePos, rec);
    let bgColor = $copy(LightGray);
    let textColor = $copy(DarkGray);
    if (isSelected) {
      bgColor = $copy(Blue);
      textColor = $copy(White);
    } else if (isHovered) {
      bgColor = $copy(Gray);
      textColor = $copy(White);
    }
    DrawRectangleRec(rec, bgColor);
    DrawRectangleLinesEx(rec, 1, DarkGray);
    DrawText(option, rec.X + rec.Width / 2 - 3 | 0, rec.Y + rec.Height / 2 - 5 | 0, 10, textColor);
    if (isHovered && IsMouseButtonPressed(MouseButtonLeft)) {
      active = i | 0;
    }
  }
}
function drawGuiSliderBar(bounds, label, textRight, value, minValue, maxValue) {
  DrawText(label, bounds.X - 60 | 0, bounds.Y + 5 | 0, 10, DarkGray);
  DrawRectangleRec(bounds, LightGray);
  DrawRectangleLinesEx(bounds, 1, DarkGray);
  const mousePos = GetMousePosition();
  if (IsMouseButtonDown(MouseButtonLeft) && CheckCollisionPointRec(mousePos, bounds)) {
    let pct = (mousePos.X - bounds.X) / bounds.Width;
    if (pct < 0) {
      pct = 0;
    }
    if (pct > 1) {
      pct = 1;
    }
    value = minValue + pct * (maxValue - minValue);
  }
  const pct = (value - minValue) / (maxValue - minValue);
  const fillWidth = bounds.Width * pct;
  if (fillWidth > 0) {
    DrawRectangleRec(NewRectangle(bounds.X, bounds.Y, fillWidth, bounds.Height), SkyBlue);
  }
  DrawText(textRight, bounds.X + bounds.Width + 10 | 0, bounds.Y + 5 | 0, 10, DarkGray);
}
function drawGuiButton(bounds, text) {
  const mousePos = GetMousePosition();
  const isHovered = CheckCollisionPointRec(mousePos, bounds);
  let bgColor = $copy(LightGray);
  let textColor = $copy(DarkGray);
  if (isHovered) {
    bgColor = $copy(Gray);
    textColor = $copy(White);
  }
  DrawRectangleRec(bounds, bgColor);
  DrawRectangleLinesEx(bounds, 1, DarkGray);
  DrawText(text, bounds.X + bounds.Width / 2 - 13 | 0, bounds.Y + bounds.Height / 2 - 5 | 0, 10, textColor);
  return isHovered && IsMouseButtonPressed(MouseButtonLeft);
}
main();
