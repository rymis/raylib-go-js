// Port of the raylib-go example: easings/easings/main.go.

function $easeBounceOut(t, b, c, d) {
  let x = t / d;
  if (x < 1 / 2.75) return b + c * 7.5625 * x * x;
  if (x < 2 / 2.75) {
    x -= 1.5 / 2.75;
    return b + c * (7.5625 * x * x + 0.75);
  }
  if (x < 2.5 / 2.75) {
    x -= 2.25 / 2.75;
    return b + c * (7.5625 * x * x + 0.9375);
  }
  x -= 2.625 / 2.75;
  return b + c * (7.5625 * x * x + 0.984375);
}
const overshoot = 1.70158;
const bounceOut = x => $easeBounceOut(x, 0, 1, 1);
const sineIn = x => 1 - Math.cos(x * Math.PI / 2);
const sineOut = x => Math.sin(x * Math.PI / 2);
const sineInOut = x => (1 - Math.cos(Math.PI * x)) / 2;
const bounceIn = x => 1 - bounceOut(1 - x);
const bounceInOut = x => x < 0.5 ? (1 - bounceOut(1 - 2 * x)) / 2 : (1 + bounceOut(2 * x - 1)) / 2;
const backIn = x => (overshoot + 1) * x ** 3 - overshoot * x ** 2;
const backOut = x => 1 + (overshoot + 1) * (x - 1) ** 3 + overshoot * (x - 1) ** 2;
const backInOut = x => {
  const s = overshoot * 1.525;
  return x < 0.5 ? (2 * x) ** 2 * ((s + 1) * 2 * x - s) / 2 : ((2 * x - 2) ** 2 * ((s + 1) * (2 * x - 2) + s) + 2) / 2;
};
const modes = {
  sineIn,
  sineOut,
  sineInOut,
  bounceIn,
  bounceOut,
  bounceInOut,
  backIn,
  backOut,
  backInOut
};
InitWindow(800, 450, "raylib [easings] example - easings");
try {
  SetTargetFPS(60);
  const names = Object.keys(modes);
  const button = NewRectangle(20, 40, 200, 30);
  let active = 0;
  let t = 0;
  while (!WindowShouldClose()) {
    const hovered = CheckCollisionPointRec(GetMousePosition(), button);
    if (hovered && IsMouseButtonPressed(MouseButtonLeft)) {
      active = (active + 1) % names.length;
      t = 0;
    }
    if (IsKeyPressed(KeyR)) t = 0;
    const x = 200 + 400 * modes[names[active]](t);
    BeginDrawing();
    ClearBackground(RayWhite);
    DrawText("Easing Type:", 20, 20, 16, DarkGray);
    DrawRectangleRec(button, hovered ? SkyBlue : LightGray);
    DrawText(`${names[active]}  [${active + 1}/${names.length}]`, 27, 47, 16, DarkGray);
    DrawText("Click to change easing; press R to reset", 20, 80, 16, DarkGray);
    DrawCircleV(NewVector2(x, 225), 50, Maroon);
    EndDrawing();
    t = Math.min(1, t + GetFrameTime());
  }
} finally {
  CloseWindow();
}
