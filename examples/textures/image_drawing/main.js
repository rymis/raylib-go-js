// Port of the raylib-go example: textures/image_drawing/main.go.

const $exampleDir = process.argv.at(-1).replace(/[^/\\]*$/, "");
const $asset = path => !path || /^(?:[A-Za-z]:|[/\\])/.test(path) ? path : $exampleDir + path;
function main() {
  const screenWidth = 800;
  const screenHeight = 450;
  InitWindow(screenWidth, screenHeight, "raylib [textures] example - texture loading and drawing");
  const cat = LoadImage($asset("cat.png"));
  ImageCrop(cat, NewRectangle(100, 10, 280, 380));
  ImageFlipHorizontal(cat);
  ImageResize(cat, 150, 200);
  const parrots = LoadImage($asset("parrots.png"));
  ImageDrawImagePro(parrots, cat, NewRectangle(0, 0, cat.Width, cat.Height), NewRectangle(30, 40, cat.Width * 1.5, cat.Height * 1.5), {
    X: 0,
    Y: 0
  }, 0, White);
  ImageCrop(parrots, NewRectangle(0, 50, parrots.Width, parrots.Height - 100));
  UnloadImage(cat);
  const texture = LoadTextureFromImage(parrots);
  UnloadImage(parrots);
  SetTargetFPS(60);
  while (!WindowShouldClose()) {
    BeginDrawing();
    ClearBackground(RayWhite);
    DrawTexture(texture, Math.trunc(screenWidth / 2) - Math.trunc(texture.Width / 2), Math.trunc(screenHeight / 2) - Math.trunc(texture.Height / 2) - 40, White);
    DrawRectangleLines(Math.trunc(screenWidth / 2) - Math.trunc(texture.Width / 2), Math.trunc(screenHeight / 2) - Math.trunc(texture.Height / 2) - 40, texture.Width, texture.Height, DarkGray);
    DrawText("We are drawing only one texture from various images composed!", 240, 350, 10, DarkGray);
    DrawText("Source images have been cropped, scaled, flipped and copied one over the other.", 190, 370, 10, DarkGray);
    EndDrawing();
  }
  UnloadTexture(texture);
  CloseWindow();
}
main();
