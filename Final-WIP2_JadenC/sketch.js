// Jaden Collado
//circle colors Super Power Ninja Turbo Neo Ultra Hyper Mega Multi Alpha Meta Extra Uber final Deluxe Edition 
let gif;
let explosionsound;
let showGif = false;
let gifTimer = 0;

let colors1 = [128, 0, 0];

let colors2 = [0, 128, 0];

let colors3 = [0, 0, 128];

let colors4 = [128, 128, 128];

let colors5 = [0, 0, 0];

let right = 0

let groworshrink = 0
let groworshrink2 = 0


async function setup() {
  createCanvas(800, 600);
  gif = await loadImage('assets/explosion-boom.gif');
  gif.pause();

  explosionsound = await loadSound('assets/deltarune-explosion.mp3');
}

function draw() {
  background(colors4[0], colors4[1], colors4[2]);
  strokeWeight (5);
  //move mouse to affect circles
  fill (colors1[0], colors1[1], colors1[2]);
  stroke (colors1[0], colors1[1], colors1[2]);
  ellipse (200, 150, mouseX, mouseY);
    fill (colors2[0], colors2[1], colors2[2]);
  stroke (colors2[0], colors2[1], colors2[2]);
  ellipse (400, 300, mouseX, mouseY);
    fill (colors3[0], colors3[1], colors3[2]);
  stroke (colors3[0], colors3[1], colors3[2]);
  ellipse (600, 150, mouseX, mouseY);
    fill (colors5[0], colors5[1], colors5[2]);
  stroke (colors5[0], colors5[1], colors5[2]);
  ellipse (right, 500, groworshrink, groworshrink2)

  right +=1
  if (right > width)

  right = 0

  if (showGif) {
    push();
    imageMode(CENTER);

    image(gif, width / 2, height / 2, width * 1.5, height * 1.5);
    
    
    gifTimer++;
    if (gifTimer > 60) {
      showGif = false;
      gifTimer = 0;
    }
   }
  }
function keyPressed () {
 if (key === 'q') // increase red of left circle by 5

  colors1[0] += 5;

 if (key === 'Q') // decrease red of left circle by 5

  colors1[0] -= 5;

 if (key === 'w') // increase green of left circle by 5

  colors1[1] += 5;
 
 if (key === 'W') // decrease green of left circle by 5

  colors1[1] -= 5;

 if (key === 'e') // increase blue of left circle by 5
 
  colors1[2] += 5;

 if (key === 'E') // decrease blue of left circle by 5

  colors1[2] -= 5;

 if (key === 'r') // increase red of middle circle by 5
 
  colors2[0] += 5;

 if (key === 'R') // decrease red of middle circle by 5

  colors2[0] -= 5;

 if (key === 't') // increase green of middle circle by 5

  colors2[1] += 5;

 if (key === 'T') // decrease green of middle circle by 5

  colors2[1] -= 5;

 if (key === 'y') // increase blue of middle circle by 5
  
  colors2[2] += 5;

 if (key === 'Y') // decrease blue of middle circle by 5

  colors2[2] -= 5;

 if (key === 'u') // increase red of right cirle by 5

  colors3[0] +=5;

 if (key === 'U') // decrease red of right circle by 5

  colors3[0] -=5;

 if (key === 'i') // increase green of right circle by 5
  
  colors3[1] +=5;

 if (key === 'I') //decrease green of right circle by 5

  colors3[1] -=5;

 if (key === 'o') //increase blue of right circle by 5

  colors3[2] +=5;

 if (key === 'O') //decrease blue of right circle by five

  colors3[2] -=5;

 if (key === 'p') // increase red of background by 5

  colors4[0] +=5

 if (key === 'P') // decrease red of background by 5

  colors4[0] -=5

 if (key === 'a') // increase green of background by 5

  colors4[1] +=5 

 if (key === 'A') // decrease green of background by 5

  colors4[1] -=5

 if (key === 's') // increase blue of background by 5
  
  colors4[2] +=5

 if (key === 'S') // decrease blue of background by 5

  colors4[2] -=5

 if (key === 'd') // increase red of bottom circle by 5

  colors5[0] +=5

 if (key === 'D') // decrease red of bottom circle by 5

  colors5[0] -=5

 if (key === 'f') // increase green of bottom circle by 5
  
  colors5[1] +=5

 if (key === 'F') // decrease green of bottom circle by 5

  colors5[1] -=5

 if (key === 'g') // increase blue of bottom circle by 5

  colors5[2] +=5

 if (key === 'G') // decrease blue of bottom circle by 5

  colors5[2] -= 5

 if (keyIsDown(UP_ARROW)) //increase size of bottom circle on x axis

  groworshrink++

 if (keyIsDown(DOWN_ARROW)) //decrease size of bottom circle on x axis

  groworshrink--

 if (keyIsDown(UP_ARROW) && !keyIsDown(SHIFT)) //increase size of bottom circle on y axis

  groworshrink2++

 if (keyIsDown(DOWN_ARROW) && !keyIsDown(SHIFT)) //decrease size of bottom circle on y axis

  groworshrink2--

 if (key === 'H'){
  colors1[0] = random (255)
  colors1[1] = random (255)
  colors1[2] = random (255)
  colors2[0] = random (255)
  colors2[1] = random (255)
  colors2[2] = random (255) 
  colors3[0] = random (255)
  colors3[1] = random (255)//make all colors random
  colors3[2] = random (255)
  colors4[0] = random (255)
  colors4[1] = random (255)
  colors4[2] = random (255)
  colors5[0] = random (255)
  colors5[1] = random (255)
  colors5[2] = random (255)
 }
  if (key === '1'){ //reset everything to thier default colors and sizes
  colors1 = [128, 0, 0];
  colors2 = [0, 128, 0];
  colors3 = [0, 0, 128];
  colors4 = [128, 128, 128];
  colors5 = [0, 0, 0];
  groworshrink = 0;
  groworshrink2 = 0;
  
  gif.reset();
  gif.play();
  showGif = true;
  gifTimer = 0;
  explosionsound.play();
}


{
 
  }
}

