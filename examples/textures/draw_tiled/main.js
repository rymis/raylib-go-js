// Port of the raylib-go example: textures/draw_tiled/main.go.

const $exampleDir = process.argv.at(-1).replace(/[^/\\]*$/, "");
const $asset = path => !path || /^(?:[A-Za-z]:|[/\\])/.test(path) ? path : $exampleDir + path;
const $copy = value => value === null || typeof value !== "object" ? value : Array.isArray(value) ? value.map($copy) : Object.fromEntries(Object.entries(value).map(([key, item]) => [key, $copy(item)]));
/*******************************************************************************************
 *
 *   raylib [textures] example - Draw part of the texture tiled
 *
 *   Example originally created with raylib 3.0, last time updated with raylib 4.2
 *
 *   Example contributed by Vlad Adrian (@demizdor) and reviewed by Ramon Santamaria (@raysan5)
 *
 *   Example licensed under an unmodified zlib/libpng license, which is an OSI-certified,
 *   BSD-like license that allows static linking with closed source software
 *
 *   Copyright (c) 2020-2024 Vlad Adrian (@demizdor) and Ramon Santamaria (@raysan5)
 *
 ********************************************************************************************/
const screenWidth = 800;
const screenHeight = 450;
const optWidth = 220;
const marginSize = 8;
const colorSize = 16;
function main() {
  SetConfigFlags(FlagWindowResizable);
  InitWindow(screenWidth, screenHeight, "raylib [textures] example - Draw part of a texture tiled");
  const texPattern = LoadTexture($asset("patterns.png"));
  SetTextureFilter(texPattern, FilterTrilinear);
  const recPattern = [{
    X: 3,
    Y: 3,
    Width: 66,
    Height: 66
  }, {
    X: 75,
    Y: 3,
    Width: 100,
    Height: 100
  }, {
    X: 3,
    Y: 75,
    Width: 66,
    Height: 66
  }, {
    X: 7,
    Y: 156,
    Width: 50,
    Height: 50
  }, {
    X: 85,
    Y: 106,
    Width: 90,
    Height: 45
  }, {
    X: 75,
    Y: 154,
    Width: 100,
    Height: 60
  }];
  const colors = [$copy(Black), $copy(Maroon), $copy(Orange), $copy(Blue), $copy(Purple), $copy(Beige), $copy(Lime), $copy(Red), $copy(DarkGray), $copy(SkyBlue)];
  const maxColors = colors?.length ?? 0;
  const colorRec = Array.from({
    length: maxColors
  }, () => ({
    X: 0,
    Y: 0,
    Width: 0,
    Height: 0
  }));
  // Calculate rectangle for each color
  let x = 0;
  let y = 0;
  for (let i = 0; i < maxColors; i++) {
    colorRec[i].X = 2.0 + marginSize + x;
    colorRec[i].Y = 22.0 + 256.0 + marginSize + y;
    colorRec[i].Width = colorSize * 2.0;
    colorRec[i].Height = colorSize;
    if (i === Math.trunc(maxColors / 2) - 1) {
      x = 0;
      y += colorSize + marginSize;
    } else {
      x += colorSize * 2 + marginSize;
    }
  }
  let activePattern = 0;
  let activeCol = 0;
  let scale = 1.0;
  let rotation = 0.0;
  SetTargetFPS(60);
  while (!WindowShouldClose()) {
    if (IsMouseButtonPressed(MouseButtonLeft)) {
      const mouse = GetMousePosition();
      for (let i = 0; i < (recPattern?.length ?? 0); i++) {
        const r = {
          X: 2 + marginSize + recPattern[i].X,
          Y: 40 + marginSize + recPattern[i].Y,
          Width: recPattern[i].Width,
          Height: recPattern[i].Height
        };
        if (CheckCollisionPointRec(mouse, r)) {
          activePattern = i;
          break;
        }
      }
      for (let i = 0; i < maxColors; i++) {
        if (CheckCollisionPointRec(mouse, colorRec[i])) {
          activeCol = i;
          break;
        }
      }
    }
    if (IsKeyPressed(KeyUp)) {
      scale += 0.25;
    }
    if (IsKeyPressed(KeyDown)) {
      scale -= 0.25;
    }
    scale = clamp(scale, 0.25, 10);
    if (IsKeyPressed(KeyLeft)) {
      rotation -= 25.0;
    }
    if (IsKeyPressed(KeyRight)) {
      rotation += 25.0;
    }
    if (IsKeyPressed(KeySpace)) {
      rotation = 0.0;
      scale = 1.0;
    }
    BeginDrawing();
    ClearBackground(RayWhite);
    const src = {
      X: optWidth + marginSize,
      Y: marginSize,
      Width: GetScreenWidth() - optWidth - 2.0 * marginSize,
      Height: GetScreenHeight() - 2.0 * marginSize
    };
    DrawTextureTiled(texPattern, recPattern[activePattern], src, {
      X: 0,
      Y: 0
    }, rotation, scale, colors[activeCol]);
    DrawRectangle(marginSize, marginSize, optWidth - marginSize, (GetScreenHeight() | 0) - 2 * marginSize, ColorAlpha(LightGray, 0.5));
    DrawText("Select Pattern", 2 + marginSize, 30 + marginSize, 10, Black);
    DrawTexture(texPattern, 2 + marginSize, 40 + marginSize, Black);
    DrawRectangle(2 + marginSize + recPattern[activePattern].X | 0, 40 + marginSize + recPattern[activePattern].Y | 0, recPattern[activePattern].Width | 0, recPattern[activePattern].Height | 0, ColorAlpha(DarkBlue, 0.3));
    DrawText("Select Color", 2 + marginSize, 10 + 256 + marginSize, 10, Black);
    for (let i = 0; i < maxColors; i++) {
      DrawRectangleRec(colorRec[i], colors[i]);
      if (activeCol === i) {
        DrawRectangleLinesEx(colorRec[i], 3, ColorAlpha(White, 0.5));
      }
    }
    DrawText("Scale (UP/DOWN to change)", 2 + marginSize, 80 + 256 + marginSize, 10, Black);
    DrawText(`${Number(scale).toFixed(2)}x`, 2 + marginSize, 92 + 256 + marginSize, 20, Black);
    DrawText("Rotation (LEFT/RIGHT to change)", 2 + marginSize, 122 + 256 + marginSize, 10, Black);
    DrawText(`${Number(rotation).toFixed(0)} degrees`, 2 + marginSize, 134 + 256 + marginSize, 20, Black);
    DrawText("Press [SPACE] to reset", 2 + marginSize, 164 + 256 + marginSize, 10, DarkBlue);
    DrawText(`${Math.trunc(GetFPS())} FPS`, 2 + marginSize, 2 + marginSize, 20, Black);
    EndDrawing();
  }
  UnloadTexture(texPattern);
  CloseWindow();
}

// DrawTextureTiled draws a part of a texture (defined by a rectangle) with rotation and scale tiled into dest.
function DrawTextureTiled(texture, source, dest, origin, rotation, scale, tint) {
  if (texture.ID <= 0 || scale <= 0.0) {
    return;
  }
  if (source.Width === 0 || source.Height === 0) {
    return;
  }
  const tileWidth = source.Width * scale;
  const tileHeight = source.Height * scale;
  if (dest.Width < tileWidth && dest.Height < tileHeight) {
    const src = {
      X: source.X,
      Y: source.Y,
      Width: dest.Width / tileWidth * source.Width,
      Height: dest.Height / tileHeight * source.Height
    };
    const dst = {
      X: dest.X,
      Y: dest.Y,
      Width: dest.Width,
      Height: dest.Height
    };
    DrawTexturePro(texture, src, dst, origin, rotation, tint);
  } else if (dest.Width <= tileWidth) {
    // Tiled vertically (one column)
    let dy = 0;
    for (; dy + tileHeight < dest.Height; dy += tileHeight) {
      const src = {
        X: source.X,
        Y: source.Y,
        Width: dest.Width / tileWidth * source.Width,
        Height: source.Height
      };
      const dst = {
        X: dest.X,
        Y: dest.Y + dy,
        Width: dest.Width,
        Height: tileHeight
      };
      DrawTexturePro(texture, src, dst, origin, rotation, tint);
    }
    if (dy < dest.Height) {
      const src = {
        X: source.X,
        Y: source.Y,
        Width: dest.Width / tileWidth * source.Width,
        Height: (dest.Height - dy) / tileHeight * source.Height
      };
      const dst = {
        X: dest.X,
        Y: dest.Y + dy,
        Width: dest.Width,
        Height: dest.Height - dy
      };
      DrawTexturePro(texture, src, dst, origin, rotation, tint);
    }
  } else if (dest.Height <= tileHeight) {
    // Tiled horizontally (one row)
    let dx = 0;
    for (; dx + tileWidth < dest.Width; dx += tileWidth) {
      const src = {
        X: source.X,
        Y: source.Y,
        Width: source.Width,
        Height: dest.Height / tileHeight * source.Height
      };
      const dst = {
        X: dest.X + dx,
        Y: dest.Y,
        Width: tileWidth,
        Height: dest.Height
      };
      DrawTexturePro(texture, src, dst, origin, rotation, tint);
    }
    if (dx < dest.Width) {
      const src = {
        X: source.X,
        Y: source.Y,
        Width: (dest.Width - dx) / tileWidth * source.Width,
        Height: dest.Height / tileHeight * source.Height
      };
      const dst = {
        X: dest.X + dx,
        Y: dest.Y,
        Width: dest.Width - dx,
        Height: dest.Height
      };
      DrawTexturePro(texture, src, dst, origin, rotation, tint);
    }
  } else {
    // Tiled both horizontally and vertically (rows and columns)
    let dx = 0;
    for (; dx + tileWidth < dest.Width; dx += tileWidth) {
      let dy = 0;
      for (; dy + tileHeight < dest.Height; dy += tileHeight) {
        const dst = {
          X: dest.X + dx,
          Y: dest.Y + dy,
          Width: tileWidth,
          Height: tileHeight
        };
        DrawTexturePro(texture, source, dst, origin, rotation, tint);
      }
      if (dy < dest.Height) {
        const src = {
          X: source.X,
          Y: source.Y,
          Width: source.Width,
          Height: (dest.Height - dy) / tileHeight * source.Height
        };
        const dst = {
          X: dest.X + dx,
          Y: dest.Y + dy,
          Width: tileWidth,
          Height: dest.Height - dy
        };
        DrawTexturePro(texture, src, dst, origin, rotation, tint);
      }
    }
    if (dx < dest.Width) {
      let dy = 0;
      for (; dy + tileHeight < dest.Height; dy += tileHeight) {
        const src = {
          X: source.X,
          Y: source.Y,
          Width: (dest.Width - dx) / tileWidth * source.Width,
          Height: source.Height
        };
        const dst = {
          X: dest.X + dx,
          Y: dest.Y + dy,
          Width: dest.Width - dx,
          Height: tileHeight
        };
        DrawTexturePro(texture, src, dst, origin, rotation, tint);
      }
      if (dy < dest.Height) {
        const src = {
          X: source.X,
          Y: source.Y,
          Width: (dest.Width - dx) / tileWidth * source.Width,
          Height: (dest.Height - dy) / tileHeight * source.Height
        };
        const dst = {
          X: dest.X + dx,
          Y: dest.Y + dy,
          Width: dest.Width - dx,
          Height: dest.Height - dy
        };
        DrawTexturePro(texture, src, dst, origin, rotation, tint);
      }
    }
  }
}
function clamp(value, minValue, maxValue) {
  return Math.min(maxValue, Math.max(value, minValue));
}
main();
