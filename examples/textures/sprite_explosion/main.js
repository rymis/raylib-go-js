// Port of the raylib-go example: textures/sprite_explosion/main.go.

const $exampleDir = process.argv.at(-1).replace(/[^/\\]*$/, "");
const $asset = path => !path || /^(?:[A-Za-z]:|[/\\])/.test(path) ? path : $exampleDir + path;
const numFramesPerLine = 5;
const numLines = 5;
function main() {
  const screenWidth = 1280;
  const screenHeight = 720;
  InitWindow(screenWidth, screenHeight, "raylib [textures] example - sprite explosion");
  InitAudioDevice();
  const fxBoom = LoadSound($asset("boom.wav"));
  const explosion = LoadTexture($asset("explosion.png"));
  const frameW = Math.trunc(explosion.Width / (numFramesPerLine | 0));
  const frameH = Math.trunc(explosion.Height / (numLines | 0));
  let [currentFrame, currentLine] = [0, 0];
  const frameRec = NewRectangle(0, 0, frameW, frameH);
  let position = NewVector2(0, 0);
  let active = false;
  let framesCount = 0;
  SetTargetFPS(120);
  while (!WindowShouldClose()) {
    if (IsMouseButtonPressed(MouseLeftButton) && !active) {
      position = GetMousePosition();
      active = true;
      position.X -= frameW / 2;
      position.Y -= frameH / 2;
      PlaySound(fxBoom);
    }
    if (active) {
      framesCount++;
      if (framesCount > 2) {
        currentFrame++;
        if (currentFrame >= numFramesPerLine) {
          currentFrame = 0;
          currentLine++;
          if (currentLine >= numLines) {
            currentLine = 0;
            active = false;
          }
        }
        framesCount = 0;
      }
    }
    frameRec.X = frameW * currentFrame;
    frameRec.Y = frameH * currentLine;
    BeginDrawing();
    ClearBackground(RayWhite);
    DrawText("click left mouse on screen to explode", 19, 21, 20, Red);
    DrawText("click left mouse on screen to explode", 20, 20, 20, Black);
    if (active) {
      DrawTextureRec(explosion, frameRec, position, White);
    }
    EndDrawing();
  }
  UnloadTexture(explosion);
  UnloadSound(fxBoom);
  CloseAudioDevice();
  CloseWindow();
}
main();
