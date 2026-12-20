// Port of the raylib-go example: shaders/spotlight_rendering/main.go.

const $exampleDir = process.argv.at(-1).replace(/[^/\\]*$/, "");
const $asset = path => !path || /^(?:[A-Za-z]:|[/\\])/.test(path) ? path : $exampleDir + path;
const maxSpots = 3;
const maxStars = 400;
const screenWidth = 800;
const screenHeight = 450;
function main() {
  InitWindow(screenWidth, screenHeight, "raylib [shaders] example - spotlight rendering");
  HideCursor();
  const texRay = LoadTexture($asset("raysan.png"));
  const stars = Array.from({
    length: 400
  }, () => ({
    Position: {
      X: 0,
      Y: 0
    },
    Speed: {
      X: 0,
      Y: 0
    }
  }));
  for (let n = 0; n < maxStars; n++) {
    resetStar(stars[n]);
  }
  for (let m = 0; m < Math.trunc(screenWidth / 2); m++) {
    for (let n = 0; n < maxStars; n++) {
      updateStar(stars[n]);
    }
  }
  let frameCounter = 0;
  const shdrSpot = LoadShader("", $asset("spotlight.fs"));
  // Get the locations of spots in the shader
  const spots = [{
    Position: {
      X: 0,
      Y: 0
    },
    Speed: {
      X: 0,
      Y: 0
    },
    Inner: 0,
    Radius: 0,
    PositionLoc: 0,
    InnerLoc: 0,
    RadiusLoc: 0
  }, {
    Position: {
      X: 0,
      Y: 0
    },
    Speed: {
      X: 0,
      Y: 0
    },
    Inner: 0,
    Radius: 0,
    PositionLoc: 0,
    InnerLoc: 0,
    RadiusLoc: 0
  }, {
    Position: {
      X: 0,
      Y: 0
    },
    Speed: {
      X: 0,
      Y: 0
    },
    Inner: 0,
    Radius: 0,
    PositionLoc: 0,
    InnerLoc: 0,
    RadiusLoc: 0
  }];
  for (let i = 0; i < maxSpots; i++) {
    const posName = `spots[${Math.trunc(i)}].pos`;
    const innerName = `spots[${Math.trunc(i)}].inner`;
    const radiusName = `spots[${Math.trunc(i)}].radius`;
    spots[i].PositionLoc = GetShaderLocation(shdrSpot, posName);
    spots[i].InnerLoc = GetShaderLocation(shdrSpot, innerName);
    spots[i].RadiusLoc = GetShaderLocation(shdrSpot, radiusName);
  }
  const wLoc = GetShaderLocation(shdrSpot, "screenWidth");
  const sw = GetScreenWidth();
  SetShaderValue(shdrSpot, wLoc, [sw], ShaderUniformFloat);
  for (let i = 0; i < maxSpots; i++) {
    spots[i].Position.X = GetRandomValue(64, screenWidth - 64);
    spots[i].Position.Y = GetRandomValue(64, screenHeight - 64);
    spots[i].Speed = NewVector2(0, 0);
    while (Math.abs(spots[i].Speed.X) + Math.abs(spots[i].Speed.Y) < 2) {
      spots[i].Speed.X = GetRandomValue(-400, 40) / 25.0;
      spots[i].Speed.Y = GetRandomValue(-400, 40) / 25.0;
    }
    spots[i].Inner = 28.0 * (i + 1);
    spots[i].Radius = 48.0 * (i + 1);
    SetShaderValue(shdrSpot, spots[i].PositionLoc, [spots[i].Position.X, spots[i].Position.Y], ShaderUniformVec2);
    SetShaderValue(shdrSpot, spots[i].InnerLoc, [spots[i].Inner], ShaderUniformFloat);
    SetShaderValue(shdrSpot, spots[i].RadiusLoc, [spots[i].Radius], ShaderUniformFloat);
  }
  SetTargetFPS(60);
  while (!WindowShouldClose()) {
    frameCounter++;
    for (let n = 0; n < maxStars; n++) {
      updateStar(stars[n]);
    }
    for (let i = 0; i < maxSpots; i++) {
      if (i === 0) {
        const mp = GetMousePosition();
        spots[i].Position.X = mp.X;
        spots[i].Position.Y = screenHeight - mp.Y;
      } else {
        spots[i].Position.X += spots[i].Speed.X;
        spots[i].Position.Y += spots[i].Speed.Y;
        if (spots[i].Position.X < 64) {
          spots[i].Speed.X = -spots[i].Speed.X;
        }
        if (spots[i].Position.X > screenWidth - 64) {
          spots[i].Speed.X = -spots[i].Speed.X;
        }
        if (spots[i].Position.Y < 64) {
          spots[i].Speed.Y = -spots[i].Speed.Y;
        }
        if (spots[i].Position.Y > screenHeight - 64) {
          spots[i].Speed.Y = -spots[i].Speed.Y;
        }
      }
      SetShaderValue(shdrSpot, spots[i].PositionLoc, [spots[i].Position.X, spots[i].Position.Y], ShaderUniformVec2);
    }
    BeginDrawing();
    ClearBackground(DarkBlue);
    for (let n = 0; n < maxStars; n++) {
      DrawRectangle(stars[n].Position.X | 0, stars[n].Position.Y | 0, 2, 2, White);
    }
    for (let i = 0; i < 16; i++) {
      const posX = screenWidth / 2.0 + Math.cos((frameCounter + i * 8) / 51.45) * (screenWidth / 2.2) - 32 | 0;
      const posY = screenHeight / 2.0 + Math.sin((frameCounter + i * 8) / 17.87) * (screenHeight / 4.2) | 0;
      DrawTexture(texRay, posX, posY, White);
    }
    BeginShaderMode(shdrSpot);
    DrawRectangle(0, 0, screenWidth, screenHeight, White);
    EndShaderMode();
    DrawFPS(10, 10);
    DrawText("Move the mouse!", 10, 30, 20, Green);
    DrawText("Pitch Black", screenWidth * 0.2 | 0, Math.trunc(screenHeight / 2), 20, Green);
    DrawText("Dark", screenWidth * 0.66 | 0, Math.trunc(screenHeight / 2), 20, Green);
    EndDrawing();
  }
  UnloadShader(shdrSpot);
  UnloadTexture(texRay);
  CloseWindow();
}

// Reset star to screen center with random velocity
function resetStar(star) {
  star.Position = NewVector2(GetScreenWidth() / 2.0, GetScreenHeight() / 2.0);
  star.Speed.X = GetRandomValue(-1000, 1000) / 100.0;
  star.Speed.Y = GetRandomValue(-1000, 1000) / 100.0;
  while (Math.abs(star.Speed.X) + Math.abs(star.Speed.Y) <= 1.0) {
    star.Speed.X = GetRandomValue(-1000, 1000) / 100.0;
    star.Speed.Y = GetRandomValue(-1000, 1000) / 100.0;
  }
  star.Position = Vector2Add(star.Position, Vector2Multiply(star.Speed, NewVector2(8.0, 8.0)));
}

// Update star position based on speed
function updateStar(star) {
  star.Position = Vector2Add(star.Position, star.Speed);
  if (star.Position.X < 0 || star.Position.X > GetScreenWidth() || star.Position.Y < 0 || star.Position.Y > GetScreenHeight()) {
    resetStar(star);
  }
}
main();
