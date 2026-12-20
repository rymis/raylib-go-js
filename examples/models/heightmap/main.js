// Port of the raylib-go example: models/heightmap/main.go.

const $exampleDir = process.argv.at(-1).replace(/[^/\\]*$/, "");
const $asset = path => !path || /^(?:[A-Za-z]:|[/\\])/.test(path) ? path : $exampleDir + path;
function main() {
  const screenWidth = 800;
  const screenHeight = 450;
  InitWindow(screenWidth, screenHeight, "raylib [models] example - heightmap loading and drawing");
  const camera = {
    Position: {
      X: 0,
      Y: 0,
      Z: 0
    },
    Target: {
      X: 0,
      Y: 0,
      Z: 0
    },
    Up: {
      X: 0,
      Y: 0,
      Z: 0
    },
    Fovy: 0,
    Projection: 0
  };
  camera.Position = NewVector3(18.0, 16.0, 18.0);
  camera.Target = NewVector3(0.0, 0.0, 0.0);
  camera.Up = NewVector3(0.0, 1.0, 0.0);
  camera.Fovy = 45.0;
  const image = LoadImage($asset("heightmap.png"));
  const texture = LoadTextureFromImage(image);
  const mesh = GenMeshHeightmap(image, NewVector3(16, 8, 16));
  const material = LoadMaterialDefault();
  ImageColorTint(image, Red);
  SetMaterialTexture(material, MapDiffuse, LoadTextureFromImage(image));
  const mapPosition = NewVector3(-8.0, 0.0, -8.0);
  UnloadImage(image);
  SetTargetFPS(60);
  while (!WindowShouldClose()) {
    UpdateCamera(camera, CameraOrbital);
    BeginDrawing();
    ClearBackground(RayWhite);
    BeginMode3D(camera);
    DrawMesh(mesh, material, MatrixTranslate(mapPosition.X, mapPosition.Y, mapPosition.Z));
    DrawGrid(20, 1.0);
    EndMode3D();
    DrawTexture(texture, screenWidth - texture.Width - 20, 20, White);
    DrawRectangleLines(screenWidth - texture.Width - 20, 20, texture.Width, texture.Height, Green);
    DrawFPS(10, 10);
    EndDrawing();
  }
  UnloadTexture(texture);
  UnloadMaterial(material); // Also unloads the material's texture.
  UnloadMesh(mesh);
  CloseWindow();
}
main();
