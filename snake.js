let board;
const rowCount = 21;
const columnCount = 19;
const tileSize = 32;
const boardWidth = columnCount * tileSize;
const boardHeight = rowCount * tileSize;

// for images;
let context;
let appleImage;
let snakehdImage;
let snakebdImage;
let snakebd2Image;
let snaketlImage;
let snaketl2Image;
let x;
let y;
let r;
let s;

window.onload = function () {
    board = document.getElementById("board");
    board.height = boardHeight;
    board.width = boardWidth;
    context = board.getContext("2d");
    loadImages();
    // random();
    draw();
    // drawsnake();
    // update();
    // document.addEventListener("keyup", movesnake);

}
function loadImages() {
    appleImage = new Image();
    appleImage.src = "./apple.jpg";
    snakehdImage = new Image();
    snakehdImage.src = "./snakehd.jpg";
    snakebdImage = new Image();
    snakebdImage.src = "./snakebd.jpg";
    snakebd2Image = new Image();
    snakebd2Image.src = "./snakebd2.jpg";
    snaketlImage = new Image();
    snaketlImage.src = "./snaketl.jpg";
    snaketl2Image = new Image();
    snaketl2Image.src = "./snaketl2.jpg";

}

function random() {
    r = Math.floor(Math.random() * rowCount);
    s = Math.floor(Math.random() * columnCount);
    x=r*tileSize;
    y=s*tileSize;
}
    

function update() {
    drawsnake();
    setTimeout(update, 20);
}

function draw() {
    random();
    appleImage.onload = function () {
    const apple = new Block(appleImage, x, y, tileSize, tileSize);
    context.drawImage(apple.image, apple.x, apple.y, apple.width, apple.height);
    }


}
function drawsnake() {
    random();
    snakehdImage.onload = function (){
    const snakehd = new Block(snakehdImage, x, y, tileSize, tileSize);
    context.drawImage(snakehd.image, snakehd.x, snakehd.y, snakehd.width, snakehd.height);
    }
    snakebdImage.onload = function () {
    const snakebd = new Block(snakebdImage, x, y - 1, tileSize, tileSize);
    context.drawImage(snakebd.image, snakebd.x, snakebd.y-1, snakebd.width, snakebd.height);
    }
    snaketlImage.onload = function () {
    const snaketl = new Block(snaketlImage, x, y - 2, tileSize, tileSize);
    context.drawImage(snaketl.image, snaketl.x, snaketl.y-2, snaketl.width, snaketl.height);
    }
}
function move() {
    snakehd.x += snakehd.velocityX;
    snakehd.y += snakehd.velocityY;
    if (collision(snakehd, apple)) {
        // snakehd.x -= snakehd.velocityX;
        // snakehd.y -= snakehd.velocityY;
        random();
    }
}

function movesnake(e) {
    if (e.code == "ArrowUp" || e.code == "keyW") {
        snakehd.updateDirection('U');
        if (snakebd.x == snakehd.x && snakebd.y == snakehd.y) {
            snakebd.updateDirection('U');
            if (snaketl.x == snakebd.x && snaketl.y == snakebd.y) {
                snaketl.updateDirection('U');
            }
        }


    }
    if (e.code == "ArrowDown" || e.code == "keyS") {
        snakehd.updateDirection('D');
        if (snakebd.x == snakehd.x && snakebd.y == snakehd.y) {
            snakebd.updateDirection('D');
        }
        if (snaketl.x == snakebd.x && snaketl.y == snakebd.y) {
            snaketl.updateDirection('D');
        }
    }
    if (e.code == "ArrowLeft" || e.code == "keyA") {
        snakehd.updateDirection('L');
        if (snakebd.x == snakehd.x && snakebd.y == snakehd.y) {
            snakebd.updateDirection('L');
        }
        if (snaketl.x == snakebd.x && snaketl.y == snakebd.y) {
            snaketl.updateDirection('L');
        }
    }
    if (e.code == "ArrowRight" || e.code == "keyD") {
        snakehd.updateDirection('R');
        if (snakebd.x == snakehd.x && snakebd.y == snakehd.y) {
            snakebd.updateDirection('R');
        }
        if (snaketl.x == snakebd.x && snaketl.y == snakebd.y) {
            snaketl.updateDirection('R');
        }
    }
}
function collision(a, b) {
    return a.x < b.x + b.width &&
        a.x + a.width > b.x &&
        a.y < b.y + b.height &&
        a.y + a.height > b.y;
}

class Block {
    constructor(image, x, y, width, height) {
        this.image = image;
        this.x = x;
        this.y = y;
        this.width = width;
        this.height = height;
    }

    updateDirection(direction)
{
    this.direction = direction;
    this.updateVelocity();
    this.x += this.velocityX;
    this.y += this.velocityY;


}
 updateVelocity()
{
    if (this.direction == 'U') {
        this.velocityX = 0;
        this.velocityY = -tileSize / 4;
    }
    else if (this.direction == 'D') {
        this.velocityX = 0;
        this.velocityY = tileSize / 4;
    }
    else if (this.direction == 'L') {
        this.velocityX = -tileSize / 4;
        this.velocityY = 0;
    }
    else if (this.direction == 'R') {
        this.velocityX = tileSize / 4;
        this.velocityY = 0;
    }
}
}