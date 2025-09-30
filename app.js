const boxes = document.querySelectorAll(".box");
const newGame = document.querySelector("#new-game");
const resetGame = document.querySelector("#reset-game");
const messageBox = document.querySelector(".message-box");
const messageText = messageBox.querySelector("p");

let currentPlayer = "X";

const winPatterns = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

// handle a box click
boxes.forEach((box) => {
  box.addEventListener("click", () => handleMove(box));
});

function handleMove(box) {
  box.textContent = currentPlayer;
  box.disabled = true;
  if (checkWin(currentPlayer)) {
    showWinner(currentPlayer);
  } else {
    // toggle player
    currentPlayer = currentPlayer === "X" ? "O" : "X";
  }
}

function checkWin(player) {
  return winPatterns.some((pattern) => {
    return pattern.every((index) => boxes[index].textContent === player);
  });
}

function showWinner(player) {
  disableAllBoxes();
  messageText.textContent = `Player ${player} won the Game!`;
  messageBox.style.display = "block";
}

function disableAllBoxes() {
  boxes.forEach((box) => (box.disabled = true));
}

function resetBoard() {
  boxes.forEach((box) => {
    box.textContent = "";
    box.disabled = false;
  });
  currentPlayer = "X";
  messageBox.style.display = "none";
}

// both newGame and resetGame do the same thing
[newGame, resetGame].forEach((btn) =>
  btn.addEventListener("click", resetBoard)
);
