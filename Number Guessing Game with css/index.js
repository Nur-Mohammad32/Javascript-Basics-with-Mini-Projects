const minNum = 1;
const maxNum = 100;

let answer = 0;
let attempts = 0;
let gameOver = false;

const guessInput = document.getElementById("guessInput");
const guessBtn = document.getElementById("guessBtn");
const newGameBtn = document.getElementById("newGameBtn");
const attemptCount = document.getElementById("attemptCount");
const message = document.getElementById("message");

function setMessage(text, type = "") {
  message.textContent = text;
  message.className = "message";
  if (type) {
    message.classList.add(type);
  }
}

function startNewGame() {
  answer = Math.floor(Math.random() * (maxNum - minNum + 1)) + minNum;
  attempts = 0;
  gameOver = false;
  attemptCount.textContent = attempts;
  guessInput.value = "";
  guessInput.disabled = false;
  guessBtn.disabled = false;
  setMessage(
    `New game started! Guess a number between ${minNum} and ${maxNum}.`,
  );
  guessInput.focus();
}

function handleGuess() {
  if (gameOver) {
    return;
  }

  const guess = Number(guessInput.value);

  if (Number.isNaN(guess) || guessInput.value.trim() === "") {
    setMessage("Please enter a valid number.", "error");
    return;
  }

  if (guess < minNum || guess > maxNum) {
    setMessage(
      `Please choose a number between ${minNum} and ${maxNum}.`,
      "error",
    );
    return;
  }

  attempts++;
  attemptCount.textContent = attempts;

  if (guess < answer) {
    setMessage("Too low! Try a higher number.", "hint");
  } else if (guess > answer) {
    setMessage("Too high! Try a lower number.", "hint");
  } else {
    setMessage(
      `🎉 Correct! The number was ${answer}. You got it in ${attempts} attempts.`,
      "win",
    );
    gameOver = true;
    guessInput.disabled = true;
    guessBtn.disabled = true;
  }
}

guessBtn.addEventListener("click", handleGuess);

guessInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    handleGuess();
  }
});

newGameBtn.addEventListener("click", startNewGame);

startNewGame();
