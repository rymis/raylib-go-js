// Port of the raylib-go example: textures/to_image/main.go.

const $exampleDir = process.argv.at(-1).replace(/[^/\\]*$/, "");
const $asset = path => !path || /^(?:[A-Za-z]:|[/\\])/.test(path) ? path : $exampleDir + path;
function main() {
  const screenWidth = 800;
  const screenHeight = 450;
  InitWindow(screenWidth, screenHeight, "raylib [textures] example - texture to image");
  let image = LoadImage($asset("raylib_logo.png"));
  let texture = LoadTextureFromImage(image);
  UnloadImage(image);
  image = LoadImageFromTexture(texture);
  UnloadTexture(texture);
  texture = LoadTextureFromImage(image);
  UnloadImage(image);
  SetTargetFPS(60);
  while (!WindowShouldClose()) {
    BeginDrawing();
    ClearBackground(RayWhite);
    DrawTexture(texture, Math.trunc(screenWidth / 2) - Math.trunc(texture.Width / 2), Math.trunc(screenHeight / 2) - Math.trunc(texture.Height / 2), White);
    DrawText("this IS a texture loaded from an image!", 300, 370, 10, Gray);
    EndDrawing();
  }
  UnloadTexture(texture);
  CloseWindow();
}
main();
