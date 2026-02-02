// NOTE: Do NOT add setup() or draw() in this file
// setup() and draw() live in main.js
// This file only defines:
// 1) drawPetBlob() → what the petBlob screen looks like
// 2) input handlers → what happens when the player continues
// 3) helper functions for animations

// Animation variables
let heartAnimation = 0;
let petBlobFrameCount = 0;
let cookieY = 0;

// ------------------------------
// Main draw function for this screen
// ------------------------------
// drawPetBlob() is called from main.js *only*
// when currentScreen === "petBlob"
function drawPetBlob() {
  // Set background colour for the petBlob screen
  background(255, 240, 220);

  // Update animation
  petBlobFrameCount++;
  heartAnimation += 0.1;
  if (petBlobFrameCount > 60) {
    cookieY = min((petBlobFrameCount - 60) * 2, 100);
  }

  // ---- Story text ----
  fill(0);
  textSize(24);
  textAlign(CENTER, CENTER);
  text("You pet the blob gently.", width / 2, 120);

  // ---- Draw the blob creature ----
  const blobY = 300;
  drawBlob(width / 2, blobY, 140, color(150, 200, 255));

  // ---- Draw hearts above the blob ----
  drawHearts(width / 2, blobY - 100);

  // ---- Show cookie when it appears ----
  if (petBlobFrameCount > 60) {
    drawCookie(width / 2, blobY + 80 + cookieY);
  }

  // ---- Story text continues ----
  if (petBlobFrameCount > 60) {
    fill(0);
    textSize(18);
    text("The blob gives you a cookie!", width / 2, 600);
    text("Press ENTER to continue...", width / 2, 630);
  }

  // ---- Cursor feedback ----
  cursor(ARROW);
}

// ------------------------------
// Helper: drawHearts()
// ------------------------------
// Draws animated hearts above the blob
function drawHearts(centerX, y) {
  fill(255, 100, 150);
  noStroke();
  
  // Draw 3 hearts with slight animation
  for (let i = 0; i < 3; i++) {
    const offsetX = (i - 1) * 50;
    const offsetY = sin(heartAnimation + i) * 5;
    drawHeart(centerX + offsetX, y + offsetY, 25);
  }
}

// ------------------------------
// Helper: drawHeart()
// ------------------------------
// Draws a simple heart shape
function drawHeart(x, y, size) {
  beginShape();
  vertex(x, y);
  bezierVertex(x, y - size / 2, x - size / 2, y - size, x - size, y - size / 2);
  bezierVertex(x - size, y, x, y + size, x, y + size);
  bezierVertex(x, y + size, x + size, y, x + size, y - size / 2);
  bezierVertex(x + size / 2, y - size, x, y - size / 2, x, y);
  endShape(CLOSE);
}

// ------------------------------
// Helper: drawCookie()
// ------------------------------
// Draws a cookie
function drawCookie(x, y) {
  push();
  translate(x, y);
  
  // Cookie body
  fill(210, 180, 140);
  noStroke();
  ellipse(0, 0, 60, 60);
  
  // Chocolate chips
  fill(100, 50, 0);
  ellipse(-15, -10, 8, 8);
  ellipse(15, -10, 8, 8);
  ellipse(-10, 10, 8, 8);
  ellipse(10, 10, 8, 8);
  ellipse(0, -5, 8, 8);
  
  pop();
}

// ------------------------------
// Keyboard input for this screen
// ------------------------------
// Transitions to cookieChoice after cookie appears
function petBlobKeyPressed() {
  if (petBlobFrameCount > 60 && (keyCode === ENTER || keyCode === 32)) {
    currentScreen = "cookieChoice";
    // Reset animation variables
    heartAnimation = 0;
    petBlobFrameCount = 0;
    cookieY = 0;
  }
}
