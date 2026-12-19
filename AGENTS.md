# Build and smoke tests

- Use Go 1.26+. `go test ./...` runs headless by default; `RAYLIB_TEST_WINDOW=1` and `RAYLIB_TEST_AUDIO=1` opt into native device tests. On Linux/amd64, `CGO_ENABLED=0 go test ./...` exercises the non-cgo backend.
- Run `go run . examples/minimal/main.js` for the tracked graphics demo. It needs a display and runs until the window closes. Use `go run .`, not `go run main.go`, so `rl.go` is included.
- Regenerate `raylib_gen.go` with `go generate .` after changing the raylib-go version. Check it with `go run ./internal/genraylib -check`; put conversion overrides in the bridge, not the generated table.

# Runtime wiring

- `main.go` takes exactly one script path, reads it with Go's `os.ReadFile`, then installs the QuickJS stdlib and raylib bindings before evaluation. The JS stdlib filesystem is separately rooted at `/srv/data` and read-only; that restriction does not apply to the CLI script path.
- `InstallRaylib` exposes package-level exports as JS globals. Native resources keep their Go identity in the bridge; don't decode them from JS metadata or pass QuickJS values across native threads. See `README.md` for the JS conventions.
