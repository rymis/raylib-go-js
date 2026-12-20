// Port of the raylib-go example: audio/music_stream/main.go.

const $exampleDir = process.argv.at(-1).replace(/[^/\\]*$/, "");
const $asset = path => !path || /^(?:[A-Za-z]:|[/\\])/.test(path) ? path : $exampleDir + path;
function main() {
  InitWindow(800, 450, "raylib [audio] example - music playing (streaming)");
  InitAudioDevice();
  const music = LoadMusicStream($asset("guitar_noodling.ogg"));
  let pause = false;
  PlayMusicStream(music);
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
    const timePlayed = GetMusicTimePlayed(music) / GetMusicTimeLength(music) * 100 * 4;
    BeginDrawing();
    ClearBackground(RayWhite);
    DrawText("MUSIC SHOULD BE PLAYING!", 255, 150, 20, LightGray);
    DrawRectangle(200, 200, 400, 12, LightGray);
    DrawRectangle(200, 200, timePlayed | 0, 12, Maroon);
    DrawRectangleLines(200, 200, 400, 12, Gray);
    DrawText("PRESS SPACE TO RESTART MUSIC", 215, 250, 20, LightGray);
    DrawText("PRESS P TO PAUSE/RESUME MUSIC", 208, 280, 20, LightGray);
    EndDrawing();
  }
  UnloadMusicStream(music);
  CloseAudioDevice();
  CloseWindow();
}
main();
