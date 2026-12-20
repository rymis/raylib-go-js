// Port of the raylib-go example: textures/srcrec_dstrec/main.go.

const $exampleDir = process.argv.at(-1).replace(/[^/\\]*$/, "");
const $asset = path => !path || /^(?:[A-Za-z]:|[/\\])/.test(path) ? path : $exampleDir + path;
function main() {
  const screenWidth = 800;
  const screenHeight = 450;
  InitWindow(screenWidth, screenHeight, "raylib [textures] examples - texture source and destination rectangles");
  const scarfy = LoadTexture($asset("scarfy.png"));
  const frameWidth = scarfy.Width / 7;
  const frameHeight = scarfy.Height;
  const sourceRec = NewRectangle(0, 0, frameWidth, frameHeight);
  const destRec = NewRectangle(screenWidth / 2, screenHeight / 2, frameWidth * 2, frameHeight * 2);
  const origin = NewVector2(frameWidth, frameHeight);
  let rotation = 0;
  SetTargetFPS(60);
  while (!WindowShouldClose()) {
    rotation++;
    BeginDrawing();
    ClearBackground(RayWhite);
    DrawTexturePro(scarfy, sourceRec, destRec, origin, rotation, White);
    DrawLine(destRec.X | 0, 0, destRec.X | 0, screenHeight, Gray);
    DrawLine(0, destRec.Y | 0, screenWidth, destRec.Y | 0, Gray);
    DrawText("(c) Scarfy sprite by Eiden Marsal", screenWidth - 200, screenHeight - 20, 10, Gray);
    EndDrawing();
  }
  UnloadTexture(scarfy);
  CloseWindow();
}
main();
