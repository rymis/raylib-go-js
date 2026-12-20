// Port of the raylib-go example: core/3d_fps/main.go.

const $defer = (fn, ...args) => () => fn(...args);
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

// Movement constants
const gravity = 32.0;
const maxSpeed = 20.0;
const crouchSpeed = 5.0;
const jumpForce = 12.0;
const maxAccel = 150.0;
const friction = 0.86;
const airDrag = 0.98;
const control = 15.0;
const crouchHeight = 0.0;
const standHeight = 1.0;
const bottomHeight = 0.5;
// Global Variables
const sensitivity = NewVector2(0.001, 0.001);
const player = {
  Position: {
    X: 0,
    Y: 0,
    Z: 0
  },
  Velocity: {
    X: 0,
    Y: 0,
    Z: 0
  },
  Dir: {
    X: 0,
    Y: 0,
    Z: 0
  },
  IsGrounded: false
};
const lookRotation = NewVector2(0, 0);
let headTimer = 0.0;
let walkLerp = 0.0;
let headLerp = standHeight;
const lean = NewVector2(0, 0);
function main() {
  const $cleanup = [];
  try {
    // Initialization
    const screenWidth = 800;
    const screenHeight = 450;
    InitWindow(screenWidth, screenHeight, "raylib [core] example - 3d camera fps");
    $cleanup.push($defer(CloseWindow));
    const camera = {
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
    camera.Fovy = 60.0;
    camera.Projection = CameraPerspective;
    camera.Position = NewVector3(player.Position.X, player.Position.Y + (bottomHeight + headLerp), player.Position.Z);
    updateCameraFPS(camera);
    DisableCursor();
    SetTargetFPS(60);
    while (!WindowShouldClose()) {
      const delta = GetFrameTime();
      const mouseDelta = GetMouseDelta();
      lookRotation.X -= mouseDelta.X * sensitivity.X;
      lookRotation.Y += mouseDelta.Y * sensitivity.Y;
      // 2. Arrow keys look
      const keyLookSpeed = 2.0;
      if (IsKeyDown(KeyRight)) {
        lookRotation.X -= keyLookSpeed * delta;
      }
      if (IsKeyDown(KeyLeft)) {
        lookRotation.X += keyLookSpeed * delta;
      }
      if (IsKeyDown(KeyUp)) {
        lookRotation.Y -= keyLookSpeed * delta;
      }
      if (IsKeyDown(KeyDown)) {
        lookRotation.Y += keyLookSpeed * delta;
      }
      const sideway = b2f(IsKeyDown(KeyD)) - b2f(IsKeyDown(KeyA));
      const forward = b2f(IsKeyDown(KeyW)) - b2f(IsKeyDown(KeyS));
      const crouching = IsKeyDown(KeyLeftControl);
      updateBody(player, lookRotation.X, sideway, forward, IsKeyPressed(KeySpace), crouching);
      let targetHeight = standHeight;
      if (crouching) {
        targetHeight = crouchHeight;
      }
      headLerp = Lerp(headLerp, targetHeight, 20.0 * delta);
      camera.Position = NewVector3(player.Position.X, player.Position.Y + (bottomHeight + headLerp), player.Position.Z);
      if (player.IsGrounded && (forward !== 0 || sideway !== 0)) {
        headTimer += delta * 3.0;
        walkLerp = Lerp(walkLerp, 1.0, 10.0 * delta);
        camera.Fovy = Lerp(camera.Fovy, 55.0, 5.0 * delta);
      } else {
        walkLerp = Lerp(walkLerp, 0.0, 10.0 * delta);
        camera.Fovy = Lerp(camera.Fovy, 60.0, 5.0 * delta);
      }
      lean.X = Lerp(lean.X, sideway * 0.02, 10.0 * delta);
      lean.Y = Lerp(lean.Y, forward * 0.015, 10.0 * delta);
      updateCameraFPS(camera);
      BeginDrawing();
      ClearBackground(RayWhite);
      BeginMode3D(camera);
      drawLevel();
      EndMode3D();
      DrawRectangle(5, 5, 330, 75, Fade(SkyBlue, 0.5));
      DrawRectangleLines(5, 5, 330, 75, Blue);
      DrawText("Camera controls:", 15, 15, 10, Black);
      DrawText("- Move keys: W, A, S, D, Space, Left-Ctrl", 15, 30, 10, Black);
      DrawText("- Look around: arrow keys or mouse", 15, 45, 10, Black);
      const velLen = Vector2Length(NewVector2(player.Velocity.X, player.Velocity.Z));
      DrawText($format("- Velocity Len: (%06.3f)", velLen), 15, 60, 10, Black);
      EndDrawing();
    }
  } finally {
    while ($cleanup.length) $cleanup.pop()();
  }
}

// Helper function to convert bool to float32 (1.0 or 0.0)
function b2f(b) {
  if (b) {
    return 1.0;
  }
  return 0.0;
}

// Update body considering current world state
function updateBody(body, rot, side, forward, jumpPressed, crouchHold) {
  const input = NewVector2(side, -forward);
  const delta = GetFrameTime();
  if (!body.IsGrounded) {
    body.Velocity.Y -= gravity * delta;
  }
  if (body.IsGrounded && jumpPressed) {
    body.Velocity.Y = jumpForce;
    body.IsGrounded = false;
  }
  const rot64 = rot;
  const front = NewVector3(Math.sin(rot64), 0.0, Math.cos(rot64));
  const right = NewVector3(Math.cos(-rot64), 0.0, Math.sin(-rot64));
  const desiredDir = NewVector3(input.X * right.X + input.Y * front.X, 0.0, input.X * right.Z + input.Y * front.Z);
  body.Dir = Vector3Lerp(body.Dir, desiredDir, control * delta);
  let decel = airDrag;
  if (body.IsGrounded) {
    decel = friction;
  }
  let hvel = NewVector3(body.Velocity.X * decel, 0.0, body.Velocity.Z * decel);
  const hvelLength = Vector3Length(hvel);
  if (hvelLength < maxSpeed * 0.01) {
    hvel = NewVector3(0, 0, 0);
  }
  const speed = Vector3DotProduct(hvel, body.Dir);
  let maxSpd = maxSpeed;
  if (crouchHold) {
    maxSpd = crouchSpeed;
  }
  const accel = Clamp(maxSpd - speed, 0.0, maxAccel * delta);
  hvel.X += body.Dir.X * accel;
  hvel.Z += body.Dir.Z * accel;
  body.Velocity.X = hvel.X;
  body.Velocity.Z = hvel.Z;
  body.Position.X += body.Velocity.X * delta;
  body.Position.Y += body.Velocity.Y * delta;
  body.Position.Z += body.Velocity.Z * delta;
  if (body.Position.Y <= 0.0) {
    body.Position.Y = 0.0;
    body.Velocity.Y = 0.0;
    body.IsGrounded = true;
  }
}

// Update camera for FPS behaviour
function updateCameraFPS(camera) {
  const up = NewVector3(0.0, 1.0, 0.0);
  const targetOffset = NewVector3(0.0, 0.0, -1.0);
  const yaw = Vector3RotateByAxisAngle(targetOffset, up, lookRotation.X);
  let maxAngleUp = Vector3Angle(up, yaw);
  maxAngleUp -= 0.001;
  if (-lookRotation.Y > maxAngleUp) {
    lookRotation.Y = -maxAngleUp;
  }
  let maxAngleDown = Vector3Angle(Vector3Negate(up), yaw);
  maxAngleDown *= -1.0;
  maxAngleDown += 0.001;
  if (-lookRotation.Y < maxAngleDown) {
    lookRotation.Y = -maxAngleDown;
  }
  const right = Vector3Normalize(Vector3CrossProduct(yaw, up));
  let pitchAngle = -lookRotation.Y - lean.Y;
  const minPitch = -Math.PI / 2.0 + 0.0001;
  const maxPitch = Math.PI / 2.0 - 0.0001;
  pitchAngle = Clamp(pitchAngle, minPitch, maxPitch);
  const pitch = Vector3RotateByAxisAngle(yaw, right, pitchAngle);
  const headTimerPi = headTimer * Math.PI;
  const headSin = Math.sin(headTimerPi);
  const headCos = Math.cos(headTimerPi);
  const stepRotation = 0.01;
  camera.Up = Vector3RotateByAxisAngle(up, pitch, headSin * stepRotation + lean.X);
  // Camera BOB
  const bobSide = 0.1;
  const bobUp = 0.15;
  const bobbing = Vector3Scale(right, headSin * bobSide);
  bobbing.Y = Math.abs(headCos * bobUp);
  camera.Position = Vector3Add(camera.Position, Vector3Scale(bobbing, walkLerp));
  camera.Target = Vector3Add(camera.Position, pitch);
}

// Draw game level
function drawLevel() {
  const floorExtent = 25;
  const tileSize = 5.0;
  const tileColor1 = NewColor(150, 200, 200, 255);
  for (let y = -floorExtent; y < floorExtent; y++) {
    for (let x = -floorExtent; x < floorExtent; x++) {
      if ((y & 1) !== 0 && (x & 1) !== 0) {
        DrawPlane(NewVector3(x * tileSize, 0.0, y * tileSize), NewVector2(tileSize, tileSize), tileColor1);
      } else if ((y & 1) === 0 && (x & 1) === 0) {
        DrawPlane(NewVector3(x * tileSize, 0.0, y * tileSize), NewVector2(tileSize, tileSize), LightGray);
      }
    }
  }
  const towerSize = NewVector3(16.0, 32.0, 16.0);
  const towerColor = NewColor(150, 200, 200, 255);
  const towerPos = NewVector3(16.0, 16.0, 16.0);
  DrawCubeV(towerPos, towerSize, towerColor);
  DrawCubeWiresV(towerPos, towerSize, DarkBlue);
  towerPos.X *= -1;
  DrawCubeV(towerPos, towerSize, towerColor);
  DrawCubeWiresV(towerPos, towerSize, DarkBlue);
  towerPos.Z *= -1;
  DrawCubeV(towerPos, towerSize, towerColor);
  DrawCubeWiresV(towerPos, towerSize, DarkBlue);
  towerPos.X *= -1;
  DrawCubeV(towerPos, towerSize, towerColor);
  DrawCubeWiresV(towerPos, towerSize, DarkBlue);
  DrawSphere(NewVector3(300.0, 300.0, 0.0), 100.0, NewColor(255, 0, 0, 255));
}
main();
