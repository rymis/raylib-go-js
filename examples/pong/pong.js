// Game settings
const screenWidth = 800;
const screenHeight = 600;

// Check for collision between ball and paddle, and determine side
function checkCollisionSide(ball, paddle) {
	let closestX = Clamp(ball.pos.X, paddle.pos.X, paddle.pos.X+paddle.width);
	let closestY = Clamp(ball.pos.Y, paddle.pos.Y, paddle.pos.Y+paddle.height);

	let dx = ball.pos.X - closestX;
	let dy = ball.pos.Y - closestY;

	let distanceSq = dx*dx + dy*dy;
	let radiusSq = ball.radius * ball.radius;

	if (distanceSq <= radiusSq) {
		// Determine where it hit
		if (closestX == paddle.pos.X || closestX == paddle.pos.X+paddle.width) {
			return "side";
		}
		if (closestY == paddle.pos.Y || closestY == paddle.pos.Y+paddle.height) {
			return "topbottom";
		}
		return "side"; // fallback
	}

	return "none";
}

var g = {};

// Initialize the game state
function init() {
	g.paddle1 = {
		pos:    NewVector2(30, screenHeight/2-50),
		width:  10,
		height: 100,
		speed:  5,
	}

	g.paddle2 = {
		pos:    NewVector2(screenWidth-40, screenHeight/2-50),
		width:  10,
		height: 100,
		speed:  5,
	}

	g.ball = {
		pos:    NewVector2(screenWidth/2, screenHeight/2),
		speed:  NewVector2(5, 4),
		radius: 10,
	}

	g.player1Score = 0
	g.player2Score = 0
}

// Game update logic
function update() {
	// Player 1 - W/S
	if (IsKeyDown(KeyW) && g.paddle1.pos.Y > 0) {
		g.paddle1.pos.Y -= g.paddle1.speed;
	}
	if (IsKeyDown(KeyS) && g.paddle1.pos.Y < screenHeight-g.paddle1.height) {
		g.paddle1.pos.Y += g.paddle1.speed;
	}

	// Player 2 - Up/Down
	if (IsKeyDown(KeyUp) && g.paddle2.pos.Y > 0) {
		g.paddle2.pos.Y -= g.paddle2.speed;
	}
	if (IsKeyDown(KeyDown) && g.paddle2.pos.Y < screenHeight-g.paddle2.height) {
		g.paddle2.pos.Y += g.paddle2.speed;
	}

	// Ball movement
	g.ball.pos.X += g.ball.speed.X;
	g.ball.pos.Y += g.ball.speed.Y;

	// Ball bounce off top/bottom walls
	if (g.ball.pos.Y <= g.ball.radius || g.ball.pos.Y >= screenHeight-g.ball.radius) {
		g.ball.speed.Y *= -1;
	}

	// Ball collisions with paddle sides only
	if (checkCollisionSide(g.ball, g.paddle1) == "side") {
		g.ball.speed.X *= -1;
		// Reposition ball outside paddle1
		g.ball.pos.X = g.paddle1.pos.X + g.paddle1.width + g.ball.radius;
	}

	if (checkCollisionSide(g.ball, g.paddle2) == "side") {
		g.ball.speed.X *= -1;
		// Reposition ball outside paddle2
		g.ball.pos.X = g.paddle2.pos.X - g.ball.radius;
	}

	// Scoring
	if (g.ball.pos.X < 0) {
		g.player2Score++;
		g.ball.pos = NewVector2(screenWidth/2, screenHeight/2);
		g.ball.speed.X *= -1;
	}
	if (g.ball.pos.X > screenWidth) {
		g.player1Score++;
		g.ball.pos = NewVector2(screenWidth/2, screenHeight/2);
		g.ball.speed.X *= -1;
	}
}

// Draw game elements
function draw() {
	// Draw paddles
	DrawRectangleV(g.paddle1.pos, NewVector2(g.paddle1.width, g.paddle1.height), Black);
	DrawRectangleV(g.paddle2.pos, NewVector2(g.paddle2.width, g.paddle2.height), Black);

	// Draw ball
	DrawCircleV(g.ball.pos, g.ball.radius, Black);

	// Draw scores
	DrawText(`Player 1 : ${g.player1Score}`, 20, 20, 20, DarkGray);
	DrawText(`Player 2 : ${g.player2Score}`, screenWidth-140, 20, 20, DarkGray);
}

function main() {
	InitWindow(screenWidth, screenHeight, "Pong in JS!");
	SetTargetFPS(60);

	init();

	while (!WindowShouldClose()) {
		update();

		BeginDrawing();
		ClearBackground(RayWhite);
		draw();
		EndDrawing();
	}

	CloseWindow();
}

main();
