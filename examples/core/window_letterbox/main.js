// Port of the raylib-go example: core/window_letterbox/main.go.

const screenWidth = 800;
const screenHeight = 450;
function main() {
  SetConfigFlags(FlagWindowResizable | FlagVsyncHint);
  InitWindow(screenWidth, screenHeight, "raylib [core] example - Window Scale Letterbox");
  SetWindowMinSize(320, 240);
  const [gameScreenWidth, gameScreenHeight] = [640, 480];
  const target = LoadRenderTexture(gameScreenWidth, gameScreenHeight);
  SetTextureFilter(target.Texture, FilterBilinear);
  let colors = getRandomColors();
  SetTargetFPS(60);
  while (!WindowShouldClose()) {
    const scale = Math.min(GetScreenWidth() / gameScreenWidth, GetScreenHeight() / gameScreenHeight);
    if (IsKeyPressed(KeySpace)) {
      colors = getRandomColors();
    }
    const mouse = GetMousePosition();
    let virtualMouse = {
      X: (mouse.X - (GetScreenWidth() - gameScreenWidth * scale) * 0.5) / scale,
      Y: (mouse.Y - (GetScreenHeight() - gameScreenHeight * scale) * 0.5) / scale
    };
    virtualMouse = Vector2Clamp(virtualMouse, {
      X: 0,
      Y: 0
    }, {
      X: gameScreenWidth,
      Y: gameScreenHeight
    });
    BeginTextureMode(target);
    ClearBackground(White);
    for (let i = 0; i < 10; i++) {
      DrawRectangle(0, Math.trunc(gameScreenHeight / 10) * i, gameScreenWidth, Math.trunc(gameScreenHeight / 10), colors[i]);
    }
    let text = "If executed inside a window,\nyou can resize the window,\nand see the screen scaling!";
    DrawText(text, 10, 25, 20, White);
    text = `Default Mouse: [${Number(mouse.X).toFixed(0)} , ${Number(mouse.Y).toFixed(0)}]`;
    DrawText(text, 350, 25, 20, Green);
    text = `Virtual Mouse: [${Number(virtualMouse.X).toFixed(0)} , ${Number(virtualMouse.Y).toFixed(0)}]`;
    DrawText(text, 350, 55, 20, Yellow);
    EndTextureMode();
    BeginDrawing();
    ClearBackground(Black);
    DrawTexturePro(target.Texture, {
      X: 0,
      Y: 0,
      Width: target.Texture.Width,
      Height: -target.Texture.Height
    }, {
      X: (GetScreenWidth() - gameScreenWidth * scale) * 0.5,
      Y: (GetScreenHeight() - gameScreenHeight * scale) * 0.5,
      Width: gameScreenWidth * scale,
      Height: gameScreenHeight * scale
    }, {
      X: 0,
      Y: 0
    }, 0, White);
    EndDrawing();
  }
  UnloadRenderTexture(target);
  CloseWindow();
}
function getRandomColors() {
  let colors = null;
  for (let i = 0; i < 10; i++) {
    const randomColor = {
      R: rndUint8(100, 250),
      G: rndUint8(50, 150),
      B: rndUint8(10, 100),
      A: 255
    };
    colors = (colors ?? []).concat([randomColor]);
  }
  return colors;
}
function rndUint8(min, max) {
  return GetRandomValue(min, max) & 255;
}
main();
