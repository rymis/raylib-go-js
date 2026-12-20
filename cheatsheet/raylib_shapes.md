# Shapes

2D primitives, splines, and collision tests. Draw within a drawing pass; collision queries do not require one.

[Cheatsheet index](README.md) · [Data types](raylib_structs.md)

## Shape textures

`SetShapesTexture` can share a white glyph rectangle from the text font atlas to reduce draw calls.

```typescript
/** Set texture and rectangle to be used on shapes drawing */
declare function SetShapesTexture(texture: Texture2D, source: Rectangle): void;

/** Get texture that is used for shapes drawing */
declare function GetShapesTexture(): Texture2D;

/** Get texture source rectangle that is used for shapes drawing */
declare function GetShapesTextureRectangle(): Rectangle;
```

## Basic shapes drawing

```typescript
/** Draw a pixel using geometry [Can be slow, use with care] */
declare function DrawPixel(posX: number, posY: number, col: Color): void;

/** Draw a pixel using geometry (Vector version) [Can be slow, use with care] */
declare function DrawPixelV(position: Vector2, col: Color): void;

/** Draw a line */
declare function DrawLine(
  startPosX: number,
  startPosY: number,
  endPosX: number,
  endPosY: number,
  col: Color
): void;

/** Draw a line (using gl lines) */
declare function DrawLineV(startPos: Vector2, endPos: Vector2, col: Color): void;

/** Draw a line (using triangles/quads) */
declare function DrawLineEx(startPos: Vector2, endPos: Vector2, thick: number, col: Color): void;

/** Draw lines sequence (using gl lines) */
declare function DrawLineStrip(points: readonly Vector2[], col: Color): void;

/** Draw line segment cubic-bezier in-out interpolation */
declare function DrawLineBezier(startPos: Vector2, endPos: Vector2, thick: number, col: Color): void;

/** Draw a dashed line */
declare function DrawLineDashed(
  startPos: Vector2,
  endPos: Vector2,
  dashSize: number,
  spaceSize: number,
  col: Color
): void;

/** Draw a color-filled triangle, counter-clockwise vertex order */
declare function DrawTriangle(v1: Vector2, v2: Vector2, v3: Vector2, col: Color): void;

/** Draw triangle with interpolated colors, counter-clockwise vertex/color order */
declare function DrawTriangleGradient(
  v1: Vector2,
  v2: Vector2,
  v3: Vector2,
  c1: Color,
  c2: Color,
  c3: Color
): void;

/** Draw triangle outline, counter-clockwise vertex order */
declare function DrawTriangleLines(v1: Vector2, v2: Vector2, v3: Vector2, col: Color): void;

/** Draw triangle outline with line thickness, counter-clockwise vertex order */
declare function DrawTriangleLinesEx(v1: Vector2, v2: Vector2, v3: Vector2, thick: number, col: Color): void;

/** Draw a triangle fan defined by points (first vertex is the center) */
declare function DrawTriangleFan(points: readonly Vector2[], col: Color): void;

/** Draw a triangle strip defined by points */
declare function DrawTriangleStrip(points: readonly Vector2[], col: Color): void;

/** Draw a color-filled rectangle */
declare function DrawRectangle(posX: number, posY: number, width: number, height: number, col: Color): void;

/** Draw a color-filled rectangle (Vector version) */
declare function DrawRectangleV(position: Vector2, size: Vector2, col: Color): void;

/** Draw a color-filled rectangle */
declare function DrawRectangleRec(rec: Rectangle, col: Color): void;

/** Draw a color-filled rectangle with pro parameters */
declare function DrawRectanglePro(rec: Rectangle, origin: Vector2, rotation: number, col: Color): void;

/** Draw a vertical-gradient-filled rectangle */
declare function DrawRectangleGradientV(
  posX: number,
  posY: number,
  width: number,
  height: number,
  top: Color,
  bottom: Color
): void;

/** Draw a horizontal-gradient-filled rectangle */
declare function DrawRectangleGradientH(
  posX: number,
  posY: number,
  width: number,
  height: number,
  left: Color,
  right: Color
): void;

/** Draw a gradient-filled rectangle with custom vertex colors, counter-clockwise color order */
declare function DrawRectangleGradientEx(
  rec: Rectangle,
  topLeft: Color,
  bottomLeft: Color,
  bottomRight: Color,
  topRight: Color
): void;

/** Draw rectangle outline */
declare function DrawRectangleLines(
  posX: number,
  posY: number,
  width: number,
  height: number,
  col: Color
): void;

/** Draw rectangle outline with line thickness */
declare function DrawRectangleLinesEx(rec: Rectangle, lineThick: number, col: Color): void;

/** Draw rectangle with rounded edges */
declare function DrawRectangleRounded(rec: Rectangle, roundness: number, segments: number, col: Color): void;

/** Draw rectangle lines with rounded edges */
declare function DrawRectangleRoundedLines(
  rec: Rectangle,
  roundness: number,
  segments: number,
  col: Color
): void;

/** Draw rectangle lines with rounded edges outline and line thickness */
declare function DrawRectangleRoundedLinesEx(
  rec: Rectangle,
  roundness: number,
  segments: number,
  lineThick: number,
  col: Color
): void;

/** Draw a polygon of n sides */
declare function DrawPoly(center: Vector2, sides: number, radius: number, rotation: number, col: Color): void;

/** Draw a polygon outline of n sides */
declare function DrawPolyLines(
  center: Vector2,
  sides: number,
  radius: number,
  rotation: number,
  col: Color
): void;

/** Draw a polygon outline of n sides with line thickness */
declare function DrawPolyLinesEx(
  center: Vector2,
  sides: number,
  radius: number,
  rotation: number,
  lineThick: number,
  col: Color
): void;

/** Draw a color-filled circle */
declare function DrawCircle(centerX: number, centerY: number, radius: number, col: Color): void;

/** Draw a color-filled circle (Vector version) */
declare function DrawCircleV(center: Vector2, radius: number, col: Color): void;

/** Draw a gradient-filled circle */
declare function DrawCircleGradient(center: Vector2, radius: number, inner: Color, outer: Color): void;

/** Draw a piece of a circle */
declare function DrawCircleSector(
  center: Vector2,
  radius: number,
  startAngle: number,
  endAngle: number,
  segments: number,
  col: Color
): void;

/** Draw circle sector outline */
declare function DrawCircleSectorLines(
  center: Vector2,
  radius: number,
  startAngle: number,
  endAngle: number,
  segments: number,
  col: Color
): void;

/** Draw circle sector outline with thickness */
declare function DrawCircleSectorLinesEx(
  center: Vector2,
  radius: number,
  startAngle: number,
  endAngle: number,
  segments: number,
  thick: number,
  col: Color
): void;

/** Draw circle outline */
declare function DrawCircleLines(centerX: number, centerY: number, radius: number, col: Color): void;

/** Draw circle outline (Vector version) */
declare function DrawCircleLinesV(center: Vector2, radius: number, col: Color): void;

/** Draw circle outline with line thickness */
declare function DrawCircleLinesEx(center: Vector2, radius: number, thick: number, col: Color): void;

/** Draw ellipse */
declare function DrawEllipse(
  centerX: number,
  centerY: number,
  radiusH: number,
  radiusV: number,
  col: Color
): void;

/** Draw ellipse (Vector version) */
declare function DrawEllipseV(center: Vector2, radiusH: number, radiusV: number, col: Color): void;

/** Draw ellipse outline */
declare function DrawEllipseLines(
  centerX: number,
  centerY: number,
  radiusH: number,
  radiusV: number,
  col: Color
): void;

/** Draw ellipse outline (Vector version) */
declare function DrawEllipseLinesV(center: Vector2, radiusH: number, radiusV: number, col: Color): void;

/** Draw ellipse outline with line thickness */
declare function DrawEllipseLinesEx(
  center: Vector2,
  radiusH: number,
  radiusV: number,
  thick: number,
  col: Color
): void;

/** Draw ring */
declare function DrawRing(
  center: Vector2,
  innerRadius: number,
  outerRadius: number,
  startAngle: number,
  endAngle: number,
  segments: number,
  col: Color
): void;

/** Draw ring outline */
declare function DrawRingLines(
  center: Vector2,
  innerRadius: number,
  outerRadius: number,
  startAngle: number,
  endAngle: number,
  segments: number,
  col: Color
): void;

/** Draw ring outline with line thickness */
declare function DrawRingLinesEx(
  center: Vector2,
  innerRadius: number,
  outerRadius: number,
  startAngle: number,
  endAngle: number,
  segments: number,
  thick: number,
  col: Color
): void;
```

## Splines drawing

```typescript
/** Draw spline: Linear, minimum 2 points */
declare function DrawSplineLinear(points: readonly Vector2[], thick: number, col: Color): void;

/** Draw spline: B-Spline, minimum 4 points */
declare function DrawSplineBasis(points: readonly Vector2[], thick: number, col: Color): void;

/** Draw spline: Catmull-Rom, minimum 4 points */
declare function DrawSplineCatmullRom(points: readonly Vector2[], thick: number, col: Color): void;

/** Draw spline: Quadratic Bezier, minimum 3 points (1 control point): [p1, c2, p3, c4...] */
declare function DrawSplineBezierQuadratic(points: readonly Vector2[], thick: number, col: Color): void;

/** Draw spline: Cubic Bezier, minimum 4 points (2 control points): [p1, c2, c3, p4, c5, c6...] */
declare function DrawSplineBezierCubic(points: readonly Vector2[], thick: number, col: Color): void;

/** Draw spline segment: Linear, 2 points */
declare function DrawSplineSegmentLinear(p1: Vector2, p2: Vector2, thick: number, col: Color): void;

/** Draw spline segment: B-Spline, 4 points */
declare function DrawSplineSegmentBasis(
  p1: Vector2,
  p2: Vector2,
  p3: Vector2,
  p4: Vector2,
  thick: number,
  col: Color
): void;

/** Draw spline segment: Catmull-Rom, 4 points */
declare function DrawSplineSegmentCatmullRom(
  p1: Vector2,
  p2: Vector2,
  p3: Vector2,
  p4: Vector2,
  thick: number,
  col: Color
): void;

/** Draw spline segment: Quadratic Bezier, 2 points, 1 control point */
declare function DrawSplineSegmentBezierQuadratic(
  p1: Vector2,
  c2: Vector2,
  p3: Vector2,
  thick: number,
  col: Color
): void;

/** Draw spline segment: Cubic Bezier, 2 points, 2 control points */
declare function DrawSplineSegmentBezierCubic(
  p1: Vector2,
  c2: Vector2,
  c3: Vector2,
  p4: Vector2,
  thick: number,
  col: Color
): void;
```

## Spline point evaluation

```typescript
/** Get (evaluate) spline point: Linear */
declare function GetSplinePointLinear(startPos: Vector2, endPos: Vector2, t: number): Vector2;

/** Get (evaluate) spline point: B-Spline */
declare function GetSplinePointBasis(p1: Vector2, p2: Vector2, p3: Vector2, p4: Vector2, t: number): Vector2;

/** Get (evaluate) spline point: Catmull-Rom */
declare function GetSplinePointCatmullRom(
  p1: Vector2,
  p2: Vector2,
  p3: Vector2,
  p4: Vector2,
  t: number
): Vector2;

/** Get (evaluate) spline point: Quadratic Bezier */
declare function GetSplinePointBezierQuadratic(p1: Vector2, c2: Vector2, p3: Vector2, t: number): Vector2;

/** Get (evaluate) spline point: Cubic Bezier */
declare function GetSplinePointBezierCubic(
  p1: Vector2,
  c2: Vector2,
  c3: Vector2,
  p4: Vector2,
  t: number
): Vector2;
```

## 2D collisions

```typescript
/** Check collision between two rectangles */
declare function CheckCollisionRecs(rec1: Rectangle, rec2: Rectangle): boolean;

/** Check collision between two circles */
declare function CheckCollisionCircles(
  center1: Vector2,
  radius1: number,
  center2: Vector2,
  radius2: number
): boolean;

/** Check collision between circle and rectangle */
declare function CheckCollisionCircleRec(center: Vector2, radius: number, rec: Rectangle): boolean;

/** Check if circle collides with a line created between two points [p1] and [p2] */
declare function CheckCollisionCircleLine(center: Vector2, radius: number, p1: Vector2, p2: Vector2): boolean;

/** Check if point is inside rectangle */
declare function CheckCollisionPointRec(point: Vector2, rec: Rectangle): boolean;

/** Check if point is inside circle */
declare function CheckCollisionPointCircle(point: Vector2, center: Vector2, radius: number): boolean;

/** Check if point is inside a triangle */
declare function CheckCollisionPointTriangle(point: Vector2, p1: Vector2, p2: Vector2, p3: Vector2): boolean;

/**
 * Check if point belongs to line created between two points [p1] and [p2] with defined margin in
 * pixels [threshold]
 */
declare function CheckCollisionPointLine(point: Vector2, p1: Vector2, p2: Vector2, threshold: number): boolean;

/** Check if point is within a polygon described by array of vertices */
declare function CheckCollisionPointPoly(point: Vector2, points: readonly Vector2[]): boolean;

/**
 * Test two line segments. Pass a vector to receive the intersection or `null` to ignore the point.
 */
declare function CheckCollisionLines(
  startPos1: Vector2,
  endPos1: Vector2,
  startPos2: Vector2,
  endPos2: Vector2,
  collisionPoint: Vector2 | null
): boolean;

/** Get collision rectangle for two rectangles collision */
declare function GetCollisionRec(rec1: Rectangle, rec2: Rectangle): Rectangle;
```
