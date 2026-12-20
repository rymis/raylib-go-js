// Port of the raylib-go example: games/floppy/main.go.

const $exampleDir = process.argv.at(-1).replace(/[^/\\]*$/, "");
const $asset = path => !path || /^(?:[A-Za-z]:|[/\\])/.test(path) ? path : $exampleDir + path;
const $copy = value => value === null || typeof value !== "object" ? value : Array.isArray(value) ? value.map($copy) : Object.fromEntries(Object.entries(value).map(([key, item]) => [key, $copy(item)]));
function $format(pattern, ...values) {
  let i = 0;
  return pattern.replace(/%([-+0 ]*)(\d*)(?:\.(\d+))?([%bcdfegiosqvXx])/g, (_, flags, width, precision, kind) => {
    if (kind === "%") return "%";
    const n = values[i++];
    let text;
    switch (kind) {
      case "b":
        text = Math.trunc(n).toString(2);
        break;
      case "c":
        text = String.fromCodePoint(n);
        break;
      case "d":
      case "i":
        text = String(Math.trunc(n));
        break;
      case "f":
        text = Number(n).toFixed(precision === undefined ? 6 : Number(precision));
        break;
      case "e":
        text = Number(n).toExponential(precision === undefined ? 6 : Number(precision));
        break;
      case "g":
        text = precision === undefined ? String(n) : Number(n).toPrecision(Number(precision));
        break;
      case "o":
        text = Math.trunc(n).toString(8);
        break;
      case "x":
        text = Math.trunc(n).toString(16);
        break;
      case "X":
        text = Math.trunc(n).toString(16).toUpperCase();
        break;
      case "q":
        text = JSON.stringify(n);
        break;
      default:
        text = String(n);
        break;
    }
    if (flags.includes("+") && typeof n === "number" && n >= 0) text = "+" + text;
    const fill = flags.includes("0") ? "0" : " ";
    return flags.includes("-") ? text.padEnd(Number(width), fill) : text.padStart(Number(width), fill);
  });
}

// Screen width
const screenWidth = 504;
// Screen height
const screenHeight = 896;
// Maximum number of pipes
const maxPipes = 100;
// Maximum number of particles
const maxParticles = 50;
// Pipes width
const pipesWidth = 60;
// Sprite size
const spriteSize = 48;
// Pipes speed
const pipesSpeedX = 2.5;
// Clouds speed
const cloudsSpeedX = 1;
// Gravity
const gravity = 1.2;
// NewGame - Start new game
function NewGame() {
  const g = {
    FxFlap: null,
    FxSlap: null,
    FxPoint: null,
    FxClick: null,
    TxSprites: null,
    TxSmoke: null,
    TxClouds: null,
    CloudRec: {
      X: 0,
      Y: 0,
      Width: 0,
      Height: 0
    },
    FrameRec: {
      X: 0,
      Y: 0,
      Width: 0,
      Height: 0
    },
    GameOver: false,
    Dead: false,
    Pause: false,
    SuperFX: false,
    Score: 0,
    HiScore: 0,
    FramesCounter: 0,
    WindowShouldClose: false,
    Floppy: {
      Position: {
        X: 0,
        Y: 0
      }
    },
    Particles: null,
    Pipes: null,
    PipesPos: null
  };
  return g;
}

// On Android this sets callback function to be used for android_main
function $init() {
  // The script calls main directly;
}
$init();
function main() {
  const game = NewGame();
  game.GameOver = true;
  InitWindow(screenWidth, screenHeight, "Floppy Gopher");
  InitAudioDevice();
  Game_Load(game);
  Game_Init(game);
  SetTargetFPS(60);
  while (!game.WindowShouldClose) {
    Game_Update(game);
    Game_Draw(game);
  }
  Game_Unload(game);
  CloseAudioDevice();
  CloseWindow();
}

// Init - Initialize game
function Game_Init(g) {
  g.Floppy = {
    Position: NewVector2(80, screenHeight / 2 - spriteSize / 2)
  };
  g.FrameRec = NewRectangle(0, 0, spriteSize, spriteSize);
  g.CloudRec = NewRectangle(0, 0, screenWidth, g.TxClouds.Height);
  g.Particles = Array.from({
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
    g.Particles[i].Position = NewVector2(0, 0);
    g.Particles[i].Color = $copy(RayWhite);
    g.Particles[i].Alpha = 1.0;
    g.Particles[i].Size = GetRandomValue(1, 30) / 20.0;
    g.Particles[i].Rotation = GetRandomValue(0, 360);
    g.Particles[i].Active = false;
  }
  g.PipesPos = Array.from({
    length: maxPipes
  }, () => ({
    X: 0,
    Y: 0
  }));
  for (let i = 0; i < maxPipes; i++) {
    g.PipesPos[i].X = 480 + 360 * i;
    g.PipesPos[i].Y = -GetRandomValue(0, 240);
  }
  const colors = [$copy(Orange), $copy(Red), $copy(Gold), $copy(Lime), $copy(Violet), $copy(Brown), $copy(LightGray), $copy(Blue), $copy(Yellow), $copy(Green), $copy(Purple), $copy(Beige)];
  g.Pipes = Array.from({
    length: maxPipes * 2
  }, () => ({
    Rec: {
      X: 0,
      Y: 0,
      Width: 0,
      Height: 0
    },
    Color: {
      R: 0,
      G: 0,
      B: 0,
      A: 0
    },
    Active: false
  }));
  for (let i = 0; i < maxPipes * 2; i += 2) {
    g.Pipes[i].Rec.X = g.PipesPos[Math.trunc(i / 2)].X;
    g.Pipes[i].Rec.Y = g.PipesPos[Math.trunc(i / 2)].Y;
    g.Pipes[i].Rec.Width = pipesWidth;
    g.Pipes[i].Rec.Height = 550;
    g.Pipes[i].Color = $copy(colors[GetRandomValue(0, (colors?.length ?? 0) - 1 | 0)]);
    g.Pipes[i + 1].Rec.X = g.PipesPos[Math.trunc(i / 2)].X;
    g.Pipes[i + 1].Rec.Y = 1200 + g.PipesPos[Math.trunc(i / 2)].Y - 550;
    g.Pipes[i + 1].Rec.Width = pipesWidth;
    g.Pipes[i + 1].Rec.Height = 550;
    g.Pipes[Math.trunc(i / 2)].Active = true;
  }
  g.Score = 0;
  g.FramesCounter = 0;
  g.WindowShouldClose = false;
  g.GameOver = false;
  g.Dead = false;
  g.SuperFX = false;
  g.Pause = false;
}

// Load - Load resources
function Game_Load(g) {
  g.FxFlap = LoadSound($asset("sounds/flap.wav"));
  g.FxSlap = LoadSound($asset("sounds/slap.wav"));
  g.FxPoint = LoadSound($asset("sounds/point.wav"));
  g.FxClick = LoadSound($asset("sounds/click.wav"));
  g.TxSprites = LoadTexture($asset("images/sprite.png"));
  g.TxSmoke = LoadTexture($asset("images/smoke.png"));
  g.TxClouds = LoadTexture($asset("images/clouds.png"));
}

// Unload - Unload resources
function Game_Unload(g) {
  UnloadSound(g.FxFlap);
  UnloadSound(g.FxSlap);
  UnloadSound(g.FxPoint);
  UnloadSound(g.FxClick);
  UnloadTexture(g.TxSprites);
  UnloadTexture(g.TxSmoke);
  UnloadTexture(g.TxClouds);
}

// Update - Update game
function Game_Update(g) {
  if (WindowShouldClose()) {
    g.WindowShouldClose = true;
  }
  if (!g.GameOver) {
    if (IsKeyPressed(KeyP) || IsKeyPressed(KeyBack)) {
      PlaySound(g.FxClick);
      if ("desktop" === "android" && g.Pause) {
        g.WindowShouldClose = true;
      }
      g.Pause = !g.Pause;
    }
    if (!g.Pause) {
      if (!g.Dead) {
        for (let i = 0; i < maxPipes; i++) {
          g.PipesPos[i].X -= pipesSpeedX;
        }
        for (let i = 0; i < maxPipes * 2; i += 2) {
          g.Pipes[i].Rec.X = g.PipesPos[Math.trunc(i / 2)].X;
          g.Pipes[i + 1].Rec.X = g.PipesPos[Math.trunc(i / 2)].X;
        }
        g.CloudRec.X += cloudsSpeedX;
        if (g.CloudRec.X > g.TxClouds.Width) {
          g.CloudRec.X = 0;
        }
        if (IsKeyDown(KeySpace) || IsMouseButtonDown(MouseLeftButton)) {
          PlaySound(g.FxFlap);
          for (let i = 0; i < maxParticles; i++) {
            if (!g.Particles[i].Active) {
              g.Particles[i].Active = true;
              g.Particles[i].Alpha = 1.0;
              g.Particles[i].Position = $copy(g.Floppy.Position);
              g.Particles[i].Position.X += spriteSize / 2;
              g.Particles[i].Position.Y += spriteSize / 2;
              i = maxParticles;
            }
          }
          g.FramesCounter++;
          if (g.FramesCounter >= 8) {
            g.FramesCounter = 0;
            g.FrameRec.X = spriteSize * 3;
          } else {
            g.FrameRec.X = spriteSize * 2;
          }
          g.Floppy.Position.Y -= 3;
        } else {
          g.FramesCounter++;
          if (g.FramesCounter >= 8) {
            g.FramesCounter = 0;
            g.FrameRec.X = spriteSize;
          } else {
            g.FrameRec.X = 0;
          }
          g.Floppy.Position.Y += gravity;
        }
        for (let i = 0; i < maxParticles; i++) {
          if (g.Particles[i].Active) {
            g.Particles[i].Position.X -= 1.0;
            g.Particles[i].Alpha -= 0.05;
            if (g.Particles[i].Alpha <= 0.0) {
              g.Particles[i].Active = false;
            }
            g.Particles[i].Rotation += 3.0;
          }
        }
        for (let i = 0; i < maxPipes * 2; i++) {
          if (CheckCollisionRecs(NewRectangle(g.Floppy.Position.X, g.Floppy.Position.Y, spriteSize, spriteSize), g.Pipes[i].Rec)) {
            g.Dead = true;
            PlaySound(g.FxSlap);
          } else if (g.PipesPos[Math.trunc(i / 2)].X < g.Floppy.Position.X - spriteSize && g.Pipes[Math.trunc(i / 2)].Active && !g.GameOver) {
            g.Score += 1;
            g.Pipes[Math.trunc(i / 2)].Active = false;
            g.SuperFX = true;
            if (g.Score > g.HiScore) {
              g.HiScore = g.Score;
            }
            PlaySound(g.FxPoint);
          }
        }
      } else {
        g.FramesCounter++;
        if (g.FramesCounter >= 60) {
          g.GameOver = true;
        }
        if (g.FramesCounter >= 8) {
          g.FrameRec.X = spriteSize * 5;
        } else {
          g.FrameRec.X = spriteSize * 4;
        }
      }
    } else {
      if (IsMouseButtonDown(MouseLeftButton)) {
        g.Pause = !g.Pause;
      }
    }
  } else {
    if (IsKeyPressed(KeyEnter) || IsMouseButtonDown(MouseLeftButton)) {
      PlaySound(g.FxClick);
      Game_Init(g);
    } else if ("desktop" === "android" && IsKeyDown(KeyBack)) {
      g.WindowShouldClose = true;
    }
    g.FramesCounter++;
    if (g.FramesCounter >= 8) {
      g.FramesCounter = 0;
      g.FrameRec.X = spriteSize;
    } else {
      g.FrameRec.X = 0;
    }
  }
}

// Draw - Draw game
function Game_Draw(g) {
  BeginDrawing();
  ClearBackground(SkyBlue);
  if (!g.GameOver) {
    DrawTextureRec(g.TxClouds, g.CloudRec, NewVector2(0, screenHeight - g.TxClouds.Height), RayWhite);
    DrawTexturePro(g.TxClouds, NewRectangle(-g.CloudRec.X, 0, g.TxClouds.Width, g.TxClouds.Height), NewRectangle(0, 0, g.TxClouds.Width, g.TxClouds.Height), NewVector2(g.TxClouds.Width, g.TxClouds.Height), 180, White);
    DrawTextureRec(g.TxSprites, g.FrameRec, g.Floppy.Position, RayWhite);
    if (!g.Dead) {
      for (let i = 0; i < maxParticles; i++) {
        if (g.Particles[i].Active) {
          DrawTexturePro(g.TxSmoke, NewRectangle(0, 0, g.TxSmoke.Width, g.TxSmoke.Height), NewRectangle(g.Particles[i].Position.X, g.Particles[i].Position.Y, g.TxSmoke.Width * g.Particles[i].Size, g.TxSmoke.Height * g.Particles[i].Size), NewVector2(g.TxSmoke.Width * g.Particles[i].Size / 2, g.TxSmoke.Height * g.Particles[i].Size / 2), g.Particles[i].Rotation, Fade(g.Particles[i].Color, g.Particles[i].Alpha));
        }
      }
    }
    for (let i = 0; i < maxPipes; i++) {
      DrawRectangle(g.Pipes[i * 2].Rec.X | 0, g.Pipes[i * 2].Rec.Y | 0, g.Pipes[i * 2].Rec.Width | 0, g.Pipes[i * 2].Rec.Height | 0, g.Pipes[i * 2].Color);
      DrawRectangle(g.Pipes[i * 2 + 1].Rec.X | 0, g.Pipes[i * 2 + 1].Rec.Y | 0, g.Pipes[i * 2 + 1].Rec.Width | 0, g.Pipes[i * 2 + 1].Rec.Height | 0, g.Pipes[i * 2].Color);
      DrawRectangleLines(g.Pipes[i * 2].Rec.X | 0, g.Pipes[i * 2].Rec.Y | 0, g.Pipes[i * 2].Rec.Width | 0, g.Pipes[i * 2].Rec.Height | 0, Black);
      DrawRectangleLines(g.Pipes[i * 2 + 1].Rec.X | 0, g.Pipes[i * 2 + 1].Rec.Y | 0, g.Pipes[i * 2 + 1].Rec.Width | 0, g.Pipes[i * 2 + 1].Rec.Height | 0, Black);
    }
    if (g.SuperFX) {
      DrawRectangle(0, 0, screenWidth, screenHeight, White);
      g.SuperFX = false;
    }
    DrawText($format("%02d", g.Score), 20, 20, 32, Black);
    DrawText($format("HI-SCORE: %02d", g.HiScore), 20, 64, 20, Black);
    if (g.Pause) {
      DrawText("PAUSED", Math.trunc(screenWidth / 2) - Math.trunc(MeasureText("PAUSED", 24) / 2), Math.trunc(screenHeight / 2) - 50, 20, Black);
    }
  } else {
    DrawText("Floppy Gopher", Math.trunc((GetScreenWidth() | 0) / 2) - Math.trunc(MeasureText("Floppy Gopher", 40) / 2), Math.trunc((GetScreenHeight() | 0) / 2) - 150, 40, RayWhite);
    if ("desktop" === "android") {
      DrawText("[TAP] TO PLAY", Math.trunc((GetScreenWidth() | 0) / 2) - Math.trunc(MeasureText("[TAP] TO PLAY", 20) / 2), Math.trunc((GetScreenHeight() | 0) / 2) - 50, 20, Black);
    } else {
      DrawText("[ENTER] TO PLAY", Math.trunc((GetScreenWidth() | 0) / 2) - Math.trunc(MeasureText("[ENTER] TO PLAY", 20) / 2), Math.trunc((GetScreenHeight() | 0) / 2) - 50, 20, Black);
    }
    DrawTextureRec(g.TxSprites, g.FrameRec, NewVector2(Math.trunc(GetScreenWidth() / 2) - Math.trunc(spriteSize / 2), Math.trunc(GetScreenHeight() / 2)), RayWhite);
  }
  EndDrawing();
}
main();
