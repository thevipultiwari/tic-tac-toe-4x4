let boxes = document.querySelectorAll(".box");
let resetBtn = document.querySelector("#reset-btn");
let newGame = document.querySelector("#new-btn");
let msgContainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");

let turn0 = true;
let count = 0;

let winPattern = [
  [0, 1, 2, 3],
  [4, 5, 6, 7],
  [8, 9, 10, 11],
  [12, 13, 14, 15],
  [0, 4, 8, 12],
  [1, 5, 9, 13],
  [2, 6, 10, 14],
  [3, 7, 11, 15],
  [0, 5, 10, 15],
  [3, 6, 9, 12],
];

boxes.forEach((box) => {
  box.addEventListener("click", () => {
    console.log("box was clicked");
    if (turn0) {
      box.innerText = "O";
      turn0 = false;
      box.classList.add("player-o");
    } else {
      box.innerText = "X";
      turn0 = true;
      box.classList.add("player-x");
    }
    box.disabled = true;
    count++;
    let isWinner = checkWinner();
    if (count === 16 && !isWinner) {
      gameDraw();
    }
  });
});

const showWinner = (winner) => {
  msg.innerText = `Congratulations winner is ${winner}`;
  msgContainer.classList.remove("hide");
  disableBoxes();
};

const checkWinner = () => {
  for (let pattern of winPattern) {
    let pos1Val = boxes[pattern[0]].innerText;
    let pos2Val = boxes[pattern[1]].innerText;
    let pos3Val = boxes[pattern[2]].innerText;
    let pos4Val = boxes[pattern[3]].innerText;

    if (pos1Val != "" && pos2Val != "" && pos3Val != "" && pos4Val != "") {
      if (pos1Val === pos2Val && pos2Val === pos3Val && pos3Val === pos4Val) {
        console.log("winner is ", pos1Val);
        showWinner(pos1Val);
        return true;
      }
    }
  }
};

const disableBoxes = () => {
  for (let box of boxes) {
    box.disabled = true;
  }
};

const enableBoxes = () => {
  for (let box of boxes) {
    box.disabled = false;
    box.innerText = "";
    box.classList.remove("player-o", "player-x");
  }
};

const resetGame = () => {
  turn0 = true;
  count = 0;
  msgContainer.classList.add("hide");
  enableBoxes();
};

const gameDraw = () => {
  msg.innerText = "Game is Draw,Start New Game";
  msgContainer.classList.remove("hide");
  disableBoxes();
};

resetBtn.addEventListener("click", resetGame);
newGame.addEventListener("click", resetGame);
