let x,y,d;
let offset = 0;
let numCircles = 10;
let spacing,offSetAmount;
let colorPalette = ['#4A4FED','#B149F0','#794AED','#3763B3','#9837DB','#DB5637','#DB3791',
  '#84AEFA','#154BBE','#7858DB'];




function setup() {
  // Create a canvas that fills the entire browser window
  createCanvas(windowWidth, windowHeight);

  x=width/2;
  y=height/2;
  d=width;
  spacing=d/numCircles;
  offSetAmount=spacing;
  
  for(let i = 0;i<numCircles;i++){

  fill(colorPalette[i]);
  ellipse(x+offset,y,d);
  d=d-spacing;
  offset+=offSetAmount;

  if(offset>spacing || offset< -spacing){
    offSetAmount = -offSetAmount;
  }
}
}

function draw() {


}
