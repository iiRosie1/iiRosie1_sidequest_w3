// NOTE: Do NOT add setup() or draw() in this file
// setup() and draw() live in main.js
// This file only defines:
// 1) drawLose() → what the gameOver screen looks like
// 2) input handlers → how the player returns to the start screen

// Animation variables
let explosionParticles = [];
let explosionFrame = 0;
let explosionStarted = false;

// ------------------------------
// Main draw function for gameOver screen
// ------------------------------
// drawLose() is called from main.js
// only when currentScreen === "gameOver"
function drawLose() {
  // Dark background
  background(50, 50, 50);

  explosionFrame++;
  
  // Start explosion animation
  if (!explosionStarted) {
    createExplosion(width / 2, 350);
    explosionStarted = true;
  }

  // Update and draw explosion particles
  updateExplosion();
  drawExplosion();

  // ---- Draw blob (if still visible) ----
  if (explosionFrame < 30) {
    drawBlob(width / 2, 350, 140, color(150, 200, 255));
  }

  // ---- Game Over text ----
  fill(255, 100, 100);
  textAlign(CENTER, CENTER);
  textSize(48);
  text("GAME OVER", width / 2, 300);

  // ---- Story text ----
  fill(255);
  textSize(20);
  if (explosionFrame > 60) {
    text("The button exploded!", width / 2, 400);
  }

  // ---- Instruction text ----
  if (explosionFrame > 90) {
    textSize(18);
    fill(200);
    text("Press R to return to Start.", width / 2, 550);
  }
}

// ------------------------------
// Helper: createExplosion()
// ------------------------------
// Creates explosion particles
function createExplosion(x, y) {
  explosionParticles = [];
  const colors = [
    color(255, 200, 0),
    color(255, 100, 0),
    color(255, 50, 0),
    color(255, 255, 200),
  ];

  for (let i = 0; i < 30; i++) {
    const angle = (TWO_PI / 30) * i;
    const speed = random(3, 8);
    explosionParticles.push({
      x: x,
      y: y,
      vx: cos(angle) * speed,
      vy: sin(angle) * speed,
      color: random(colors),
      life: 60,
      size: random(5, 15),
    });
  }
}

// ------------------------------
// Helper: updateExplosion()
// ------------------------------
// Updates explosion particles
function updateExplosion() {
  for (let i = explosionParticles.length - 1; i >= 0; i--) {
    const p = explosionParticles[i];
    p.x += p.vx;
    p.y += p.vy;
    p.vy += 0.2; // gravity
    p.life--;

    if (p.life <= 0) {
      explosionParticles.splice(i, 1);
    }
  }
}

// ------------------------------
// Helper: drawExplosion()
// ------------------------------
// Draws explosion particles
function drawExplosion() {
  for (const p of explosionParticles) {
    fill(p.color);
    noStroke();
    ellipse(p.x, p.y, p.size, p.size);
  }
}

// ------------------------------
// Mouse input for gameOver screen
// ------------------------------
// Returns to start after explosion animation
function loseMousePressed() {
  if (explosionFrame > 90) {
    currentScreen = "start";
    explosionFrame = 0;
    explosionStarted = false;
    explosionParticles = [];
  }
}

// ------------------------------
// Keyboard input for gameOver screen
// ------------------------------
// R is commonly used for "restart" in games
function loseKeyPressed() {
  if (key === "r" || key === "R") {
    currentScreen = "start";
    explosionFrame = 0;
    explosionStarted = false;
    explosionParticles = [];
  }
}
