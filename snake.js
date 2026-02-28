let video;
let poseNet;

let leftEyeX = 0;
let leftEyeY = 0;
let rightEyeX = 0;
let rightEyeY = 0;

function setup() {
  createCanvas(640, 480);

  video = createCapture(VIDEO);
  video.size(640,480);
  video.hide();

  poseNet = ml5.poseNet(video, modelReady);
  poseNet.on('pose', gotPoses);
}

function modelReady(){
  console.log("PoseNet Ready");
}

function gotPoses(poses){
  if(poses.length > 0){

    leftEyeX = poses[0].pose.leftEye.x;
    leftEyeY = poses[0].pose.leftEye.y;

    rightEyeX = poses[0].pose.rightEye.x;
    rightEyeY = poses[0].pose.rightEye.y;
  }
}

function draw(){
  image(video, 0, 0);

  let d = dist(leftEyeX, leftEyeY, rightEyeX, rightEyeY);

  let centerX = (leftEyeX + rightEyeX) / 2;
  let centerY = (leftEyeY + rightEyeY) / 2;

  push();
  translate(centerX, centerY);

  let angle = atan2(rightEyeY - leftEyeY, rightEyeX - leftEyeX);
  rotate(angle);

  let glassWidth = d * 1.2;
  let glassHeight = d * 0.6;

  fill(0, 0, 0, 180);
  stroke(0);
  strokeWeight(4);

  // Left lens
  rectMode(CENTER);
  rect(-d/2, 0, glassWidth/2, glassHeight, 20);

  // Right lens
  rect(d/2, 0, glassWidth/2, glassHeight, 20);

  strokeWeight(5);
  line(-d/4, 0, d/4, 0);

  line(-glassWidth/1.1, 0, -glassWidth/1.6, 10);
  line(glassWidth/1.1, 0, glassWidth/1.6, 10);

  pop();
}