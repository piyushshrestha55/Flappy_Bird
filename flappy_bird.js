//board
let board;
const boardWidth = 360;
const boardHeight = 640;
let context;
let backgroundImg;

// bird size
const birdWidth = 34;
const birdHeight = 24;
let birdX = boardWidth / 8;
let birdY = boardHeight / 2;
let bird = {
  x: birdX,
  y: birdY,
  width: birdWidth,
  height: birdHeight
};
let birdImg;

// pipes
let pipeArray = [];
let pipeWidth = 64;
let pipeHeight = 512;
let pipeX = boardWidth;
let pipeY = 0;

let topPipeImg;
let bottomPipeImg;

//physics
let velocityX = -2; //for moving the pipes in the left x
let velocityY = 0; //Jumping speed of the bird
let gravity = 0.4;

let gameOver = false;
let score = 0;
let highScore = 0;

// managing the resolution of screen in the beginning of the load
window.addEventListener("load", () => {
  board = document.getElementById("game-screen");
  board.height = boardHeight;
  board.width = boardWidth;
  context = board.getContext("2d");
  //creating the rectangle
  // context.fillStyle = "green";
  // context.fillRect(bird.x, bird.y, bird.width, bird.height);

  backgroundImg = new Image();
  backgroundImg.src = "./images/flappybirdbg.png";

  //adding the bird
  birdImg = new Image();
  birdImg.src = "./images/flappybird.png";
  birdImg.onload = () => {
    context.drawImage(birdImg, bird.x, bird.y, bird.width, bird.height);
  };

  //top Pipe
  topPipeImg = new Image();
  topPipeImg.src = "./images/toppipe.png";

  //bottom Pipe
  bottomPipeImg = new Image();
  bottomPipeImg.src = "./images/bottompipe.png";

  requestAnimationFrame(update);
  setInterval(placePipes, 1500);

  // jumping the bird
  document.addEventListener("keydown", moveBird);
});

function update() {
  requestAnimationFrame(update);
  if (gameOver) {
    return;
  }
  //clears the canvas
  context.clearRect(0, 0, bird.width, bird.height);

  // redraws background
  if (backgroundImg) {
    context.drawImage(backgroundImg, 0, 0, board.width, board.height);
  }

  //bird
  velocityY += gravity;
  bird.y = Math.max(bird.y + velocityY, 0);
  context.drawImage(birdImg, bird.x, bird.y, bird.width, bird.height);

  if (bird.y > board.height) {
    gameOver = true;
  }
  //pipes
  for (let i = 0; i < pipeArray.length; i++) {
    let pipe = pipeArray[i];
    pipe.x += velocityX;
    context.drawImage(pipe.img, pipe.x, pipe.y, pipe.width, pipe.height);

    if (!pipe.passed && bird.x > pipe.x + pipe.width) {
      score += 0.5; //there is two pipes
      pipe.passed = true;
    }
    if (detectCollison(bird, pipe)) {
      gameOver = true;
    }
  }

  // clearing unwanted pipes
  while (pipeArray.length > 0 && pipeArray[0].x < -pipeWidth) {
    pipeArray.shift();
  }

  // Score
  context.fillStyle = "white";
  context.font = "30px sans-serif";
  context.fillText(score, 5, 35);
  if (gameOver) {
    context.fillText("GAME OVER💀💀", 5, 75);
    context.fillText("Press Space to Replay", 5, 110);
    if (score > highScore) {
      highScore = score;
    }
  }
  context.fillText(`HighScore:${highScore}`, 165, 35);
}

const placePipes = () => {
  if (gameOver) {
    return;
  }
  let randomPipeY = pipeY - pipeHeight / 4 - (Math.random() * pipeHeight) / 2;
  let openingSpace = board.height / 4;
  let topPipe = {
    img: topPipeImg,
    x: pipeX,
    y: randomPipeY,
    width: pipeWidth,
    height: pipeHeight,
    passed: false
  };
  pipeArray.push(topPipe);

  let bottomPipe = {
    img: bottomPipeImg,
    x: pipeX,
    y: randomPipeY + pipeHeight + openingSpace,
    width: pipeWidth,
    height: pipeHeight,
    passed: false
  };
  pipeArray.push(bottomPipe);
};

const moveBird = (e) => {
  if (e.code == "Space" || e.code == "ArrowUp") {
    velocityY = -6;
  }
  if (gameOver) {
    bird.y = birdY;
    pipeArray = [];
    score = 0;
    gameOver = false;
  }
};

const detectCollison = (a, b) => {
  return (
    a.x < b.x + b.width &&
    a.x + a.width > b.x &&
    a.y < b.y + b.height &&
    a.y + a.height > b.y
  );
};
