// NOTE: Do NOT add setup() or draw() in this file
// setup() and draw() live in main.js
// This file only defines:
// 1) drawReaction() → what the reaction/check screen looks like
// 2) input handlers → what happens when the player continues
// 3) helper functions specific to this screen

// Variable to track frames on reaction screen
let reactionFrameCount = 0;
// Animation variables
let jumpOffset = 0;
let foodY = 0;
let poutAngle = 0;

// ------------------------------
// Main draw function for this screen
// ------------------------------
// drawReaction() is called from main.js *only*
// when currentScreen === "reaction"
function drawReaction() {
  // Set background colour for the reaction screen
  background(200, 200, 220);

  // Update animations based on last choice
  reactionFrameCount++;
  updateReactionAnimation();

  // ---- Draw the blob creature with animation based on last choice ----
  const blobX = width / 2;
  const blobY = 300 + jumpOffset; // Add jump offset for play animation
  const blobSize = 130;
  const blobColor = color(150, 200, 255);

  if (lastChoice === 1) {
    // Feed: Show blob eating
    drawBlobEating(blobX, blobY, blobSize, blobColor);
  } else if (lastChoice === 2) {
    // Play: Show blob jumping
    drawBlobJumping(blobX, blobY, blobSize, blobColor);
  } else if (lastChoice === 3) {
    // Ignore: Show blob pouting
    drawBlobPouting(blobX, blobY, blobSize, blobColor);
  } else {
    // Default blob
    drawBlob(blobX, blobY, blobSize, blobColor);
  }

  // ---- Show feedback text based on blobHealth ----
  fill(0);
  textSize(24);
  textAlign(CENTER, CENTER);
  
  let feedbackText = "";
  if (blobHealth >= 5) {
    feedbackText = "The blob is very happy!";
  } else if (blobHealth <= 0) {
    feedbackText = "The blob looks very sad...";
  } else if (choiceCount >= 5) {
    feedbackText = "The blob seems content.";
  } else {
    feedbackText = "The blob is doing okay.";
  }
  
  text(feedbackText, width / 2, 450);

  // ---- Show blob health and choice count ----
  textSize(18);
  fill(100, 50, 50);
  text(`Blob Health: ${blobHealth}`, width / 2, 490);
  fill(100, 100, 50);
  text(`Choices Made: ${choiceCount}/5`, width / 2, 520);

  // ---- Continue prompt ----
  textSize(16);
  fill(0);
  if (choiceCount >= 5 || blobHealth >= 5 || blobHealth <= 0) {
    text("Press ENTER or SPACE to see the ending...", width / 2, 560);
  } else {
    text("Press ENTER or SPACE to continue...", width / 2, 560);
  }

  // ---- Auto-route to ending after 2 seconds (120 frames) ----
  if (reactionFrameCount >= 120) {
    routeToEnding();
  }

  // ---- Cursor feedback ----
  cursor(ARROW);
}

// ------------------------------
// Keyboard input for this screen
// ------------------------------
// Routes to the appropriate ending based on blobHealth
function reactionKeyPressed() {
  if (keyCode === ENTER || keyCode === 32) { // ENTER or SPACE
    routeToEnding();
  }
}

// ------------------------------
// Mouse input for this screen
// ------------------------------
// Also routes to ending on click
function reactionMousePressed() {
  routeToEnding();
}

// ------------------------------
// Update reaction animation
// ------------------------------
function updateReactionAnimation() {
  if (lastChoice === 2) {
    // Jump animation: bounce up and down
    jumpOffset = sin(reactionFrameCount * 0.3) * 30;
  } else {
    jumpOffset = 0;
  }

  if (lastChoice === 1) {
    // Food falling animation
    foodY = min(reactionFrameCount * 2, 50);
  } else {
    foodY = 0;
  }

  if (lastChoice === 3) {
    // Pout animation: slight rotation
    poutAngle = sin(reactionFrameCount * 0.2) * 0.1;
  } else {
    poutAngle = 0;
  }
}

// ------------------------------
// Helper: drawBlobEating()
// ------------------------------
// Draws blob with food item
function drawBlobEating(x, y, size, blobColor) {
  push();
  translate(x, y);
  
  // Draw blob
  noStroke();
  fill(blobColor);
  ellipse(0, 0, size, size * 0.9);
  
  // Draw food item (apple or treat) near blob's mouth
  fill(255, 100, 100);
  ellipse(-size * 0.15, size * 0.1 - foodY, size * 0.2, size * 0.2);
  // Food stem
  fill(100, 150, 50);
  rect(-size * 0.15, size * 0.1 - foodY - size * 0.1, 2, 8);
  
  // Eyes looking at food
  fill(0);
  ellipse(-size * 0.2, -size * 0.1, size * 0.15, size * 0.15);
  ellipse(size * 0.2, -size * 0.1, size * 0.15, size * 0.15);
  
  // Happy mouth (eating)
  noFill();
  stroke(0);
  strokeWeight(2);
  arc(0, size * 0.1, size * 0.3, size * 0.2, 0, PI);
  noStroke();
  
  pop();
}

// ------------------------------
// Helper: drawBlobJumping()
// ------------------------------
// Draws blob in jumping position
function drawBlobJumping(x, y, size, blobColor) {
  push();
  translate(x, y);
  
  // Draw blob (slightly squished when jumping)
  noStroke();
  fill(blobColor);
  ellipse(0, 0, size, size * 0.85);
  
  // Excited eyes
  fill(0);
  ellipse(-size * 0.2, -size * 0.1, size * 0.15, size * 0.15);
  ellipse(size * 0.2, -size * 0.1, size * 0.15, size * 0.15);
  
  // Big happy smile
  noFill();
  stroke(0);
  strokeWeight(2);
  arc(0, size * 0.1, size * 0.4, size * 0.25, 0, PI);
  noStroke();
  
  // Motion lines (to show movement)
  stroke(150, 150, 150);
  strokeWeight(2);
  for (let i = 0; i < 3; i++) {
    line(-size * 0.6 - i * 10, 0, -size * 0.5 - i * 10, -10);
  }
  noStroke();
  
  pop();
}

// ------------------------------
// Helper: drawBlobPouting()
// ------------------------------
// Draws blob in pouting position
function drawBlobPouting(x, y, size, blobColor) {
  push();
  translate(x, y);
  rotate(poutAngle);
  
  // Draw blob (slightly droopy)
  noStroke();
  fill(blobColor);
  ellipse(0, 0, size, size * 0.95);
  
  // Sad eyes looking down
  fill(0);
  ellipse(-size * 0.2, -size * 0.05, size * 0.15, size * 0.15);
  ellipse(size * 0.2, -size * 0.05, size * 0.15, size * 0.15);
  
  // Pouty mouth (small frown)
  noFill();
  stroke(0);
  strokeWeight(2);
  arc(0, size * 0.15, size * 0.25, size * 0.15, PI, TWO_PI);
  noStroke();
  
  pop();
}

// ------------------------------
// Game logic: route to ending
// ------------------------------
// Routes to the appropriate ending based on choice count and blobHealth
function routeToEnding() {
  // If user has made 5 choices, show neutral ending
  if (choiceCount >= 5) {
    currentScreen = "neutral";
  }
  // If blobHealth is 5 or higher, show happy ending
  else if (blobHealth >= 5) {
    currentScreen = "happy";
  }
  // If blobHealth is 0 or lower, show sad ending
  else if (blobHealth <= 0) {
    currentScreen = "sad";
  }
  // Otherwise, continue making choices
  else {
    currentScreen = "care";
  }
  reactionFrameCount = 0; // Reset for next time
  // Reset animation variables
  jumpOffset = 0;
  foodY = 0;
  poutAngle = 0;
}
