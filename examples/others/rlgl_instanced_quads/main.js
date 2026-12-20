// Port of the raylib-go example: others/rlgl_instanced_quads/main.go.

const $copy = value => value === null || typeof value !== "object" ? value : Array.isArray(value) ? value.map($copy) : Object.fromEntries(Object.entries(value).map(([key, item]) => [key, $copy(item)]));
const $defer = (fn, ...args) => () => fn(...args);

// This example demonstrates instanced drawing with low-level rlgl bindings:
//   - LoadVertexBufferElement: upload index data (EBO) to GPU
//   - DrawVertexArrayElementsInstanced: instanced indexed draw
//   - SetVertexAttributeDivisor: per-instance attribute advancement
//   - Camera3D with BeginMode3D/EndMode3D for orbital 3D camera control
//
// 625 quads are rendered in a 25x25 grid with animated Y-offsets (sine wave).
const screenWidth = 1024;
const screenHeight = 768;
const cols = 25;
const rows = 25;
const instanceCount = cols * rows;
const spacing = 1.5;
// GLSL 330 vertex shader with instancing support.
const vertexShaderCode = "#version 330\nlayout(location = 0) in vec3 vertexPosition;\nlayout(location = 1) in vec2 vertexTexCoord;\nlayout(location = 2) in vec3 instanceOffset;\nlayout(location = 3) in vec4 instanceColor;\n\nuniform mat4 mvp;\n\nout vec4 fragColor;\n\nvoid main() {\n    gl_Position = mvp * vec4(vertexPosition + instanceOffset, 1.0);\n    fragColor = instanceColor;\n}\n";
// GLSL 330 fragment shader.
const fragmentShaderCode = "#version 330\nin vec4 fragColor;\nout vec4 finalColor;\n\nvoid main() {\n    finalColor = fragColor;\n}\n";
function main() {
  const $cleanup = [];
  try {
    SetConfigFlags(FlagWindowResizable | FlagMsaa4xHint);
    InitWindow(screenWidth, screenHeight, "rlgl instanced quads example");
    $cleanup.push($defer(CloseWindow));
    SetTargetFPS(60);
    const quadVertices = [{
      Pos: NewVector3(-0.5, 0, -0.5),
      Tex: {
        X: 0,
        Y: 0
      }
    }, {
      Pos: NewVector3(0.5, 0, -0.5),
      Tex: {
        X: 0,
        Y: 0
      }
    }, {
      Pos: NewVector3(-0.5, 0, 0.5),
      Tex: {
        X: 0,
        Y: 0
      }
    }, {
      Pos: NewVector3(0.5, 0, 0.5),
      Tex: {
        X: 0,
        Y: 0
      }
    }];
    const quadIndices = [0, 2, 1, 1, 2, 3];
    const instanceOffsets = Array.from({
      length: instanceCount
    }, () => ({
      X: 0,
      Y: 0,
      Z: 0
    }));
    const instanceColors = Array.from({
      length: instanceCount
    }, () => ({
      X: 0,
      Y: 0,
      Z: 0,
      W: 0
    }));
    const originX = -(cols - 1) * spacing / 2.0;
    const originZ = -(rows - 1) * spacing / 2.0;
    for (let row = 0; row < rows; row++) {
      for (let col = 0; col < cols; col++) {
        const i = row * cols + col;
        const x = originX + col * spacing;
        const z = originZ + row * spacing;
        instanceOffsets[i] = NewVector3(x, 0, z);
        const hue = col / cols;
        const sat = 0.5 + 0.5 * row / (rows - 1);
        const [r, g, b] = hsvToRGB(hue, sat, 1.0);
        instanceColors[i] = NewVector4(r, g, b, 1.0);
      }
    }
    const animOffsets = Array.from({
      length: instanceCount
    }, () => ({
      X: 0,
      Y: 0,
      Z: 0
    }));
    const vao = LoadVertexArray();
    EnableVertexArray(vao);
    const quadVBO = LoadVertexBuffer(quadVertices, false);
    $cleanup.push($defer(UnloadVertexBuffer, quadVBO));
    SetVertexAttributes(quadVertices, [{
      Field: "Pos",
      Attribute: 0,
      Normalized: false
    }, {
      Field: "Tex",
      Attribute: 1,
      Normalized: false
    }]);
    const offsetVBO = LoadVertexBuffer(animOffsets, true);
    $cleanup.push($defer(UnloadVertexBuffer, offsetVBO));
    SetVertexAttribute(2, 3, Float, false, 0, 0);
    EnableVertexAttribute(2);
    SetVertexAttributeDivisor(2, 1);
    const colorVBO = LoadVertexBuffer(instanceColors, false);
    $cleanup.push($defer(UnloadVertexBuffer, colorVBO));
    SetVertexAttribute(3, 4, Float, false, 0, 0);
    EnableVertexAttribute(3);
    SetVertexAttributeDivisor(3, 1);
    const ebo = LoadVertexBufferElement(quadIndices, false);
    $cleanup.push($defer(UnloadVertexBuffer, ebo));
    DisableVertexArray();
    const shaderID = LoadShaderProgram(vertexShaderCode, fragmentShaderCode);
    $cleanup.push($defer(UnloadShaderProgram, shaderID));
    const mvpLoc = GetLocationUniform(shaderID, "mvp");
    const camera = {
      Position: NewVector3(30, 25, 30),
      Target: NewVector3(0, 0, 0),
      Up: NewVector3(0, 1, 0),
      Fovy: 45.0,
      Projection: CameraPerspective
    };
    while (!WindowShouldClose()) {
      UpdateCamera(camera, CameraOrbital);
      const t = GetTime();
      for (let i = 0; i < instanceCount; i++) {
        const base = $copy(instanceOffsets[i]);
        const phase = (base.X + base.Z) * 0.3;
        const y = Math.sin(t * 2.0 + phase) * 2.0;
        animOffsets[i] = NewVector3(base.X, y, base.Z);
      }
      UpdateVertexBuffer(offsetVBO, animOffsets, 0);
      BeginDrawing();
      ClearBackground(RayWhite);
      BeginMode3D(camera);
      DrawGrid(40, 1.0);
      const mvp = MatrixMultiply(GetMatrixModelview(), GetMatrixProjection());
      DrawRenderBatchActive();
      EnableShader(shaderID);
      SetUniformMatrix(mvpLoc, mvp);
      EnableVertexArray(vao);
      DrawVertexArrayElementsInstanced(0, 6, null, instanceCount | 0);
      DisableVertexArray();
      DisableShader();
      DrawRenderBatchActive();
      EndMode3D();
      DrawText("rlgl Instanced Quads (625 instances)", 10, 10, 20, DarkGray);
      DrawText("Scroll to zoom", 10, 35, 16, Gray);
      DrawFPS((GetScreenWidth() | 0) - 100, 10);
      EndDrawing();
    }
  } finally {
    while ($cleanup.length) $cleanup.pop()();
  }
}

// hsvToRGB converts HSV (all 0-1 range) to RGB (0-1 range).
function hsvToRGB(h, s, v) {
  let r = 0;
  let g = 0;
  let b = 0;
  if (s === 0) {
    return [v, v, v];
  }
  h *= 6.0;
  if (h >= 6.0) {
    h = 0;
  }
  const i = Math.trunc(h);
  const f = h - i;
  const p = v * (1.0 - s);
  const q = v * (1.0 - s * f);
  const t = v * (1.0 - s * (1.0 - f));
  switch (i) {
    case 0:
      {
        [r, g, b] = [v, t, p];
        break;
      }
    case 1:
      {
        [r, g, b] = [q, v, p];
        break;
      }
    case 2:
      {
        [r, g, b] = [p, v, t];
        break;
      }
    case 3:
      {
        [r, g, b] = [p, q, v];
        break;
      }
    case 4:
      {
        [r, g, b] = [t, p, v];
        break;
      }
    default:
      {
        [r, g, b] = [v, p, q];
        break;
      }
  }
  return [r, g, b];
}
main();
