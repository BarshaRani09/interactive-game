let score = 0;
let timeLeft = 15;

const button = document.getElementById("btn");
const scoreText = document.getElementById("score");
const timerText = document.getElementById("timer");

function moveButton() {
  const x = Math.random() * 300;
  const y = Math.random() * 400;

  button.style.left = x + "px";
  button.style.top = y + "px";
}

button.addEventListener("click", function () {
  score++;
  scoreText.textContent = "Score: " + score;
  moveButton();
});

let timer = setInterval(function () {
  timeLeft--;
  timerText.textContent = "Time: " + timeLeft;

  if (timeLeft <= 0) {
    clearInterval(timer);
    button.disabled = true;
    alert("Game Over! Your Score: " + score);
  }
}, 1000);

moveButton();