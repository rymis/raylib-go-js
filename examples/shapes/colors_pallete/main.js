// Port of the raylib-go example: shapes/colors_pallete/main.go.

function main() {
  InitWindow(800, 450, "raylib [shapes] example - raylib color palette");
  SetTargetFPS(60);
  while (!WindowShouldClose()) {
    BeginDrawing();
    ClearBackground(RayWhite);
    DrawText("raylib color palette", 28, 42, 20, Black);
    DrawRectangle(26, 80, 100, 100, DarkGray);
    DrawRectangle(26, 188, 100, 100, Gray);
    DrawRectangle(26, 296, 100, 100, LightGray);
    DrawRectangle(134, 80, 100, 100, Maroon);
    DrawRectangle(134, 188, 100, 100, Red);
    DrawRectangle(134, 296, 100, 100, Pink);
    DrawRectangle(242, 80, 100, 100, Orange);
    DrawRectangle(242, 188, 100, 100, Gold);
    DrawRectangle(242, 296, 100, 100, Yellow);
    DrawRectangle(350, 80, 100, 100, DarkGreen);
    DrawRectangle(350, 188, 100, 100, Lime);
    DrawRectangle(350, 296, 100, 100, Green);
    DrawRectangle(458, 80, 100, 100, DarkBlue);
    DrawRectangle(458, 188, 100, 100, Blue);
    DrawRectangle(458, 296, 100, 100, SkyBlue);
    DrawRectangle(566, 80, 100, 100, DarkPurple);
    DrawRectangle(566, 188, 100, 100, Violet);
    DrawRectangle(566, 296, 100, 100, Purple);
    DrawRectangle(674, 80, 100, 100, DarkBrown);
    DrawRectangle(674, 188, 100, 100, Brown);
    DrawRectangle(674, 296, 100, 100, Beige);
    DrawText("DARKGRAY", 65, 166, 10, Black);
    DrawText("GRAY", 93, 274, 10, Black);
    DrawText("LIGHTGRAY", 61, 382, 10, Black);
    DrawText("MAROON", 186, 166, 10, Black);
    DrawText("RED", 208, 274, 10, Black);
    DrawText("PINK", 204, 382, 10, Black);
    DrawText("ORANGE", 295, 166, 10, Black);
    DrawText("GOLD", 310, 274, 10, Black);
    DrawText("YELLOW", 300, 382, 10, Black);
    DrawText("DARKGREEN", 382, 166, 10, Black);
    DrawText("LIME", 420, 274, 10, Black);
    DrawText("GREEN", 410, 382, 10, Black);
    DrawText("DARKBLUE", 498, 166, 10, Black);
    DrawText("BLUE", 526, 274, 10, Black);
    DrawText("SKYBLUE", 505, 382, 10, Black);
    DrawText("DARKPURPLE", 592, 166, 10, Black);
    DrawText("VIOLET", 621, 274, 10, Black);
    DrawText("PURPLE", 620, 382, 10, Black);
    DrawText("DARKBROWN", 705, 166, 10, Black);
    DrawText("BROWN", 733, 274, 10, Black);
    DrawText("BEIGE", 737, 382, 10, Black);
    EndDrawing();
  }
  CloseWindow();
}
main();
