// Port of the raylib-go example: audio/stream_effects/main.go.

const $exampleDir = process.argv.at(-1).replace(/[^/\\]*$/, "");
const $asset = path => !path || /^(?:[A-Za-z]:|[/\\])/.test(path) ? path : $exampleDir + path;
const $copy = value => value === null || typeof value !== "object" ? value : Array.isArray(value) ? value.map($copy) : Object.fromEntries(Object.entries(value).map(([key, item]) => [key, $copy(item)]));
/*******************************************************************************************
*
*   raylib [audio] example - stream effects
*
*   Example originally created with raylib 4.2, last time updated with raylib 5.0
*
*   Example licensed under an unmodified zlib/libpng license, which is an OSI-certified,
*   BSD-like license that allows static linking with closed source software
*
*   Copyright (c) 2022-2025 Ramon Santamaria (@raysan5)
*
********************************************************************************************/
const screenWidth = 800;
const screenHeight = 450;
function main() {
  InitWindow(screenWidth, screenHeight, "raylib [audio] example - stream effects");
  InitAudioDevice();
  const music = LoadMusicStream($asset("country.mp3"));
  PlayMusicStream(music);
  let timePlayed = 0;
  let pause = false;
  let enableEffectLPF = false;
  let enableEffectDelay = false;
  SetTargetFPS(60);
  while (!WindowShouldClose()) {
    UpdateMusicStream(music);
    if (IsKeyPressed(KeySpace)) {
      StopMusicStream(music);
      PlayMusicStream(music);
    }
    if (IsKeyPressed(KeyP)) {
      pause = !pause;
      if (pause) {
        PauseMusicStream(music);
      } else {
        ResumeMusicStream(music);
      }
    }
    if (IsKeyPressed(KeyF)) {
      enableEffectLPF = !enableEffectLPF;
      if (enableEffectLPF) {
        AttachAudioStreamProcessor(music.Stream, AudioProcessEffectLPF);
      } else {
        DetachAudioStreamProcessor(music.Stream, AudioProcessEffectLPF);
      }
    }
    if (IsKeyPressed(KeyD)) {
      enableEffectDelay = !enableEffectDelay;
      if (enableEffectDelay) {
        AttachAudioStreamProcessor(music.Stream, AudioProcessEffectDelay);
      } else {
        DetachAudioStreamProcessor(music.Stream, AudioProcessEffectDelay);
      }
    }
    timePlayed = GetMusicTimePlayed(music) / GetMusicTimeLength(music);
    if (timePlayed > 1) {
      timePlayed = 1;
    }
    BeginDrawing();
    ClearBackground(RayWhite);
    DrawText("MUSIC SHOULD BE PLAYING!", 245, 150, 20, LightGray);
    DrawRectangle(200, 180, 400, 12, LightGray);
    DrawRectangle(200, 180, timePlayed * 400 | 0, 12, Maroon);
    DrawRectangleLines(200, 180, 400, 12, Gray);
    DrawText("PRESS SPACE TO RESTART MUSIC", 215, 230, 20, LightGray);
    DrawText("PRESS P TO PAUSE/RESUME MUSIC", 208, 260, 20, LightGray);
    DrawText(`PRESS F TO TOGGLE LPF EFFECT: ${onOff(enableEffectLPF)}`, 200, 320, 20, Gray);
    DrawText(`PRESS D TO TOGGLE DELAY EFFECT: ${onOff(enableEffectDelay)}`, 180, 350, 20, Gray);
    EndDrawing();
  }
  UnloadMusicStream(music);
  CloseAudioDevice();
  CloseWindow();
}

// Each callback runs in its own runtime, so its persistent state must live
// on the function inside that runtime rather than in outer script variables.
function AudioProcessEffectLPF(samples, frames) {
  const low = AudioProcessEffectLPF.low ??= [0, 0];
  const cutoff = 70 / 44100;
  const k = cutoff / (cutoff + 0.1591549431);
  for (let i = 0; i < frames * 2; i += 2) {
    low[0] += k * (samples[i] - low[0]);
    low[1] += k * (samples[i + 1] - low[1]);
    samples[i] = low[0];
    samples[i + 1] = low[1];
  }
}
function AudioProcessEffectDelay(samples, frames) {
  const delay = AudioProcessEffectDelay.delay ??= new Float32Array(48000 * 2);
  let write = AudioProcessEffectDelay.write ?? 0;
  for (let i = 0; i < frames * 2; i += 2) {
    const read = (write + 2) % delay.length;
    samples[i] = delay[write] = 0.5 * (samples[i] + delay[read]);
    samples[i + 1] = delay[write + 1] = 0.5 * (samples[i + 1] + delay[read + 1]);
    write = (write + 2) % delay.length;
  }
  AudioProcessEffectDelay.write = write;
}
function onOff(b) {
  if (b) {
    return "ON";
  }
  return "OFF";
}
main();
