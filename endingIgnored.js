// NOTE: Do NOT add setup() or draw() in this file
// setup() and draw() live in main.js
// This file only defines:
// 1) drawEndingIgnored() → what the endingIgnored screen looks like
// 2) input handlers → how the player returns to the start screen

// Animation variables
let blobLeaveIgnoredX = 400;
let blobLeaveIgnoredFrame = 0;

// ------------------------------------------------------------
// Main draw function for endingIgnored screen
// ------------------------------------------------------------
// drawEndingIgnored() is called from main.js
// only when currentScreen === "endingIgnored"
function drawEndingIgnored() {
  // Muted, sad background
  background(200, 200, 210);

  blobLeaveIgnoredFrame++;
  
  // Animate blob leaving
  if (blobLeaveIgnoredFrame < 120) {
    blobLeaveIgnoredX += 3; // Move blob to the right
  }

  // ---- Draw the blob leaving ----
  if (blobLeaveIgnoredFrame < 120) {
    drawBlob(blobLeaveIgnoredX, 350, 140, color(150, 200, 255));
  }

  // ---- Story text ----
  fill(0);
  textAlign(CENTER, CENTER);
  
  if (blobLeaveIgnoredFrame < 60) {
    textSize(24);
    text("You ignored the blob.", width / 2, 200);
  } else if (blobLeaveIgnoredFrame < 120) {
    textSize(24);
    text("The blob leaves, feeling ignored.", width / 2, 200);
  } else {
    textSize(32);
    fill(100, 100, 100);
    text("The Blob Leaves", width / 2, 300);
    
    fill(0);
    textSize(20);
    text("The blob wanders away, unnoticed.", width / 2, 360);
  }

  // ---- Instruction text ----
  if (blobLeaveIgnoredFrame >= 120) {
    textSize(18);
    fill(100);
    text("Press R to return to Start.", width / 2, 450);
  }
}

// ------------------------------------------------------------
// Mouse input for endingIgnored screen
// ------------------------------------------------------------
// Returns to start after animation completes
function endingIgnoredMousePressed() {
  if (blobLeaveIgnoredFrame >= 120) {
    currentScreen = "start";
    blobLeaveIgnoredX = 400;
    blobLeaveIgnoredFrame = 0;
  }
}

// ------------------------------------------------------------
// Keyboard input for endingIgnored screen
// ------------------------------------------------------------
// R is commonly used for "restart" in games
function endingIgnoredKeyPressed() {
  if (key === "r" || key === "R") {
    currentScreen = "start";
    blobLeaveIgnoredX = 400;
    blobLeaveIgnoredFrame = 0;
  }
}
