let sleepData = [
  { day: "Fri 11/13", hours: 7.37, steps: 5082, workout: 0 },
  { day: "Sat 11/14", hours: 7.6, steps: 10198, workout: 50 },
  { day: "Sun 11/15", hours: 5.75, steps: 11861, workout: 0 },
  { day: "Mon 11/16", hours: 8.28, steps: 8525, workout: 44 },
  { day: "Tue 11/17", hours: 5.8, steps: 7251, workout: 0 },
  { day: "Wed 11/18", hours: 9.6, steps: 13257, workout: 45 },
  { day: "Thu 11/19", hours: 6.57, steps: 9684, workout: 62 }
];

function setup () {
    createCanvas(800,400);
    textAlign(CENTER)

}

function draw() {
  background(15, 20, 45);
  for (let i = 0; i < sleepData.length; i++) {
    let x = 100 + i * 100;
    let size = sleepData[i].hours * 10;
    let glow = map(sleepData[i].steps, 5000, 13500, 120, 255);

    noStroke();
    fill(glow, glow, 200);
    circle(x, 200, size);

    if (sleepData[i].workout > 0) {
      noFill();
      stroke(255, 180, 80);
      strokeWeight(3);
      circle(x, 200, size + 20);
    }

    noStroke();
    fill(255);
    textSize(12);
    text(sleepData[i].day, x, 290);
  }
  
}