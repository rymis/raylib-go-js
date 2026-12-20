// Port of the raylib-go example: models/draw_cube_texture/main.go.

const $exampleDir = process.argv.at(-1).replace(/[^/\\]*$/, "");
const $asset = path => !path || /^(?:[A-Za-z]:|[/\\])/.test(path) ? path : $exampleDir + path;

/*******************************************************************************************
*
*   raylib [models] example - Draw textured cube
*
*   Example originally created with raylib 4.5, last time updated with raylib 4.5
*
*   Example licensed under an unmodified zlib/libpng license, which is an OSI-certified,
*   BSD-like license that allows static linking with closed source software
*
*   Copyright (c) 2022-2024 Ramon Santamaria (@raysan5)
*
********************************************************************************************/
const screenWidth = 800;
const screenHeight = 450;
function main() {
  InitWindow(screenWidth, screenHeight, "raylib [models] example - draw cube texture");
  const camera = {
    Position: {
      X: 0,
      Y: 10.0,
      Z: 10.0
    },
    Target: {
      X: 0,
      Y: 0,
      Z: 0
    },
    Up: {
      X: 0,
      Y: 1.0,
      Z: 0
    },
    Fovy: 45.0,
    Projection: CameraPerspective
  };
  const texture = LoadTexture($asset("cubicmap_atlas.png"));
  SetTargetFPS(60);
  while (!WindowShouldClose()) {
    BeginDrawing();
    ClearBackground(RayWhite);
    BeginMode3D(camera);
    let vec = {
      X: -2.0,
      Y: 2.0,
      Z: 0
    };
    DrawCubeTexture(texture, vec, 2.0, 4.0, 2.0, White);
    const rec = {
      X: 0,
      Y: texture.Height / 2.0,
      Width: texture.Width / 2.0,
      Height: texture.Height / 2.0
    };
    vec = {
      X: 2.0,
      Y: 1.0,
      Z: 0
    };
    DrawCubeTextureRec(texture, rec, vec, 2.0, 2.0, 2.0, White);
    DrawGrid(10, 1.0);
    EndMode3D();
    DrawFPS(10, 10);
    EndDrawing();
  }
  UnloadTexture(texture);
  CloseWindow();
}

// DrawCubeTexture draws a textured cube
// NOTE: Cube position is the center position
function DrawCubeTexture(texture, position, width, height, length, color) {
  const x = position.X;
  const y = position.Y;
  const z = position.Z;
  SetTexture(texture.ID);
  Begin(Quads);
  Color4ub(color.R, color.G, color.B, color.A);
  Normal3f(0.0, 0.0, 1.0);
  TexCoord2f(0.0, 0.0);
  Vertex3f(x - width / 2, y - height / 2, z + length / 2);
  TexCoord2f(1.0, 0.0);
  Vertex3f(x + width / 2, y - height / 2, z + length / 2);
  TexCoord2f(1.0, 1.0);
  Vertex3f(x + width / 2, y + height / 2, z + length / 2);
  TexCoord2f(0.0, 1.0);
  Vertex3f(x - width / 2, y + height / 2, z + length / 2);
  Normal3f(0.0, 0.0, -1.0);
  TexCoord2f(1.0, 0.0);
  Vertex3f(x - width / 2, y - height / 2, z - length / 2);
  TexCoord2f(1.0, 1.0);
  Vertex3f(x - width / 2, y + height / 2, z - length / 2);
  TexCoord2f(0.0, 1.0);
  Vertex3f(x + width / 2, y + height / 2, z - length / 2);
  TexCoord2f(0.0, 0.0);
  Vertex3f(x + width / 2, y - height / 2, z - length / 2);
  Normal3f(0.0, 1.0, 0.0);
  TexCoord2f(0.0, 1.0);
  Vertex3f(x - width / 2, y + height / 2, z - length / 2);
  TexCoord2f(0.0, 0.0);
  Vertex3f(x - width / 2, y + height / 2, z + length / 2);
  TexCoord2f(1.0, 0.0);
  Vertex3f(x + width / 2, y + height / 2, z + length / 2);
  TexCoord2f(1.0, 1.0);
  Vertex3f(x + width / 2, y + height / 2, z - length / 2);
  Normal3f(0.0, -1.0, 0.0);
  TexCoord2f(1.0, 1.0);
  Vertex3f(x - width / 2, y - height / 2, z - length / 2);
  TexCoord2f(0.0, 1.0);
  Vertex3f(x + width / 2, y - height / 2, z - length / 2);
  TexCoord2f(0.0, 0.0);
  Vertex3f(x + width / 2, y - height / 2, z + length / 2);
  TexCoord2f(1.0, 0.0);
  Vertex3f(x - width / 2, y - height / 2, z + length / 2);
  Normal3f(1.0, 0.0, 0.0);
  TexCoord2f(1.0, 0.0);
  Vertex3f(x + width / 2, y - height / 2, z - length / 2);
  TexCoord2f(1.0, 1.0);
  Vertex3f(x + width / 2, y + height / 2, z - length / 2);
  TexCoord2f(0.0, 1.0);
  Vertex3f(x + width / 2, y + height / 2, z + length / 2);
  TexCoord2f(0.0, 0.0);
  Vertex3f(x + width / 2, y - height / 2, z + length / 2);
  Normal3f(-1.0, 0.0, 0.0);
  TexCoord2f(0.0, 0.0);
  Vertex3f(x - width / 2, y - height / 2, z - length / 2);
  TexCoord2f(1.0, 0.0);
  Vertex3f(x - width / 2, y - height / 2, z + length / 2);
  TexCoord2f(1.0, 1.0);
  Vertex3f(x - width / 2, y + height / 2, z + length / 2);
  TexCoord2f(0.0, 1.0);
  Vertex3f(x - width / 2, y + height / 2, z - length / 2);
  End();
  SetTexture(0);
}

// DrawCubeTextureRec draws a cube with texture piece applied to all faces
function DrawCubeTextureRec(texture, source, position, width, height, length, color) {
  const x = position.X;
  const y = position.Y;
  const z = position.Z;
  const texWidth = texture.Width;
  const texHeight = texture.Height;
  SetTexture(texture.ID);
  Begin(Quads);
  Color4ub(color.R, color.G, color.B, color.A);
  Normal3f(0.0, 0.0, 1.0);
  TexCoord2f(source.X / texWidth, (source.Y + source.Height) / texHeight);
  Vertex3f(x - width / 2, y - height / 2, z + length / 2);
  TexCoord2f((source.X + source.Width) / texWidth, (source.Y + source.Height) / texHeight);
  Vertex3f(x + width / 2, y - height / 2, z + length / 2);
  TexCoord2f((source.X + source.Width) / texWidth, source.Y / texHeight);
  Vertex3f(x + width / 2, y + height / 2, z + length / 2);
  TexCoord2f(source.X / texWidth, source.Y / texHeight);
  Vertex3f(x - width / 2, y + height / 2, z + length / 2);
  Normal3f(0.0, 0.0, -1.0);
  TexCoord2f((source.X + source.Width) / texWidth, (source.Y + source.Height) / texHeight);
  Vertex3f(x - width / 2, y - height / 2, z - length / 2);
  TexCoord2f((source.X + source.Width) / texWidth, source.Y / texHeight);
  Vertex3f(x - width / 2, y + height / 2, z - length / 2);
  TexCoord2f(source.X / texWidth, source.Y / texHeight);
  Vertex3f(x + width / 2, y + height / 2, z - length / 2);
  TexCoord2f(source.X / texWidth, (source.Y + source.Height) / texHeight);
  Vertex3f(x + width / 2, y - height / 2, z - length / 2);
  Normal3f(0.0, 1.0, 0.0);
  TexCoord2f(source.X / texWidth, source.Y / texHeight);
  Vertex3f(x - width / 2, y + height / 2, z - length / 2);
  TexCoord2f(source.X / texWidth, (source.Y + source.Height) / texHeight);
  Vertex3f(x - width / 2, y + height / 2, z + length / 2);
  TexCoord2f((source.X + source.Width) / texWidth, (source.Y + source.Height) / texHeight);
  Vertex3f(x + width / 2, y + height / 2, z + length / 2);
  TexCoord2f((source.X + source.Width) / texWidth, source.Y / texHeight);
  Vertex3f(x + width / 2, y + height / 2, z - length / 2);
  Normal3f(0.0, -1.0, 0.0);
  TexCoord2f((source.X + source.Width) / texWidth, source.Y / texHeight);
  Vertex3f(x - width / 2, y - height / 2, z - length / 2);
  TexCoord2f(source.X / texWidth, source.Y / texHeight);
  Vertex3f(x + width / 2, y - height / 2, z - length / 2);
  TexCoord2f(source.X / texWidth, (source.Y + source.Height) / texHeight);
  Vertex3f(x + width / 2, y - height / 2, z + length / 2);
  TexCoord2f((source.X + source.Width) / texWidth, (source.Y + source.Height) / texHeight);
  Vertex3f(x - width / 2, y - height / 2, z + length / 2);
  Normal3f(1.0, 0.0, 0.0);
  TexCoord2f((source.X + source.Width) / texWidth, (source.Y + source.Height) / texHeight);
  Vertex3f(x + width / 2, y - height / 2, z - length / 2);
  TexCoord2f((source.X + source.Width) / texWidth, source.Y / texHeight);
  Vertex3f(x + width / 2, y + height / 2, z - length / 2);
  TexCoord2f(source.X / texWidth, source.Y / texHeight);
  Vertex3f(x + width / 2, y + height / 2, z + length / 2);
  TexCoord2f(source.X / texWidth, (source.Y + source.Height) / texHeight);
  Vertex3f(x + width / 2, y - height / 2, z + length / 2);
  Normal3f(-1.0, 0.0, 0.0);
  TexCoord2f(source.X / texWidth, (source.Y + source.Height) / texHeight);
  Vertex3f(x - width / 2, y - height / 2, z - length / 2);
  TexCoord2f((source.X + source.Width) / texWidth, (source.Y + source.Height) / texHeight);
  Vertex3f(x - width / 2, y - height / 2, z + length / 2);
  TexCoord2f((source.X + source.Width) / texWidth, source.Y / texHeight);
  Vertex3f(x - width / 2, y + height / 2, z + length / 2);
  TexCoord2f(source.X / texWidth, source.Y / texHeight);
  Vertex3f(x - width / 2, y + height / 2, z - length / 2);
  End();
  SetTexture(0);
}
main();
