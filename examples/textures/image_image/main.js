// Port of the raylib-go example: textures/image_image/main.go.

const $dir = process.argv.at(-1).replace(/[^/\\]*$/, "");
const $asset = path => $dir + path;
function main() {
  InitWindow(800, 450, "raylib [textures] example - texture from an RGBA buffer");
  try {
    const decoded = LoadImage($asset("raylib_logo.png"));
    if (!IsImageValid(decoded)) throw new Error("Could not decode raylib_logo.png");
    const {
      Width,
      Height
    } = decoded;
    const colors = LoadImageColors(decoded);
    const pixels = Uint8Array.from(colors.flatMap(({
      R,
      G,
      B,
      A
    }) => [R, G, B, A]));
    UnloadImageColors(colors);
    UnloadImage(decoded);
    const image = NewImageFromImage({
      Width,
      Height,
      Pixels: pixels
    });
    const texture = LoadTextureFromImage(image);
    UnloadImage(image);
    try {
      SetTargetFPS(60);
      while (!WindowShouldClose()) {
        if (IsKeyPressed(KeyS)) {
          const snapshot = LoadImageFromTexture(texture);
          try {
            if (!ExportImage(snapshot, "image_saved.png")) throw new Error("Could not save image");
          } finally {
            UnloadImage(snapshot);
          }
        }
        BeginDrawing();
        ClearBackground(RayWhite);
        DrawText("PRESS S TO SAVE IMAGE FROM TEXTURE", 20, 20, 12, LightGray);
        DrawTexture(texture, 400 - Math.trunc(texture.Width / 2), 225 - Math.trunc(texture.Height / 2), White);
        DrawText("This texture was loaded from an RGBA buffer!", 285, 370, 10, Gray);
        EndDrawing();
      }
    } finally {
      UnloadTexture(texture);
    }
  } finally {
    CloseWindow();
  }
}
main();
