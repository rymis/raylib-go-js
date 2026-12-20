// Port of the raylib-go example: textures/textures_sprite_anim/main.go.

const $exampleDir = process.argv.at(-1).replace(/[^/\\]*$/, "");
const $asset = path => !path || /^(?:[A-Za-z]:|[/\\])/.test(path) ? path : $exampleDir + path;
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
const maxFrameSpeed = 15;
const minFrameSpeed = 1;
function main() {
  const screenWidth = 800;
  const screenHeight = 450;
  InitWindow(screenWidth, screenHeight, "raylib [textures] example - texture loading and drawing");
  const scarfy = LoadTexture($asset("scarfy.png"));
  const position = NewVector2(350.0, 280.0);
  const frameRec = NewRectangle(0, 0, Math.trunc(scarfy.Width / 6), scarfy.Height);
  let currentFrame = 0;
  let framesCounter = 0;
  let framesSpeed = 8;
  SetTargetFPS(60);
  while (!WindowShouldClose()) {
    framesCounter++;
    if (framesCounter >= Math.trunc(60 / framesSpeed)) {
      framesCounter = 0;
      currentFrame++;
      if (currentFrame > 5) {
        currentFrame = 0;
      }
      frameRec.X = currentFrame * scarfy.Width / 6;
    }
    if (IsKeyPressed(KeyRight)) {
      framesSpeed++;
    } else if (IsKeyPressed(KeyLeft)) {
      framesSpeed--;
    }
    if (framesSpeed > maxFrameSpeed) {
      framesSpeed = maxFrameSpeed;
    } else if (framesSpeed < minFrameSpeed) {
      framesSpeed = minFrameSpeed;
    }
    BeginDrawing();
    ClearBackground(RayWhite);
    DrawTexture(scarfy, 15, 40, White);
    DrawRectangleLines(15, 40, scarfy.Width, scarfy.Height, Lime);
    DrawRectangleLines(15 + (frameRec.X | 0), 40 + (frameRec.Y | 0), frameRec.Width | 0, frameRec.Height | 0, Red);
    DrawText("FRAME SPEED: ", 165, 210, 10, DarkGray);
    DrawText($format("%02d FPS", framesSpeed), 575, 210, 10, DarkGray);
    DrawText("PRESS RIGHT/LEFT KEYS to CHANGE SPEED!", 290, 240, 10, DarkGray);
    for (let i = 0; i < maxFrameSpeed; i++) {
      if (i < framesSpeed) {
        DrawRectangle(250 + 21 * i | 0, 205, 20, 20, Red);
      }
      DrawRectangleLines(250 + 21 * i | 0, 205, 20, 20, Maroon);
    }
    DrawTextureRec(scarfy, frameRec, position, White);
    DrawText("(c) Scarfy sprite by Eiden Marsal", screenWidth - 200, screenHeight - 20, 10, Gray);
    EndDrawing();
  }
  UnloadTexture(scarfy);
  CloseWindow();
}
main();
