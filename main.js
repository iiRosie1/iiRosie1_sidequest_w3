// ------------------------------------------------------------
// main.js = the “router” (traffic controller) for the whole game
// ------------------------------------------------------------
//
// Idea: this project has multiple screens (start, instructions, game, win, lose).
// Instead of putting everything in one giant file, each screen lives in its own
// file and defines two main things:
//   1) drawX()         → how that screen looks
//   2) XMousePressed() / XKeyPressed() → how that screen handles input
//
// This main.js file does 3 important jobs:
//   A) stores the current screen in a single shared variable
//   B) calls the correct draw function each frame
//   C) sends mouse/keyboard input to the correct screen handler

// ------------------------------
// Global game state
// ------------------------------
// This variable is shared across all files because all files run in the same
// global JavaScript scope when loaded in index.html.
//
// We store the “name” of the current screen as a string.
// Only one screen should be active at a time.
let currentScreen = "start"; // "start" | "findBlob" | "askBlob" | "petBlob" | "cookieChoice" | "endingGood" | "endingNeutral" | "endingIgnored" | "gameOver"

// ------------------------------
// setup() runs ONCE at the beginning
// ------------------------------
// This is where you usually set canvas size and initial settings.
function setup() {
  createCanvas(800, 800);

  // Sets a default font for all text() calls
  // (This can be changed later per-screen if you want.)
  textFont("sans-serif");
}

// ------------------------------
// draw() runs every frame (many times per second)
// ------------------------------
// This is the core “router” for visuals.
// Depending on currentScreen, we call the correct draw function.
function draw() {
  // Each screen file defines its own draw function:
  //   start.js         → drawStart()
  //   findBlob.js      → drawFindBlob()
  //   askBlob.js       → drawAskBlob()
  //   petBlob.js       → drawPetBlob()
  //   cookieChoice.js  → drawCookieChoice()
  //   win.js           → drawWin() (endingGood)
  //   endingNeutral.js → drawEndingNeutral()
  //   endingIgnored.js → drawEndingIgnored()
  //   lose.js          → drawLose() (gameOver)

  if (currentScreen === "start") drawStart();
  else if (currentScreen === "findBlob") drawFindBlob();
  else if (currentScreen === "askBlob") drawAskBlob();
  else if (currentScreen === "petBlob") drawPetBlob();
  else if (currentScreen === "cookieChoice") drawCookieChoice();
  else if (currentScreen === "endingGood") drawWin();
  else if (currentScreen === "endingNeutral") drawEndingNeutral();
  else if (currentScreen === "endingIgnored") drawEndingIgnored();
  else if (currentScreen === "gameOver") drawLose();

  // (Optional teaching note)
  // This “if/else chain” is a very common early approach.
  // Later in the course you might replace it with:
  // - a switch statement, or
  // - an object/map of screens
}

// ------------------------------
// mousePressed() runs once each time the mouse is clicked
// ------------------------------
// This routes mouse input to the correct screen handler.
function mousePressed() {
  // Each screen *may* define a mouse handler:
  // start.js         → startMousePressed()
  // findBlob.js      → findBlobMousePressed()
  // askBlob.js       → askBlobMousePressed()
  // petBlob.js       → petBlobMousePressed()
  // cookieChoice.js  → cookieChoiceMousePressed()
  // win.js           → winMousePressed()
  // endingNeutral.js → endingNeutralMousePressed()
  // endingIgnored.js → endingIgnoredMousePressed()
  // lose.js          → loseMousePressed()

  if (currentScreen === "start") startMousePressed();
  else if (currentScreen === "findBlob") findBlobMousePressed?.();
  else if (currentScreen === "askBlob") askBlobMousePressed?.();
  else if (currentScreen === "petBlob") petBlobMousePressed?.();
  else if (currentScreen === "cookieChoice") cookieChoiceMousePressed?.();
  else if (currentScreen === "endingGood") winMousePressed?.();
  else if (currentScreen === "endingNeutral") endingNeutralMousePressed?.();
  else if (currentScreen === "endingIgnored") endingIgnoredMousePressed?.();
  else if (currentScreen === "gameOver") loseMousePressed?.();
}

// ------------------------------
// keyPressed() runs once each time a key is pressed
// ------------------------------
// This routes keyboard input to the correct screen handler.
function keyPressed() {
  // Each screen *may* define a key handler:
  // start.js         → startKeyPressed()
  // findBlob.js      → findBlobKeyPressed()
  // askBlob.js       → askBlobKeyPressed()
  // petBlob.js       → petBlobKeyPressed()
  // cookieChoice.js  → cookieChoiceKeyPressed()
  // win.js           → winKeyPressed()
  // endingNeutral.js → endingNeutralKeyPressed()
  // endingIgnored.js → endingIgnoredKeyPressed()
  // lose.js          → loseKeyPressed()

  if (currentScreen === "start") startKeyPressed();
  else if (currentScreen === "findBlob") findBlobKeyPressed?.();
  else if (currentScreen === "askBlob") askBlobKeyPressed?.();
  else if (currentScreen === "petBlob") petBlobKeyPressed?.();
  else if (currentScreen === "cookieChoice") cookieChoiceKeyPressed?.();
  else if (currentScreen === "endingGood") winKeyPressed?.();
  else if (currentScreen === "endingNeutral") endingNeutralKeyPressed?.();
  else if (currentScreen === "endingIgnored") endingIgnoredKeyPressed?.();
  else if (currentScreen === "gameOver") loseKeyPressed?.();
}

// ------------------------------------------------------------
// Shared helper function: isHover()
// ------------------------------------------------------------
//
// Many screens have buttons.
// This helper checks whether the mouse is inside a rectangle.
//
// Important: our buttons are drawn using rectMode(CENTER),
// meaning x,y is the CENTRE of the rectangle.
// So we check mouseX and mouseY against half-width/half-height bounds.
//
// Input:  an object with { x, y, w, h }
// Output: true if mouse is over the rectangle, otherwise false
function isHover({ x, y, w, h }) {
  return (
    mouseX > x - w / 2 && // mouse is right of left edge
    mouseX < x + w / 2 && // mouse is left of right edge
    mouseY > y - h / 2 && // mouse is below top edge
    mouseY < y + h / 2 // mouse is above bottom edge
  );
}
