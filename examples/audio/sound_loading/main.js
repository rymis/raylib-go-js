// Port of the raylib-go example: audio/sound_loading/main.go.

const $exampleDir = process.argv.at(-1).replace(/[^/\\]*$/, "");
const $asset = path => !path || /^(?:[A-Za-z]:|[/\\])/.test(path) ? path : $exampleDir + path;
function main() {
  InitWindow(800, 450, "raylib [audio] example - sound loading and playing");
  InitAudioDevice();
  const fxWav = LoadSound($asset("weird.wav"));
  const fxOgg = LoadSound($asset("tanatana.ogg"));
  SetTargetFPS(60);
  while (!WindowShouldClose()) {
    if (IsKeyPressed(KeySpace)) {
      PlaySound(fxWav);
    }
    if (IsKeyPressed(KeyEnter)) {
      PlaySound(fxOgg);
    }
    BeginDrawing();
    ClearBackground(RayWhite);
    DrawText("Press SPACE to PLAY the WAV sound!", 200, 180, 20, LightGray);
    DrawText("Press ENTER to PLAY the OGG sound!", 200, 220, 20, LightGray);
    EndDrawing();
  }
  UnloadSound(fxWav);
  UnloadSound(fxOgg);
  CloseAudioDevice();
  CloseWindow();
}
main();
