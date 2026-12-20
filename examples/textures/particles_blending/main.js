// Port of the raylib-go example: textures/particles_blending/main.go.

const $exampleDir = process.argv.at(-1).replace(/[^/\\]*$/, "");
const $asset = path => !path || /^(?:[A-Za-z]:|[/\\])/.test(path) ? path : $exampleDir + path;
const $copy = value => value === null || typeof value !== "object" ? value : Array.isArray(value) ? value.map($copy) : Object.fromEntries(Object.entries(value).map(([key, item]) => [key, $copy(item)]));
const maxParticles = 200;
function main() {
  const screenWidth = 800;
  const screenHeight = 450;
  InitWindow(screenWidth, screenHeight, "raylib [textures] example - particles blending");
  const mouseTail = Array.from({
    length: maxParticles
  }, () => ({
    Position: {
      X: 0,
      Y: 0
    },
    Color: {
      R: 0,
      G: 0,
      B: 0,
      A: 0
    },
    Alpha: 0,
    Size: 0,
    Rotation: 0,
    Active: false
  }));
  for (let i = 0; i < maxParticles; i++) {
    mouseTail[i].Position = NewVector2(0, 0);
    mouseTail[i].Color = NewColor(GetRandomValue(0, 255) & 255, GetRandomValue(0, 255) & 255, GetRandomValue(0, 255) & 255, 255);
    mouseTail[i].Alpha = 1.0;
    mouseTail[i].Size = GetRandomValue(1, 30) / 20.0;
    mouseTail[i].Rotation = GetRandomValue(0, 360);
    mouseTail[i].Active = false;
  }
  const gravity = 3.0;
  const smoke = LoadTexture($asset("smoke.png"));
  let blending = BlendAlpha;
  SetTargetFPS(60);
  while (!WindowShouldClose()) {
    for (let i = 0; i < maxParticles; i++) {
      if (!mouseTail[i].Active) {
        mouseTail[i].Active = true;
        mouseTail[i].Alpha = 1.0;
        mouseTail[i].Position = GetMousePosition();
        i = maxParticles;
      }
    }
    for (let i = 0; i < maxParticles; i++) {
      if (mouseTail[i].Active) {
        mouseTail[i].Position.Y += gravity;
        mouseTail[i].Alpha -= 0.01;
        if (mouseTail[i].Alpha <= 0.0) {
          mouseTail[i].Active = false;
        }
        mouseTail[i].Rotation += 5.0;
      }
    }
    if (IsKeyPressed(KeySpace)) {
      if (blending === BlendAlpha) {
        blending = BlendAdditive;
      } else {
        blending = BlendAlpha;
      }
    }
    BeginDrawing();
    ClearBackground(DarkGray);
    BeginBlendMode(blending);
    for (let i = 0; i < maxParticles; i++) {
      if (mouseTail[i].Active) {
        DrawTexturePro(smoke, NewRectangle(0, 0, smoke.Width, smoke.Height), NewRectangle(mouseTail[i].Position.X, mouseTail[i].Position.Y, smoke.Width * mouseTail[i].Size, smoke.Height * mouseTail[i].Size), NewVector2(smoke.Width * mouseTail[i].Size / 2, smoke.Height * mouseTail[i].Size / 2), mouseTail[i].Rotation, Fade(mouseTail[i].Color, mouseTail[i].Alpha));
      }
    }
    EndBlendMode();
    DrawText("PRESS SPACE to CHANGE BLENDING MODE", 180, 20, 20, Black);
    if (blending === BlendAlpha) {
      DrawText("ALPHA BLENDING", 290, screenHeight - 40, 20, Black);
    } else {
      DrawText("ADDITIVE BLENDING", 280, screenHeight - 40, 20, RayWhite);
    }
    EndDrawing();
  }
  UnloadTexture(smoke);
  CloseWindow();
}
main();
