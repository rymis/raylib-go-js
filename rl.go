package main

import (
	"github.com/go-quickjs/go-quickjs"
	rl "github.com/gen2brain/raylib-go/raylib"
)

func InstallRaylib(rt *quickjs.Runtime) error {
	var err error
	if err = rt.Set("InitWindow", rl.InitWindow); err != nil {
		return err
	}
	if err = rt.Set("CloseWindow", rl.CloseWindow); err != nil {
		return err
	}
	if err = rt.Set("SetTargetFPS", rl.SetTargetFPS); err != nil {
		return err
	}
	if err = rt.Set("BeginDrawing", rl.BeginDrawing); err != nil {
		return err
	}
	if err = rt.Set("ClearBackground", rl.ClearBackground); err != nil {
		return err
	}
	if err = rt.Set("DrawText", rl.DrawText); err != nil {
		return err
	}
	if err = rt.Set("EndDrawing", rl.EndDrawing); err != nil {
		return err
	}
	if err = rt.Set("WindowShouldClose", rl.WindowShouldClose); err != nil {
		return err
	}
	if err = rt.Set("RayWhite", rl.RayWhite); err != nil {
		return err
	}
	if err = rt.Set("LightGray", rl.LightGray); err != nil {
		return err
	}

	return nil
}
