let gameSeq=[];
let userSeq=[];

let started=false;
let level=0;
let btn=["red", "blue", "green", "yellow"];

let p=document.getElementById("level");
document.addEventListener("keypress", function(){
    if (!started) {
        started = true;
        nextSequence();
    }
});

function nextSequence() {
    level++;
    p.textContent = "Level " + level;
    const randomColor = Math.floor(Math.random() * 4);
    gameSeq.push(btn[randomColor]);
    btnFlash(btn[randomColor]);
}

function btnFlash(buttonId) {
    const button = document.getElementById(buttonId);
    button.classList.add("flash");
    setTimeout(() => {
        button.classList.remove("flash");
    }, 1000);
}
btn.forEach(color => {
    document.getElementById(color).addEventListener("click", function() {
        userSeq.push(color);
        btnFlash(color);
        checkAnswer(userSeq.length - 1);
    });
});
function checkAnswer(currentIndex) {
    if(userSeq[currentIndex] === gameSeq[currentIndex]){
        if(userSeq.length === gameSeq.length){
            userSeq = [];
            setTimeout(nextSequence, 1000);
        }
    } else {
        p.textContent = "Game Over! Press any key to restart.";
        startOver();
    }
}

function startOver() {
    level = 0;
    gameSeq = [];
    userSeq = [];
    started = false;
}
