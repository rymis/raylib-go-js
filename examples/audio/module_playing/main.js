// Port of the raylib-go example: audio/module_playing/main.go.

const $exampleDir = process.argv.at(-1).replace(/[^/\\]*$/, "");
const $asset = path => !path || /^(?:[A-Za-z]:|[/\\])/.test(path) ? path : $exampleDir + path;
const $copy = value => value === null || typeof value !== "object" ? value : Array.isArray(value) ? value.map($copy) : Object.fromEntries(Object.entries(value).map(([key, item]) => [key, $copy(item)]));
const maxCircles = 64;
function main() {
  const screenWidth = 800;
  const screenHeight = 450;
  SetConfigFlags(FlagMsaa4xHint);
  InitWindow(screenWidth, screenHeight, "raylib [audio] example - module playing (streaming)");
  InitAudioDevice();
  const colors = [$copy(Orange), $copy(Red), $copy(Gold), $copy(Lime), $copy(Blue), $copy(Violet), $copy(Brown), $copy(LightGray), $copy(Pink), $copy(Yellow), $copy(Green), $copy(SkyBlue), $copy(Purple), $copy(Beige)];
  const circles = Array.from({
    length: maxCircles
  }, () => ({
    Position: {
      X: 0,
      Y: 0
    },
    Radius: 0,
    Alpha: 0,
    Speed: 0,
    Color: {
      R: 0,
      G: 0,
      B: 0,
      A: 0
    }
  }));
  for (let i = maxCircles - 1; i >= 0; i--) {
    const c = {
      Position: {
        X: 0,
        Y: 0
      },
      Radius: 0,
      Alpha: 0,
      Speed: 0,
      Color: {
        R: 0,
        G: 0,
        B: 0,
        A: 0
      }
    };
    c.Alpha = 0;
    c.Radius = GetRandomValue(10, 40);
    const x = GetRandomValue(c.Radius | 0, screenWidth - (c.Radius | 0));
    const y = GetRandomValue(c.Radius | 0, screenHeight - (c.Radius | 0));
    c.Position = NewVector2(x, y);
    c.Speed = GetRandomValue(1, 100) / 20000.0;
    c.Color = $copy(colors[GetRandomValue(0, (colors?.length ?? 0) - 1 | 0)]);
    circles[i] = $copy(c);
  }
  const xm = LoadMusicStream($asset("mini1111.xm"));
  PlayMusicStream(xm);
  let pause = false;
  SetTargetFPS(60);
  while (!WindowShouldClose()) {
    UpdateMusicStream(xm);
    if (IsKeyPressed(KeySpace)) {
      StopMusicStream(xm);
      PlayMusicStream(xm);
    }
    if (IsKeyPressed(KeyP)) {
      pause = !pause;
      if (pause) {
        PauseMusicStream(xm);
      } else {
        ResumeMusicStream(xm);
      }
    }
    const timePlayed = (GetMusicTimePlayed(xm) / GetMusicTimeLength(xm) * (screenWidth - 40) | 0) * 2;
    for (let i = maxCircles - 1; i >= 0 && !pause; i--) {
      circles[i].Alpha += circles[i].Speed;
      circles[i].Radius += circles[i].Speed * 10.0;
      if (circles[i].Alpha > 1.0) {
        circles[i].Speed *= -1;
      }
      if (circles[i].Alpha <= 0.0) {
        circles[i].Alpha = 0.0;
        circles[i].Radius = GetRandomValue(10, 40);
        circles[i].Position.X = GetRandomValue(circles[i].Radius | 0, screenWidth - (circles[i].Radius | 0));
        circles[i].Position.Y = GetRandomValue(circles[i].Radius | 0, screenHeight - (circles[i].Radius | 0));
        circles[i].Color = $copy(colors[GetRandomValue(0, 13)]);
        circles[i].Speed = GetRandomValue(1, 100) / 20000.0;
      }
    }
    BeginDrawing();
    ClearBackground(RayWhite);
    for (let i = maxCircles - 1; i >= 0; i--) {
      DrawCircleV(circles[i].Position, circles[i].Radius, Fade(circles[i].Color, circles[i].Alpha));
    }
    DrawRectangle(20, screenHeight - 20 - 12, screenWidth - 40, 12, LightGray);
    DrawRectangle(20, screenHeight - 20 - 12, timePlayed, 12, Maroon);
    DrawRectangleLines(20, screenHeight - 20 - 12, screenWidth - 40, 12, Gray);
    EndDrawing();
  }
  UnloadMusicStream(xm);
  CloseAudioDevice();
  CloseWindow();
}
main();
