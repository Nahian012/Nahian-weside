let camera= document.getElementById('camera');
let classifier;
let img;

Webcam.attach(camera);

Webcam.set({
  width: 350,
  height: 300,
  image_format: 'jpg',
  jpg_quality: 90 
})

function take_snapshot(){
  Webcam.snap(function(data_uri){
    document.getElementById("result").innerHTML="<img id='photo' src='"+data_uri+"'/>"
  })
}

classifier = ml5.imageClassifier("https://teachablemachine.withgoogle.com/models/L5n-3lALe/model.json",modelLoaded);

function modelLoaded(){
  console.log("The model is loaded");
}

function identify() {
  img= document.getElementById("photo");
  classifier.classify(img, gotResult);
}

function gotResult(error,results) {
  if (error){
    console.log("error happened");
    return;
  }
  console.log(results);
  document.getElementById('obj').innerHTML=results[0].label;
  document.getElementById('acc').innerHTML=(results[0].confidence*100).toFixed(2)+"%";
}

