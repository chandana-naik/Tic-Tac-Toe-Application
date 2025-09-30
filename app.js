let boxes = document.querySelectorAll(".box");
let playerX = true;
let winPatterns = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];
let newGame = document.querySelector("#new-game");
let messageBox = document.querySelector(".message-box");
let resetGame = document.querySelector("#reset-game");

boxes.forEach((box) => {
  box.addEventListener("click", (button) => {
    if (playerX) {
      button.target.innerText = "X";
      playerX = false;
      button.target.disabled = true;
      checkWin();
    } else {
      button.target.innerText = "O";
      playerX = true;
      button.target.disabled = true;
      checkWin();
    }
  });
});

newGame.addEventListener("click", () => {
  boxes.forEach((e) => {
    e.textContent = "";
    e.disabled = false;
    messageBox.style.display = "none";
  });
});

resetGame.addEventListener("click", () => {
  boxes.forEach((e) => {
    e.textContent = "";
    e.disabled = false;
    messageBox.style.display = "none";
  });
});

const checkWin = () => {
  for (let pattern of winPatterns) {
    let box1 = boxes.item(pattern[0]);
    let box2 = boxes.item(pattern[1]);
    let box3 = boxes.item(pattern[2]);
    if (
      box1.innerText === "X" &&
      box2.innerText === "X" &&
      box3.innerText === "X"
    ) {
      console.log("WON");
      disableAllButtons();
      messageBox.style.display = "block";
      messageBox.querySelector(
        "p"
      ).innerText = `Play ${box1.innerText} won the Game!`;
    } else if (
      box1.innerText === "O" &&
      box2.innerText === "O" &&
      box3.innerText === "O"
    ) {
      console.log("WON");
      disableAllButtons();
      messageBox.style.display = "block";
      messageBox.querySelector(
        "p"
      ).innerText = `Play ${box1.innerText} won the Game!`;
    }
  }
};

const disableAllButtons = () => {
  boxes.forEach((e) => {
    console.log(e);
    e.disabled = true;
  });
};
