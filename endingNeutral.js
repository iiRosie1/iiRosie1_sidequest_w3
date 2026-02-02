// NOTE: Do NOT add setup() or draw() in this file
// setup() and draw() live in main.js
// This file only defines:
// 1) drawEndingNeutral() → what the endingNeutral screen looks like
// 2) input handlers → how the player returns to the start screen

// Animation variables
let blobLeaveNeutralX = 400;
let blobLeaveNeutralFrame = 0;

// ------------------------------------------------------------
// Main draw function for endingNeutral screen
// ------------------------------------------------------------
// drawEndingNeutral() is called from main.js
// only when currentScreen === "endingNeutral"
function drawEndingNeutral() {
  // Neutral, calm background
  background(240, 240, 240);

  blobLeaveNeutralFrame++;
  
  // Animate blob leaving
  if (blobLeaveNeutralFrame < 120) {
    blobLeaveNeutralX += 3; // Move blob to the right
  }

  // ---- Draw the blob leaving ----
  if (blobLeaveNeutralFrame < 120) {
    drawBlob(blobLeaveNeutralX, 350, 140, color(150, 200, 255));
  }

  // ---- Story text ----
  fill(0);
  textAlign(CENTER, CENTER);
  
  if (blobLeaveNeutralFrame < 60) {
    textSize(24);
    text("The blob leaves without interaction.", width / 2, 200);
  } else if (blobLeaveNeutralFrame < 120) {
    textSize(24);
    text("The blob wanders away quietly.", width / 2, 200);
  } else {
    textSize(32);
    fill(100, 100, 100);
    text("Neutral Ending", width / 2, 300);
    
    fill(0);
    textSize(20);
    text("The blob leaves without any connection.", width / 2, 360);
  }

  // ---- Instruction text ----
  if (blobLeaveNeutralFrame >= 120) {
    textSize(18);
    fill(100);
    text("Press R to return to Start.", width / 2, 450);
  }
}

// ------------------------------------------------------------
// Mouse input for endingNeutral screen
// ------------------------------------------------------------
// Returns to start after animation completes
function endingNeutralMousePressed() {
  if (blobLeaveNeutralFrame >= 120) {
    currentScreen = "start";
    blobLeaveNeutralX = 400;
    blobLeaveNeutralFrame = 0;
  }
}

// ------------------------------------------------------------
// Keyboard input for endingNeutral screen
// ------------------------------------------------------------
// R is commonly used for "restart" in games
function endingNeutralKeyPressed() {
  if (key === "r" || key === "R") {
    currentScreen = "start";
    blobLeaveNeutralX = 400;
    blobLeaveNeutralFrame = 0;
  }
}
