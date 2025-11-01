const grid = document.getElementById('sudoku-grid');
const n = 9;
let board = new Array(n).fill(0).map(() => new Array(n).fill(0));

// Create Sudoku grid
for (let i = 0; i < n * n; i++) {
  const cell = document.createElement('input');
  cell.type = 'text';
  cell.maxLength = 1;
  cell.classList.add('cell');
  cell.id = `${Math.floor(i / 9)}-${i % 9}`;
  grid.appendChild(cell);
}

// ✅ Fetch puzzle using Heroku API
async function getPuzzle() {
  try {
    const response = await fetch("https://sudoku-api.vercel.app/api/dosuku");
    const data = await response.json();
    board = data.newboard.grids[0].value;
    FillBoard(board);
  } catch (error) {
    console.error("Error fetching puzzle:", error);
    alert("Unable to load puzzle. Please try again later!");
  }
}



// Fill board in the UI
function FillBoard(board) {
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < n; j++) {
      const cell = document.getElementById(`${i}-${j}`);
      cell.value = board[i][j] !== 0 ? board[i][j] : '';
    }
  }
}

// Sudoku Solver logic
function isValid(board, i, j, num, n) {
  for (let x = 0; x < n; x++) {
    if (board[i][x] == num || board[x][j] == num) {
      return false;
    }
  }

  let rn = Math.sqrt(n);
  let si = i - (i % rn);
  let sj = j - (j % rn);

  for (let x = si; x < si + rn; x++) {
    for (let y = sj; y < sj + rn; y++) {
      if (board[x][y] == num) {
        return false;
      }
    }
  }
  return true;
}

function SudokuSolver(board, i, j, n) {
  if (i == n) {
    FillBoard(board);
    return true;
  }

  if (j == n) {
    return SudokuSolver(board, i + 1, 0, n);
  }

  if (board[i][j] != 0) {
    return SudokuSolver(board, i, j + 1, n);
  }

  for (let num = 1; num <= 9; num++) {
    if (isValid(board, i, j, num, n)) {
      board[i][j] = num;
      let subAns = SudokuSolver(board, i, j + 1, n);
      if (subAns) {
        return true;
      }
      board[i][j] = 0;
    }
  }
  return false;
}

function solvePuzzle() {
  SudokuSolver(board, 0, 0, n);
}
