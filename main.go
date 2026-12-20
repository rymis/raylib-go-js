package main

import (
	"flag"
	"fmt"
	"os"
	"runtime"

	"github.com/go-quickjs/go-quickjs"
	"github.com/go-quickjs/go-quickjs/stdlib"
	rl "github.com/gen2brain/raylib-go/raylib"
)

func main() {
	os.Exit(run())
}

func run() int {
	// Native window and OpenGL operations need to stay on the same thread.
	runtime.LockOSThread()
	defer runtime.UnlockOSThread()

	verbose := flag.Bool("verbose", false, "Enable verbose logs")
	_ = verbose

	flag.Parse()
	files := flag.Args()

	if len(files) != 1 {
		fmt.Fprintln(os.Stderr, "Error: expected one input file")
		return 1
	}

	src, err := os.ReadFile(files[0])
	if err != nil {
		fmt.Fprintf(os.Stderr, "Error: can't read input (%v)\n", err)
		return 2
	}

	qjs := quickjs.New()
	defer qjs.Close()

	loop := stdlib.NewLoop(qjs)

	err = stdlib.Install(qjs, stdlib.Config{
		Stdout:  os.Stdout,
		Stderr:  os.Stderr,
		Loop:    loop,
		FS:      &stdlib.FS{Root: "/srv/data", ReadOnly: true},
		Process: &stdlib.Process{Args: os.Args, Env: nil},
		Fetch:   &stdlib.Fetch{},
		Serve:   &stdlib.Serve{},
		Sockets: &stdlib.WebSockets{},
	})
	if err != nil {
		fmt.Fprintf(os.Stderr, "Error: can't register stdlib (%v)\n", err)
		return 2
	}

	err = InstallRaylib(qjs)
	if err != nil {
		fmt.Fprintf(os.Stderr, "Error: can't register raylib (%v)\n", err)
		return 2
	}

	if (!*verbose) {
		rl.SetTraceLogLevel(rl.LogWarning)
	}


	if _, err := qjs.EvalFile(files[0], string(src)); err != nil {
		fmt.Fprintf(os.Stderr, "Error: %v\n", err)
		return 1
	}

	return 0
}
