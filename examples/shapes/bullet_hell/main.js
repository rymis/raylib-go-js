// Port of the raylib-go example: shapes/bullet_hell/main.go.

const $copy = value => value === null || typeof value !== "object" ? value : Array.isArray(value) ? value.map($copy) : Object.fromEntries(Object.entries(value).map(([key, item]) => [key, $copy(item)]));
const $defer = (fn, ...args) => () => fn(...args);
const maxBullets = 500000;
function main() {
  const $cleanup = [];
  try {
    // Initialization
    const screenWidth = 800;
    const screenHeight = 450;
    InitWindow(screenWidth, screenHeight, "raylib [shapes] example - bullet hell");
    $cleanup.push($defer(CloseWindow));
    const bullets = Array.from({
      length: maxBullets
    }, () => ({
      Position: {
        X: 0,
        Y: 0
      },
      Acceleration: {
        X: 0,
        Y: 0
      },
      Disabled: false,
      Color: {
        R: 0,
        G: 0,
        B: 0,
        A: 0
      }
    }));
    let bulletCount = 0;
    let bulletDisabledCount = 0;
    const bulletRadius = 10;
    let bulletSpeed = 3.0;
    let bulletRows = 6;
    const bulletColor = [$copy(Red), $copy(Blue)];
    let baseDirection = 0;
    let angleIncrement = 5;
    let spawnCooldown = 2;
    let spawnCooldownTimer = spawnCooldown;
    let magicCircleRotation = 0;
    const bulletTexture = LoadRenderTexture(24, 24);
    $cleanup.push($defer(UnloadRenderTexture, bulletTexture));
    BeginTextureMode(bulletTexture);
    DrawCircle(12, 12, bulletRadius, White);
    DrawCircleLines(12, 12, bulletRadius, Black);
    EndTextureMode();
    let drawInPerformanceMode = true;
    SetTargetFPS(60);
    while (!WindowShouldClose()) {
      if (bulletCount >= maxBullets) {
        bulletCount = 0;
        bulletDisabledCount = 0;
      }
      spawnCooldownTimer--;
      if (spawnCooldownTimer < 0) {
        spawnCooldownTimer = spawnCooldown;
        const degreesPerRow = 360.0 / bulletRows;
        for (let row = 0; row < bulletRows; row++) {
          if (bulletCount < maxBullets) {
            bullets[bulletCount].Position = NewVector2(screenWidth / 2.0, screenHeight / 2.0);
            bullets[bulletCount].Disabled = false;
            bullets[bulletCount].Color = $copy(bulletColor[row % 2]);
            const bulletDirection = baseDirection + degreesPerRow * row;
            const rad = bulletDirection * Deg2rad;
            bullets[bulletCount].Acceleration = NewVector2(bulletSpeed * Math.cos(rad), bulletSpeed * Math.sin(rad));
            bulletCount++;
          }
        }
        baseDirection += angleIncrement;
      }
      for (let i = 0; i < bulletCount; i++) {
        if (!bullets[i].Disabled) {
          bullets[i].Position.X += bullets[i].Acceleration.X;
          bullets[i].Position.Y += bullets[i].Acceleration.Y;
          if (bullets[i].Position.X < -bulletRadius * 2 || bullets[i].Position.X > screenWidth + bulletRadius * 2 || bullets[i].Position.Y < -bulletRadius * 2 || bullets[i].Position.Y > screenHeight + bulletRadius * 2) {
            bullets[i].Disabled = true;
            bulletDisabledCount++;
          }
        }
      }
      if ((IsKeyPressed(KeyRight) || IsKeyPressed(KeyD)) && bulletRows < 359) {
        bulletRows++;
      }
      if ((IsKeyPressed(KeyLeft) || IsKeyPressed(KeyA)) && bulletRows > 1) {
        bulletRows--;
      }
      if (IsKeyPressed(KeyUp) || IsKeyPressed(KeyW)) {
        bulletSpeed += 0.25;
      }
      if ((IsKeyPressed(KeyDown) || IsKeyPressed(KeyS)) && bulletSpeed > 0.50) {
        bulletSpeed -= 0.25;
      }
      if (IsKeyPressed(KeyZ) && spawnCooldown > 1) {
        spawnCooldown--;
      }
      if (IsKeyPressed(KeyX)) {
        spawnCooldown++;
      }
      if (IsKeyPressed(KeyEnter)) {
        drawInPerformanceMode = !drawInPerformanceMode;
      }
      if (IsKeyDown(KeySpace)) {
        angleIncrement = (angleIncrement + 1) % 360;
      }
      if (IsKeyPressed(KeyC)) {
        bulletCount = 0;
        bulletDisabledCount = 0;
      }
      BeginDrawing();
      ClearBackground(RayWhite);
      magicCircleRotation++;
      const centerRec = NewRectangle(screenWidth / 2.0, screenHeight / 2.0, 120, 120);
      const centerOrigin = NewVector2(60.0, 60.0);
      DrawRectanglePro(centerRec, centerOrigin, magicCircleRotation, Purple);
      DrawRectanglePro(centerRec, centerOrigin, magicCircleRotation + 45, Purple);
      DrawCircleLines(Math.trunc(screenWidth / 2) | 0, Math.trunc(screenHeight / 2) | 0, 70, Black);
      DrawCircleLines(Math.trunc(screenWidth / 2) | 0, Math.trunc(screenHeight / 2) | 0, 50, Black);
      DrawCircleLines(Math.trunc(screenWidth / 2) | 0, Math.trunc(screenHeight / 2) | 0, 30, Black);
      if (drawInPerformanceMode) {
        const texWidth = bulletTexture.Texture.Width;
        const texHeight = bulletTexture.Texture.Height;
        for (let i = 0; i < bulletCount; i++) {
          if (!bullets[i].Disabled) {
            DrawTexture(bulletTexture.Texture, bullets[i].Position.X - texWidth * 0.5 | 0, bullets[i].Position.Y - texHeight * 0.5 | 0, bullets[i].Color);
          }
        }
      } else {
        for (let i = 0; i < bulletCount; i++) {
          if (!bullets[i].Disabled) {
            DrawCircleV(bullets[i].Position, bulletRadius, bullets[i].Color);
            DrawCircleLines(bullets[i].Position.X | 0, bullets[i].Position.Y | 0, bulletRadius, Black);
          }
        }
      }
      const bgOverlay = NewColor(0, 0, 0, 200);
      DrawRectangle(10, 10, 280, 150, bgOverlay);
      DrawText("Controls:", 20, 20, 10, LightGray);
      DrawText("- Right/Left or A/D: Change rows number", 40, 40, 10, LightGray);
      DrawText("- Up/Down or W/S: Change bullet speed", 40, 60, 10, LightGray);
      DrawText("- Z or X: Change spawn cooldown", 40, 80, 10, LightGray);
      DrawText("- Space (Hold): Change the angle increment", 40, 100, 10, LightGray);
      DrawText("- Enter: Switch draw method (Performance)", 40, 120, 10, LightGray);
      DrawText("- C: Clear bullets", 40, 140, 10, LightGray);
      DrawRectangle(610, 10, 170, 30, bgOverlay);
      if (drawInPerformanceMode) {
        DrawText("Draw method: DrawTexture(*)", 620, 20, 10, Green);
      } else {
        DrawText("Draw method: DrawCircle(*)", 620, 20, 10, Red);
      }
      DrawRectangle(135, 410, 530, 30, bgOverlay);
      DrawText(`[ FPS: ${Math.trunc(GetFPS())}, Bullets: ${Math.trunc(bulletCount - bulletDisabledCount)}, Rows: ${Math.trunc(bulletRows)}, Bullet speed: ${Number(bulletSpeed).toFixed(2)}, Angle increment per frame: ${Math.trunc(angleIncrement)}, Cooldown: ${Number(spawnCooldown).toFixed(0)} ]`, 155, 420, 10, Green);
      EndDrawing();
    }
  } finally {
    while ($cleanup.length) $cleanup.pop()();
  }
}
main();
