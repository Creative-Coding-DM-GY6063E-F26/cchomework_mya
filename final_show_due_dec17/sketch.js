function drawCourt() {
  background(222, 170, 110); // wood floor
  stroke(255);
  strokeWeight(3);
  noFill();

  let centerX = width / 2;  // middle of the canvas, left to right
  let centerY = height / 2; // middle of the canvas, top to bottom

  // out of bounds line around the edges
  rect(0, 0, width, height);

  // middle of the court
  line(centerX, 0, centerX, height);
  ellipse(centerX, centerY, 160, 160);

  // left side
  rect(0, centerY - 70, 170, 140);                   // the key
  ellipse(170, centerY, 140, 140);                   // free throw circle
  arc(35, centerY, 420, 420, -HALF_PI, HALF_PI);     // three point line
  line(20, centerY - 30, 20, centerY + 30);          // backboard
  line(0, centerY - 210, 35, centerY - 210);         // three point line to the edge (top)
  line(0, centerY + 210, 35, centerY + 210);         // three point line to the edge (bottom)

  // right side (mirror of the left)
  rect(width - 170, centerY - 70, 170, 140);
  ellipse(width - 170, centerY, 140, 140);
  arc(width - 35, centerY, 420, 420, HALF_PI, PI + HALF_PI);
  line(width - 20, centerY - 30, width - 20, centerY + 30);
  line(width - 35, centerY - 210, width, centerY - 210);
  line(width - 35, centerY + 210, width, centerY + 210);

  // hoops
  stroke(235, 105, 30);
  ellipse(35, centerY, 30, 30);
  ellipse(width - 35, centerY, 30, 30);
}
