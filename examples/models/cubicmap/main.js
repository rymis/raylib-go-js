// Port of the raylib-go example: models/cubicmap/main.go.

const $exampleDir = process.argv.at(-1).replace(/[^/\\]*$/, "");
const $asset = path => !path || /^(?:[A-Za-z]:|[/\\])/.test(path) ? path : $exampleDir + path;
function main() {
  const screenWidth = 800;
  const screenHeight = 450;
  InitWindow(screenWidth, screenHeight, "raylib [models] example - cubesmap loading and drawing");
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
  camera.Position = NewVector3(16.0, 14.0, 16.0);
  camera.Target = NewVector3(0.0, 0.0, 0.0);
  camera.Up = NewVector3(0.0, 1.0, 0.0);
  camera.Fovy = 45.0;
  const image = LoadImage($asset("cubicmap.png"));
  const cubicmap = LoadTextureFromImage(image);
  const mesh = GenMeshCubicmap(image, NewVector3(1.0, 1.0, 1.0));
  const material = LoadMaterialDefault();
  const texture = LoadTexture($asset("cubicmap_atlas.png"));
  SetMaterialTexture(material, MapDiffuse, texture);
  const mapPosition = NewVector3(-16.0, 0.0, -8.0);
  UnloadImage(image);
  SetTargetFPS(60);
  while (!WindowShouldClose()) {
    UpdateCamera(camera, CameraOrbital);
    BeginDrawing();
    ClearBackground(RayWhite);
    BeginMode3D(camera);
    DrawMesh(mesh, material, MatrixTranslate(mapPosition.X, mapPosition.Y, mapPosition.Z));
    EndMode3D();
    DrawTextureEx(cubicmap, NewVector2(screenWidth - cubicmap.Width * 4 - 20, 20), 0.0, 4.0, White);
    DrawRectangleLines(screenWidth - cubicmap.Width * 4 - 20, 20, cubicmap.Width * 4, cubicmap.Height * 4, Green);
    DrawText("cubicmap image used to", 658, 90, 10, Gray);
    DrawText("generate map 3d model", 658, 104, 10, Gray);
    DrawFPS(10, 10);
    EndDrawing();
  }
  UnloadTexture(cubicmap);
  UnloadMaterial(material); // Also unloads the material's texture.
  UnloadMesh(mesh);
  CloseWindow();
}
main();
