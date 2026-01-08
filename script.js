const buttons = document.querySelectorAll(".btn")
const btnLength = document.querySelectorAll(".btn").length

const buttonColors = ["red", "blue", "green", "yellow"]
let gamePattern = []
let userClickedPattern = []

let level = 0;
let started = false
document.addEventListener("keypress",function(){
    if(!started){
        document.getElementById("level-title").innerText = `level ${level}`
        nextSequence()
        started = true
    }
})


buttons.forEach( function(button){
    button.addEventListener("click",function(){
        ClickedElementId = this.id;
        userClickedPattern.push(ClickedElementId)
        console.log(userClickedPattern);
        playSound(ClickedElementId)
        animatePress(ClickedElementId)
        checkAnswer(userClickedPattern.length-1)
    })
})


function checkAnswer(currentLevel) {
  // Check if the most recent user answer is correct
  if (gamePattern[currentLevel] === userClickedPattern[currentLevel]) {
    console.log("success");

    // Check if the user has finished the current sequence
    if (userClickedPattern.length === gamePattern.length) {
      // Call nextSequence after 1000 milliseconds
      setTimeout(function () {
        nextSequence();
      }, 1000);
    }
  } else {
    console.log("wrong");
    playSound("wrong");
    document.body.classList.add("game-over")
    setTimeout(function(){
        document.body.classList.remove("game-over")
    },200)
    document.getElementById("level-title").innerText = "Game Over, Press Any Key to Restart";
    startOver();
  }
}

function nextSequence(){

    userClickedPattern = [];
    level++;
    document.getElementById("level-title").innerText = `level ${level}`
    const randomeNumber = Math.floor(Math.random()*4); 
    let randomeChosenColor = buttonColors[randomeNumber];
    gamePattern.push(randomeChosenColor)

    const element = document.getElementById(randomeChosenColor);
    element.animate([
        { opacity: 0 },
        { opacity: 1 },
        { opacity: 0 },
        { opacity: 1 }
    ],
    {
        duration: 300,
        easing: "linear",
    });
     
    const audio = new Audio(`sounds/${randomeChosenColor}.mp3`)
    audio.play();
}


function playSound(name){
    const sound = new Audio(`sounds/${name}.mp3`)
    sound.play();
}

function animatePress(color){
    const element = document.getElementById(color)
    element.classList.add("pressed")
    setTimeout(function(){
        element.classList.remove("pressed")
    },100)
}

function startOver(){
    level = 0;
    gamePattern = [];
    started = false;
}