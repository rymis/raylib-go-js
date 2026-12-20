# Core

Windowing, drawing modes, input, and native application utilities. See [constants](raylib_constants.md) for flags, input codes, and modes.

[Cheatsheet index](README.md) · [Data types](raylib_structs.md)

## Window

```typescript
/** Initialize window and OpenGL context */
declare function InitWindow(width: number, height: number, title: string): void;

/** Close window and unload OpenGL context */
declare function CloseWindow(): void;

/** Check if application should close (KEY_ESCAPE pressed or windows close icon clicked) */
declare function WindowShouldClose(): boolean;

/** Check if window has been initialized successfully */
declare function IsWindowReady(): boolean;

/** Check if window is currently fullscreen */
declare function IsWindowFullscreen(): boolean;

/** Check if window is currently hidden */
declare function IsWindowHidden(): boolean;

/** Check if window is currently minimized */
declare function IsWindowMinimized(): boolean;

/** Check if window is currently maximized */
declare function IsWindowMaximized(): boolean;

/** Check if window is currently focused */
declare function IsWindowFocused(): boolean;

/** Check if window has been resized last frame */
declare function IsWindowResized(): boolean;

/** Check if one specific window flag is enabled */
declare function IsWindowState(flag: number): boolean;

/** Set window configuration state using flags */
declare function SetWindowState(flags: number): void;

/** Clear window configuration state flags */
declare function ClearWindowState(flags: number): void;

/** Toggle window state: fullscreen/windowed, resizes monitor to match window resolution */
declare function ToggleFullscreen(): void;

/** Toggle window state: borderless windowed, resizes window to match monitor resolution */
declare function ToggleBorderlessWindowed(): void;

/** Set window state: maximized, if resizable */
declare function MaximizeWindow(): void;

/** Set window state: minimized, if resizable */
declare function MinimizeWindow(): void;

/** Restore window from being minimized/maximized */
declare function RestoreWindow(): void;

/** Set icon for window (single image, RGBA 32bit) */
declare function SetWindowIcon(image: Image): void;

/** Set icon for window (multiple images, RGBA 32bit) */
declare function SetWindowIcons(images: readonly Image[], count: number): void;

/** Set title for window */
declare function SetWindowTitle(title: string): void;

/** Set window position on screen */
declare function SetWindowPosition(x: number, y: number): void;

/** Set monitor for the current window */
declare function SetWindowMonitor(monitor: number): void;

/** Set window minimum dimensions (for FLAG_WINDOW_RESIZABLE) */
declare function SetWindowMinSize(width: number, height: number): void;

/** Set window maximum dimensions (for FLAG_WINDOW_RESIZABLE) */
declare function SetWindowMaxSize(width: number, height: number): void;

/** Set window dimensions */
declare function SetWindowSize(width: number, height: number): void;

/** Set window opacity [0.0f..1.0f] */
declare function SetWindowOpacity(opacity: number): void;

/** Set window focused */
declare function SetWindowFocused(): void;

/** Get an opaque handle for the native window, or `null`. This is not a numeric address. */
declare function GetWindowHandle(): RaylibHandle<"NativePointer"> | null;

/** Get current screen width */
declare function GetScreenWidth(): number;

/** Get current screen height */
declare function GetScreenHeight(): number;

/** Get current render width (it considers HiDPI) */
declare function GetRenderWidth(): number;

/** Get current render height (it considers HiDPI) */
declare function GetRenderHeight(): number;

/** Get number of connected monitors */
declare function GetMonitorCount(): number;

/** Get current monitor where window is placed */
declare function GetCurrentMonitor(): number;

/** Get specified monitor position */
declare function GetMonitorPosition(monitor: number): Vector2;

/** Get specified monitor width (current video mode used by monitor) */
declare function GetMonitorWidth(monitor: number): number;

/** Get specified monitor height (current video mode used by monitor) */
declare function GetMonitorHeight(monitor: number): number;

/** Get specified monitor physical width in millimetres */
declare function GetMonitorPhysicalWidth(monitor: number): number;

/** Get specified monitor physical height in millimetres */
declare function GetMonitorPhysicalHeight(monitor: number): number;

/** Get specified monitor refresh rate */
declare function GetMonitorRefreshRate(monitor: number): number;

/** Get window position XY on monitor */
declare function GetWindowPosition(): Vector2;

/** Get window scale DPI factor */
declare function GetWindowScaleDPI(): Vector2;

/** Get the human-readable, UTF-8 encoded name of the specified monitor */
declare function GetMonitorName(monitor: number): string;

/** Set clipboard text content */
declare function SetClipboardText(text: string): void;

/** Get clipboard text content */
declare function GetClipboardText(): string;

/** Get clipboard image content */
declare function GetClipboardImage(): Image;

/** Enable waiting for events on EndDrawing(), no automatic event polling */
declare function EnableEventWaiting(): void;

/** Disable waiting for events on EndDrawing(), automatic events polling */
declare function DisableEventWaiting(): void;
```

## Cursor

```typescript
/** Show cursor */
declare function ShowCursor(): void;

/** Hide cursor */
declare function HideCursor(): void;

/** Check if cursor is not visible */
declare function IsCursorHidden(): boolean;

/** Enable cursor (unlock cursor) */
declare function EnableCursor(): void;

/** Disable cursor (lock cursor) */
declare function DisableCursor(): void;

/** Check if cursor is on the screen */
declare function IsCursorOnScreen(): boolean;
```

## Drawing

```typescript
/** Clear background (framebuffer) to color */
declare function ClearBackground(col: Color): void;

/** Begin canvas (framebuffer) drawing */
declare function BeginDrawing(): void;

/** End canvas (framebuffer) drawing and swap buffers (double buffering) */
declare function EndDrawing(): void;

/** Begin 2D mode with custom camera (2D) */
declare function BeginMode2D(camera: Camera2D): void;

/** End 2D mode with custom camera */
declare function EndMode2D(): void;

/** Begin 3D mode with custom camera (3D) */
declare function BeginMode3D(camera: Camera3D): void;

/** End 3D mode and returns to default 2D orthographic mode */
declare function EndMode3D(): void;

/** Begin drawing to render texture */
declare function BeginTextureMode(target: RenderTexture2D): void;

/** End drawing to render texture */
declare function EndTextureMode(): void;

/** Begin custom shader drawing */
declare function BeginShaderMode(shader: Shader): void;

/** End custom shader drawing (use default shader) */
declare function EndShaderMode(): void;

/** Begin blending mode (alpha, additive, multiplied, subtract, custom) */
declare function BeginBlendMode(mode: BlendMode): void;

/** End blending mode (reset to default: alpha blending) */
declare function EndBlendMode(): void;

/** Begin scissor mode (define screen area for following drawing) */
declare function BeginScissorMode(x: number, y: number, width: number, height: number): void;

/** End scissor mode */
declare function EndScissorMode(): void;

/** Begin stereo rendering (requires VR simulator) */
declare function BeginVrStereoMode(config: VrStereoConfig): void;

/** End stereo rendering (requires VR simulator) */
declare function EndVrStereoMode(): void;
```

## VR stereo configuration

```typescript
/** Load VR stereo config for VR simulator device parameters */
declare function LoadVrStereoConfig(device: VrDeviceInfo): VrStereoConfig;

/** Unload VR stereo config */
declare function UnloadVrStereoConfig(config: VrStereoConfig): void;
```

## Shader management

Shaders require a compatible graphics backend. Use an empty string for a default vertex or fragment shader. For typed integer uniforms, prefer [`SetUniform`](raylib_rlgl.md) on an active program; `SetShaderValue` and `SetShaderValueV` forward the bit representation of float32 samples.

```typescript
/** Load shader from files and bind default locations */
declare function LoadShader(vsFileName: string, fsFileName: string): Shader;

/** Load shader from code strings and bind default locations */
declare function LoadShaderFromMemory(vsCode: string, fsCode: string): Shader;

/** Check if shader is valid (loaded on GPU) */
declare function IsShaderValid(shader: Shader): boolean;

/** Get shader uniform location */
declare function GetShaderLocation(shader: Shader, uniformName: string): number;

/** Get shader attribute location */
declare function GetShaderLocationAttrib(shader: Shader, attribName: string): number;

/** Set shader uniform value */
declare function SetShaderValue(
  shader: Shader,
  locIndex: number,
  value: NumericInput,
  uniformType: ShaderUniformDataType
): void;

/** Set shader uniform value vector */
declare function SetShaderValueV(
  shader: Shader,
  locIndex: number,
  value: NumericInput,
  uniformType: ShaderUniformDataType,
  count: number
): void;

/** Set shader uniform value (matrix 4x4) */
declare function SetShaderValueMatrix(shader: Shader, locIndex: number, mat: Matrix): void;

/** Set shader uniform value and bind the texture (sampler2d) */
declare function SetShaderValueTexture(shader: Shader, locIndex: number, texture: Texture2D): void;

/** Unload shader from GPU memory (VRAM) */
declare function UnloadShader(shader: Shader): void;

/**
 * Wrap a shader program ID and a JavaScript location array. Pass `null` to initialize all locations
 * to -1.
 */
declare function NewShader(id: number, locs: NumericInput | null): Shader;
```

## Screen and world coordinates

```typescript
/** Get a ray trace from screen position (i.e mouse) */
declare function GetScreenToWorldRay(position: Vector2, camera: Camera): Ray;

/** Get a ray trace from screen position (i.e mouse) in a viewport */
declare function GetScreenToWorldRayEx(position: Vector2, camera: Camera, width: number, height: number): Ray;

/** Get screen space position for a 3d world space position */
declare function GetWorldToScreen(position: Vector3, camera: Camera): Vector2;

/** Get sized screen space position for a 3d world space position */
declare function GetWorldToScreenEx(position: Vector3, camera: Camera, width: number, height: number): Vector2;

/** Get screen space position for a 2d camera world space position */
declare function GetWorldToScreen2D(position: Vector2, camera: Camera2D): Vector2;

/** Get world space position for a 2d camera screen space position */
declare function GetScreenToWorld2D(position: Vector2, camera: Camera2D): Vector2;

/** Get camera transform matrix (view matrix) */
declare function GetCameraMatrix(camera: Camera): Matrix;

/** Get camera 2d transform matrix */
declare function GetCameraMatrix2D(camera: Camera2D): Matrix;
```

## Timing

```typescript
/** Set target FPS (maximum) */
declare function SetTargetFPS(fps: number): void;

/** Get time in seconds for last frame drawn (delta time) */
declare function GetFrameTime(): number;

/** Get elapsed time in seconds since InitWindow() */
declare function GetTime(): number;

/** Get current FPS */
declare function GetFPS(): number;
```

## Custom frame control

`EndDrawing` normally swaps buffers, manages frame timing, and polls events. The manual frame-control calls below require a raylib build configured for that mode to replace this automatic behavior.

```typescript
/** Swap back buffer with front buffer (screen drawing) */
declare function SwapScreenBuffer(): void;

/** Register all input events */
declare function PollInputEvents(): void;

/** Wait for some time (halt program execution) */
declare function WaitTime(seconds: number): void;
```

## Random values generation

```typescript
/** Get a random value between min and max (both included) */
declare function GetRandomValue(min: number, max: number): number;
```

C-only entries from the source sheet; **not JavaScript globals**:

- `SetRandomSeed` — Set the seed for the random number generator
- `LoadRandomSequence` — Load random values sequence, no values repeated
- `UnloadRandomSequence` — Unload random values sequence

## Configuration and screenshots

```typescript
/** Takes a screenshot of current screen (filename extension defines format) */
declare function TakeScreenshot(fileName: string): void;

/** Set init configuration flags (view FLAGS) */
declare function SetConfigFlags(flags: number): void;

/** Open URL with default system browser (if available) */
declare function OpenURL(url: string): void;
```

## Logging

```typescript
/** Set the current threshold (minimum) log level */
declare function SetTraceLogLevel(logLevel: TraceLogLevel): void;

/** Show trace log messages (LOG_DEBUG, LOG_INFO, LOG_WARNING, LOG_ERROR...) */
declare function TraceLog(logLevel: TraceLogLevel, text: string, ...args: unknown[]): void;

/**
 * Receive native log messages as `(level, message)` when control returns to JavaScript. Pass `null`
 * to stop callback delivery.
 */
declare function SetTraceLogCallback(callback: TraceLogCallbackFun | null): void;
```

## Memory management, using internal allocators

C-only entries from the source sheet; **not JavaScript globals**:

- `MemAlloc` — Internal memory allocator
- `MemRealloc` — Internal memory reallocator
- `MemFree` — Internal memory free

## File system management

`LoadDroppedFiles` returns JavaScript strings, not a C `FilePathList`. The optional QuickJS filesystem and native raylib asset loaders are separate; native loaders are not restricted to `/srv/data`.

C-only entries from the source sheet; **not JavaScript globals**:

- `LoadFileData` — Load file data as byte array (read)
- `UnloadFileData` — Unload file data allocated by LoadFileData()
- `SaveFileData` — Save data to file from byte array (write), returns true on success
- `ExportDataAsCode` — Export data to code (.h), returns true on success
- `LoadFileText` — Load text data from file (read), returns a '\0' terminated string
- `UnloadFileText` — Unload file text data allocated by LoadFileText()
- `SaveFileText` — Save text data to file (write), string must be '\0' terminated, returns true on success

## File access custom callbacks

```typescript
/** Check if file has been dropped into window */
declare function IsFileDropped(): boolean;

/** Return the file paths from a drag-and-drop event as JavaScript strings. */
declare function LoadDroppedFiles(): string[] | null;

/**
 * Release the native dropped-file list. The strings already copied into JavaScript remain usable.
 */
declare function UnloadDroppedFiles(): void;
```

C-only entries from the source sheet; **not JavaScript globals**:

- `SetLoadFileDataCallback` — Set custom file binary data loader
- `SetSaveFileDataCallback` — Set custom file binary data saver
- `SetLoadFileTextCallback` — Set custom file text data loader
- `SetSaveFileTextCallback` — Set custom file text data saver
- `FileRename` — Rename file (if exists), returns 0 on success
- `FileRemove` — Remove file (if exists), returns 0 on success
- `FileCopy` — Copy file from one path to another, dstPath created if it doesn't exist, returns 0 on success
- `FileMove` — Move file from one directory to another, dstPath created if it doesn't exist, returns 0 on success
- `FileTextReplace` — Replace text in an existing file, returns 0 on success
- `FileTextFindIndex` — Find text in existing file, returns -1 if index not found or index otherwise
- `FileExists` — Check if file exists
- `DirectoryExists` — Check if directory path exists
- `IsFileExtension` — Check file extension (recommended include point: .png, .wav)
- `IsFileHidden` — Check if file path (file or directory) is hidden by OS
- `GetFileLength` — Get file length in bytes (NOTE: GetFileSize() conflicts with windows.h)
- `GetFileModTime` — Get file modification time (last write time)
- `GetFileExtension` — Get pointer to extension for a filename string (includes dot: '.png')
- `GetFileName` — Get pointer to filename for a path string
- `GetFileNameWithoutExt` — Get filename string without extension (uses static string)
- `GetDirectoryPath` — Get full path for a provided fileName with path (uses static string)
- `GetPrevDirectoryPath` — Get previous directory path for a provided path (uses static string)
- `GetWorkingDirectory` — Get current working directory (uses static string)
- `GetApplicationDirectory` — Get the directory of the running application (uses static string)
- `MakeDirectory` — Create directories (including full path requested), returns 0 on success
- `ChangeDirectory` — Change working directory, returns 0 on success
- `IsPathFile` — Check if provided path points to a file
- `IsPathDirectory` — Check if provided path points to a directory
- `IsPathAbsolute` — Check if provided path is an absolute path
- `IsFileNameValid` — Check if fileName is valid for the platform/OS
- `LoadDirectoryFiles` — Load directory filepaths, files and directories, no subdirs scan
- `LoadDirectoryFilesEx` — Load directory filepaths with extension filtering and subdir scan; some filters available: '*.*','FILES*','DIRS*'
- `UnloadDirectoryFiles` — Unload filepaths
- `GetDirectoryFileCount` — Get the file count in a directory
- `GetDirectoryFileCountEx` — Get the file count in a directory with extension filtering and recursive directory scan. Use 'DIR' in the filter string to include directories in the result

## Compression, encoding, and checksums

C-only entries from the source sheet; **not JavaScript globals**:

- `CompressData` — Compress data (DEFLATE algorithm), memory must be MemFree()
- `DecompressData` — Decompress data (DEFLATE algorithm), memory must be MemFree()
- `EncodeDataBase64` — Encode data to Base64 string (includes NULL terminator), memory must be MemFree()
- `DecodeDataBase64` — Decode Base64 string (expected NULL terminated), memory must be MemFree()
- `ComputeCRC32` — Compute CRC32 hash code
- `ComputeMD5` — Compute MD5 hash code, returns static int[4] (16 bytes)
- `ComputeSHA1` — Compute SHA1 hash code, returns static int[5] (20 bytes)
- `ComputeSHA256` — Compute SHA256 hash code, returns static int[8] (32 bytes)

## Automation events functionality

```typescript
/** Load a native event list. Pass an empty string to create a list for recording. */
declare function LoadAutomationEventList(fileName: string): AutomationEventList;

/** Unload automation events list from file */
declare function UnloadAutomationEventList(list: AutomationEventList): void;

/** Export automation events list as text file */
declare function ExportAutomationEventList(list: AutomationEventList, fileName: string): boolean;

/** Select the native event list to record into, or pass `null` to clear it. */
declare function SetAutomationEventList(list: AutomationEventList | null): void;

/** Set automation event internal base frame to start recording */
declare function SetAutomationEventBaseFrame(frame: number): void;

/** Start recording automation events (AutomationEventList must be set) */
declare function StartAutomationEventRecording(): void;

/** Stop recording automation events */
declare function StopAutomationEventRecording(): void;

/** Play a recorded automation event */
declare function PlayAutomationEvent(event: AutomationEvent): void;
```

## Keyboard

```typescript
/** Check if key has been pressed once */
declare function IsKeyPressed(key: number): boolean;

/** Check if key has been pressed again */
declare function IsKeyPressedRepeat(key: number): boolean;

/** Check if key is being pressed */
declare function IsKeyDown(key: number): boolean;

/** Check if key has been released once */
declare function IsKeyReleased(key: number): boolean;

/** Check if key is NOT being pressed */
declare function IsKeyUp(key: number): boolean;

/**
 * Get key pressed (keycode), call it multiple times for keys queued, returns 0 when the queue is
 * empty
 */
declare function GetKeyPressed(): number;

/**
 * Get char pressed (unicode), call it multiple times for chars queued, returns 0 when the queue is
 * empty
 */
declare function GetCharPressed(): number;

/**
 * Get name of a QWERTY key on the current keyboard layout (eg returns string 'q' for KEY_A on an
 * AZERTY keyboard)
 */
declare function GetKeyName(key: number): string;

/** Set a custom key to exit program (default is ESC) */
declare function SetExitKey(key: number): void;

/** Hides on-screen keyboard (Android and iOS) */
declare function HideSoftKeyboard(): void;

/** Shows on-screen keyboard (Android and iOS) */
declare function ShowSoftKeyboard(): void;
```

## Gamepads

```typescript
/** Check if gamepad is available */
declare function IsGamepadAvailable(gamepad: number): boolean;

/** Get gamepad internal name id */
declare function GetGamepadName(gamepad: number): string;

/** Check if gamepad button has been pressed once */
declare function IsGamepadButtonPressed(gamepad: number, button: number): boolean;

/** Check if gamepad button is being pressed */
declare function IsGamepadButtonDown(gamepad: number, button: number): boolean;

/** Check if gamepad button has been released once */
declare function IsGamepadButtonReleased(gamepad: number, button: number): boolean;

/** Check if gamepad button is NOT being pressed */
declare function IsGamepadButtonUp(gamepad: number, button: number): boolean;

/** Get the last gamepad button pressed */
declare function GetGamepadButtonPressed(): number;

/** Get axis count for a gamepad */
declare function GetGamepadAxisCount(gamepad: number): number;

/** Get movement value for a gamepad axis */
declare function GetGamepadAxisMovement(gamepad: number, axis: number): number;

/** Set internal gamepad mappings (SDL_GameControllerDB) */
declare function SetGamepadMappings(mappings: string): number;

/** Set gamepad vibration for both motors (duration in seconds) */
declare function SetGamepadVibration(
  gamepad: number,
  leftMotor: number,
  rightMotor: number,
  duration: number
): void;
```

## Mouse

```typescript
/** Check if mouse button has been pressed once */
declare function IsMouseButtonPressed(button: MouseButton): boolean;

/** Check if mouse button is being pressed */
declare function IsMouseButtonDown(button: MouseButton): boolean;

/** Check if mouse button has been released once */
declare function IsMouseButtonReleased(button: MouseButton): boolean;

/** Check if mouse button is NOT being pressed */
declare function IsMouseButtonUp(button: MouseButton): boolean;

/** Get mouse position X */
declare function GetMouseX(): number;

/** Get mouse position Y */
declare function GetMouseY(): number;

/** Get mouse position XY */
declare function GetMousePosition(): Vector2;

/** Get mouse delta between frames */
declare function GetMouseDelta(): Vector2;

/** Set mouse position XY */
declare function SetMousePosition(x: number, y: number): void;

/** Set mouse offset */
declare function SetMouseOffset(offsetX: number, offsetY: number): void;

/** Set mouse scaling */
declare function SetMouseScale(scaleX: number, scaleY: number): void;

/** Get mouse wheel movement for X or Y, whichever is larger */
declare function GetMouseWheelMove(): number;

/** Get mouse wheel movement for both X and Y */
declare function GetMouseWheelMoveV(): Vector2;

/** Set mouse cursor */
declare function SetMouseCursor(cursor: number): void;
```

## Touch

```typescript
/** Get touch position X for touch point 0 (relative to screen size) */
declare function GetTouchX(): number;

/** Get touch position Y for touch point 0 (relative to screen size) */
declare function GetTouchY(): number;

/** Get touch position XY for a touch point index (relative to screen size) */
declare function GetTouchPosition(index: number): Vector2;

/** Get touch point identifier for provided index */
declare function GetTouchPointId(index: number): number;

/** Get number of touch points */
declare function GetTouchPointCount(): number;
```

## Gestures

```typescript
/** Enable a set of gestures using flags */
declare function SetGesturesEnabled(flags: number): void;

/** Check if gesture has been detected */
declare function IsGestureDetected(gesture: Gestures): boolean;

/** Get latest detected gesture */
declare function GetGestureDetected(): Gestures;

/** Get gesture hold time in seconds */
declare function GetGestureHoldDuration(): number;

/** Get gesture drag vector */
declare function GetGestureDragVector(): Vector2;

/** Get gesture drag angle */
declare function GetGestureDragAngle(): number;

/** Get gesture pinch delta */
declare function GetGesturePinchVector(): Vector2;

/** Get gesture pinch angle */
declare function GetGesturePinchAngle(): number;
```

## Camera controls

```typescript
/** Update camera position for selected mode */
declare function UpdateCamera(camera: Camera, mode: CameraMode): void;

/** Update camera movement/rotation */
declare function UpdateCameraPro(camera: Camera, movement: Vector3, rotation: Vector3, zoom: number): void;

/** Moves the camera in its forward direction */
declare function CameraMoveForward(camera: Camera, distance: number, moveInWorldPlane: number): void;

/** Moves the camera target in its current right direction */
declare function CameraMoveRight(camera: Camera, distance: number, moveInWorldPlane: number): void;

/** Moves the camera position closer/farther to/from the camera target */
declare function CameraMoveToTarget(camera: Camera, delta: number): void;

/** Moves the camera in its up direction */
declare function CameraMoveUp(camera: Camera, distance: number): void;

/**
 * Rotates the camera around its right vector, pitch is "looking up and down" - lockView prevents
 * camera overrotation (aka "somersaults") - rotateAroundTarget defines if rotation is around target
 * or around its position - rotateUp rotates the up direction as well (typically only useful in
 * CAMERA_FREE) NOTE: angle must be provided in radians
 */
declare function CameraPitch(
  camera: Camera,
  angle: number,
  lockView: number,
  rotateAroundTarget: number,
  rotateUp: number
): void;

/**
 * Rotates the camera around its forward vector Roll is "turning your head sideways to the left or
 * right" Note: angle must be provided in radians
 */
declare function CameraRoll(camera: Camera, angle: number): void;

/**
 * Rotates the camera around its up vector Yaw is "looking left and right" If rotateAroundTarget is
 * false, the camera rotates around its position Note: angle must be provided in radians
 */
declare function CameraYaw(camera: Camera, angle: number, rotateAroundTarget: number): void;

/** Returns the cameras forward vector (normalized) */
declare function GetCameraForward(camera: Camera): Vector3;

/** Returns the camera projection matrix */
declare function GetCameraProjectionMatrix(camera: Camera, aspect: number): Matrix;

/** Returns the cameras right vector (normalized) */
declare function GetCameraRight(camera: Camera): Vector3;

/**
 * Returns the cameras up vector (normalized) Note: The up vector might not be perpendicular to the
 * forward vector
 */
declare function GetCameraUp(camera: Camera): Vector3;

/** Returns the camera view matrix */
declare function GetCameraViewMatrix(camera: Camera): Matrix;

/** Returns new Camera2D */
declare function NewCamera2D(offset: Vector2, target: Vector2, rotation: number, zoom: number): Camera2D;

/** Returns new Camera3D */
declare function NewCamera3D(
  pos: Vector3,
  target: Vector3,
  up: Vector3,
  fovy: number,
  ct: CameraProjection
): Camera3D;
```

## Asset and path helpers

```typescript
/**
 * Returns user home directory NOTE: On Android this returns internal data path and must be called
 * after InitWindow
 */
declare function HomeDir(): string;

/** Construct a native asset descriptor. `Asset` receiver methods are not exposed to JavaScript. */
declare function NewAsset(root: string): Asset;

/**
 * Construct a native asset descriptor from a directory and an asset root. `Asset` receiver methods
 * are not exposed to JavaScript.
 */
declare function NewAssetFromFS(directory: string, root: string): Asset;
```

## Platform entry points

`SetMain` is a Go platform hook, not a supported JavaScript callback. Run the script directly; no callback registration is needed.
