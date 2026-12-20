// Port of the raylib-go example: audio/raw_stream/main.go.

const $copy = value => value === null || typeof value !== "object" ? value : Array.isArray(value) ? value.map($copy) : Object.fromEntries(Object.entries(value).map(([key, item]) => [key, $copy(item)]));
const $mod = (x, y) => x % y;
const $since = start => Date.now() - start;
const nSamples = 44000 * 10;
const sampleRate = 6000;
const bufferSize = nSamples;
const frequency = 440;
const targetFPS = 240;
function main() {
  InitWindow(800, 450, "raylib [audio] example - raw audio streaming");
  const position = NewVector2(0, 0);
  SetAudioStreamBufferSizeDefault(bufferSize);
  InitAudioDevice();
  const stream = LoadAudioStream(nSamples, 32, 1);
  const data = Array.from({
    length: nSamples
  }, () => 0);
  for (let i = 0; i < nSamples; i++) {
    const t = i / nSamples;
    data[i] = Math.sin(2 * Pi * frequency * t);
  }
  PlayAudioStream(stream);
  const startTime = Date.now();
  SetTargetFPS(targetFPS);
  while (!WindowShouldClose()) {
    if (IsAudioStreamProcessed(stream)) {
      const elapsedTime = $since(startTime) / 1000;
      const currentSampleIndex = Math.trunc($mod(elapsedTime * sampleRate, nSamples));
      let nextSampleIndex = currentSampleIndex + bufferSize;
      if (nextSampleIndex > nSamples) {
        nextSampleIndex = bufferSize - (nSamples - currentSampleIndex);
        UpdateAudioStream(stream, (data.slice(currentSampleIndex) ?? []).concat(data.slice(0, nextSampleIndex)));
      } else {
        UpdateAudioStream(stream, data.slice(currentSampleIndex, nextSampleIndex));
      }
    }
    BeginDrawing();
    ClearBackground(RayWhite);
    DrawText(`${Math.trunc(frequency)} Hz SINE WAVE SHOULD BE PLAYING!`, 200, 140, 20, LightGray);
    for (let i = 0; i < Math.trunc(GetScreenWidth()); i++) {
      position.X = i;
      position.Y = 250 + 10 * data[Math.trunc(i * nSamples / Math.trunc(20 * GetScreenWidth()))];
      DrawPixelV(position, Red);
    }
    EndDrawing();
  }
  UnloadAudioStream(stream);
  CloseAudioDevice();
  CloseWindow();
}
main();
