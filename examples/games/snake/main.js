// Port of the raylib-go example: games/snake/main.go.

const $copy = value => value === null || typeof value !== "object" ? value : Array.isArray(value) ? value.map($copy) : Object.fromEntries(Object.entries(value).map(([key, item]) => [key, $copy(item)]));
const snakeLength = 256;
const squareSize = 31;
function main() {
  const game = {
    ScreenWidth: 0,
    ScreenHeight: 0,
    FramesCounter: 0,
    GameOver: false,
    Pause: false,
    Fruit: {
      Position: {
        X: 0,
        Y: 0
      },
      Size: {
        X: 0,
        Y: 0
      },
      Active: false,
      Color: {
        R: 0,
        G: 0,
        B: 0,
        A: 0
      }
    },
    Snake: null,
    SnakePosition: null,
    AllowMove: false,
    Offset: {
      X: 0,
      Y: 0
    },
    CounterTail: 0
  };
  Game_Init(game);
  InitWindow(game.ScreenWidth, game.ScreenHeight, "sample game: snake");
  SetTargetFPS(60);
  while (!WindowShouldClose()) {
    Game_Update(game);
    Game_Draw(game);
  }
  CloseWindow();
}

// Init - Initialize game
function Game_Init(g) {
  g.ScreenWidth = 800;
  g.ScreenHeight = 450;
  g.FramesCounter = 0;
  g.GameOver = false;
  g.Pause = false;
  g.CounterTail = 1;
  g.AllowMove = false;
  g.Offset = {
    X: 0,
    Y: 0
  };
  g.Offset.X = g.ScreenWidth % squareSize;
  g.Offset.Y = g.ScreenHeight % squareSize;
  g.Snake = Array.from({
    length: snakeLength
  }, () => ({
    Position: {
      X: 0,
      Y: 0
    },
    Size: {
      X: 0,
      Y: 0
    },
    Speed: {
      X: 0,
      Y: 0
    },
    Color: {
      R: 0,
      G: 0,
      B: 0,
      A: 0
    }
  }));
  for (let i = 0; i < snakeLength; i++) {
    g.Snake[i].Position = NewVector2(g.Offset.X / 2, g.Offset.Y / 2);
    g.Snake[i].Size = NewVector2(squareSize, squareSize);
    g.Snake[i].Speed = NewVector2(squareSize, 0);
    if (i === 0) {
      g.Snake[i].Color = $copy(DarkBlue);
    } else {
      g.Snake[i].Color = $copy(Blue);
    }
  }
  g.SnakePosition = Array.from({
    length: snakeLength
  }, () => ({
    X: 0,
    Y: 0
  }));
  for (let i = 0; i < snakeLength; i++) {
    g.SnakePosition[i] = NewVector2(0.0, 0.0);
  }
  g.Fruit.Size = NewVector2(squareSize, squareSize);
  g.Fruit.Color = $copy(SkyBlue);
  g.Fruit.Active = false;
}

// Update - Update game
function Game_Update(g) {
  if (!g.GameOver) {
    if (IsKeyPressed(KeyP)) {
      g.Pause = !g.Pause;
    }
    if (!g.Pause) {
      if (IsKeyPressed(KeyRight) && g.Snake[0].Speed.X === 0 && g.AllowMove) {
        g.Snake[0].Speed = NewVector2(squareSize, 0);
        g.AllowMove = false;
      }
      if (IsKeyPressed(KeyLeft) && g.Snake[0].Speed.X === 0 && g.AllowMove) {
        g.Snake[0].Speed = NewVector2(-squareSize, 0);
        g.AllowMove = false;
      }
      if (IsKeyPressed(KeyUp) && g.Snake[0].Speed.Y === 0 && g.AllowMove) {
        g.Snake[0].Speed = NewVector2(0, -squareSize);
        g.AllowMove = false;
      }
      if (IsKeyPressed(KeyDown) && g.Snake[0].Speed.Y === 0 && g.AllowMove) {
        g.Snake[0].Speed = NewVector2(0, squareSize);
        g.AllowMove = false;
      }
      for (let i = 0; i < g.CounterTail; i++) {
        g.SnakePosition[i] = $copy(g.Snake[i].Position);
      }
      if (g.FramesCounter % 5 === 0) {
        for (let i = 0; i < g.CounterTail; i++) {
          if (i === 0) {
            g.Snake[0].Position.X += g.Snake[0].Speed.X;
            g.Snake[0].Position.Y += g.Snake[0].Speed.Y;
            g.AllowMove = true;
          } else {
            g.Snake[i].Position = $copy(g.SnakePosition[i - 1]);
          }
        }
      }
      if (g.Snake[0].Position.X > g.ScreenWidth - g.Offset.X || g.Snake[0].Position.Y > g.ScreenHeight - g.Offset.Y || g.Snake[0].Position.X < 0 || g.Snake[0].Position.Y < 0) {
        g.GameOver = true;
      }
      for (let i = 1; i < g.CounterTail; i++) {
        if (g.Snake[0].Position.X === g.Snake[i].Position.X && g.Snake[0].Position.Y === g.Snake[i].Position.Y) {
          g.GameOver = true;
        }
      }
      if (!g.Fruit.Active) {
        g.Fruit.Active = true;
        g.Fruit.Position = NewVector2(GetRandomValue(0, Math.trunc(g.ScreenWidth / squareSize) - 1) * squareSize + g.Offset.X / 2, GetRandomValue(0, Math.trunc(g.ScreenHeight / squareSize) - 1) * squareSize + g.Offset.Y / 2);
        for (let i = 0; i < g.CounterTail; i++) {
          while (g.Fruit.Position.X === g.Snake[i].Position.X && g.Fruit.Position.Y === g.Snake[i].Position.Y) {
            g.Fruit.Position = NewVector2(GetRandomValue(0, Math.trunc(g.ScreenWidth / squareSize) - 1) * squareSize + g.Offset.X / 2, GetRandomValue(0, Math.trunc(g.ScreenHeight / squareSize) - 1) * squareSize + g.Offset.Y / 2);
            i = 0;
          }
        }
      }
      if (CheckCollisionRecs(NewRectangle(g.Snake[0].Position.X, g.Snake[0].Position.Y, g.Snake[0].Size.X, g.Snake[0].Size.Y), NewRectangle(g.Fruit.Position.X, g.Fruit.Position.Y, g.Fruit.Size.X, g.Fruit.Size.Y))) {
        g.Snake[g.CounterTail].Position = $copy(g.SnakePosition[g.CounterTail - 1]);
        g.CounterTail += 1;
        g.Fruit.Active = false;
      }
      g.FramesCounter++;
    }
  } else {
    if (IsKeyPressed(KeyEnter)) {
      Game_Init(g);
      g.GameOver = false;
    }
  }
}

// Draw - Draw game
function Game_Draw(g) {
  BeginDrawing();
  ClearBackground(RayWhite);
  if (!g.GameOver) {
    for (let i = 0; i < Math.trunc(g.ScreenWidth / squareSize) + 1; i++) {
      DrawLineV(NewVector2(squareSize * i + g.Offset.X / 2, g.Offset.Y / 2), NewVector2(squareSize * i + g.Offset.X / 2, g.ScreenHeight - g.Offset.Y / 2), LightGray);
    }
    for (let i = 0; i < Math.trunc(g.ScreenHeight / squareSize) + 1; i++) {
      DrawLineV(NewVector2(g.Offset.X / 2, squareSize * i + g.Offset.Y / 2), NewVector2(g.ScreenWidth - g.Offset.X / 2, squareSize * i + g.Offset.Y / 2), LightGray);
    }
    for (let i = 0; i < g.CounterTail; i++) {
      DrawRectangleV(g.Snake[i].Position, g.Snake[i].Size, g.Snake[i].Color);
    }
    DrawRectangleV(g.Fruit.Position, g.Fruit.Size, g.Fruit.Color);
    if (g.Pause) {
      DrawText("GAME PAUSED", Math.trunc(g.ScreenWidth / 2) - Math.trunc(MeasureText("GAME PAUSED", 40) / 2), Math.trunc(g.ScreenHeight / 2) - 40, 40, Gray);
    }
  } else {
    DrawText("PRESS [ENTER] TO PLAY AGAIN", Math.trunc((GetScreenWidth() | 0) / 2) - Math.trunc(MeasureText("PRESS [ENTER] TO PLAY AGAIN", 20) / 2), Math.trunc((GetScreenHeight() | 0) / 2) - 50, 20, Gray);
  }
  EndDrawing();
}
main();
