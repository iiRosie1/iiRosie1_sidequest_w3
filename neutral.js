// NOTE: Do NOT add setup() or draw() in this file
// setup() and draw() live in main.js
// This file only defines:
// 1) drawNeutral() → what the neutral ending screen looks like
// 2) input handlers → how the player returns to the start screen

// Variables to animate fireworks
let fireworkParticles = [];
let fireworkTimer = 0;

// ------------------------------------------------------------
// Main draw function for neutral ending screen
// ------------------------------------------------------------
// drawNeutral() is called from main.js
// only when currentScreen === "neutral"
function drawNeutral() {
  // Neutral, pleasant background
  background(220, 230, 240);

  // Update and draw fireworks
  fireworkTimer++;
  updateFireworks();
  drawFireworks();

  // ---- Draw the blob creature (neutral/content) ----
  drawBlob(width / 2, 350, 140, color(150, 200, 255));

  // ---- Title text ----
  fill(100, 100, 150);
  textSize(42);
  textAlign(CENTER, CENTER);
  text("Neutral Ending", width / 2, 150);

  // ---- Story text ----
  fill(0);
  textSize(20);
  text("The blob is content and doing okay.", width / 2, 520);
  text("It could have been better, but it's fine.", width / 2, 550);

  // ---- Instruction text ----
  textSize(18);
  fill(100);
  text("Press R to return to Start.", width / 2, 650);
}

// ------------------------------------------------------------
// Helper: updateFireworks()
// ------------------------------------------------------------
// Updates firework particles and creates new ones
function updateFireworks() {
  // Create new firework bursts periodically
  if (fireworkTimer % 60 === 0) {
    createFirework(random(100, width - 100), random(100, 300));
  }

  // Update existing particles
  for (let i = fireworkParticles.length - 1; i >= 0; i--) {
    const p = fireworkParticles[i];
    p.x += p.vx;
    p.y += p.vy;
    p.vy += 0.1; // gravity
    p.life--;

    // Remove dead particles
    if (p.life <= 0) {
      fireworkParticles.splice(i, 1);
    }
  }
}

// ------------------------------------------------------------
// Helper: createFirework()
// ------------------------------------------------------------
// Creates a firework burst at the specified position
function createFirework(x, y) {
  const colors = [
    color(255, 100, 100),
    color(100, 255, 100),
    color(100, 100, 255),
    color(255, 255, 100),
    color(255, 100, 255),
  ];

  for (let i = 0; i < 20; i++) {
    const angle = (TWO_PI / 20) * i;
    const speed = random(2, 5);
    fireworkParticles.push({
      x: x,
      y: y,
      vx: cos(angle) * speed,
      vy: sin(angle) * speed,
      color: random(colors),
      life: 60,
      size: random(3, 6),
    });
  }
}

// ------------------------------------------------------------
// Helper: drawFireworks()
// ------------------------------------------------------------
// Draws all firework particles
function drawFireworks() {
  for (const p of fireworkParticles) {
    fill(p.color);
    noStroke();
    ellipse(p.x, p.y, p.size, p.size);
  }
}

// ------------------------------------------------------------
// Mouse input for neutral ending screen
// ------------------------------------------------------------
// Any mouse click returns the player to the intro screen
function neutralMousePressed() {
  currentScreen = "intro";
  blobHealth = 2; // Reset blob health for next playthrough
  choiceCount = 0; // Reset choice count for next playthrough
  fireworkParticles = [];
  fireworkTimer = 0;
}

// ------------------------------------------------------------
// Keyboard input for neutral ending screen
// ------------------------------------------------------------
// R is commonly used for "restart" in games
function neutralKeyPressed() {
  if (key === "r" || key === "R") {
    currentScreen = "intro";
    blobHealth = 2; // Reset blob health for next playthrough
    choiceCount = 0; // Reset choice count for next playthrough
    fireworkParticles = [];
    fireworkTimer = 0;
  }
}
