// Port of the raylib-go example: core/2d_camera_platformer/main.go.

const $copy = value => value === null || typeof value !== "object" ? value : Array.isArray(value) ? value.map($copy) : Object.fromEntries(Object.entries(value).map(([key, item]) => [key, $copy(item)]));
const screenWidth = 800;
const screenHeight = 450;
const gravity = 400;
const playerJumpSpeed = 350.0;
const playerHORSpeed = 200.0;
// These 3 variables are used only for camera 4,
// but they need to be declared on module level
// for camera 4 to work (static in C)
let eveningOut = false;
const evenOutSpeed = 700;
let evenOutTarget = 0;
function main() {
  InitWindow(screenWidth, screenHeight, "raylib [core] example - 2d camera platformer");
  const player = {
    position: NewVector2(400, 280),
    speed: 0,
    canJump: false
  };
  const envItems = [{
    rect: {
      X: 0,
      Y: 0,
      Width: 1000,
      Height: 400
    },
    blocking: false,
    color: $copy(LightGray)
  }, {
    rect: {
      X: 0,
      Y: 400,
      Width: 1000,
      Height: 200
    },
    blocking: true,
    color: $copy(Gray)
  }, {
    rect: {
      X: 300,
      Y: 200,
      Width: 400,
      Height: 10
    },
    blocking: true,
    color: $copy(Gray)
  }, {
    rect: {
      X: 250,
      Y: 300,
      Width: 100,
      Height: 10
    },
    blocking: true,
    color: $copy(Gray)
  }, {
    rect: {
      X: 650,
      Y: 300,
      Width: 100,
      Height: 10
    },
    blocking: true,
    color: $copy(Gray)
  }];
  const camera = {
    Offset: {
      X: screenWidth / 2,
      Y: screenHeight / 2
    },
    Target: $copy(player.position),
    Rotation: 0,
    Zoom: 1
  };
  const cameraUpdaters = [updateCameraCenter, updateCameraCenterInsideMap, updateCameraCenterSmoothFollow, updateCameraEvenOutOnLanding, updateCameraPlayerBoundsPush];
  const cameraDescriptions = ["1. Follow player center", "2. Follow player center, but clamp to map edges", "3. Follow player center; smoothed", "4. Follow player center horizontally; update player center vertically after landing", "5. Player push camera on getting too close to screen edge"];
  let cameraOption = 0;
  SetTargetFPS(60);
  while (!WindowShouldClose()) {
    const deltaTime = GetFrameTime();
    updatePlayer(player, envItems, deltaTime);
    camera.Zoom += GetMouseWheelMove() * 0.05;
    camera.Zoom = clamp(camera.Zoom, 0.25, 3);
    if (IsKeyPressed(KeyC)) {
      cameraOption = (cameraOption + 1) % (cameraUpdaters?.length ?? 0);
    }
    cameraUpdaters[cameraOption](camera, player, envItems, deltaTime);
    BeginDrawing();
    ClearBackground(RayWhite);
    BeginMode2D(camera);
    for (const item of envItems ?? []) {
      DrawRectangleRec(item.rect, item.color);
    }
    const playerRect = {
      X: player.position.X - 20,
      Y: player.position.Y - 40,
      Width: 40,
      Height: 40
    };
    DrawRectangleRec(playerRect, Red);
    DrawCircleV(player.position, 5, Gold);
    EndMode2D();
    DrawText("Controls:", 20, 20, 10, Black);
    DrawText(" - Right/Left to move", 40, 40, 10, DarkGray);
    DrawText(" - Space to jump", 40, 60, 10, DarkGray);
    DrawText(" - Mouse Wheel to Zoom in-out, R to reset zoom", 40, 80, 10, DarkGray);
    DrawText(" - C to change camera mode", 20, 100, 10, Black);
    DrawText("Current Camera Mode:", 20, 120, 10, DarkGray);
    DrawText(cameraDescriptions[cameraOption], 40, 140, 10, DarkGray);
    EndDrawing();
  }
  CloseWindow();
}
function updatePlayer(player, envItems, delta) {
  if (IsKeyDown(KeyLeft)) {
    player.position.X -= playerHORSpeed * delta;
  }
  if (IsKeyDown(KeyRight)) {
    player.position.X += playerHORSpeed * delta;
  }
  if (IsKeyDown(KeySpace) && player.canJump) {
    player.speed = -playerJumpSpeed;
    player.canJump = false;
  }
  let hitObstacle = false;
  for (const item of envItems ?? []) {
    if (item.blocking && item.rect.X <= player.position.X && item.rect.X + item.rect.Width >= player.position.X && item.rect.Y >= player.position.Y && item.rect.Y <= player.position.Y + player.speed * delta) {
      hitObstacle = true;
      player.speed = 0;
      player.position.Y = item.rect.Y;
      break;
    }
  }
  if (!hitObstacle) {
    player.position.Y += player.speed * delta;
    player.speed += gravity * delta;
    player.canJump = false;
  } else {
    player.canJump = true;
  }
}
function updateCameraCenter(camera, player, $unused0, $unused1) {
  camera.Offset = {
    X: screenWidth / 2,
    Y: screenHeight / 2
  };
  camera.Target = $copy(player.position);
}
function updateCameraCenterInsideMap(camera, player, envItems, $unused0) {
  camera.Offset = {
    X: screenWidth / 2,
    Y: screenHeight / 2
  };
  camera.Target = $copy(player.position);
  let minX = 1000;
  let minY = 1000;
  let maxX = -1000;
  let maxY = -10000;
  for (const item of envItems ?? []) {
    minX = Math.min(item.rect.X, minX);
    maxX = Math.max(item.rect.X + item.rect.Width, maxX);
    minY = Math.min(item.rect.Y, minY);
    maxY = Math.max(item.rect.Y + item.rect.Height, maxY);
  }
  const maxV = GetWorldToScreen2D({
    X: maxX,
    Y: maxY
  }, camera);
  const minV = GetWorldToScreen2D({
    X: minX,
    Y: minY
  }, camera);
  if (maxV.X < screenWidth) {
    camera.Offset.X = screenWidth - (maxV.X - screenWidth / 2);
  }
  if (maxV.Y < screenHeight) {
    camera.Offset.Y = screenHeight - (maxV.Y - screenHeight / 2);
  }
  if (minV.X > 0) {
    camera.Offset.X = screenWidth / 2 - minV.X;
  }
  if (minV.Y > 0) {
    camera.Offset.Y = screenHeight / 2 - minV.Y;
  }
}
function updateCameraCenterSmoothFollow(camera, player, $unused0, delta) {
  const minSpeed = 30.0;
  const minEffectLength = 10.0;
  const fractionSpeed = 0.8;
  camera.Offset = {
    X: screenWidth / 2,
    Y: screenHeight / 2
  };
  const diff = Vector2Subtract(player.position, camera.Target);
  const length = Vector2Length(diff);
  if (length > minEffectLength) {
    const speed = Math.max(fractionSpeed * length, minSpeed);
    camera.Target = Vector2Add(camera.Target, Vector2Scale(diff, speed * delta / length));
  }
}
function updateCameraEvenOutOnLanding(camera, player, $unused0, delta) {
  camera.Offset = {
    X: screenWidth / 2,
    Y: screenHeight / 2
  };
  camera.Target.X = player.position.X;
  if (eveningOut) {
    if (evenOutTarget > camera.Target.Y) {
      camera.Target.Y += evenOutSpeed * delta;
      if (camera.Target.Y > evenOutTarget) {
        camera.Target.Y = evenOutTarget;
        eveningOut = false;
      }
    } else {
      camera.Target.Y -= evenOutSpeed * delta;
      if (camera.Target.Y < evenOutTarget) {
        camera.Target.Y = evenOutTarget;
        eveningOut = false;
      }
    }
  } else {
    if (player.canJump && player.speed === 0 && player.position.Y !== camera.Target.Y) {
      eveningOut = true;
      evenOutTarget = player.position.Y;
    }
  }
}
function updateCameraPlayerBoundsPush(camera, player, $unused0, $unused1) {
  const bbox = {
    X: 0.2,
    Y: 0.2
  };
  const bboxWorldMin = GetScreenToWorld2D({
    X: (1 - bbox.X) * 0.5 * screenWidth,
    Y: (1 - bbox.Y) * 0.5 * screenHeight
  }, camera);
  const bboxWorldMax = GetScreenToWorld2D({
    X: (1 + bbox.X) * 0.5 * screenWidth,
    Y: (1 + bbox.Y) * 0.5 * screenHeight
  }, camera);
  camera.Offset = {
    X: (1 - bbox.X) * 0.5 * screenWidth,
    Y: (1 - bbox.Y) * 0.5 * screenHeight
  };
  if (player.position.X < bboxWorldMin.X) {
    camera.Target.X = player.position.X;
  }
  if (player.position.Y < bboxWorldMin.Y) {
    camera.Target.Y = player.position.Y;
  }
  if (player.position.X > bboxWorldMax.X) {
    camera.Target.X = bboxWorldMin.X + (player.position.X - bboxWorldMax.X);
  }
  if (player.position.Y > bboxWorldMax.Y) {
    camera.Target.Y = bboxWorldMin.Y + (player.position.Y - bboxWorldMax.Y);
  }
}
function clamp(zoom, min, max) {
  if (zoom < min) {
    return min;
  }
  if (zoom > max) {
    return max;
  }
  return zoom;
}
main();
