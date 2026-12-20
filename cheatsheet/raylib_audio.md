# Audio

Open the audio device before loading sounds or streams. Unload audio resources before closing it. Music streams need `UpdateMusicStream` calls while playing.

[Cheatsheet index](README.md) · [Data types](raylib_structs.md)

## Audio device management

```typescript
/** Initialize audio device and context */
declare function InitAudioDevice(): void;

/** Close the audio device and context */
declare function CloseAudioDevice(): void;

/** Check if audio device has been initialized successfully */
declare function IsAudioDeviceReady(): boolean;

/** Set master volume (listener) */
declare function SetMasterVolume(volume: number): void;

/** Get master volume (listener) */
declare function GetMasterVolume(): number;
```

## Wave and sound loading

```typescript
/** Load wave data from file */
declare function LoadWave(fileName: string): Wave;

/** Load a wave from bytes. Pass an extension such as `.wav` and the number of input bytes. */
declare function LoadWaveFromMemory(fileType: string, fileData: ByteInput, dataSize: number): Wave;

/** Check if wave data is valid (data loaded and parameters) */
declare function IsWaveValid(wave: Wave): boolean;

/** Load sound from file */
declare function LoadSound(fileName: string): Sound;

/** Load sound from wave data */
declare function LoadSoundFromWave(wave: Wave): Sound;

/**
 * Create a sound that shares the source's samples. Unload all aliases before unloading the source.
 */
declare function LoadSoundAlias(source: Sound): Sound;

/** Check if sound is valid (data loaded and buffers initialized) */
declare function IsSoundValid(sound: Sound): boolean;

/** Update a sound from PCM bytes in the sound's sample format. `sampleCount` is the frame count. */
declare function UpdateSound(sound: Sound, data: ByteInput, sampleCount: number): void;

/** Unload wave data */
declare function UnloadWave(wave: Wave): void;

/** Unload sound */
declare function UnloadSound(sound: Sound): void;

/** Unload sound alias (does not deallocate sample data) */
declare function UnloadSoundAlias(alias: Sound): void;

/** Export wave data to file, returns true on success */
declare function ExportWave(wave: Wave, fileName: string): boolean;

/** Copy PCM bytes into a new wave that can be passed to `UnloadWave`. */
declare function NewWave(
  sampleCount: number,
  sampleRate: number,
  sampleSize: number,
  channels: number,
  data: ByteInput
): Wave;
```

C-only entries from the source sheet; **not JavaScript globals**:

- `ExportWaveAsCode` — Export wave sample data to code (.h), returns true on success

## Wave and sound playback and editing

```typescript
/** Play a sound */
declare function PlaySound(sound: Sound): void;

/** Stop playing a sound */
declare function StopSound(sound: Sound): void;

/** Pause a sound */
declare function PauseSound(sound: Sound): void;

/** Resume a paused sound */
declare function ResumeSound(sound: Sound): void;

/** Check if sound is currently playing */
declare function IsSoundPlaying(sound: Sound): boolean;

/** Set volume for a sound (1.0 is max level) */
declare function SetSoundVolume(sound: Sound, volume: number): void;

/** Set pitch for a sound (1.0 is base level) */
declare function SetSoundPitch(sound: Sound, pitch: number): void;

/** Set pan for a sound (-1.0 left, 0.0 center, 1.0 right) */
declare function SetSoundPan(sound: Sound, pan: number): void;

/** Copy a wave to a new wave */
declare function WaveCopy(wave: Wave): Wave;

/** Crop a wave to defined frames range */
declare function WaveCrop(wave: Wave, initFrame: number, finalFrame: number): void;

/** Convert wave data to desired format */
declare function WaveFormat(wave: Wave, sampleRate: number, sampleSize: number, channels: number): void;

/** Read the wave samples as an array of float32 values represented as JavaScript numbers. */
declare function LoadWaveSamples(wave: Wave): NativeArray<number, "LoadWaveSamples"> | null;

/** Free the native samples. Pass the original array returned by `LoadWaveSamples`, not a copy. */
declare function UnloadWaveSamples(samples: NativeArray<number, "LoadWaveSamples"> | null): void;
```

## Music management

```typescript
/** Load music stream from file */
declare function LoadMusicStream(fileName: string): Music;

/**
 * Load a music stream from bytes. Pass the file extension (for example `.ogg`) and the number of
 * input bytes.
 */
declare function LoadMusicStreamFromMemory(fileType: string, data: ByteInput, dataSize: number): Music;

/** Check if music stream is valid (context and buffers initialized) */
declare function IsMusicValid(music: Music): boolean;

/** Unload music stream */
declare function UnloadMusicStream(music: Music): void;

/** Start music playing */
declare function PlayMusicStream(music: Music): void;

/** Check if music is playing */
declare function IsMusicStreamPlaying(music: Music): boolean;

/** Update buffers for music streaming */
declare function UpdateMusicStream(music: Music): void;

/** Stop music playing */
declare function StopMusicStream(music: Music): void;

/** Pause music playing */
declare function PauseMusicStream(music: Music): void;

/** Resume playing paused music */
declare function ResumeMusicStream(music: Music): void;

/** Seek to a position in seconds. */
declare function SeekMusicStream(music: Music, position: number): void;

/** Set volume for music (1.0 is max level) */
declare function SetMusicVolume(music: Music, volume: number): void;

/** Set pitch for music (1.0 is base level) */
declare function SetMusicPitch(music: Music, pitch: number): void;

/** Set pan for music (-1.0 left, 0.0 center, 1.0 right) */
declare function SetMusicPan(music: Music, pan: number): void;

/** Get music time length (in seconds) */
declare function GetMusicTimeLength(music: Music): number;

/** Get current music time played (in seconds) */
declare function GetMusicTimePlayed(music: Music): number;
```

## Raw audio streams

Audio callbacks run in a separate JavaScript runtime. They must be self-contained synchronous functions: no captured variables, raylib globals, or stdlib APIs. Modify the supplied `Float32Array` in place. Processors receive interleaved stereo samples; a source callback gets `frames * stream.Channels` samples. Only one 32-bit stream source callback can be installed at a time.

```typescript
/** Load audio stream (to stream raw audio pcm data) */
declare function LoadAudioStream(sampleRate: number, sampleSize: number, channels: number): AudioStream;

/** Check if an audio stream is valid (buffers initialized) */
declare function IsAudioStreamValid(stream: AudioStream): boolean;

/** Unload audio stream and free memory */
declare function UnloadAudioStream(stream: AudioStream): void;

/**
 * Supply interleaved samples for a 16-bit or 32-bit stream. The sample count must be a nonzero
 * multiple of the channel count.
 */
declare function UpdateAudioStream(
  stream: AudioStream,
  data: readonly number[] | Int16Array | Float32Array
): void;

/** Check if any audio stream buffers requires refill */
declare function IsAudioStreamProcessed(stream: AudioStream): boolean;

/** Play audio stream */
declare function PlayAudioStream(stream: AudioStream): void;

/** Pause audio stream */
declare function PauseAudioStream(stream: AudioStream): void;

/** Resume audio stream */
declare function ResumeAudioStream(stream: AudioStream): void;

/** Check if audio stream is playing */
declare function IsAudioStreamPlaying(stream: AudioStream): boolean;

/** Stop audio stream */
declare function StopAudioStream(stream: AudioStream): void;

/** Set volume for audio stream (1.0 is max level) */
declare function SetAudioStreamVolume(stream: AudioStream, volume: number): void;

/** Set pitch for audio stream (1.0 is base level) */
declare function SetAudioStreamPitch(stream: AudioStream, pitch: number): void;

/** Set pan for audio stream (-1.0 left, 0.0 center, 1.0 right) */
declare function SetAudioStreamPan(stream: AudioStream, pan: number): void;

/** Default size for new audio streams */
declare function SetAudioStreamBufferSizeDefault(size: number): void;

/**
 * Set the callback that fills a 32-bit stream. Passing `null` disables the callback and leaves the
 * stream silent.
 */
declare function SetAudioStreamCallback(stream: AudioStream, callback: AudioCallback | null): void;

/** Attach a processor that edits the stream's interleaved stereo samples in place. */
declare function AttachAudioStreamProcessor(stream: AudioStream, processor: AudioCallback): void;

/** Detach the processor using the same function object passed to `AttachAudioStreamProcessor`. */
declare function DetachAudioStreamProcessor(stream: AudioStream, processor: AudioCallback): void;

/** Attach a processor that edits the device's mixed interleaved stereo output in place. */
declare function AttachAudioMixedProcessor(processor: AudioCallback): void;

/** Detach the processor using the same function object passed to `AttachAudioMixedProcessor`. */
declare function DetachAudioMixedProcessor(processor: AudioCallback): void;
```
