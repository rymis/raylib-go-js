# Raymath

Scalar, vector, matrix, and quaternion operations. Vectors are plain objects with uppercase fields; [see the data types](raylib_structs.md).

[Cheatsheet index](README.md) · [Data types](raylib_structs.md)

## Scalar math

```typescript
/** Clamp a number to the inclusive range from `min` to `max`. */
declare function Clamp(value: number, min: number, max: number): number;

/** Calculate linear interpolation between two floats */
declare function Lerp(start: number, end: number, amount: number): number;

/** Normalize input value within input range */
declare function Normalize(value: number, start: number, end: number): number;

/** Remap input value within input range to output range */
declare function Remap(
  value: number,
  inputStart: number,
  inputEnd: number,
  outputStart: number,
  outputEnd: number
): number;

/** Wrap input value from min to max */
declare function Wrap(value: number, min: number, max: number): number;

/** Check whether two given floats are almost equal */
declare function FloatEquals(x: number, y: number): boolean;
```

## Vector2 math

```typescript
/** Vector with components value 0.0f */
declare function Vector2Zero(): Vector2;

/** Vector with components value 1.0f */
declare function Vector2One(): Vector2;

/** Add two vectors (v1 + v2) */
declare function Vector2Add(v1: Vector2, v2: Vector2): Vector2;

/** Add vector and float value */
declare function Vector2AddValue(v: Vector2, add: number): Vector2;

/** Subtract two vectors (v1 - v2) */
declare function Vector2Subtract(v1: Vector2, v2: Vector2): Vector2;

/** Subtract vector by float value */
declare function Vector2SubtractValue(v: Vector2, sub: number): Vector2;

/** Calculate vector length */
declare function Vector2Length(v: Vector2): number;

/** Calculate vector square length */
declare function Vector2LengthSqr(v: Vector2): number;

/** Calculate two vectors dot product */
declare function Vector2DotProduct(v1: Vector2, v2: Vector2): number;

/** Calculate two vectors cross product */
declare function Vector2CrossProduct(v1: Vector2, v2: Vector2): number;

/** Calculate distance between two vectors */
declare function Vector2Distance(v1: Vector2, v2: Vector2): number;

/** Calculate square distance between two vectors */
declare function Vector2DistanceSqr(v1: Vector2, v2: Vector2): number;

/**
 * Get the signed angle in radians from `v1` to `v2`; in screen coordinates positive angles appear
 * clockwise.
 */
declare function Vector2Angle(v1: Vector2, v2: Vector2): number;

/** Get the angle in radians of the line between `start` and `end`. */
declare function Vector2LineAngle(start: Vector2, end: Vector2): number;

/** Scale vector (multiply by value) */
declare function Vector2Scale(v: Vector2, scale: number): Vector2;

/** Multiply vector by vector */
declare function Vector2Multiply(v1: Vector2, v2: Vector2): Vector2;

/** Negate vector */
declare function Vector2Negate(v: Vector2): Vector2;

/** Divide vector by vector */
declare function Vector2Divide(v1: Vector2, v2: Vector2): Vector2;

/** Normalize provided vector */
declare function Vector2Normalize(v: Vector2): Vector2;

/** Transforms a Vector2 by a given Matrix */
declare function Vector2Transform(v: Vector2, mat: Matrix): Vector2;

/** Calculate linear interpolation between two vectors */
declare function Vector2Lerp(v1: Vector2, v2: Vector2, amount: number): Vector2;

/** Calculate reflected vector to normal */
declare function Vector2Reflect(v: Vector2, normal: Vector2): Vector2;

/** Get min value for each pair of components */
declare function Vector2Min(v1: Vector2, v2: Vector2): Vector2;

/** Get max value for each pair of components */
declare function Vector2Max(v1: Vector2, v2: Vector2): Vector2;

/** Rotate vector by angle */
declare function Vector2Rotate(v: Vector2, angle: number): Vector2;

/** Move Vector towards target */
declare function Vector2MoveTowards(v: Vector2, target: Vector2, maxDistance: number): Vector2;

/** Invert the given vector */
declare function Vector2Invert(v: Vector2): Vector2;

/** Clamp the components of the vector between min and max values specified by the given vectors */
declare function Vector2Clamp(v: Vector2, min: Vector2, max: Vector2): Vector2;

/** Clamp the magnitude of the vector between two min and max values */
declare function Vector2ClampValue(v: Vector2, min: number, max: number): Vector2;

/** Check whether two given vectors are almost equal */
declare function Vector2Equals(p: Vector2, q: Vector2): boolean;

/**
 * Compute the direction of a refracted ray v: normalized direction of the incoming ray n: normalized
 * normal vector of the interface of two optical media r: ratio of the refractive index of the medium
 * from where the ray comes to the refractive index of the medium on the other side of the surface
 */
declare function Vector2Refract(v: Vector2, n: Vector2, r: number): Vector2;
```

## Vector3 math

```typescript
/** Vector with components value 0.0f */
declare function Vector3Zero(): Vector3;

/** Vector with components value 1.0f */
declare function Vector3One(): Vector3;

/** Add two vectors */
declare function Vector3Add(v1: Vector3, v2: Vector3): Vector3;

/** Add vector and float value */
declare function Vector3AddValue(v: Vector3, add: number): Vector3;

/** Subtract two vectors */
declare function Vector3Subtract(v1: Vector3, v2: Vector3): Vector3;

/** Subtract vector by float value */
declare function Vector3SubtractValue(v: Vector3, sub: number): Vector3;

/** Multiply vector by scalar */
declare function Vector3Scale(v: Vector3, scale: number): Vector3;

/** Multiply vector by vector */
declare function Vector3Multiply(v1: Vector3, v2: Vector3): Vector3;

/** Calculate two vectors cross product */
declare function Vector3CrossProduct(v1: Vector3, v2: Vector3): Vector3;

/** Calculate one vector perpendicular vector */
declare function Vector3Perpendicular(v: Vector3): Vector3;

/** Calculate vector length */
declare function Vector3Length(v: Vector3): number;

/** Calculate vector square length */
declare function Vector3LengthSqr(v: Vector3): number;

/** Calculate two vectors dot product */
declare function Vector3DotProduct(v1: Vector3, v2: Vector3): number;

/** Calculate distance between two vectors */
declare function Vector3Distance(v1: Vector3, v2: Vector3): number;

/** Calculate square distance between two vectors */
declare function Vector3DistanceSqr(v1: Vector3, v2: Vector3): number;

/** Calculate angle between two vectors */
declare function Vector3Angle(v1: Vector3, v2: Vector3): number;

/** Negate provided vector (invert direction) */
declare function Vector3Negate(v: Vector3): Vector3;

/** Divide vector by vector */
declare function Vector3Divide(v1: Vector3, v2: Vector3): Vector3;

/** Normalize provided vector */
declare function Vector3Normalize(v: Vector3): Vector3;

/** Calculate the projection of the vector v1 on to v2 */
declare function Vector3Project(v1: Vector3, v2: Vector3): Vector3;

/** Calculate the rejection of the vector v1 on to v2 */
declare function Vector3Reject(v1: Vector3, v2: Vector3): Vector3;

/** Normalize the vectors and make them orthogonal. Updates both supplied objects. */
declare function Vector3OrthoNormalize(v1: Vector3, v2: Vector3): void;

/** Transforms a Vector3 by a given Matrix */
declare function Vector3Transform(v: Vector3, mat: Matrix): Vector3;

/** Transform a vector by quaternion rotation */
declare function Vector3RotateByQuaternion(v: Vector3, q: Quaternion): Vector3;

/** Rotates a vector around an axis */
declare function Vector3RotateByAxisAngle(v: Vector3, axis: Vector3, angle: number): Vector3;

/** Move Vector towards target */
declare function Vector3MoveTowards(v: Vector3, target: Vector3, maxDistance: number): Vector3;

/** Calculate linear interpolation between two vectors */
declare function Vector3Lerp(v1: Vector3, v2: Vector3, amount: number): Vector3;

/**
 * Calculate cubic hermite interpolation between two vectors and their tangents as described in the
 * GLTF 2.0 specification:
 * https://registry.khronos.org/glTF/specs/2.0/glTF-2.0.html#interpolation-cubic
 */
declare function Vector3CubicHermite(
  v1: Vector3,
  tangent1: Vector3,
  v2: Vector3,
  tangent2: Vector3,
  amount: number
): Vector3;

/** Calculate reflected vector to normal */
declare function Vector3Reflect(vector: Vector3, normal: Vector3): Vector3;

/** Get min value for each pair of components */
declare function Vector3Min(vec1: Vector3, vec2: Vector3): Vector3;

/** Get max value for each pair of components */
declare function Vector3Max(vec1: Vector3, vec2: Vector3): Vector3;

/**
 * Compute barycenter coordinates (u, v, w) for point p with respect to triangle (a, b, c) NOTE:
 * Assumes P is on the plane of the triangle
 */
declare function Vector3Barycenter(p: Vector3, a: Vector3, b: Vector3, c: Vector3): Vector3;

/**
 * Projects a Vector3 from screen space into object space NOTE: Self-contained function, no other
 * raymath functions are called
 */
declare function Vector3Unproject(source: Vector3, projection: Matrix, view: Matrix): Vector3;

/** Return the vector as a three-element array. */
declare function Vector3ToFloatV(v: Vector3): FixedArray<number, 3>;

/** Invert the given vector */
declare function Vector3Invert(v: Vector3): Vector3;

/** Clamp the components of the vector between min and max values specified by the given vectors */
declare function Vector3Clamp(v: Vector3, min: Vector3, max: Vector3): Vector3;

/** Clamp the magnitude of the vector between two values */
declare function Vector3ClampValue(v: Vector3, min: number, max: number): Vector3;

/** Check whether two given vectors are almost equal */
declare function Vector3Equals(p: Vector3, q: Vector3): boolean;

/**
 * Compute the direction of a refracted ray v: normalized direction of the incoming ray n: normalized
 * normal vector of the interface of two optical media r: ratio of the refractive index of the medium
 * from where the ray comes to the refractive index of the medium on the other side of the surface
 */
declare function Vector3Refract(v: Vector3, n: Vector3, r: number): Vector3;
```

## Vector4 math

```typescript
/** Get vector zero */
declare function Vector4Zero(): Vector4;

/** Get vector one */
declare function Vector4One(): Vector4;

/** Add two vectors */
declare function Vector4Add(v1: Vector4, v2: Vector4): Vector4;

/** Add value to vector components */
declare function Vector4AddValue(v: Vector4, add: number): Vector4;

/** Substract vectors */
declare function Vector4Subtract(v1: Vector4, v2: Vector4): Vector4;

/** Substract value from vector components */
declare function Vector4SubtractValue(v: Vector4, sub: number): Vector4;

/** Vector length */
declare function Vector4Length(v: Vector4): number;

/** Vector square length */
declare function Vector4LengthSqr(v: Vector4): number;

/** Vectors dot product */
declare function Vector4DotProduct(v1: Vector4, v2: Vector4): number;

/** Calculate distance between two vectors */
declare function Vector4Distance(v1: Vector4, v2: Vector4): number;

/** Calculate square distance between two vectors */
declare function Vector4DistanceSqr(v1: Vector4, v2: Vector4): number;

/** Scale vector components by value (multiply) */
declare function Vector4Scale(v: Vector4, scale: number): Vector4;

/** Multiply vector by vector */
declare function Vector4Multiply(v1: Vector4, v2: Vector4): Vector4;

/** Negate vector */
declare function Vector4Negate(v: Vector4): Vector4;

/** Divide vector by vector */
declare function Vector4Divide(v1: Vector4, v2: Vector4): Vector4;

/** Normalize provided vector */
declare function Vector4Normalize(v: Vector4): Vector4;

/** Get min value for each pair of components */
declare function Vector4Min(v1: Vector4, v2: Vector4): Vector4;

/** Get max value for each pair of components */
declare function Vector4Max(v1: Vector4, v2: Vector4): Vector4;

/** Calculate linear interpolation between two vectors */
declare function Vector4Lerp(v1: Vector4, v2: Vector4, amount: number): Vector4;

/** Move Vector towards target */
declare function Vector4MoveTowards(v: Vector4, target: Vector4, maxDistance: number): Vector4;

/** Invert the given vector */
declare function Vector4Invert(v: Vector4): Vector4;

/** Check whether two given vectors are almost equal */
declare function Vector4Equals(p: Vector4, q: Vector4): boolean;
```

## Matrix math

```typescript
/** Compute matrix determinant */
declare function MatrixDeterminant(mat: Matrix): number;

/** Get the trace of the matrix (sum of the values along the diagonal) */
declare function MatrixTrace(mat: Matrix): number;

/** Transposes provided matrix */
declare function MatrixTranspose(mat: Matrix): Matrix;

/** Invert provided matrix */
declare function MatrixInvert(mat: Matrix): Matrix;

/** Get identity matrix */
declare function MatrixIdentity(): Matrix;

/** Add two matrices */
declare function MatrixAdd(left: Matrix, right: Matrix): Matrix;

/** Subtract two matrices (left - right) */
declare function MatrixSubtract(left: Matrix, right: Matrix): Matrix;

/** Get two matrix multiplication NOTE: When multiplying matrices... the order matters! */
declare function MatrixMultiply(left: Matrix, right: Matrix): Matrix;

/** Multiply matrix components by value */
declare function MatrixMultiplyValue(left: Matrix, value: number): Matrix;

/** Get translation matrix */
declare function MatrixTranslate(x: number, y: number, z: number): Matrix;

/** Create rotation matrix from axis and angle NOTE: Angle should be provided in radians */
declare function MatrixRotate(axis: Vector3, angle: number): Matrix;

/** Get x-rotation matrix NOTE: Angle must be provided in radians */
declare function MatrixRotateX(angle: number): Matrix;

/** Get y-rotation matrix NOTE: Angle must be provided in radians */
declare function MatrixRotateY(angle: number): Matrix;

/** Get z-rotation matrix NOTE: Angle must be provided in radians */
declare function MatrixRotateZ(angle: number): Matrix;

/** Get xyz-rotation matrix NOTE: Angle must be provided in radians */
declare function MatrixRotateXYZ(angle: Vector3): Matrix;

/** Get zyx-rotation matrix NOTE: Angle must be provided in radians */
declare function MatrixRotateZYX(angle: Vector3): Matrix;

/** Get scaling matrix */
declare function MatrixScale(x: number, y: number, z: number): Matrix;

/** Get perspective projection matrix */
declare function MatrixFrustum(
  left: number,
  right: number,
  bottom: number,
  top: number,
  nearPlane: number,
  farPlane: number
): Matrix;

/** Get perspective projection matrix NOTE: Fovy angle must be provided in radians */
declare function MatrixPerspective(fovY: number, aspect: number, nearPlane: number, farPlane: number): Matrix;

/** Get orthographic projection matrix */
declare function MatrixOrtho(
  left: number,
  right: number,
  bottom: number,
  top: number,
  near: number,
  far: number
): Matrix;

/** Get camera look-at matrix (view matrix) */
declare function MatrixLookAt(eye: Vector3, target: Vector3, up: Vector3): Matrix;

/** Return the matrix as a 16-element column-major array. */
declare function MatrixToFloatV(mat: Matrix): FixedArray<number, 16>;
```

## Quaternion math

```typescript
/** Add two quaternions */
declare function QuaternionAdd(q1: Quaternion, q2: Quaternion): Quaternion;

/** Add quaternion and float value */
declare function QuaternionAddValue(q: Quaternion, add: number): Quaternion;

/** Subtract two quaternions */
declare function QuaternionSubtract(q1: Quaternion, q2: Quaternion): Quaternion;

/** Subtract quaternion and float value */
declare function QuaternionSubtractValue(q: Quaternion, sub: number): Quaternion;

/** Get identity quaternion */
declare function QuaternionIdentity(): Quaternion;

/** Computes the length of a quaternion */
declare function QuaternionLength(quat: Quaternion): number;

/** Normalize provided quaternion */
declare function QuaternionNormalize(q: Quaternion): Quaternion;

/** Invert provided quaternion */
declare function QuaternionInvert(quat: Quaternion): Quaternion;

/** Calculate two quaternion multiplication */
declare function QuaternionMultiply(q1: Quaternion, q2: Quaternion): Quaternion;

/** Scale quaternion by float value */
declare function QuaternionScale(q: Quaternion, mul: number): Quaternion;

/** Divide two quaternions */
declare function QuaternionDivide(q1: Quaternion, q2: Quaternion): Quaternion;

/** Calculate linear interpolation between two quaternions */
declare function QuaternionLerp(q1: Quaternion, q2: Quaternion, amount: number): Quaternion;

/** Calculate slerp-optimized interpolation between two quaternions */
declare function QuaternionNlerp(q1: Quaternion, q2: Quaternion, amount: number): Quaternion;

/** Calculates spherical linear interpolation between two quaternions */
declare function QuaternionSlerp(q1: Quaternion, q2: Quaternion, amount: number): Quaternion;

/**
 * Calculate quaternion cubic spline interpolation using Cubic Hermite Spline algorithm as described
 * in the GLTF 2.0 specification:
 * https://registry.khronos.org/glTF/specs/2.0/glTF-2.0.html#interpolation-cubic
 */
declare function QuaternionCubicHermiteSpline(
  q1: Quaternion,
  outTangent1: Quaternion,
  q2: Quaternion,
  inTangent2: Quaternion,
  t: number
): Quaternion;

/** Calculate quaternion based on the rotation from one vector to another */
declare function QuaternionFromVector3ToVector3(from: Vector3, to: Vector3): Quaternion;

/** Get a quaternion for a given rotation matrix */
declare function QuaternionFromMatrix(mat: Matrix): Quaternion;

/** Get a matrix for a given quaternion */
declare function QuaternionToMatrix(q: Quaternion): Matrix;

/** Get rotation quaternion for an angle and axis NOTE: Angle must be provided in radians */
declare function QuaternionFromAxisAngle(axis: Vector3, angle: number): Quaternion;

/** Write the rotation axis into `outAxis` and the angle in radians into `outAngle.value`. */
declare function QuaternionToAxisAngle(q: Quaternion, outAxis: Vector3, outAngle: NumberOut): void;

/** Get the quaternion equivalent to Euler angles NOTE: Rotation order is ZYX */
declare function QuaternionFromEuler(pitch: number, yaw: number, roll: number): Quaternion;

/**
 * Get the Euler angles equivalent to quaternion (roll, pitch, yaw) NOTE: Angles are returned in a
 * Vector3 struct in radians
 */
declare function QuaternionToEuler(q: Quaternion): Vector3;

/** Transform a quaternion given a transformation matrix */
declare function QuaternionTransform(q: Quaternion, mat: Matrix): Quaternion;

/** Check whether two given quaternions are almost equal */
declare function QuaternionEquals(q: Quaternion, p: Quaternion): boolean;

/** Compose a transformation matrix from rotational, translational and scaling components */
declare function MatrixCompose(translation: Vector3, rotation: Quaternion, scale: Vector3): Matrix;

/** Write translation, quaternion rotation, and scale into the supplied objects. */
declare function MatrixDecompose(mat: Matrix, translation: Vector3, rotation: Quaternion, scale: Vector3): void;
```

## Additional Go bindings

```typescript
/** Multiplies a vector by a matrix 2x2 */
declare function Mat2MultiplyVector2(matrix: Mat2, vector: Vector2): Vector2;

/** Creates a matrix 2x2 from a given radians value */
declare function Mat2Radians(radians: number): Mat2;

/** Set values from radians to a created matrix 2x2 */
declare function Mat2Set(matrix: Mat2, radians: number): void;

/** Returns the transpose of a given matrix 2x2 */
declare function Mat2Transpose(matrix: Mat2): Mat2;

/** Normalize provided matrix */
declare function MatrixNormalize(mat: Matrix): Matrix;

/** Converts Matrix to float32 slice */
declare function MatrixToFloat(mat: Matrix): number[] | null;

/** Calculate the cross product of a vector and a value */
declare function Vector2Cross(value: number, vector: Vector2): Vector2;

/** Converts Vector3 to float32 slice */
declare function Vector3ToFloat(vec: Vector3): number[] | null;
```

## Constructors

```typescript
/** Returns new Mat2 */
declare function NewMat2(m0: number, m1: number, m10: number, m11: number): Mat2;

/** Returns new Matrix */
declare function NewMatrix(
  m0: number,
  m4: number,
  m8: number,
  m12: number,
  m1: number,
  m5: number,
  m9: number,
  m13: number,
  m2: number,
  m6: number,
  m10: number,
  m14: number,
  m3: number,
  m7: number,
  m11: number,
  m15: number
): Matrix;

/** Returns new Quaternion */
declare function NewQuaternion(x: number, y: number, z: number, w: number): Quaternion;

/** Returns new Vector2 */
declare function NewVector2(x: number, y: number): Vector2;

/** Returns new Vector3 */
declare function NewVector3(x: number, y: number, z: number): Vector3;

/** Returns new Vector4 */
declare function NewVector4(x: number, y: number, z: number, w: number): Vector4;
```
