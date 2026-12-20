// Port of the raylib-go example: text/raylib_fonts/main.go.

const $exampleDir = process.argv.at(-1).replace(/[^/\\]*$/, "");
const $asset = path => !path || /^(?:[A-Za-z]:|[/\\])/.test(path) ? path : $exampleDir + path;
const $copy = value => value === null || typeof value !== "object" ? value : Array.isArray(value) ? value.map($copy) : Object.fromEntries(Object.entries(value).map(([key, item]) => [key, $copy(item)]));
const maxFonts = 8;
function main() {
  const screenWidth = 800;
  const screenHeight = 450;
  InitWindow(screenWidth, screenHeight, "raylib [text] example - raylib fonts");
  const fonts = Array.from({
    length: maxFonts
  }, () => null);
  fonts[0] = LoadFont($asset("fonts/alagard.png"));
  fonts[1] = LoadFont($asset("fonts/pixelplay.png"));
  fonts[2] = LoadFont($asset("fonts/mecha.png"));
  fonts[3] = LoadFont($asset("fonts/setback.png"));
  fonts[4] = LoadFont($asset("fonts/romulus.png"));
  fonts[5] = LoadFont($asset("fonts/pixantiqua.png"));
  fonts[6] = LoadFont($asset("fonts/alpha_beta.png"));
  fonts[7] = LoadFont($asset("fonts/jupiter_crash.png"));
  const messages = ["ALAGARD FONT designed by Hewett Tsoi", "PIXELPLAY FONT designed by Aleksander Shevchuk", "MECHA FONT designed by Captain Falcon", "SETBACK FONT designed by Brian Kent (AEnigma)", "ROMULUS FONT designed by Hewett Tsoi", "PIXANTIQUA FONT designed by Gerhard Grossmann", "ALPHA_BETA FONT designed by Brian Kent (AEnigma)", "JUPITER_CRASH FONT designed by Brian Kent (AEnigma)"];
  const spacings = [2, 4, 8, 4, 3, 4, 4, 1];
  const positions = Array.from({
    length: maxFonts
  }, () => ({
    X: 0,
    Y: 0
  }));
  let i = 0;
  for (i = 0; i < maxFonts; i++) {
    const x = Math.trunc(screenWidth / 2) - (MeasureTextEx(fonts[i], messages[i], fonts[i].BaseSize * 2, spacings[i]).X / 2 | 0);
    const y = 60 + fonts[i].BaseSize + 45 * i;
    positions[i] = NewVector2(x, y);
  }
  positions[3].Y += 8;
  positions[4].Y += 2;
  positions[7].Y -= 8;
  const colors = [$copy(Maroon), $copy(Orange), $copy(DarkGreen), $copy(DarkBlue), $copy(DarkPurple), $copy(Lime), $copy(Gold), $copy(DarkBrown)];
  SetTargetFPS(60);
  while (!WindowShouldClose()) {
    BeginDrawing();
    ClearBackground(RayWhite);
    DrawText("free fonts included with raylib", 250, 20, 20, DarkGray);
    DrawLine(220, 50, 590, 50, DarkGray);
    for (i = 0; i < maxFonts; i++) {
      DrawTextEx(fonts[i], messages[i], positions[i], fonts[i].BaseSize * 2, spacings[i], colors[i]);
    }
    EndDrawing();
  }
  for (i = 0; i < maxFonts; i++) {
    UnloadFont(fonts[i]);
  }
  CloseWindow();
}
main();
