try {
    InitWindow(800, 450, "raylib [core] example - basic window");
    SetTargetFPS(60);
    while (!WindowShouldClose()) {
        BeginDrawing();

        ClearBackground(RayWhite);
        DrawText("Congrats! You created your first window!", 190, 200, 20, LightGray);

        EndDrawing();
    }
} finally {
    CloseWindow();
}
