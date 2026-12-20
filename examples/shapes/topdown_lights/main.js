// Port of the raylib-go example: shapes/topdown_lights/main.go.

const $copy = value => value === null || typeof value !== "object" ? value : Array.isArray(value) ? value.map($copy) : Object.fromEntries(Object.entries(value).map(([key, item]) => [key, $copy(item)]));
const $defer = (fn, ...args) => () => fn(...args);

// Custom Blend Mode Constants
const rlglSrcAlpha = 0x0302;
const rlglMin = 0x8007;
const rlglMax = 0x8008;
const maxBoxes = 20;
const maxShadows = maxBoxes * 3;
const maxLights = 16;
// Global lights state
const lights = Array.from({
  length: 16
}, () => ({
  Active: false,
  Dirty: false,
  Valid: false,
  Position: {
    X: 0,
    Y: 0
  },
  Mask: null,
  OuterRadius: 0,
  Bounds: {
    X: 0,
    Y: 0,
    Width: 0,
    Height: 0
  },
  Shadows: Array.from({
    length: 60
  }, () => ({
    Vertices: [{
      X: 0,
      Y: 0
    }, {
      X: 0,
      Y: 0
    }, {
      X: 0,
      Y: 0
    }, {
      X: 0,
      Y: 0
    }]
  })),
  ShadowCount: 0
}));
function main() {
  const $cleanup = [];
  try {
    // Initialization
    const screenWidth = 800;
    const screenHeight = 450;
    InitWindow(screenWidth, screenHeight, "raylib [shapes] example - top down lights");
    $cleanup.push($defer(CloseWindow));
    const boxes = setupBoxes();
    const img = GenImageChecked(64, 64, 32, 32, DarkBrown, DarkGray);
    const backgroundTexture = LoadTextureFromImage(img);
    UnloadImage(img);
    $cleanup.push($defer(UnloadTexture, backgroundTexture));
    const lightMask = LoadRenderTexture(GetScreenWidth() | 0, GetScreenHeight() | 0);
    $cleanup.push($defer(UnloadRenderTexture, lightMask));
    $cleanup.push(function () {
      for (let i = 0; i < maxLights; i++) {
        if (lights[i].Active) {
          UnloadRenderTexture(lights[i].Mask);
        }
      }
    });
    setupLight(0, 600, 400, 300);
    let nextLight = 1;
    let showLines = false;
    SetTargetFPS(60);
    while (!WindowShouldClose()) {
      if (IsMouseButtonDown(MouseButtonLeft)) {
        const mousePos = GetMousePosition();
        moveLight(0, mousePos.X, mousePos.Y);
      }
      if (IsMouseButtonPressed(MouseButtonRight) && nextLight < maxLights) {
        const mousePos = GetMousePosition();
        setupLight(nextLight, mousePos.X, mousePos.Y, 200);
        nextLight++;
      }
      if (IsKeyPressed(KeyF1)) {
        showLines = !showLines;
      }
      let dirtyLights = false;
      for (let i = 0; i < maxLights; i++) {
        if (updateLight(i, boxes)) {
          dirtyLights = true;
        }
      }
      if (dirtyLights) {
        BeginTextureMode(lightMask);
        ClearBackground(Black);
        SetBlendFactors(rlglSrcAlpha, rlglSrcAlpha, rlglMin);
        SetBlendMode(BlendCustom);
        const srcRec = NewRectangle(0, 0, GetScreenWidth(), -GetScreenHeight());
        for (let i = 0; i < maxLights; i++) {
          if (lights[i].Active) {
            DrawTextureRec(lights[i].Mask.Texture, srcRec, Vector2Zero(), White);
          }
        }
        DrawRenderBatchActive();
        SetBlendMode(BlendAlpha);
        EndTextureMode();
      }
      BeginDrawing();
      ClearBackground(Black);
      const bgRec = NewRectangle(0, 0, GetScreenWidth(), GetScreenHeight());
      DrawTextureRec(backgroundTexture, bgRec, Vector2Zero(), White);
      const maskSrcRec = NewRectangle(0, 0, GetScreenWidth(), -GetScreenHeight());
      let alpha = 1.0;
      if (showLines) {
        alpha = 0.75;
      }
      DrawTextureRec(lightMask.Texture, maskSrcRec, Vector2Zero(), ColorAlpha(White, alpha));
      for (let i = 0; i < maxLights; i++) {
        if (lights[i].Active) {
          let lightColor = $copy(White);
          if (i === 0) {
            lightColor = $copy(Yellow);
          }
          DrawCircle(lights[i].Position.X | 0, lights[i].Position.Y | 0, 10, lightColor);
        }
      }
      if (showLines) {
        for (let s = 0; s < lights[0].ShadowCount; s++) {
          DrawTriangleFan(lights[0].Shadows[s].Vertices.slice(), DarkPurple);
        }
        for (let b = 0; b < (boxes?.length ?? 0); b++) {
          if (CheckCollisionRecs(boxes[b], lights[0].Bounds)) {
            DrawRectangleRec(boxes[b], Purple);
          }
          DrawRectangleLines(boxes[b].X | 0, boxes[b].Y | 0, boxes[b].Width | 0, boxes[b].Height | 0, DarkBlue);
        }
        DrawText("(F1) Hide Shadow Volumes", 10, 50, 10, Green);
      } else {
        DrawText("(F1) Show Shadow Volumes", 10, 50, 10, Green);
      }
      DrawFPS(screenWidth - 80, 10);
      DrawText("Drag to move light #1", 10, 10, 10, DarkGreen);
      DrawText("Right click to add new light", 10, 30, 10, DarkGreen);
      EndDrawing();
    }
  } finally {
    while ($cleanup.length) $cleanup.pop()();
  }
}

// Move a light and mark it as dirty so that we update its mask next frame
function moveLight(slot, x, y) {
  lights[slot].Dirty = true;
  lights[slot].Position.X = x;
  lights[slot].Position.Y = y;
  lights[slot].Bounds.X = x - lights[slot].OuterRadius;
  lights[slot].Bounds.Y = y - lights[slot].OuterRadius;
}

// Compute a shadow volume for the edge
function computeShadowVolumeForEdge(slot, sp, ep) {
  if (lights[slot].ShadowCount >= maxShadows) {
    return;
  }
  const extension = lights[slot].OuterRadius * 2.0;
  const spVector = Vector2Normalize(Vector2Subtract(sp, lights[slot].Position));
  const spProjection = Vector2Add(sp, Vector2Scale(spVector, extension));
  const epVector = Vector2Normalize(Vector2Subtract(ep, lights[slot].Position));
  const epProjection = Vector2Add(ep, Vector2Scale(epVector, extension));
  const idx = lights[slot].ShadowCount;
  lights[slot].Shadows[idx].Vertices[0] = $copy(sp);
  lights[slot].Shadows[idx].Vertices[1] = $copy(ep);
  lights[slot].Shadows[idx].Vertices[2] = $copy(epProjection);
  lights[slot].Shadows[idx].Vertices[3] = $copy(spProjection);
  lights[slot].ShadowCount++;
}

// Setup a light
function setupLight(slot, x, y, radius) {
  lights[slot].Active = true;
  lights[slot].Valid = false;
  lights[slot].Mask = LoadRenderTexture(GetScreenWidth() | 0, GetScreenHeight() | 0);
  lights[slot].OuterRadius = radius;
  lights[slot].Bounds.Width = radius * 2.0;
  lights[slot].Bounds.Height = radius * 2.0;
  moveLight(slot, x, y);
  drawLightMask(slot);
}

// See if a light needs to update its mask
function updateLight(slot, boxes) {
  if (!lights[slot].Active || !lights[slot].Dirty) {
    return false;
  }
  lights[slot].Dirty = false;
  lights[slot].ShadowCount = 0;
  lights[slot].Valid = false;
  for (let i = 0; i < (boxes?.length ?? 0); i++) {
    if (CheckCollisionPointRec(lights[slot].Position, boxes[i])) {
      return false;
    }
    if (!CheckCollisionRecs(lights[slot].Bounds, boxes[i])) {
      continue;
    }
    let sp = NewVector2(boxes[i].X, boxes[i].Y);
    const ep = NewVector2(boxes[i].X + boxes[i].Width, boxes[i].Y);
    if (lights[slot].Position.Y > ep.Y) {
      computeShadowVolumeForEdge(slot, sp, ep);
    }
    sp = $copy(ep);
    ep.Y += boxes[i].Height;
    if (lights[slot].Position.X < ep.X) {
      computeShadowVolumeForEdge(slot, sp, ep);
    }
    sp = $copy(ep);
    ep.X -= boxes[i].Width;
    if (lights[slot].Position.Y < ep.Y) {
      computeShadowVolumeForEdge(slot, sp, ep);
    }
    sp = $copy(ep);
    ep.Y -= boxes[i].Height;
    if (lights[slot].Position.X > ep.X) {
      computeShadowVolumeForEdge(slot, sp, ep);
    }
    const idx = lights[slot].ShadowCount;
    lights[slot].Shadows[idx].Vertices[0] = NewVector2(boxes[i].X, boxes[i].Y);
    lights[slot].Shadows[idx].Vertices[1] = NewVector2(boxes[i].X, boxes[i].Y + boxes[i].Height);
    lights[slot].Shadows[idx].Vertices[2] = NewVector2(boxes[i].X + boxes[i].Width, boxes[i].Y + boxes[i].Height);
    lights[slot].Shadows[idx].Vertices[3] = NewVector2(boxes[i].X + boxes[i].Width, boxes[i].Y);
    lights[slot].ShadowCount++;
  }
  lights[slot].Valid = true;
  drawLightMask(slot);
  return true;
}

// Draw the light and shadows to the mask for a light
function drawLightMask(slot) {
  BeginTextureMode(lights[slot].Mask);
  ClearBackground(White);
  SetBlendFactors(rlglSrcAlpha, rlglSrcAlpha, rlglMin);
  SetBlendMode(BlendCustom);
  if (lights[slot].Valid) {
    DrawCircleGradient(lights[slot].Position, lights[slot].OuterRadius, ColorAlpha(White, 0), White);
  }
  DrawRenderBatchActive();
  SetBlendMode(BlendAlpha);
  SetBlendFactors(rlglSrcAlpha, rlglSrcAlpha, rlglMax);
  SetBlendMode(BlendCustom);
  for (let i = 0; i < lights[slot].ShadowCount; i++) {
    DrawTriangleFan(lights[slot].Shadows[i].Vertices.slice(), White);
  }
  DrawRenderBatchActive();
  SetBlendMode(BlendAlpha);
  EndTextureMode();
}

// Set up some boxes
function setupBoxes() {
  const boxes = Array.from({
    length: maxBoxes
  }, () => ({
    X: 0,
    Y: 0,
    Width: 0,
    Height: 0
  }));
  boxes[0] = NewRectangle(150, 80, 40, 40);
  boxes[1] = NewRectangle(1200, 700, 40, 40);
  boxes[2] = NewRectangle(200, 600, 40, 40);
  boxes[3] = NewRectangle(1000, 50, 40, 40);
  boxes[4] = NewRectangle(500, 350, 40, 40);
  for (let i = 5; i < maxBoxes; i++) {
    boxes[i] = NewRectangle(GetRandomValue(0, GetScreenWidth() | 0), GetRandomValue(0, GetScreenHeight() | 0), GetRandomValue(10, 100), GetRandomValue(10, 100));
  }
  return boxes;
}
main();
