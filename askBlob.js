// NOTE: Do NOT add setup() or draw() in this file
// setup() and draw() live in main.js
// This file only defines:
// 1) drawAskBlob() → what the askBlob screen looks like
// 2) input handlers → what happens when the player presses keys

// ------------------------------
// Main draw function for this screen
// ------------------------------
// drawAskBlob() is called from main.js *only*
// when currentScreen === "askBlob"
function drawAskBlob() {
  // Set background colour for the askBlob screen
  background(220, 240, 200);

  // ---- Story text ----
  fill(0);
  textSize(24);
  textAlign(CENTER, CENTER);
  text("You ask: 'Who are you?'", width / 2, 150);
  
  textSize(20);
  text("The blob looks at you curiously...", width / 2, 200);

  // ---- Draw the blob creature ----
  drawBlob(width / 2, 320, 130, color(150, 200, 255));

  // ---- Blob's response ----
  fill(100, 100, 150);
  textSize(18);
  text("The blob asks: 'Will you press this button?'", width / 2, 450);

  // ---- Draw button ----
  rectMode(CENTER);
  noStroke();
  fill(255, 100, 100);
  rect(width / 2, 520, 200, 60, 10);
  
  fill(255);
  textSize(20);
  textAlign(CENTER, CENTER);
  text("PRESS ME", width / 2, 520);

  // ---- Choice instructions ----
  fill(0);
  textSize(18);
  text("1 - Press the button", width / 2, 600);
  text("2 - Do NOT press the button", width / 2, 630);

  // ---- Cursor feedback ----
  cursor(ARROW);
}

// ------------------------------
// Keyboard input for this screen
// ------------------------------
// Handles keyboard input for choices (1, 2)
function askBlobKeyPressed() {
  // Choice 1: Press the button → gameOver (explosion)
  if (key === "1") {
    currentScreen = "gameOver";
  }
  // Choice 2: Do NOT press the button → endingGood
  else if (key === "2") {
    currentScreen = "endingGood";
  }
}
