// Port of the raylib-go example: models/rlgl_solar_system/main.go.

/*******************************************************************************************
*
*   raylib [models] example - rlgl module usage with push/pop matrix transformations
*
*   NOTE: This example uses [rlgl] module functionality (pseudo-OpenGL 1.1 style coding)
*
*   Example originally created with raylib 2.5, last time updated with raylib 4.0
*
*   Example licensed under an unmodified zlib/libpng license, which is an OSI-certified,
*   BSD-like license that allows static linking with closed source software
*
*   Copyright (c) 2018-2024 Ramon Santamaria (@raysan5)
*
********************************************************************************************/
const screenWidth = 800;
const screenHeight = 450;
const sunRadius = 4.0;
const earthRadius = 0.6;
const moonRadius = 0.16;
const earthOrbitRadius = 8.0;
const moonOrbitRadius = 1.5;
const rings = 16;
const slices = 16;
function main() {
  const title = "raylib [models] example - rlgl module usage with push/pop matrix transformations";
  InitWindow(screenWidth, screenHeight, title);
  const camera = {
    Position: {
      X: 16.0,
      Y: 16.0,
      Z: 16.0
    },
    Target: {
      X: 0,
      Y: 0,
      Z: 0
    },
    Up: {
      X: 0,
      Y: 1.0,
      Z: 0
    },
    Fovy: 45.0,
    Projection: CameraPerspective
  };
  const rotationSpeed = 0.2;
  let earthRotation = 0;
  let earthOrbitRotation = 0;
  let moonRotation = 0;
  let moonOrbitRotation = 0;
  SetTargetFPS(60);
  while (!WindowShouldClose()) {
    UpdateCamera(camera, CameraOrbital);
    earthRotation += 5.0 * rotationSpeed;
    earthOrbitRotation += 365 / 360.0 * (5.0 * rotationSpeed) * rotationSpeed;
    moonRotation += 2.0 * rotationSpeed;
    moonOrbitRotation += 8.0 * rotationSpeed;
    BeginDrawing();
    ClearBackground(RayWhite);
    BeginMode3D(camera);
    PushMatrix();
    Scalef(sunRadius, sunRadius, sunRadius);
    DrawSphereBasic(Gold);
    PopMatrix();
    PushMatrix();
    Rotatef(earthOrbitRotation, 0.0, 1.0, 0.0);
    Translatef(earthOrbitRadius, 0.0, 0.0);
    PushMatrix();
    Rotatef(earthRotation, 0.25, 1.0, 0.0);
    Scalef(earthRadius, earthRadius, earthRadius);
    DrawSphereBasic(Blue);
    PopMatrix();
    Rotatef(moonOrbitRotation, 0.0, 1.0, 0.0);
    Translatef(moonOrbitRadius, 0.0, 0.0);
    Rotatef(moonRotation, 0.0, 1.0, 0.0);
    Scalef(moonRadius, moonRadius, moonRadius);
    DrawSphereBasic(LightGray);
    PopMatrix();
    DrawCircle3D({
      X: 0,
      Y: 0,
      Z: 0
    }, earthOrbitRadius, NewVector3(1, 0, 0), 90.0, Fade(Red, 0.5));
    DrawGrid(20, 1.0);
    EndMode3D();
    DrawText("EARTH ORBITING AROUND THE SUN!", 400, 10, 20, Maroon);
    DrawFPS(10, 10);
    EndDrawing();
  }
  CloseWindow();
}

// DrawSphereBasic draws a sphere without any matrix transformation
// NOTE: Sphere is drawn in world position ( 0, 0, 0 ) with radius 1.0f
function DrawSphereBasic(color) {
  CheckRenderBatchLimit((rings + 2) * slices * 6);
  Begin(Triangles);
  Color4ub(color.R, color.G, color.B, color.A);
  for (let ring = 0; ring < rings + 2; ring++) {
    for (let slice = 0; slice < slices; slice++) {
      Vertex3f(...getCoords(ring, slice));
      Vertex3f(...getCoords(ring + 1, slice + 1));
      Vertex3f(...getCoords(ring + 1, slice));
      Vertex3f(...getCoords(ring, slice));
      Vertex3f(...getCoords(ring, slice + 1));
      Vertex3f(...getCoords(ring + 1, slice + 1));
    }
  }
  End();
}
function getCoords(ring, slice) {
  let x = 0;
  let y = 0;
  let z = 0;
  const ringF = ring;
  const sliceF = slice;
  const alpha = Deg2rad * (270 + 180 / (rings + 1) * ringF);
  const beta = Deg2rad * (sliceF * 360 / slices);
  x = Math.cos(alpha) * Math.sin(beta);
  y = Math.sin(alpha);
  z = Math.cos(alpha) * Math.cos(beta);
  return [x, y, z];
}
main();
