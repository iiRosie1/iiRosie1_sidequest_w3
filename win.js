// NOTE: Do NOT add setup() or draw() in this file
// setup() and draw() live in main.js
// This file only defines:
// 1) drawWin() → what the endingGood screen looks like
// 2) input handlers → how the player returns to the start screen

// Animation variables
let blobLeaveX = 400;
let blobLeaveFrame = 0;

// ------------------------------------------------------------
// Main draw function for endingGood screen
// ------------------------------------------------------------
// drawWin() is called from main.js
// only when currentScreen === "endingGood"
function drawWin() {
  // Happy, bright background
  background(200, 255, 200);

  blobLeaveFrame++;
  
  // Animate blob leaving
  if (blobLeaveFrame < 120) {
    blobLeaveX += 3; // Move blob to the right
  }

  // ---- Draw the blob leaving ----
  if (blobLeaveFrame < 120) {
    drawBlob(blobLeaveX, 350, 140, color(150, 200, 255));
  }

  // ---- Story text ----
  fill(0);
  textAlign(CENTER, CENTER);
  
  if (blobLeaveFrame < 60) {
    textSize(24);
    text("The blob leaves safely and happily.", width / 2, 200);
    
    // Show "yummy cookie" text if cookie was eaten
    if (typeof cookieEaten !== 'undefined' && cookieEaten) {
      textSize(20);
      fill(200, 150, 50);
      text("Yummy cookie!", width / 2, 250);
      fill(0);
    }
  } else if (blobLeaveFrame < 120) {
    textSize(24);
    text("The blob waves goodbye as it leaves.", width / 2, 200);
  } else {
    textSize(32);
    fill(50, 150, 50);
    text("Good Ending", width / 2, 300);
    
    fill(0);
    textSize(20);
    text("The blob is safe and happy!", width / 2, 360);
    
    // Show cookie message if applicable
    if (typeof cookieEaten !== 'undefined' && cookieEaten) {
      fill(200, 150, 50);
      text("Yummy cookie!", width / 2, 390);
    }
  }

  // ---- Instruction text ----
  if (blobLeaveFrame >= 120) {
    textSize(18);
    fill(100);
    text("Press R to return to Start.", width / 2, 450);
  }
}

// ------------------------------------------------------------
// Mouse input for endingGood screen
// ------------------------------------------------------------
// Returns to start after animation completes
function winMousePressed() {
  if (blobLeaveFrame >= 120) {
    currentScreen = "start";
    blobLeaveX = 400;
    blobLeaveFrame = 0;
  }
}

// ------------------------------------------------------------
// Keyboard input for endingGood screen
// ------------------------------------------------------------
// R is commonly used for "restart" in games
function winKeyPressed() {
  if (key === "r" || key === "R") {
    currentScreen = "start";
    blobLeaveX = 400;
    blobLeaveFrame = 0;
  }
}
