# Models

3D drawing, meshes, materials, animation, and ray collisions. Use an initialized graphics context for GPU operations.

[Cheatsheet index](README.md) · [Data types](raylib_structs.md)

## 3D primitives

```typescript
/** Draw a line in 3D world space */
declare function DrawLine3D(startPos: Vector3, endPos: Vector3, col: Color): void;

/** Draw a point in 3D space, actually a small line */
declare function DrawPoint3D(position: Vector3, col: Color): void;

/** Draw a circle in 3D world space */
declare function DrawCircle3D(
  center: Vector3,
  radius: number,
  rotationAxis: Vector3,
  rotationAngle: number,
  col: Color
): void;

/** Draw a color-filled triangle, counter-clockwise vertex order */
declare function DrawTriangle3D(v1: Vector3, v2: Vector3, v3: Vector3, col: Color): void;

/** Draw a triangle strip defined by points */
declare function DrawTriangleStrip3D(points: readonly Vector3[], col: Color): void;

/** Draw cube */
declare function DrawCube(position: Vector3, width: number, height: number, length: number, col: Color): void;

/** Draw cube (Vector version) */
declare function DrawCubeV(position: Vector3, size: Vector3, col: Color): void;

/** Draw cube wires */
declare function DrawCubeWires(
  position: Vector3,
  width: number,
  height: number,
  length: number,
  col: Color
): void;

/** Draw cube wires (Vector version) */
declare function DrawCubeWiresV(position: Vector3, size: Vector3, col: Color): void;

/** Draw sphere */
declare function DrawSphere(centerPos: Vector3, radius: number, col: Color): void;

/** Draw sphere with defined rings and slices */
declare function DrawSphereEx(
  centerPos: Vector3,
  radius: number,
  rings: number,
  slices: number,
  col: Color
): void;

/** Draw sphere wires */
declare function DrawSphereWires(
  centerPos: Vector3,
  radius: number,
  rings: number,
  slices: number,
  col: Color
): void;

/** Draw a cylinder/cone */
declare function DrawCylinder(
  position: Vector3,
  radiusTop: number,
  radiusBottom: number,
  height: number,
  slices: number,
  col: Color
): void;

/** Draw a cylinder with base at startPos and top at endPos */
declare function DrawCylinderEx(
  startPos: Vector3,
  endPos: Vector3,
  startRadius: number,
  endRadius: number,
  sides: number,
  col: Color
): void;

/** Draw a cylinder/cone wires */
declare function DrawCylinderWires(
  position: Vector3,
  radiusTop: number,
  radiusBottom: number,
  height: number,
  slices: number,
  col: Color
): void;

/** Draw a cylinder wires with base at startPos and top at endPos */
declare function DrawCylinderWiresEx(
  startPos: Vector3,
  endPos: Vector3,
  startRadius: number,
  endRadius: number,
  sides: number,
  col: Color
): void;

/** Draw a capsule with the center of its sphere caps at startPos and endPos */
declare function DrawCapsule(
  startPos: Vector3,
  endPos: Vector3,
  radius: number,
  rings: number,
  slices: number,
  col: Color
): void;

/** Draw capsule wireframe with the center of its sphere caps at startPos and endPos */
declare function DrawCapsuleWires(
  startPos: Vector3,
  endPos: Vector3,
  radius: number,
  rings: number,
  slices: number,
  col: Color
): void;

/** Draw a plane XZ */
declare function DrawPlane(centerPos: Vector3, size: Vector2, col: Color): void;

/** Draw a ray line */
declare function DrawRay(ray: Ray, col: Color): void;

/** Draw a grid (centered at (0, 0, 0)) */
declare function DrawGrid(slices: number, spacing: number): void;
```

## Model management

```typescript
/** Load model from files (meshes and materials) */
declare function LoadModel(fileName: string): Model;

/**
 * Create a model and transfer ownership of the mesh to it. Do not use the old mesh handle afterward.
 */
declare function LoadModelFromMesh(mesh: Mesh): Model;

/** Check if model is valid (loaded in GPU, VAO/VBOs) */
declare function IsModelValid(model: Model): boolean;

/** Unload model (including meshes) from memory (RAM and/or VRAM) */
declare function UnloadModel(model: Model): void;

/** Compute model bounding box limits (considers all meshes) */
declare function GetModelBoundingBox(model: Model): BoundingBox;
```

## Model drawing

```typescript
/** Draw a model (with texture if set) */
declare function DrawModel(model: Model, position: Vector3, scale: number, tint: Color): void;

/** Draw a model with custom transform */
declare function DrawModelEx(
  model: Model,
  position: Vector3,
  rotationAxis: Vector3,
  rotationAngle: number,
  scale: Vector3,
  tint: Color
): void;

/** Draw a model wires (with texture if set) */
declare function DrawModelWires(model: Model, position: Vector3, scale: number, tint: Color): void;

/** Draw a model wires with custom transform */
declare function DrawModelWiresEx(
  model: Model,
  position: Vector3,
  rotationAxis: Vector3,
  rotationAngle: number,
  scale: Vector3,
  tint: Color
): void;

/** Draw bounding box (wires) */
declare function DrawBoundingBox(box: BoundingBox, col: Color): void;

/** Draw a billboard texture */
declare function DrawBillboard(
  camera: Camera,
  texture: Texture2D,
  position: Vector3,
  scale: number,
  tint: Color
): void;

/** Draw a billboard texture defined by rectangle */
declare function DrawBillboardRec(
  camera: Camera,
  texture: Texture2D,
  source: Rectangle,
  position: Vector3,
  size: Vector2,
  tint: Color
): void;

/** Draw a billboard texture defined by source rectangle with scaling and rotation */
declare function DrawBillboardPro(
  camera: Camera,
  texture: Texture2D,
  source: Rectangle,
  position: Vector3,
  up: Vector3,
  size: Vector2,
  origin: Vector2,
  rotation: number,
  tint: Color
): void;
```

## Mesh management

```typescript
/** Upload an existing native mesh to VRAM. A plain JavaScript object cannot serve as a mesh. */
declare function UploadMesh(mesh: Mesh, dynamic: boolean): void;

/** Update mesh vertex data in GPU for a specific buffer index */
declare function UpdateMeshBuffer(mesh: Mesh, index: number, data: ByteInput, offset: number): void;

/** Unload mesh data from CPU and GPU */
declare function UnloadMesh(mesh: Mesh): void;

/** Draw a 3d mesh with material and transform */
declare function DrawMesh(mesh: Mesh, material: Material, transform: Matrix): void;

/** Draw multiple mesh instances with material and different transforms */
declare function DrawMeshInstanced(
  mesh: Mesh,
  material: Material,
  transforms: readonly Matrix[],
  instances: number
): void;

/** Compute mesh bounding box limits */
declare function GetMeshBoundingBox(mesh: Mesh): BoundingBox;

/** Compute mesh tangents */
declare function GenMeshTangents(mesh: Mesh): void;

/** Export mesh data to file, returns true on success */
declare function ExportMesh(mesh: Mesh, fileName: string): boolean;
```

C-only entries from the source sheet; **not JavaScript globals**:

- `ExportMeshAsCode` — Export mesh as code file (.h) defining multiple arrays of vertex attributes

## Mesh generation

```typescript
/** Generate polygonal mesh */
declare function GenMeshPoly(sides: number, radius: number): Mesh;

/** Generate plane mesh (with subdivisions) */
declare function GenMeshPlane(width: number, length: number, resX: number, resZ: number): Mesh;

/** Generate cuboid mesh */
declare function GenMeshCube(width: number, height: number, length: number): Mesh;

/** Generate sphere mesh (standard sphere) */
declare function GenMeshSphere(radius: number, rings: number, slices: number): Mesh;

/** Generate half-sphere mesh (no bottom cap) */
declare function GenMeshHemiSphere(radius: number, rings: number, slices: number): Mesh;

/** Generate cylinder mesh */
declare function GenMeshCylinder(radius: number, height: number, slices: number): Mesh;

/** Generate cone/pyramid mesh */
declare function GenMeshCone(radius: number, height: number, slices: number): Mesh;

/** Generate torus mesh */
declare function GenMeshTorus(radius: number, size: number, radSeg: number, sides: number): Mesh;

/** Generate trefoil knot mesh */
declare function GenMeshKnot(radius: number, size: number, radSeg: number, sides: number): Mesh;

/** Generate heightmap mesh from image data */
declare function GenMeshHeightmap(heightmap: Image, size: Vector3): Mesh;

/** Generate cubes-based map mesh from image data */
declare function GenMeshCubicmap(cubicmap: Image, cubeSize: Vector3): Mesh;
```

## Material loading/unloading

```typescript
/**
 * Load a model file's materials as an array. Unload the materials individually with
 * `UnloadMaterial`.
 */
declare function LoadMaterials(fileName: string): Material[] | null;

/** Load default material (Supports: DIFFUSE, SPECULAR, NORMAL maps) */
declare function LoadMaterialDefault(): Material;

/** Check if material is valid (shader assigned, map textures loaded in GPU) */
declare function IsMaterialValid(material: Material): boolean;

/** Free the material, including its non-default shader and textures. */
declare function UnloadMaterial(material: Material): void;

/** Assign a texture to a material slot such as `MapAlbedo` or `MapNormal`. */
declare function SetMaterialTexture(material: Material, mapType: number, texture: Texture2D): void;

/** Set material for a mesh */
declare function SetModelMeshMaterial(model: Model, meshId: number, materialId: number): void;
```

## Model animations loading/unloading

```typescript
/** Load all model animations from a file as an array. */
declare function LoadModelAnimations(fileName: string): NativeArray<ModelAnimation, "LoadModelAnimations"> | null;

/** Update model animation pose (vertex buffers and bone matrices) */
declare function UpdateModelAnimation(model: Model, anim: ModelAnimation, frame: number): void;

/** Update model animation pose, blending two animations */
declare function UpdateModelAnimationEx(
  model: Model,
  animA: ModelAnimation,
  frameA: number,
  animB: ModelAnimation,
  frameB: number,
  blend: number
): void;

/** Free animation data; pass the original array from `LoadModelAnimations`. */
declare function UnloadModelAnimations(animations: NativeArray<ModelAnimation, "LoadModelAnimations"> | null): void;

/** Check model animation skeleton match */
declare function IsModelAnimationValid(model: Model, anim: ModelAnimation): boolean;
```

## Collision detection

```typescript
/** Check collision between two spheres */
declare function CheckCollisionSpheres(
  center1: Vector3,
  radius1: number,
  center2: Vector3,
  radius2: number
): boolean;

/** Check collision between two bounding boxes */
declare function CheckCollisionBoxes(box1: BoundingBox, box2: BoundingBox): boolean;

/** Check collision between box and sphere */
declare function CheckCollisionBoxSphere(box: BoundingBox, center: Vector3, radius: number): boolean;

/** Get collision info between ray and sphere */
declare function GetRayCollisionSphere(ray: Ray, center: Vector3, radius: number): RayCollision;

/** Get collision info between ray and box */
declare function GetRayCollisionBox(ray: Ray, box: BoundingBox): RayCollision;

/** Get collision info between ray and mesh */
declare function GetRayCollisionMesh(ray: Ray, mesh: Mesh, transform: Matrix): RayCollision;

/** Get collision info between ray and triangle */
declare function GetRayCollisionTriangle(ray: Ray, p1: Vector3, p2: Vector3, p3: Vector3): RayCollision;

/** Get collision info between ray and quad */
declare function GetRayCollisionQuad(
  ray: Ray,
  p1: Vector3,
  p2: Vector3,
  p3: Vector3,
  p4: Vector3
): RayCollision;
```

## Constructors

```typescript
/** Returns new BoundingBox */
declare function NewBoundingBox(min: Vector3, max: Vector3): BoundingBox;

/** Returns new Ray */
declare function NewRay(position: Vector3, direction: Vector3): Ray;

/** Returns new RayCollision */
declare function NewRayCollision(hit: boolean, distance: number, point: Vector3, normal: Vector3): RayCollision;
```
