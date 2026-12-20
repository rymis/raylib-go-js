// Port of the raylib-go example: others/rlgl_vertex_buffer/main.go.

const $copy = value => value === null || typeof value !== "object" ? value : Array.isArray(value) ? value.map($copy) : Object.fromEntries(Object.entries(value).map(([key, item]) => [key, $copy(item)]));
const $defer = (fn, ...args) => () => fn(...args);
function $format(pattern, ...values) {
  let i = 0;
  return pattern.replace(/%([-+0 ]*)(\d*)(?:\.(\d+))?([%bcdfegiosqvXx])/g, (_, flags, width, precision, kind) => {
    if (kind === "%") return "%";
    const n = values[i++];
    let text;
    switch (kind) {
      case "b":
        text = Math.trunc(n).toString(2);
        break;
      case "c":
        text = String.fromCodePoint(n);
        break;
      case "d":
      case "i":
        text = String(Math.trunc(n));
        break;
      case "f":
        text = Number(n).toFixed(precision === undefined ? 6 : Number(precision));
        break;
      case "e":
        text = Number(n).toExponential(precision === undefined ? 6 : Number(precision));
        break;
      case "g":
        text = precision === undefined ? String(n) : Number(n).toPrecision(Number(precision));
        break;
      case "o":
        text = Math.trunc(n).toString(8);
        break;
      case "x":
        text = Math.trunc(n).toString(16);
        break;
      case "X":
        text = Math.trunc(n).toString(16).toUpperCase();
        break;
      case "q":
        text = JSON.stringify(n);
        break;
      default:
        text = String(n);
        break;
    }
    if (flags.includes("+") && typeof n === "number" && n >= 0) text = "+" + text;
    const fill = flags.includes("0") ? "0" : " ";
    return flags.includes("-") ? text.padEnd(Number(width), fill) : text.padStart(Number(width), fill);
  });
}
const $print = (format, ...args) => console.log($format(format, ...args).replace(/\n$/, ""));

// This example demonstrates the low-level rlgl vertex buffer bindings:
//   - LoadVertexBuffer / LoadVertexBufferElement: upload vertex + index data to GPU
//   - SetVertexAttribute: configure vertex attribute pointers
//   - SetVertexAttributes: configure vertex attribute pointers (interleaved buffers)
//   - SetVertexAttributeDefault: provide default values for unused attributes
//   - DrawVertexArrayElements: indexed draw (quad)
//   - DrawVertexArray: non-indexed draw (triangle)
//   - UpdateVertexBuffer: animate vertex colors each frame
const screenWidth = 800;
const screenHeight = 600;
function main() {
  const $cleanup = [];
  try {
    SetConfigFlags(FlagWindowResizable);
    InitWindow(screenWidth, screenHeight, "rlgl vertex buffer example");
    $cleanup.push($defer(CloseWindow));
    SetTargetFPS(60);
    const quadVertices = [{
      Pos: NewVector3(150, 150, 0),
      Tex: {
        X: 0,
        Y: 0
      }
    }, {
      Pos: NewVector3(450, 150, 0),
      Tex: {
        X: 0,
        Y: 0
      }
    }, {
      Pos: NewVector3(450, 450, 0),
      Tex: {
        X: 0,
        Y: 0
      }
    }, {
      Pos: NewVector3(150, 450, 0),
      Tex: {
        X: 0,
        Y: 0
      }
    }];
    const quadColors = [NewVector4(1, 0, 0, 1), NewVector4(0, 1, 0, 1), NewVector4(0, 0, 1, 1), NewVector4(1, 1, 0, 1)];
    const quadIndices = [0, 2, 1, 0, 3, 2];
    const quadVAO = LoadVertexArray();
    EnableVertexArray(quadVAO);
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
    const quadColorVBO = LoadVertexBuffer(quadColors, true);
    $cleanup.push($defer(UnloadVertexBuffer, quadColorVBO));
    SetVertexAttribute(3, 4, Float, false, 0, 0);
    EnableVertexAttribute(3);
    const quadIBO = LoadVertexBufferElement(quadIndices, false);
    $cleanup.push($defer(UnloadVertexBuffer, quadIBO));
    DisableVertexArray();
    const triangleVertexAttributesConfig = [{
      Field: "Pos",
      Attribute: 0,
      Normalized: false
    }, {
      Field: "Tex",
      Attribute: 1,
      Normalized: false
    }, {
      Field: "Color",
      Attribute: 3,
      Normalized: false
    }];
    const triangleVertices = [{
      Pos: NewVector3(575, 200, 0),
      Tex: {
        X: 0,
        Y: 0
      },
      Color: NewVector4(1, 0, 1, 1)
    }, {
      Pos: NewVector3(575, 450, 0),
      Tex: {
        X: 0,
        Y: 0
      },
      Color: NewVector4(0, 1, 1, 1)
    }, {
      Pos: NewVector3(700, 450, 0),
      Tex: {
        X: 0,
        Y: 0
      },
      Color: NewVector4(1, 1, 1, 1)
    }];
    const triangleVAO = LoadVertexArray();
    EnableVertexArray(triangleVAO);
    const triangleVBO = LoadVertexBuffer(triangleVertices, false);
    $cleanup.push($defer(UnloadVertexBuffer, triangleVBO));
    SetVertexAttributes(triangleVertices, triangleVertexAttributesConfig);
    DisableVertexArray();
    const defaultShaderID = GetShaderIdDefault();
    const mvpLoc = GetLocationUniform(defaultShaderID, "mvp");
    const colDiffuseLoc = GetLocationUniform(defaultShaderID, "colDiffuse");
    const defaultTexID = GetTextureIdDefault();
    $print("DEBUG: shaderID=%d mvpLoc=%d colDiffuseLoc=%d texID=%d\n", defaultShaderID, mvpLoc, colDiffuseLoc, defaultTexID);
    $print("DEBUG: quadVAO=%d quadVBO=%d triangleVAO=%d triangleVBO=%d\n", quadVAO, quadVBO, triangleVAO, triangleVBO);
    const mvpMatrix = MatrixOrtho(0, screenWidth, screenHeight, 0, -1, 1);
    const whiteDiffuse = [1, 1, 1, 1];
    const animColors = Array.from({
      length: 4
    }, () => ({
      X: 0,
      Y: 0,
      Z: 0,
      W: 0
    }));
    while (!WindowShouldClose()) {
      BeginDrawing();
      ClearBackground(RayWhite);
      const t = GetTime();
      for (let i = 0; i < 4; i++) {
        const phase = i * Math.PI / 2.0;
        const r = 0.5 + 0.5 * Math.sin(t * 2.0 + phase);
        const g = 0.5 + 0.5 * Math.sin(t * 2.0 + phase + Math.PI * 2.0 / 3.0);
        const b = 0.5 + 0.5 * Math.sin(t * 2.0 + phase + Math.PI * 4.0 / 3.0);
        animColors[i] = NewVector4(r, g, b, 1.0);
      }
      UpdateVertexBuffer(quadColorVBO, animColors, 0);
      DrawRenderBatchActive();
      EnableShader(defaultShaderID);
      SetUniformMatrix(mvpLoc, mvpMatrix);
      SetUniform(colDiffuseLoc, whiteDiffuse, ShaderUniformVec4 | 0, 1);
      ActiveTextureSlot(0);
      EnableTexture(defaultTexID);
      EnableVertexArray(quadVAO);
      DrawVertexArrayElements(0, 6, null);
      DisableVertexArray();
      EnableVertexArray(triangleVAO);
      DrawVertexArray(0, 3);
      DisableVertexArray();
      CheckErrors();
      DisableShader();
      DisableTexture();
      DrawRenderBatchActive();
      DrawText("rlgl Vertex Buffer Bindings Test", 10, 10, 20, DarkGray);
      DrawFPS((GetScreenWidth() | 0) - 100, 10);
      EndDrawing();
    }
  } finally {
    while ($cleanup.length) $cleanup.pop()();
  }
}
main();
