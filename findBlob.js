// NOTE: Do NOT add setup() or draw() in this file
// setup() and draw() live in main.js
// This file only defines:
// 1) drawFindBlob() → what the findBlob screen looks like
// 2) input handlers → what happens when the player presses keys

// ------------------------------
// Main draw function for this screen
// ------------------------------
// drawFindBlob() is called from main.js *only*
// when currentScreen === "findBlob"
function drawFindBlob() {
  // Set background colour for the findBlob screen
  background(200, 220, 240);

  // ---- Title text ----
  fill(0);
  textSize(36);
  textAlign(CENTER, CENTER);
  text("You encounter a blob!", width / 2, 120);

  // ---- Draw the blob creature ----
  drawBlob(width / 2, 300, 140, color(150, 200, 255));

  // ---- Choice instructions ----
  fill(0);
  textSize(20);
  textAlign(CENTER, CENTER);
  text("What will you do?", width / 2, 450);

  // ---- Display choices ----
  textSize(18);
  fill(50, 100, 50);
  text("1 - Ask who it is", width / 2, 500);
  fill(50, 50, 150);
  text("2 - Pet the blob", width / 2, 530);
  fill(150, 50, 50);
  text("3 - Ignore the blob", width / 2, 560);

  // ---- Cursor feedback ----
  cursor(ARROW);
}

// ------------------------------
// Keyboard input for this screen
// ------------------------------
// Handles keyboard input for choices (1, 2, 3)
function findBlobKeyPressed() {
  // Choice 1: Ask who it is → go to askBlob
  if (key === "1") {
    currentScreen = "askBlob";
  }
  // Choice 2: Pet the blob → go to petBlob
  else if (key === "2") {
    currentScreen = "petBlob";
  }
  // Choice 3: Ignore the blob → go to endingIgnored
  else if (key === "3") {
    currentScreen = "endingIgnored";
  }
}
