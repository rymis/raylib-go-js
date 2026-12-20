// Port of the raylib-go example: textures/textured_curve/main.go.

const $exampleDir = process.argv.at(-1).replace(/[^/\\]*$/, "");
const $asset = path => !path || /^(?:[A-Za-z]:|[/\\])/.test(path) ? path : $exampleDir + path;
const $copy = value => value === null || typeof value !== "object" ? value : Array.isArray(value) ? value.map($copy) : Object.fromEntries(Object.entries(value).map(([key, item]) => [key, $copy(item)]));
let texRoad = null;
let showCurve = true;
let curveW = 50;
let curveSegments = 24;
let curveStartPos = {
  X: 0,
  Y: 0
};
let curveStartPosTangent = {
  X: 0,
  Y: 0
};
let curveEndPos = {
  X: 0,
  Y: 0
};
let curveEndPosTangent = {
  X: 0,
  Y: 0
};
let curveSelectedPoint = null;
const screenW = 800;
const screenH = 450;
function main() {
  SetConfigFlags(FlagVsyncHint | FlagMsaa4xHint);
  InitWindow(screenW, screenH, "raylib [textures] example - textured curve");
  texRoad = LoadTexture($asset("road.png"));
  SetTextureFilter(texRoad, FilterBilinear | 0);
  curveStartPos = NewVector2(80, 100);
  curveStartPosTangent = NewVector2(100, 300);
  curveEndPos = NewVector2(700, 350);
  curveEndPosTangent = NewVector2(600, 100);
  SetTargetFPS(60);
  while (!WindowShouldClose()) {
    upCurve();
    upOptions();
    BeginDrawing();
    ClearBackground(RayWhite);
    drawTexturedCurve();
    drawCurve();
    DrawText("Drag points to move curve, press SPACE to show/hide base curve", 10, 10, 10, Black);
    DrawText("Curve width: " + `${Number(curveW).toFixed(0)}` + " use UP/DOWN arrows to adjust", 10, 30, 10, Black);
    DrawText("Curve segments: " + String(curveSegments) + " use RIGHT/LEFT arrows to adjust", 10, 50, 10, Black);
    EndDrawing();
  }
  UnloadTexture(texRoad);
  CloseWindow();
}
function upCurve() {
  if (!IsMouseButtonDown(MouseLeftButton)) {
    curveSelectedPoint = {
      X: 0,
      Y: 0
    };
  }
  curveSelectedPoint = Vector2Add(curveSelectedPoint, GetMouseDelta());
  const mouse = GetMousePosition();
  if (CheckCollisionPointCircle(mouse, curveStartPos, 6)) {
    curveSelectedPoint = curveStartPos;
  } else if (CheckCollisionPointCircle(mouse, curveStartPosTangent, 6)) {
    curveSelectedPoint = curveStartPosTangent;
  } else if (CheckCollisionPointCircle(mouse, curveEndPos, 6)) {
    curveSelectedPoint = curveEndPos;
  } else if (CheckCollisionPointCircle(mouse, curveEndPosTangent, 6)) {
    curveSelectedPoint = curveEndPosTangent;
  }
}
function upOptions() {
  if (IsKeyPressed(KeySpace)) {
    showCurve = !showCurve;
  }
  if (IsKeyPressed(KeyUp)) {
    curveW += 2;
  }
  if (IsKeyPressed(KeyDown)) {
    curveW -= 2;
  }
  if (curveW < 2) {
    curveW = 2;
  }
  if (IsKeyPressed(KeyLeft)) {
    curveSegments -= 2;
  }
  if (IsKeyPressed(KeyRight)) {
    curveSegments += 2;
  }
  if (curveSegments < 2) {
    curveSegments = 2;
  }
}
function drawTexturedCurve() {
  const step = 1 / curveSegments;
  let previous = $copy(curveStartPos);
  let previousTangent = Vector2Zero();
  let previousV = 0;
  let tangentSet = false;
  const current = Vector2Zero();
  let t = 0;
  for (let i = 0; i < curveSegments; i++) {
    t = step * i;
    const a = Math.pow(1 - t, 3);
    const b = 3 * Math.pow(1 - t, 2) * t;
    const c = 3 * (1 - t) * Math.pow(t, 2);
    const d = Math.pow(t, 3);
    current.Y = a * curveStartPos.Y + b * curveStartPosTangent.Y + c * curveEndPosTangent.Y + d * curveEndPos.Y;
    current.X = a * curveStartPos.X + b * curveStartPosTangent.X + c * curveEndPosTangent.X + d * curveEndPos.X;
    const delta = NewVector2(current.X - previous.X, current.Y - previous.Y);
    const normal = Vector2Normalize(NewVector2(-delta.Y, delta.X));
    const v = previousV + Vector2Length(delta);
    if (!tangentSet) {
      previousTangent = $copy(normal);
      tangentSet = true;
    }
    const prevPosNormal = Vector2Add(previous, Vector2Scale(previousTangent, curveW));
    const prevNegNormal = Vector2Add(previous, Vector2Scale(previousTangent, -curveW));
    const currentPosNormal = Vector2Add(current, Vector2Scale(normal, curveW));
    const currentNegNormal = Vector2Add(current, Vector2Scale(normal, -curveW));
    SetTexture(texRoad.ID);
    Begin(Quads);
    Color4ub(255, 255, 255, 255);
    Normal3f(0, 0, 1);
    TexCoord2f(0, previousV);
    Vertex2f(prevNegNormal.X, prevNegNormal.Y);
    TexCoord2f(1, previousV);
    Vertex2f(prevPosNormal.X, prevPosNormal.Y);
    TexCoord2f(1, v);
    Vertex2f(currentPosNormal.X, currentPosNormal.Y);
    TexCoord2f(0, v);
    Vertex2f(currentNegNormal.X, currentNegNormal.Y);
    End();
    previous = $copy(current);
    previousTangent = $copy(normal);
    previousV = v;
  }
}
function drawCurve() {
  if (showCurve) {
    DrawSplineSegmentBezierCubic(curveStartPos, curveEndPos, curveStartPosTangent, curveEndPosTangent, 2, Blue);
  }
  DrawLineV(curveStartPos, curveStartPosTangent, SkyBlue);
  DrawLineV(curveEndPos, curveEndPosTangent, Purple);
  const mouse = GetMousePosition();
  if (CheckCollisionPointCircle(mouse, curveStartPos, 6)) {
    DrawCircleV(curveStartPos, 7, Yellow);
  }
  DrawCircleV(curveStartPos, 5, Red);
  if (CheckCollisionPointCircle(mouse, curveStartPosTangent, 6)) {
    DrawCircleV(curveStartPosTangent, 7, Yellow);
  }
  DrawCircleV(curveStartPosTangent, 5, Maroon);
  if (CheckCollisionPointCircle(mouse, curveEndPos, 6)) {
    DrawCircleV(curveEndPos, 7, Yellow);
  }
  DrawCircleV(curveEndPosTangent, 5, Green);
  if (CheckCollisionPointCircle(mouse, curveEndPosTangent, 6)) {
    DrawCircleV(curveEndPosTangent, 7, Yellow);
  }
  DrawCircleV(curveEndPosTangent, 5, DarkGreen);
}
main();
