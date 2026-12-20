// Port of the raylib-go example: games/arkanoid/main.go.

/*******************************************************************************************
*
*   raylib - sample game: arkanoid
*
*   Sample game Marc Palau and Ramon Santamaria
*
*   This game has been created using raylib v1.3 (www.raylib.com)
*   raylib is licensed under an unmodified zlib/libpng license (View raylib.h for details)
*
*   Copyright (c) 2015 Ramon Santamaria (@raysan5)
*
*   Ported to raylib-go by Nehpe (@nehpe), July 2019
*
********************************************************************************************/
const PLAYER_MAX_LIFE = 5;
const LINES_OF_BRICKS = 5;
const BRICKS_PER_LINE = 20;
const screenWidth = 800;
const screenHeight = 450;
function main() {
  InitWindow(screenWidth, screenHeight, "sample game: arkanoid");
  const game = NewGame();
  game.gameOver = true;
  SetTargetFPS(60);
  while (!WindowShouldClose()) {
    Game_Update(game);
    Game_Draw(game);
  }
  CloseWindow();
}

// For android
function $init() {
  // The script calls main directly;
}
$init();

// NewGame - Create a new game instance
function NewGame() {
  const g = {
    gameOver: false,
    pause: false,
    player: {
      position: {
        X: 0,
        Y: 0
      },
      size: {
        X: 0,
        Y: 0
      },
      life: 0
    },
    ball: {
      position: {
        X: 0,
        Y: 0
      },
      speed: {
        X: 0,
        Y: 0
      },
      radius: 0,
      active: false
    },
    brick: [Array.from({
      length: 20
    }, () => ({
      position: {
        X: 0,
        Y: 0
      },
      active: false
    })), Array.from({
      length: 20
    }, () => ({
      position: {
        X: 0,
        Y: 0
      },
      active: false
    })), Array.from({
      length: 20
    }, () => ({
      position: {
        X: 0,
        Y: 0
      },
      active: false
    })), Array.from({
      length: 20
    }, () => ({
      position: {
        X: 0,
        Y: 0
      },
      active: false
    })), Array.from({
      length: 20
    }, () => ({
      position: {
        X: 0,
        Y: 0
      },
      active: false
    }))],
    brickSize: {
      X: 0,
      Y: 0
    }
  };
  Game_Init(g);
  return g;
}

// Init - initialize game
function Game_Init(g) {
  g.brickSize = {
    X: Math.trunc(GetScreenWidth() / BRICKS_PER_LINE),
    Y: 40
  };
  g.player.position = {
    X: screenWidth / 2,
    Y: screenHeight * 7 / 8
  };
  g.player.size = {
    X: screenWidth / 10,
    Y: 20
  };
  g.player.life = PLAYER_MAX_LIFE;
  g.ball.position = {
    X: screenWidth / 2,
    Y: Math.trunc(screenHeight * 7 / 8) - 30
  };
  g.ball.speed = {
    X: 0,
    Y: 0
  };
  g.ball.radius = 7;
  g.ball.active = false;
  const initialDownPosition = Math.trunc(50);
  for (let i = 0; i < LINES_OF_BRICKS; i++) {
    for (let j = 0; j < BRICKS_PER_LINE; j++) {
      g.brick[i][j].position = {
        X: j * g.brickSize.X + g.brickSize.X / 2,
        Y: i * g.brickSize.Y + initialDownPosition
      };
      g.brick[i][j].active = true;
    }
  }
}

// Update - update game state
function Game_Update(g) {
  if (!g.gameOver) {
    if (IsKeyPressed(KeyP)) {
      g.pause = !g.pause;
    }
    if (!g.pause) {
      if (IsKeyDown(KeyLeft) || IsKeyDown(KeyA)) {
        g.player.position.X -= 5;
      }
      if (g.player.position.X - g.player.size.X / 2 <= 0) {
        g.player.position.X = g.player.size.X / 2;
      }
      if (IsKeyDown(KeyRight) || IsKeyDown(KeyD)) {
        g.player.position.X += 5;
      }
      if (g.player.position.X + g.player.size.X / 2 >= screenWidth) {
        g.player.position.X = screenWidth - g.player.size.X / 2;
      }
      if (!g.ball.active) {
        if (IsKeyPressed(KeySpace)) {
          g.ball.active = true;
          g.ball.speed = {
            X: 0,
            Y: -5
          };
        }
      }
      if (g.ball.active) {
        g.ball.position.X += g.ball.speed.X;
        g.ball.position.Y += g.ball.speed.Y;
      } else {
        g.ball.position = {
          X: g.player.position.X,
          Y: Math.trunc(screenHeight * 7 / 8) - 30
        };
      }
      if (g.ball.position.X + g.ball.radius >= screenWidth || g.ball.position.X - g.ball.radius <= 0) {
        g.ball.speed.X *= -1;
      }
      if (g.ball.position.Y - g.ball.radius <= 0) {
        g.ball.speed.Y *= -1;
      }
      if (g.ball.position.Y + g.ball.radius >= screenHeight) {
        g.ball.speed = {
          X: 0,
          Y: 0
        };
        g.ball.active = false;
        g.player.life--;
      }
      if (CheckCollisionCircleRec(g.ball.position, g.ball.radius, {
        X: g.player.position.X - g.player.size.X / 2,
        Y: g.player.position.Y - g.player.size.Y / 2,
        Width: g.player.size.X,
        Height: g.player.size.Y
      })) {
        if (g.ball.speed.Y > 0) {
          g.ball.speed.Y *= -1;
          g.ball.speed.X = (g.ball.position.X - g.player.position.X) / (g.player.size.X / 2) * 5;
        }
      }
      for (let i = 0; i < LINES_OF_BRICKS; i++) {
        for (let j = 0; j < BRICKS_PER_LINE; j++) {
          if (g.brick[i][j].active) {
            if (g.ball.position.Y - g.ball.radius <= g.brick[i][j].position.Y + g.brickSize.Y / 2 && g.ball.position.Y - g.ball.radius > g.brick[i][j].position.Y + g.brickSize.Y / 2 + g.ball.speed.Y && Math.abs(g.ball.position.X - g.brick[i][j].position.X) < g.brickSize.X / 2 + g.ball.radius * 2 / 3 && g.ball.speed.Y < 0) {
              g.brick[i][j].active = false;
              g.ball.speed.Y *= -1;
            } else if (g.ball.position.Y + g.ball.radius >= g.brick[i][j].position.Y - g.brickSize.Y / 2 && g.ball.position.Y + g.ball.radius < g.brick[i][j].position.Y - g.brickSize.Y / 2 + g.ball.speed.Y && Math.abs(g.ball.position.X - g.brick[i][j].position.X) < g.brickSize.X / 2 + g.ball.radius * 2 / 3 && g.ball.speed.Y > 0) {
              g.brick[i][j].active = false;
              g.ball.speed.Y *= -1;
            } else if (g.ball.position.X + g.ball.radius >= g.brick[i][j].position.X - g.brickSize.X / 2 && g.ball.position.X + g.ball.radius < g.brick[i][j].position.X - g.brickSize.X / 2 + g.ball.speed.X && Math.abs(g.ball.position.Y - g.brick[i][j].position.Y) < g.brickSize.Y / 2 + g.ball.radius * 2 / 3 && g.ball.speed.X > 0) {
              g.brick[i][j].active = false;
              g.ball.speed.X *= -1;
            } else if (g.ball.position.X - g.ball.radius <= g.brick[i][j].position.X + g.brickSize.X / 2 && g.ball.position.X - g.ball.radius > g.brick[i][j].position.X + g.brickSize.X / 2 + g.ball.speed.X && Math.abs(g.ball.position.Y - g.brick[i][j].position.Y) < g.brickSize.Y / 2 + g.ball.radius * 2 / 3 && g.ball.speed.X < 0) {
              g.brick[i][j].active = false;
              g.ball.speed.X *= -1;
            }
          }
        }
      }
    }
    if (g.player.life <= 0) {
      g.gameOver = true;
    } else {
      g.gameOver = true;
      for (let i = 0; i < LINES_OF_BRICKS; i++) {
        for (let j = 0; j < BRICKS_PER_LINE; j++) {
          if (g.brick[i][j].active) {
            g.gameOver = false;
          }
        }
      }
    }
  } else {
    if (IsKeyPressed(KeyEnter)) {
      Game_Init(g);
      g.gameOver = false;
    }
  }
}

// Draw - draw game
function Game_Draw(g) {
  BeginDrawing();
  ClearBackground(White);
  if (!g.gameOver) {
    DrawRectangle(g.player.position.X - g.player.size.X / 2 | 0, g.player.position.Y - g.player.size.Y / 2 | 0, g.player.size.X | 0, g.player.size.Y | 0, Black);
    for (let i = 0; i < g.player.life; i++) {
      DrawRectangle(20 + 40 * i | 0, screenHeight - 30, 35, 10, LightGray);
    }
    DrawCircleV(g.ball.position, g.ball.radius, Maroon);
    for (let i = 0; i < LINES_OF_BRICKS; i++) {
      for (let j = 0; j < BRICKS_PER_LINE; j++) {
        if (g.brick[i][j].active) {
          if ((i + j) % 2 === 0) {
            DrawRectangle(g.brick[i][j].position.X - g.brickSize.X / 2 | 0, g.brick[i][j].position.Y - g.brickSize.Y / 2 | 0, g.brickSize.X | 0, g.brickSize.Y | 0, Gray);
          } else {
            DrawRectangle(g.brick[i][j].position.X - g.brickSize.X / 2 | 0, g.brick[i][j].position.Y - g.brickSize.Y / 2 | 0, g.brickSize.X | 0, g.brickSize.Y | 0, DarkGray);
          }
        }
      }
    }
    if (g.pause) {
      DrawText("GAME PAUSED", Math.trunc(screenWidth / 2) - Math.trunc(MeasureText("GAME PAUSED", 40) / 2), Math.trunc(screenHeight / 2) + Math.trunc(screenHeight / 4) - 40, 40, Gray);
    }
  } else {
    const str = "PRESS [ENTER] TO PLAY AGAIN";
    const x = Math.trunc(Math.trunc(GetScreenWidth() / 2)) - Math.trunc(Math.trunc(MeasureText(str, 20) / 2));
    const y = Math.trunc(GetScreenHeight() / 2) - 50;
    DrawText(str, x | 0, y | 0, 20, Gray);
  }
  EndDrawing();
}
main();
