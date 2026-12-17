let d = 100; // smaller ball so it has room to travel
let video;
let handPose;
let hands = [];

function preload() {
  handPose = ml5.handPose({ flipped: true });
}
function setup() {
  createCanvas(600, 600);
    video = createCapture(VIDEO, { flipped: true });
  video.size(width, height);
  video.hide();
  handPose.detectStart(video, gotHands);
}

function draw() {
  drawCourt();

  let wave = sin(frameCount * .05);
  let pulseSize = map(wave, -1, 1, 70, 130);
  

  // ball moves forward per minute: x position steps across the canvas based on the current minute
  let x = map(minute(), 0, 59, d / 2, width - d / 2);

  // BOUNCE PER SECOND: t goes from 0 to 1 every 1000 milliseconds
  let t = (millis() % 1000) / 1000;
  let bounceHeight = 200;
  let floor = height - d / 2;
  let y = floor - bounceHeight * 4 * t * (1 - t); // up and back down once per second

  // the basketball will rotate per millisecond: angle grows every millisecond
  let angle = millis() * 0.005;
  
    if (hands.length > 0) {
    let finger = hands[0].index_finger_tip;
    x = finger.x;
    y = finger.y;
  }

  push();
  translate(x, y);
  rotate(angle);
  basketball(pulseSize);
  pop();
}

function basketball(size) {
  
  fill(235, 105, 30);
  stroke(0);
  strokeWeight(3);
  ellipse(0, 0, size, size);

  line(0, -size / 2, 0, size / 2);
  line(-size / 2, 0, size / 2, 0);

  noFill();
  arc(-size / 3, 0, size / 2, size * 0.75, -HALF_PI, HALF_PI);
  arc(size / 3, 0, size / 2, size * 0.75, HALF_PI, -HALF_PI);
}

function drawCourt() {
  background(222, 170, 110); // wood floor
  stroke(255);
  strokeWeight(3);
  noFill();
rect(220, 0, 160, 220);             
  ellipse(300, 220, 160, 160);         
  arc(300, 40, 600, 550, 0, PI);       
  arc(300, 600, 160, 160, PI, TWO_PI); 
  line(270, 20, 330, 20);              

  stroke(235, 105, 30);                
  ellipse(300, 35, 30, 30);
}
  function gotHands(results) {
  hands = results;
}
