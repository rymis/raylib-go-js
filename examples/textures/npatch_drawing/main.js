// Port of the raylib-go example: textures/npatch_drawing/main.go.

const $exampleDir = process.argv.at(-1).replace(/[^/\\]*$/, "");
const $asset = path => !path || /^(?:[A-Za-z]:|[/\\])/.test(path) ? path : $exampleDir + path;

/*******************************************************************************************
*
*   raylib [textures] example - N-patch drawing
*
*   NOTE: Images are loaded in CPU memory (RAM); textures are loaded in GPU memory (VRAM)
*
*   Example originally created with raylib 2.0, last time updated with raylib 2.5
*
*   Example contributed by Jorge A. Gomes (@overdev) and reviewed by Ramon Santamaria (@raysan5)
*
*   Example licensed under an unmodified zlib/libpng license, which is an OSI-certified,
*   BSD-like license that allows static linking with closed source software
*
*   Copyright (c) 2018-2024 Jorge A. Gomes (@overdev) and Ramon Santamaria (@raysan5)
*
********************************************************************************************/
const screenWidth = 800;
const screenHeight = 450;
function main() {
  InitWindow(screenWidth, screenHeight, "raylib [textures] example - N-patch drawing");
  const nPatchTexture = LoadTexture($asset("ninepatch_button.png"));
  let mousePosition = {
    X: 0,
    Y: 0
  };
  const origin = {
    X: 0,
    Y: 0
  };
  const dstRec1 = {
    X: 480.0,
    Y: 160.0,
    Width: 32.0,
    Height: 32.0
  };
  const dstRec2 = {
    X: 160.0,
    Y: 160.0,
    Width: 32.0,
    Height: 32.0
  };
  const dstRecH = {
    X: 160.0,
    Y: 93.0,
    Width: 32.0,
    Height: 32.0
  };
  const dstRecV = {
    X: 92.0,
    Y: 160.0,
    Width: 32.0,
    Height: 32.0
  };
  const ninePatchInfo1 = {
    Source: {
      X: 0,
      Y: 0,
      Width: 64.0,
      Height: 64.0
    },
    Left: 12,
    Top: 40,
    Right: 12,
    Bottom: 12,
    Layout: NPatchNinePatch
  };
  const ninePatchInfo2 = {
    Source: {
      X: 0,
      Y: 128.0,
      Width: 64.0,
      Height: 64.0
    },
    Left: 16,
    Top: 16,
    Right: 16,
    Bottom: 16,
    Layout: NPatchNinePatch
  };
  const h3PatchInfo = {
    Source: {
      X: 0,
      Y: 64.0,
      Width: 64.0,
      Height: 64.0
    },
    Left: 8,
    Top: 8,
    Right: 8,
    Bottom: 8,
    Layout: NPatchThreePatchHorizontal
  };
  const v3PatchInfo = {
    Source: {
      X: 0,
      Y: 192.0,
      Width: 64.0,
      Height: 64.0
    },
    Left: 6,
    Top: 6,
    Right: 6,
    Bottom: 6,
    Layout: NPatchThreePatchVertical
  };
  SetTargetFPS(60);
  while (!WindowShouldClose()) {
    mousePosition = GetMousePosition();
    dstRec1.Width = mousePosition.X - dstRec1.X;
    dstRec1.Height = mousePosition.Y - dstRec1.Y;
    dstRec2.Width = mousePosition.X - dstRec2.X;
    dstRec2.Height = mousePosition.Y - dstRec2.Y;
    dstRecH.Width = mousePosition.X - dstRecH.X;
    dstRecV.Height = mousePosition.Y - dstRecV.Y;
    dstRec1.Width = clamp(dstRec1.Width, 1, 300);
    dstRec1.Height = clamp(dstRec1.Height, 1, screenHeight);
    dstRec2.Width = clamp(dstRec2.Width, 1, 300);
    dstRec2.Height = clamp(dstRec2.Height, 1, screenHeight);
    dstRecH.Width = clamp(dstRecH.Width, 1, screenWidth);
    dstRecV.Height = clamp(dstRecV.Height, 1, screenHeight);
    BeginDrawing();
    ClearBackground(RayWhite);
    DrawTextureNPatch(nPatchTexture, ninePatchInfo2, dstRec2, origin, 0.0, White);
    DrawTextureNPatch(nPatchTexture, ninePatchInfo1, dstRec1, origin, 0.0, White);
    DrawTextureNPatch(nPatchTexture, h3PatchInfo, dstRecH, origin, 0.0, White);
    DrawTextureNPatch(nPatchTexture, v3PatchInfo, dstRecV, origin, 0.0, White);
    DrawRectangleLines(5, 88, 74, 266, Blue);
    DrawTexture(nPatchTexture, 10, 93, White);
    DrawText("TEXTURE", 15, 360, 10, DarkGray);
    DrawText("Move the mouse to stretch or shrink the n-patches", 10, 20, 20, DarkGray);
    EndDrawing();
  }
  UnloadTexture(nPatchTexture);
  CloseWindow();
}
function clamp(value, min, max) {
  if (value < min) {
    return min;
  }
  if (value > max) {
    return max;
  }
  return value;
}
main();
