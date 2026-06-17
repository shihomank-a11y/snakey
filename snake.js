let board;
const rowCount = 21;
const columnCount = 19;
const tileSize = 32;
const boardWidth = columnCount*tileSize;
const boardHeight = rowCount*tileSize;

let context;
//images
let snakehd;
let snakeltl;
let snaketl2;
let snakebd;
let snakebd2;
let apple;

window.onload=function(){
    board=document.getElementById("board");
    board.height=boardHeight;
    board.width=boardWidth;
    context=board.getContext("2d");
    loadImages();
    update();
    document.addEventListener("keyup",movesnake);
}
let snake=new Set();
let apple=new Set();

function loadImages(){
    snakehdImage=new Image();
    snakehdImage.src ="./snakehd.jpg";
    snakebdImage=new Image();
    snakebdImage.src ="./snakebd.jpg"
    snakebd2Image=new Image();
    snakebd2Image.src ="./snakebd2.jpg";
    snaketlImage=new Image();
    snaketlImage.src ="/.snaketl";
    snaketl2Image=new Image();
    snaketl2Image.src ="/.snaketl2.jpg";
    appleImage=new Image();
    appleImage.src = "./apple.jpg";

}

function update(){
    move();
    draw();

}

function draw(){
    context.clearRect(0, 0, board.width, board.height);
    for (let snake of snakes.values()){
        context.drawImage(snake.image, snake.x, snake.y, snake.width, snake.height);
    }
}

class Block {
    constructor (image, x, y, height, width){
        this.image=image;
        this.x=x;
        this.y=y;
        this.height=height;
        this.width=width;

        this.startX=x;
        this.startY=y;

    }
}

