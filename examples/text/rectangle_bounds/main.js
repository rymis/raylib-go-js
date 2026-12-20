// Port of the raylib-go example: text/rectangle_bounds/main.go.

const $copy = value => value === null || typeof value !== "object" ? value : Array.isArray(value) ? value.map($copy) : Object.fromEntries(Object.entries(value).map(([key, item]) => [key, $copy(item)]));

/*******************************************************************************************
*
*   raylib [text] example - Rectangle bounds
*
*   Example originally created with raylib 2.5, last time updated with raylib 4.0
*
*   Example contributed by Vlad Adrian (@demizdor) and reviewed by Ramon Santamaria (@raysan5)
*
*   Example licensed under an unmodified zlib/libpng license, which is an OSI-certified,
*   BSD-like license that allows static linking with closed source software
*
*   Copyright (c) 2018-2024 Vlad Adrian (@demizdor) and Ramon Santamaria (@raysan5)
*
********************************************************************************************/
const screenWidth = 800;
const screenHeight = 450;
const MeasureState = 0;
const DrawState = 1;
function main() {
  InitWindow(screenWidth, screenHeight, "raylib [text] example - draw text inside a rectangle");
  const text = "Text cannot escape\tthis container\t...word wrap also works when active so here's a long text for testing.\n\t\t\nLorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Nec ullamcorper sit amet risus nullam eget felis eget.";
  let [resizing, wordWrap] = [false, true];
  const container = {
    X: 25.0,
    Y: 25.0,
    Width: screenWidth - 50.0,
    Height: screenHeight - 250.0
  };
  const resizer = {
    X: container.X + container.Width - 17,
    Y: container.Y + container.Height - 17,
    Width: 14,
    Height: 14
  };
  const minWidth = 60.0;
  const minHeight = 60.0;
  const maxWidth = screenWidth - 50.0;
  const maxHeight = screenHeight - 160.0;
  let lastMouse = {
    X: 0,
    Y: 0
  };
  let borderColor = $copy(Maroon);
  const font = GetFontDefault();
  SetTargetFPS(60);
  while (!WindowShouldClose()) {
    if (IsKeyPressed(KeySpace)) {
      wordWrap = !wordWrap;
    }
    const mouse = GetMousePosition();
    if (CheckCollisionPointRec(mouse, container)) {
      borderColor = Fade(Maroon, 0.4);
    } else if (!resizing) {
      borderColor = $copy(Maroon);
    }
    if (resizing) {
      if (IsMouseButtonReleased(MouseButtonLeft)) {
        resizing = false;
      }
      const width = container.Width + (mouse.X - lastMouse.X);
      const height = container.Height + (mouse.Y - lastMouse.Y);
      container.Width = Clamp(width, minWidth, maxWidth);
      container.Height = Clamp(height, minHeight, maxHeight);
    } else {
      if (IsMouseButtonDown(MouseButtonLeft) && CheckCollisionPointRec(mouse, resizer)) {
        resizing = true;
      }
    }
    resizer.X = container.X + container.Width - 17;
    resizer.Y = container.Y + container.Height - 17;
    lastMouse = $copy(mouse);
    BeginDrawing();
    ClearBackground(RayWhite);
    DrawRectangleLinesEx(container, 3, borderColor);
    DrawTextBoxed(font, text, {
      X: container.X + 4,
      Y: container.Y + 4,
      Width: container.Width - 4,
      Height: container.Height - 4
    }, 20.0, 2.0, wordWrap, Gray);
    DrawRectangleRec(resizer, borderColor);
    DrawRectangle(0, screenHeight - 54, screenWidth, 54, Gray);
    DrawRectangleRec({
      X: 382.0,
      Y: screenHeight - 34.0,
      Width: 12.0,
      Height: 12.0
    }, Maroon);
    DrawText("Word Wrap: ", 313, screenHeight - 115, 20, Black);
    if (wordWrap) {
      DrawText("ON", 447, screenHeight - 115, 20, Red);
    } else {
      DrawText("OFF", 447, screenHeight - 115, 20, Black);
    }
    DrawText("Press [SPACE] to toggle word wrap", 218, screenHeight - 86, 20, Gray);
    DrawText("Click hold & drag the    to resize the container", 155, screenHeight - 38, 20, RayWhite);
    EndDrawing();
  }
  CloseWindow();
}

// Cache scalar metrics instead of touching the font's native glyph arrays.
const glyphMetrics = new WeakMap();
function metricsFor(font, codepoint) {
  let cache = glyphMetrics.get(font);
  if (!cache) glyphMetrics.set(font, cache = new Map());
  if (!cache.has(codepoint)) {
    const glyph = GetGlyphInfo(font, codepoint);
    const rect = GetGlyphAtlasRec(font, codepoint);
    cache.set(codepoint, {
      advance: glyph.AdvanceX || rect.Width,
      glyph,
      rect
    });
  }
  return cache.get(codepoint);
}

// DrawTextBoxed draws text using font inside rectangle limits
function DrawTextBoxed(font, text, rec, fontSize, spacing, wordWrap, tint) {
  DrawTextBoxedSelectable(font, text, rec, fontSize, spacing, wordWrap, tint, 0, 0, White, White);
}

// DrawTextBoxedSelectable draws text using font inside rectangle limits with support for text selection
function DrawTextBoxedSelectable(font, text, rec, fontSize, spacing, wordWrap, tint, selectStart, selectLength, selectTint, selectBackTint) {
  const length = (text?.length ?? 0) | 0;
  // TextOffsetY : Offset between lines (on line break '\n')
  // TextOffsetX : Offset X to next character to draw
  let textOffsetY = 0;
  let textOffsetX = 0;
  const scaleFactor = fontSize / font.BaseSize;
  let state = DrawState;
  if (wordWrap) {
    state = MeasureState;
  }
  // StartLine : Index where to begin drawing (where a line begins)
  // EndLine : Index where to stop drawing (where a line ends)
  // LastK : Holds last value of the character position
  let startLine = -1;
  let endLine = -1;
  let lastk = -1;
  for (let [i, k] = [0, 0]; i < length; [i, k] = [i + 1, k + 1]) {
    const codepoint = text.codePointAt(i);
    const codepointByteCount = codepoint > 0xffff ? 2 : 1;
    i += codepointByteCount - 1;
    let glyphWidth = 0;
    if (codepoint !== 10) {
      glyphWidth = metricsFor(font, codepoint).advance * scaleFactor;
      if (i + 1 < length) {
        glyphWidth = glyphWidth + spacing;
      }
    }
    if (state === MeasureState) {
      if (codepoint === 32 || codepoint === 9 || codepoint === 10) {
        endLine = i;
      }
      if (textOffsetX + glyphWidth > rec.Width) {
        if (endLine < 1) {
          endLine = i;
        }
        if (i === endLine) {
          endLine -= codepointByteCount;
        }
        if (startLine + codepointByteCount === endLine) {
          endLine = i - codepointByteCount;
        }
        state = 1 - state;
      } else if (i + 1 === length) {
        endLine = i;
        state = 1 - state;
      } else if (codepoint === 10) {
        state = 1 - state;
      }
      if (state === DrawState) {
        textOffsetX = 0;
        i = startLine;
        glyphWidth = 0;
        const tmp = lastk;
        lastk = k - 1;
        k = tmp;
      }
    } else {
      if (codepoint === 10) {
        if (!wordWrap) {
          textOffsetY += (font.BaseSize + Math.trunc(font.BaseSize / 2)) * scaleFactor;
          textOffsetX = 0;
        }
      } else {
        if (!wordWrap && textOffsetX + glyphWidth > rec.Width) {
          textOffsetY += (font.BaseSize + Math.trunc(font.BaseSize / 2)) * scaleFactor;
          textOffsetX = 0;
        }
        if (textOffsetY + font.BaseSize * scaleFactor > rec.Height) {
          break;
        }
        let isGlyphSelected = false;
        if (selectStart >= 0 && k >= selectStart && k < selectStart + selectLength) {
          DrawRectangleRec({
            X: rec.X + textOffsetX - 1,
            Y: rec.Y + textOffsetY,
            Width: glyphWidth,
            Height: font.BaseSize * scaleFactor
          }, selectBackTint);
          isGlyphSelected = true;
        }
        if (codepoint !== 32 && codepoint !== 9) {
          let col = $copy(tint);
          if (isGlyphSelected) {
            col = $copy(selectTint);
          }
          const pos = {
            X: rec.X + textOffsetX,
            Y: rec.Y + textOffsetY
          };
          DrawTextEx(font, String.fromCodePoint(codepoint), pos, fontSize, 0, col);
        }
      }
      if (wordWrap && i === endLine) {
        textOffsetY += (font.BaseSize + Math.trunc(font.BaseSize / 2)) * scaleFactor;
        textOffsetX = 0;
        startLine = endLine;
        endLine = -1;
        glyphWidth = 0;
        selectStart += lastk - k;
        k = lastk;
        state = 1 - state;
      }
    }
    if (textOffsetX !== 0 || codepoint !== 32) {
      textOffsetX += glyphWidth;
    }
  }
}
main();
