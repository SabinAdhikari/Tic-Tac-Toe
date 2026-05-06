const boxes = document.querySelectorAll(".box");
const resetBtn = document.querySelector("#res");
const newGameBtn = document.querySelector("#new-btn");
const msgContainer = document.querySelector(".msg-container");
const msg = document.querySelector("#msg");
const statusText = document.querySelector("#status");

let currentPlayer = "O";
let gameActive = true;

const winPatterns = [
  [0, 1, 2],
  [0, 3, 6],
  [0, 4, 8],
  [1, 4, 7],
  [2, 5, 8],
  [2, 4, 6],
  [3, 4, 5],
  [6, 7, 8],
];

const updateStatus = () => {
  statusText.innerText = `${currentPlayer}'s turn`;
};

const disableBoxes = () => {
  boxes.forEach((box) => {
    box.disabled = true;
  });
};

const enableBoxes = () => {
  boxes.forEach((box) => {
    box.disabled = false;
    box.innerText = "";
    box.classList.remove("winner");
  });
};

const showMessage = (text) => {
  msg.innerText = text;
  msgContainer.classList.remove("hide");
};

const showWinner = (winner, pattern) => {
  gameActive = false;
  pattern.forEach((index) => boxes[index].classList.add("winner"));
  showMessage(`Congratulations, ${winner} wins!`);
  statusText.innerText = "Game over";
  disableBoxes();
};

const showDraw = () => {
  gameActive = false;
  showMessage("It's a draw!");
  statusText.innerText = "Game over";
};

const checkWinner = () => {
  for (const pattern of winPatterns) {
    const [a, b, c] = pattern;
    const pos1Val = boxes[a].innerText;
    const pos2Val = boxes[b].innerText;
    const pos3Val = boxes[c].innerText;

    if (pos1Val && pos1Val === pos2Val && pos2Val === pos3Val) {
      showWinner(pos1Val, pattern);
      return;
    }
  }

  const allBoxesFilled = [...boxes].every((box) => box.innerText !== "");
  if (allBoxesFilled) {
    showDraw();
  }
};

const resetGame = () => {
  currentPlayer = "O";
  gameActive = true;
  enableBoxes();
  updateStatus();  
  msgContainer.classList.add("hide");
};

boxes.forEach((box) => {
  box.addEventListener("click", () => {
    if (!gameActive || box.innerText !== "") {
      return;
    }

    box.innerText = currentPlayer;
    box.disabled = true;

    checkWinner();

    if (gameActive) {
      currentPlayer = currentPlayer === "O" ? "X" : "O";
      updateStatus();
    }
  });
});

newGameBtn.addEventListener("click", resetGame);
resetBtn.addEventListener("click", resetGame);

resetGame();