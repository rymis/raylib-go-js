// Port of the raylib-go example: audio/sound_multi/main.go.

const $exampleDir = process.argv.at(-1).replace(/[^/\\]*$/, "");
const $asset = path => !path || /^(?:[A-Za-z]:|[/\\])/.test(path) ? path : $exampleDir + path;

/*******************************************************************************************
*
*   raylib [audio] example - Playing sound multiple times
*
*   Example originally created with raylib 4.6
*
*   Example licensed under an unmodified zlib/libpng license, which is an OSI-certified,
*   BSD-like license that allows static linking with closed source software
*
*   Copyright (c) 2023 Jeffery Myers (@JeffM2501)
*
********************************************************************************************/
const screenWidth = 800;
const screenHeight = 450;
const maxSounds = 10;
const soundArray = Array.from({
  length: 10
}, () => null);
let currentSound = 0;
function main() {
  InitWindow(screenWidth, screenHeight, "raylib [audio] example - playing sound multiple times");
  InitAudioDevice();
  soundArray[0] = LoadSound($asset("sound.wav"));
  for (let i = 1; i < maxSounds; i++) {
    soundArray[i] = LoadSoundAlias(soundArray[0]);
  }
  SetTargetFPS(60);
  while (!WindowShouldClose()) {
    if (IsKeyPressed(KeySpace)) {
      PlaySound(soundArray[currentSound]);
      currentSound++;
      if (currentSound >= maxSounds) {
        currentSound = 0;
      }
    }
    BeginDrawing();
    ClearBackground(RayWhite);
    DrawText("Press SPACE to PLAY a WAV sound!", 200, 180, 20, LightGray);
    EndDrawing();
  }
  // Aliases share the source's samples and must be released first.
  for (const alias of soundArray.slice(1)) UnloadSoundAlias(alias);
  UnloadSound(soundArray[0]);
  CloseAudioDevice();
  CloseWindow();
}
main();
