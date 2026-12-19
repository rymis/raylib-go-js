package main

import (
	"flag"
	"fmt"
	"os"

	"github.com/go-quickjs/go-quickjs"
	"github.com/go-quickjs/go-quickjs/stdlib"
)

func main() {
	verbose := flag.Bool("verbose", false, "Enable verbose logs")
	_ = verbose

	flag.Parse()
	files := flag.Args()

	if len(files) != 1 {
		fmt.Fprint(os.Stderr, "Error: no input files\n");
		os.Exit(1)
	}

	src, err := os.ReadFile(files[0])
	if err != nil {
		fmt.Fprintf(os.Stderr, "Error: can't read input (%v)\n", err)
		os.Exit(2)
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
		os.Exit(2)
	}

	err = InstallRaylib(qjs)
	if err != nil {
		fmt.Fprintf(os.Stderr, "Error: can't register stdlib (%v)\n", err)
		os.Exit(2)
	}

	qjs.Set("add", func (a, b int) int { return a + b; })
	qjs.EvalFile(files[0], string(src))

}
