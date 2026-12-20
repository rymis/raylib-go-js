// Port of the raylib-go example: shaders/ascii_rendering/main.go.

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
function main() {
  // Initialization
  const screenWidth = 800;
  const screenHeight = 450;
  InitWindow(screenWidth, screenHeight, "raylib [shaders] example - ascii rendering");
  const fudesumi = LoadTexture($asset("fudesumi.png"));
  const raysan = LoadTexture($asset("raysan.png"));
  const shader = LoadShader("", $asset("ascii.fs"));
  const resolutionLoc = GetShaderLocation(shader, "resolution");
  const fontSizeLoc = GetShaderLocation(shader, "fontSize");
  let fontSize = 9.0;
  const resolution = [screenWidth, screenHeight];
  SetShaderValue(shader, resolutionLoc, resolution, ShaderUniformVec2);
  const circlePos = NewVector2(40.0, screenHeight * 0.5);
  let circleSpeed = 1.0;
  const target = LoadRenderTexture(screenWidth, screenHeight);
  SetTargetFPS(60);
  while (!WindowShouldClose()) {
    circlePos.X += circleSpeed;
    if (circlePos.X > 200.0 || circlePos.X < 40.0) {
      circleSpeed *= -1;
    }
    if (IsKeyPressed(KeyLeft) && fontSize > 9.0) {
      fontSize -= 1.0;
    }
    if (IsKeyPressed(KeyRight) && fontSize < 15.0) {
      fontSize += 1.0;
    }
    SetShaderValue(shader, fontSizeLoc, [fontSize], ShaderUniformFloat);
    BeginTextureMode(target);
    ClearBackground(White);
    DrawTexture(fudesumi, 500, -30, White);
    DrawTextureV(raysan, circlePos, White);
    EndTextureMode();
    BeginDrawing();
    ClearBackground(RayWhite);
    BeginShaderMode(shader);
    const srcRec = NewRectangle(0, 0, target.Texture.Width, -target.Texture.Height);
    DrawTextureRec(target.Texture, srcRec, Vector2Zero(), White);
    EndShaderMode();
    DrawRectangle(0, 0, screenWidth, 40, Black);
    DrawText($format("Ascii effect - FontSize:%2.0f - [Left] -1 [Right] +1 ", fontSize), 120, 10, 20, LightGray);
    DrawFPS(10, 10);
    EndDrawing();
  }
  UnloadTexture(fudesumi);
  UnloadTexture(raysan);
  UnloadShader(shader);
  UnloadRenderTexture(target);
  CloseWindow();
}
main();
