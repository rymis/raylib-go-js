// Port of the raylib-go example: games/life/main.go.

const $copy = value => value === null || typeof value !== "object" ? value : Array.isArray(value) ? value.map($copy) : Object.fromEntries(Object.entries(value).map(([key, item]) => [key, $copy(item)]));
const squareSize = 8;
function main() {
  const game = {
    ScreenWidth: 0,
    ScreenHeight: 0,
    Cols: 0,
    Rows: 0,
    FramesCounter: 0,
    Playing: false,
    Cells: null
  };
  Game_Init(game, false);
  InitWindow(game.ScreenWidth, game.ScreenHeight, "Conway's Game of Life");
  SetTargetFPS(20);
  while (!WindowShouldClose()) {
    if (game.Playing) {
      Game_Update(game);
    }
    Game_Input(game);
    Game_Draw(game);
  }
  CloseWindow();
}

// Init - Initialize game
function Game_Init(g, clear) {
  g.ScreenWidth = 800;
  g.ScreenHeight = 450;
  g.FramesCounter = 0;
  g.Cols = Math.trunc(g.ScreenWidth / squareSize);
  g.Rows = Math.trunc(g.ScreenHeight / squareSize);
  g.Cells = Array.from({
    length: g.Cols + 1
  }, () => null);
  for (let i = 0; i <= g.Cols; i++) {
    g.Cells[i] = Array.from({
      length: g.Rows + 1
    }, () => null);
  }
  for (let x = 0; x <= g.Cols; x++) {
    for (let y = 0; y <= g.Rows; y++) {
      g.Cells[x][y] = {
        Position: {
          X: 0,
          Y: 0
        },
        Size: {
          X: 0,
          Y: 0
        },
        Alive: false,
        Next: false,
        Visited: false
      };
      g.Cells[x][y].Position = NewVector2(x * squareSize, y * squareSize + 1);
      g.Cells[x][y].Size = NewVector2(squareSize - 1, squareSize - 1);
      if (Math.random() < 0.1 && clear === false) {
        g.Cells[x][y].Alive = true;
      }
    }
  }
}

// Input - Game input
function Game_Input(g) {
  if (IsKeyPressed(KeyR)) {
    Game_Init(g, false);
  }
  if (IsKeyPressed(KeyC)) {
    Game_Init(g, true);
  }
  if (IsKeyDown(KeyRight) && !g.Playing) {
    Game_Update(g);
  }
  if (IsMouseButtonPressed(MouseLeftButton)) {
    Game_Click(g, GetMouseX(), GetMouseY());
  }
  if (IsKeyPressed(KeySpace)) {
    g.Playing = !g.Playing;
  }
  g.FramesCounter++;
}

// Click - Toggle if a cell is alive or dead on click
function Game_Click(g, x, y) {
  for (let i = 0; i <= g.Cols; i++) {
    for (let j = 0; j <= g.Rows; j++) {
      const cell = $copy(g.Cells[i][j].Position);
      if ((cell.X | 0) < x && (cell.X | 0) + squareSize > x && (cell.Y | 0) < y && (cell.Y | 0) + squareSize > y) {
        g.Cells[i][j].Alive = !g.Cells[i][j].Alive;
        g.Cells[i][j].Next = g.Cells[i][j].Alive;
      }
    }
  }
}

// Update - Update game
function Game_Update(g) {
  for (let i = 0; i <= g.Cols; i++) {
    for (let j = 0; j <= g.Rows; j++) {
      const NeighborCount = Game_CountNeighbors(g, i, j);
      if (g.Cells[i][j].Alive) {
        if (NeighborCount < 2) {
          g.Cells[i][j].Next = false;
        } else if (NeighborCount > 3) {
          g.Cells[i][j].Next = false;
        } else {
          g.Cells[i][j].Next = true;
        }
      } else {
        if (NeighborCount === 3) {
          g.Cells[i][j].Next = true;
          g.Cells[i][j].Visited = true;
        }
      }
    }
  }
  for (let i = 0; i <= g.Cols; i++) {
    for (let j = 0; j < g.Rows; j++) {
      g.Cells[i][j].Alive = g.Cells[i][j].Next;
    }
  }
}

// CountNeighbors - Counts how many neighbous a cell has
function Game_CountNeighbors(g, x, y) {
  let count = 0;
  for (let i = -1 | 0; i < 2; i++) {
    for (let j = -1 | 0; j < 2; j++) {
      const col = (x + i + g.Cols) % g.Cols;
      const row = (y + j + g.Rows) % g.Rows;
      if (g.Cells[col][row].Alive) {
        count++;
      }
    }
  }
  if (g.Cells[x][y].Alive) {
    count--;
  }
  return count;
}

// Draw - Draw game
function Game_Draw(g) {
  BeginDrawing();
  ClearBackground(RayWhite);
  for (let x = 0; x <= g.Cols; x++) {
    for (let y = 0; y <= g.Rows; y++) {
      if (g.Cells[x][y].Alive) {
        DrawRectangleV(g.Cells[x][y].Position, g.Cells[x][y].Size, Blue);
      } else if (g.Cells[x][y].Visited) {
        DrawRectangleV(g.Cells[x][y].Position, g.Cells[x][y].Size, {
          R: 128,
          G: 177,
          B: 136,
          A: 255
        });
      }
    }
  }
  for (let i = 0; i < g.Cols + 1; i++) {
    DrawLineV(NewVector2(squareSize * i, 0), NewVector2(squareSize * i, g.ScreenHeight), LightGray);
  }
  for (let i = 0; i < g.Rows + 1; i++) {
    DrawLineV(NewVector2(0, squareSize * i), NewVector2(g.ScreenWidth, squareSize * i), LightGray);
  }
  EndDrawing();
}
main();
