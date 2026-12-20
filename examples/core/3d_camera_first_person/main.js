// Port of the raylib-go example: core/3d_camera_first_person/main.go.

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
const maxColumns = 20;
const screenWidth = 800;
const screenHeight = 450;
const False = 0;
const True = 1;
const camModes = {
  [CameraFree]: "FREE",
  [CameraOrbital]: "ORBITAL",
  [CameraFirstPerson]: "FIRST PERSON",
  [CameraThirdPerson]: "THIRD PERSON"
};
const camProjections = {
  [CameraPerspective]: "PERSPECTIVE",
  [CameraOrthographic]: "ORTHOGRAPHIC"
};
function main() {
  InitWindow(screenWidth, screenHeight, "raylib [core] example - 3d camera first person");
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
  camera.Position = NewVector3(0.0, 2.0, 4.0);
  camera.Target = NewVector3(0.0, 2.0, 0.0);
  camera.Up = NewVector3(0.0, 1.0, 0.0);
  camera.Fovy = 60.0;
  camera.Projection = CameraPerspective;
  let cameraMode = CameraFirstPerson;
  const heights = Array.from({
    length: maxColumns
  }, () => 0);
  const positions = Array.from({
    length: maxColumns
  }, () => ({
    X: 0,
    Y: 0,
    Z: 0
  }));
  const colors = Array.from({
    length: maxColumns
  }, () => ({
    R: 0,
    G: 0,
    B: 0,
    A: 0
  }));
  for (let i = 0; i < maxColumns; i++) {
    heights[i] = rndF(1, 12);
    positions[i] = NewVector3(rndF(-15, 15), heights[i] / 2, rndF(-15, 15));
    colors[i] = NewColor(rndU(20, 255), rndU(10, 55), 30, 255);
  }
  DisableCursor();
  SetTargetFPS(60);
  while (!WindowShouldClose()) {
    if (IsKeyPressed(KeyOne)) {
      cameraMode = CameraFree;
      camera.Up = NewVector3(0.0, 1.0, 0.0);
    }
    if (IsKeyPressed(KeyTwo)) {
      cameraMode = CameraFirstPerson;
      camera.Up = NewVector3(0.0, 1.0, 0.0);
    }
    if (IsKeyPressed(KeyThree)) {
      cameraMode = CameraThirdPerson;
      camera.Up = NewVector3(0.0, 1.0, 0.0);
    }
    if (IsKeyPressed(KeyFour)) {
      cameraMode = CameraOrbital;
      camera.Up = NewVector3(0.0, 1.0, 0.0);
    }
    if (IsKeyPressed(KeyP)) {
      cameraMode = CameraThirdPerson;
      if (camera.Projection === CameraPerspective) {
        camera.Position = NewVector3(0.0, 2.0, -100.0);
        camera.Target = NewVector3(0.0, 2.0, 0.0);
        camera.Up = NewVector3(0.0, 1.0, 0.0);
        camera.Projection = CameraOrthographic;
        camera.Fovy = 20.0;
        CameraYaw(camera, -135 * Deg2rad, True);
        CameraPitch(camera, -45 * Deg2rad, True, True, False);
      } else if (camera.Projection === CameraOrthographic) {
        camera.Position = NewVector3(0.0, 2.0, 10.0);
        camera.Target = NewVector3(0.0, 2.0, 0.0);
        camera.Up = NewVector3(0.0, 1.0, 0.0);
        camera.Projection = CameraPerspective;
        camera.Fovy = 60.0;
      }
    }
    UpdateCamera(camera, cameraMode);
    BeginDrawing();
    ClearBackground(RayWhite);
    BeginMode3D(camera);
    DrawPlane(NewVector3(0.0, 0.0, 0.0), NewVector2(32.0, 32.0), LightGray);
    DrawCube(NewVector3(-16.0, 2.5, 0.0), 1.0, 5.0, 32.0, Blue);
    DrawCube(NewVector3(16.0, 2.5, 0.0), 1.0, 5.0, 32.0, Lime);
    DrawCube(NewVector3(0.0, 2.5, 16.0), 32.0, 5.0, 1.0, Gold);
    for (let i = 0; i < maxColumns; i++) {
      DrawCube(positions[i], 2.0, heights[i], 2.0, colors[i]);
      DrawCubeWires(positions[i], 2.0, heights[i], 2.0, Maroon);
    }
    if (cameraMode === CameraThirdPerson) {
      DrawCube(camera.Target, 0.5, 0.5, 0.5, Purple);
      DrawCubeWires(camera.Target, 0.5, 0.5, 0.5, DarkPurple);
    }
    EndMode3D();
    DrawRectangle(5, 5, 330, 100, Fade(SkyBlue, 0.5));
    DrawRectangleLines(5, 5, 330, 100, Blue);
    DrawText("Camera controls:", 15, 15, 10, Black);
    DrawText("- Move keys: W, A, S, D, Space, Left-Ctrl", 15, 30, 10, Black);
    DrawText("- Look around: arrow keys or mouse", 15, 45, 10, Black);
    DrawText("- Camera mode keys: 1,2,3,4", 15, 60, 10, Black);
    DrawText("- Zoom keys: num-plus, num-minus or mouse scroll", 15, 75, 10, Black);
    DrawText("- Camera projection key: P", 15, 90, 10, Black);
    DrawRectangle(600, 5, 195, 100, Fade(SkyBlue, 0.5));
    DrawRectangleLines(600, 5, 195, 100, Blue);
    DrawText("Camera status:", 610, 15, 10, Black);
    DrawText(s2T("Mode:", camModes[cameraMode]), 610, 30, 10, Black);
    DrawText(s2T("Projection:", camProjections[camera.Projection]), 610, 45, 10, Black);
    DrawText(s2T("Position:", v2T(camera.Position)), 610, 60, 10, Black);
    DrawText(s2T("Target:", v2T(camera.Target)), 610, 75, 10, Black);
    DrawText(s2T("Up:", v2T(camera.Up)), 610, 90, 10, Black);
    EndDrawing();
  }
  CloseWindow();
}

// rndU generates a random uint8 value between min and max
function rndU(min, max) {
  return GetRandomValue(min, max) & 255;
}

// rndF generates a random float32 value between min and max
function rndF(min, max) {
  return GetRandomValue(min, max);
}

// s2t generates a Status item string from a name and value
function s2T(name, value) {
  return ` - ${name} ${value}`;
}

// v2T generates a string from a rl.Vector3
function v2T(v) {
  return $format("%6.3f, %6.3f, %6.3f", v.X, v.Y, v.Z);
}
main();
