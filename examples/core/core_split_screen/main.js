// Port of the raylib-go example: core/core_split_screen/main.go.

const cameraPlayer1 = {
  Position: {
    X: 0,
    Y: 0,
    Z: 0
  },
  Target: {
    X: 0,
    Y: 0,
    Z: 0
  },
  Up: {
    X: 0,
    Y: 0,
    Z: 0
  },
  Fovy: 0,
  Projection: 0
};
const cameraPlayer2 = {
  Position: {
    X: 0,
    Y: 0,
    Z: 0
  },
  Target: {
    X: 0,
    Y: 0,
    Z: 0
  },
  Up: {
    X: 0,
    Y: 0,
    Z: 0
  },
  Fovy: 0,
  Projection: 0
};
// Scene drawing
function DrawScene() {
  const count = 5.0;
  const spacing = 4.0;
  DrawPlane({
    X: 0,
    Y: 0,
    Z: 0
  }, {
    X: 50,
    Y: 50
  }, Beige);
  for (let x = -(count * spacing); x <= count * spacing; x += spacing) {
    for (let z = -(count * spacing); z <= count * spacing; z += spacing) {
      DrawCube({
        X: x,
        Y: 1.5,
        Z: z
      }, 1, 1, 1, Lime);
      DrawCube({
        X: x,
        Y: 0.5,
        Z: z
      }, 0.25, 1, 0.25, Brown);
    }
  }
  DrawCube(cameraPlayer1.Position, 1, 1, 1, Red);
  DrawCube(cameraPlayer2.Position, 1, 1, 1, Blue);
}

// ------------------------------------------------------------------------------------
// Program main entry point
// ------------------------------------------------------------------------------------
function main() {
  // Initialization
  //--------------------------------------------------------------------------------------
  const screenWidth = 800;
  const screenHeight = 450;
  InitWindow(screenWidth, screenHeight, "raylib [core] example - split screen");
  cameraPlayer1.Fovy = 45.0;
  cameraPlayer1.Up.Y = 1.0;
  cameraPlayer1.Target.Y = 1.0;
  cameraPlayer1.Position.Z = -3.0;
  cameraPlayer1.Position.Y = 1.0;
  const screenPlayer1 = LoadRenderTexture(Math.trunc(screenWidth / 2), screenHeight);
  cameraPlayer2.Fovy = 45.0;
  cameraPlayer2.Up.Y = 1.0;
  cameraPlayer2.Target.Y = 3.0;
  cameraPlayer2.Position.X = -3.0;
  cameraPlayer2.Position.Y = 3.0;
  const screenPlayer2 = LoadRenderTexture(Math.trunc(screenWidth / 2), screenHeight);
  const splitScreenRect = {
    X: 0.0,
    Y: 0.0,
    Width: screenPlayer1.Texture.Width,
    Height: -screenPlayer1.Texture.Height
  };
  SetTargetFPS(60);
  while (!WindowShouldClose()) {
    const offsetThisFrame = 10.0 * GetFrameTime();
    if (IsKeyDown(KeyW)) {
      cameraPlayer1.Position.Z += offsetThisFrame;
      cameraPlayer1.Target.Z += offsetThisFrame;
    } else if (IsKeyDown(KeyS)) {
      cameraPlayer1.Position.Z -= offsetThisFrame;
      cameraPlayer1.Target.Z -= offsetThisFrame;
    }
    if (IsKeyDown(KeyUp)) {
      cameraPlayer2.Position.X += offsetThisFrame;
      cameraPlayer2.Target.X += offsetThisFrame;
    } else if (IsKeyDown(KeyDown)) {
      cameraPlayer2.Position.X -= offsetThisFrame;
      cameraPlayer2.Target.X -= offsetThisFrame;
    }
    BeginTextureMode(screenPlayer1);
    ClearBackground(SkyBlue);
    BeginMode3D(cameraPlayer1);
    DrawScene();
    EndMode3D();
    DrawText("PLAYER1 W/S to move", 10, 10, 20, Red);
    EndTextureMode();
    BeginTextureMode(screenPlayer2);
    ClearBackground(SkyBlue);
    BeginMode3D(cameraPlayer2);
    DrawScene();
    EndMode3D();
    DrawText("PLAYER2 UP/DOWN to move", 10, 10, 20, Blue);
    EndTextureMode();
    BeginDrawing();
    ClearBackground(Black);
    DrawTextureRec(screenPlayer1.Texture, splitScreenRect, {
      X: 0,
      Y: 0
    }, White);
    DrawTextureRec(screenPlayer2.Texture, splitScreenRect, {
      X: screenWidth / 2.0,
      Y: 0
    }, White);
    EndDrawing();
  }
  UnloadRenderTexture(screenPlayer1);
  UnloadRenderTexture(screenPlayer2);
  CloseWindow();
}
main();
