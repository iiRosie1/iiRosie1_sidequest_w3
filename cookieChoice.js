// NOTE: Do NOT add setup() or draw() in this file
// setup() and draw() live in main.js
// This file only defines:
// 1) drawCookieChoice() → what the cookieChoice screen looks like
// 2) input handlers → what happens when the player presses keys

// ------------------------------
// Main draw function for this screen
// ------------------------------
// drawCookieChoice() is called from main.js *only*
// when currentScreen === "cookieChoice"
function drawCookieChoice() {
  // Set background colour for the cookieChoice screen
  background(250, 240, 220);

  // ---- Story text ----
  fill(0);
  textSize(24);
  textAlign(CENTER, CENTER);
  text("You have a cookie from the blob.", width / 2, 150);

  // ---- Draw the cookie ----
  drawCookie(width / 2, 280);

  // ---- Choice instructions ----
  fill(0);
  textSize(20);
  text("What will you do with the cookie?", width / 2, 400);

  // ---- Display choices ----
  textSize(18);
  fill(50, 100, 50);
  text("1 - Eat the cookie", width / 2, 470);
  fill(150, 50, 50);
  text("2 - Do NOT eat the cookie", width / 2, 500);

  // ---- Cursor feedback ----
  cursor(ARROW);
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
  ellipse(0, 0, 80, 80);
  
  // Chocolate chips
  fill(100, 50, 0);
  ellipse(-20, -15, 10, 10);
  ellipse(20, -15, 10, 10);
  ellipse(-15, 15, 10, 10);
  ellipse(15, 15, 10, 10);
  ellipse(0, -10, 10, 10);
  ellipse(-10, 0, 10, 10);
  ellipse(10, 0, 10, 10);
  
  pop();
}

// Global variable to track if cookie was eaten
let cookieEaten = false;

// ------------------------------
// Keyboard input for this screen
// ------------------------------
// Handles keyboard input for choices (1, 2)
function cookieChoiceKeyPressed() {
  // Choice 1: Eat the cookie → endingGood (yummy cookie text)
  if (key === "1") {
    cookieEaten = true;
    currentScreen = "endingGood";
  }
  // Choice 2: Do NOT eat the cookie → endingNeutral
  else if (key === "2") {
    cookieEaten = false;
    currentScreen = "endingNeutral";
  }
}
