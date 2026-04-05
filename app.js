// first create a rowsxcols grid using loops and fill it with 0s

const rows = 100;
const cols = 100;
const cellSize = 6;

let isDrawing = false;

let board = createEmptyBoard();

const grid = document.getElementById("grid");
grid.style.gridTemplateColumns = `repeat(${cols}, ${cellSize}px)`;

function gridState() {
  grid.innerHTML = ""; //clear the 400 (rowsxcols) divs

  for (let i = 0; i < rows; i++) {
    for (let j = 0; j < cols; j++) {
      let div = document.createElement("div");
      div.classList.add("cell");
      if (board[i][j] == 1) div.classList.add("alive");

      div.addEventListener("mousedown", function () {
        isDrawing = true;
        board[i][j] = 1;
        gridState();
      });

      div.addEventListener("mouseover", function () {
        if (isDrawing) {
          board[i][j] = 1;
          gridState();
        }
      });

      grid.appendChild(div);
    }
  }
}
gridState();

document.addEventListener("mouseup", function () {
  isDrawing = false;
});

function aliveNeighbours(a, b) {
  let count = 0;
  for (let i = -1; i <= 1; i++) {
    for (let j = -1; j <= 1; j++) {
      if (i == 0 && j == 0) continue;
      let nRow = a + i;
      let nCol = b + j;
      if (nRow >= 0 && nRow < rows && nCol >= 0 && nCol < cols)
        if (board[nRow][nCol] == 1) count++;
    }
  }
  return count;
}

function createEmptyBoard() {
  let newBoard = [];
  for (let row = 0; row < rows; row++) {
    const currentRow = []; //first a 1d array
    for (let col = 0; col < cols; col++) currentRow.push(0); //fill the 1d array with zeroes
    newBoard.push(currentRow); //push the array to the main 2d board array
  }
  return newBoard;
}

function bufferBoard() {
  let nextBoard = createEmptyBoard();
  for (let i = 0; i < rows; i++) {
    for (let j = 0; j < cols; j++) {
      let activeCells = aliveNeighbours(i, j);
      if (board[i][j] == 1 && (activeCells == 2 || activeCells == 3))
        nextBoard[i][j] = 1;
      if (board[i][j] == 0 && activeCells == 3) nextBoard[i][j] = 1;
    }
  }
  board = nextBoard;
  gridState();
}

let stepBtn = document.getElementById("stepBtn");
stepBtn.addEventListener("click", bufferBoard);

let startBtn = document.getElementById("start-btn");
let pauseBtn = document.getElementById("pause-btn");

let timerId;

startBtn.addEventListener("click", function () {
  if (timerId == null) {
    timerId = setInterval(bufferBoard, 100);
  }
});

pauseBtn.addEventListener("click", function () {
  clearInterval(timerId);
  timerId = null;
});

let reset = document.getElementById("reset-btn");
reset.addEventListener("click", function () {
  if (timerId == null) {
    board = createEmptyBoard();
    gridState();
  }
});
