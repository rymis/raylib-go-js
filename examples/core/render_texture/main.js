// Port of the raylib-go example: core/render_texture/main.go.

const $defer = (fn, ...args) => () => fn(...args);
function main() {
  const $cleanup = [];
  try {
    // Initialization
    const screenWidth = 800;
    const screenHeight = 450;
    InitWindow(screenWidth, screenHeight, "raylib [core] example - render texture");
    $cleanup.push($defer(CloseWindow));
    const renderTextureWidth = 300;
    const renderTextureHeight = 300;
    const target = LoadRenderTexture(renderTextureWidth, renderTextureHeight);
    $cleanup.push($defer(UnloadRenderTexture, target));
    const ballPosition = NewVector2(renderTextureWidth / 2.0, renderTextureHeight / 2.0);
    const ballSpeed = NewVector2(5.0, 4.0);
    const ballRadius = 20;
    let rotation = 0.0;
    SetTargetFPS(60);
    while (!WindowShouldClose()) {
      ballPosition.X += ballSpeed.X;
      ballPosition.Y += ballSpeed.Y;
      if (ballPosition.X >= renderTextureWidth - ballRadius || ballPosition.X <= ballRadius) {
        ballSpeed.X *= -1.0;
      }
      if (ballPosition.Y >= renderTextureHeight - ballRadius || ballPosition.Y <= ballRadius) {
        ballSpeed.Y *= -1.0;
      }
      rotation += 0.5;
      BeginTextureMode(target);
      ClearBackground(SkyBlue);
      DrawRectangle(0, 0, 20, 20, Red);
      DrawCircleV(ballPosition, ballRadius, Maroon);
      EndTextureMode();
      BeginDrawing();
      ClearBackground(RayWhite);
      const sourceRec = NewRectangle(0, 0, target.Texture.Width, -target.Texture.Height);
      const destRec = NewRectangle(screenWidth / 2.0, screenHeight / 2.0, target.Texture.Width, target.Texture.Height);
      const origin = NewVector2(target.Texture.Width / 2.0, target.Texture.Height / 2.0);
      DrawTexturePro(target.Texture, sourceRec, destRec, origin, rotation, White);
      DrawText("DRAWING BOUNCING BALL INSIDE RENDER TEXTURE!", 10, screenHeight - 40, 20, Black);
      DrawFPS(10, 10);
      EndDrawing();
    }
  } finally {
    while ($cleanup.length) $cleanup.pop()();
  }
}
main();
