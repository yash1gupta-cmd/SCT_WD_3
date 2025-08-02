const board = document.getElementById("board");
const cells = document.querySelectorAll(".cell");
const status = document.getElementById("status");
const resetBtn = document.getElementById("resetBtn");
const scoreX = document.getElementById("scoreX");
const scoreO = document.getElementById("scoreO");
const clickSound = document.getElementById("clickSound");
const winSound = document.getElementById("winSound");

let gameState = Array(9).fill(null);
let currentPlayer = "X";
let gameActive = false;
let isAI = false;
let scores = { X: 0, O: 0 };

const winCombos = [
  [0,1,2], [3,4,5], [6,7,8],
  [0,3,6], [1,4,7], [2,5,8],
  [0,4,8], [2,4,6]
];

document.getElementById("pvpBtn").onclick = () => {
  isAI = false;
  startGame();
};
document.getElementById("aiBtn").onclick = () => {
  isAI = true;
  startGame();
};
resetBtn.onclick = () => startGame();

function startGame() {
  gameState.fill(null);
  currentPlayer = "X";
  gameActive = true;
  status.textContent = `Player ${currentPlayer}'s turn`;
  cells.forEach(cell => {
    cell.textContent = "";
    cell.classList.remove("X", "O");
  });
}

function handleClick(e) {
  const index = e.target.dataset.index;
  if (!gameActive || gameState[index]) return;

  makeMove(index, currentPlayer);

  if (checkWin(currentPlayer)) {
    status.textContent = `🎉 Player ${currentPlayer} Wins!`;
    scores[currentPlayer]++;
    updateScores();
    winSound.play();
    gameActive = false;
    return;
  }

  if (gameState.every(cell => cell)) {
    status.textContent = "😐 It's a Draw!";
    gameActive = false;
    return;
  }

  currentPlayer = currentPlayer === "X" ? "O" : "X";
  status.textContent = `Player ${currentPlayer}'s turn`;

  if (isAI && currentPlayer === "O") {
    setTimeout(() => aiMove(), 500);
  }
}

function makeMove(index, player) {
  const cell = cells[index];
  cell.textContent = player;
  cell.classList.add(player); // Add .X or .O class
  gameState[index] = player;
  clickSound.play();
}

function checkWin(player) {
  return winCombos.some(combo =>
    combo.every(i => gameState[i] === player)
  );
}

function updateScores() {
  scoreX.textContent = scores.X;
  scoreO.textContent = scores.O;
}

function aiMove() {
  let empty = gameState.map((v, i) => v === null ? i : null).filter(v => v !== null);
  const randomIndex = empty[Math.floor(Math.random() * empty.length)];
  handleClick({ target: { dataset: { index: randomIndex } } });
}

board.addEventListener("click", handleClick);
