

// /* =========================
//    TIC TAC TOE – CLEAN ENGINE
//    ========================= */

// // ===== DOM =====

// let cells = document.querySelectorAll('.cell');
// const currentTurnEl = document.querySelector('.current-turn');
// const resetBtn = document.querySelector('.reset');
// const overlay = document.getElementById('overlay');
// const messageContent = document.querySelector('.content');

// const score1El = document.querySelector('.score1');
// const score2El = document.querySelector('.score2');
// const drawEl = document.querySelector('.draw');

// // ===== GAME STATE =====
// let board = Array(9).fill(null);
// let currentPlayer = 'X';
// let gameOver = false;
// let currentMode = null; // 'pvp' | 'easy' | 'hard'

// let scores = { X: 0, O: 0, draw: 0 };

// // ===== CONSTANTS =====
// const WIN_COMBOS = [
//   [0,1,2],[3,4,5],[6,7,8],
//   [0,3,6],[1,4,7],[2,5,8],
//   [0,4,8],[2,4,6]
// ];

// // ===== MODE BUTTONS =====
// document.getElementById('choice1').onclick = () => startGame('pvp');
// document.getElementById('choice2').onclick = () => startGame('easy');
// document.getElementById('choice3').onclick = () => startGame('hard');

// document.getElementById('choiceButton').onclick = () =>
//   document.getElementById('choices').style.display = 'block';

// document.getElementById('closeButton').onclick = () =>
//   document.getElementById('choices').style.display = 'none';

// // ===== START GAME =====
// function startGame(mode) {
//   clearListeners();
//   resetScores();   // 🔥 تصفير العدادات عند تغيير المود
//   resetBoard();
//   currentMode = mode;
//   bindCells();
//   document.getElementById('choices').style.display = 'none';
// }
// function resetScores() {
//   scores.X = 0;
//   scores.O = 0;
//   scores.draw = 0;

//   score1El.innerHTML = 0;
//   score2El.innerHTML = 0;
//   drawEl.innerHTML = 0;
// }

// // ===== CLEAR OLD LISTENERS =====
// function clearListeners() {
//   cells.forEach(cell => {
//     const newCell = cell.cloneNode(true);
//     cell.replaceWith(newCell);
//   });
//   cells = document.querySelectorAll('.cell');
// }

// // ===== BIND CELLS =====
// function bindCells() {
//   cells.forEach((cell, index) => {
//     cell.addEventListener('click', () => handleMove(index));
//   });
// }

// // ===== HANDLE MOVE =====
// function handleMove(index) {
//   if (board[index] || gameOver) return;

//   makeMove(index, currentPlayer);

//   if (checkWinner(currentPlayer)) {
//     endGame(currentPlayer);
//     return;
//   }

//   if (board.every(c => c)) {
//     endGame('draw');
//     return;
//   }

//   switchTurn();

//   if (currentMode !== 'pvp' && currentPlayer === 'O') {
//     setTimeout(aiMove, 400);
//   }
// }

// // ===== MAKE MOVE =====
// function makeMove(index, player) {
//   board[index] = player;
//   cells[index].innerHTML =
//     player === 'X'
//       ? '<i class="fa fa-close"></i>'
//       : '<i class="fa-regular fa-circle"></i>';
// }

// // ===== SWITCH TURN =====
// function switchTurn() {
//   currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
//   currentTurnEl.innerHTML = currentPlayer;
// }

// // ===== AI MOVE =====
// function aiMove() {
//   if (gameOver) return;

//   let move;
//   if (currentMode === 'easy') {
//     move = randomMove();
//   } else {
//     move = minimax(board, 'O').index;
//   }

//   makeMove(move, 'O');

//   if (checkWinner('O')) {
//     endGame('O');
//     return;
//   }

//   if (board.every(c => c)) {
//     endGame('draw');
//     return;
//   }

//   switchTurn();
// }

// // ===== EASY AI =====
// function randomMove() {
//   const empty = board
//     .map((v, i) => v === null ? i : null)
//     .filter(v => v !== null);
//   return empty[Math.floor(Math.random() * empty.length)];
// }

// // ===== HARD AI (MINIMAX) =====
// function minimax(newBoard, player) {
//   const avail = newBoard
//     .map((v, i) => v === null ? i : null)
//     .filter(v => v !== null);

//   if (checkWinBoard(newBoard, 'X')) return { score: -10 };
//   if (checkWinBoard(newBoard, 'O')) return { score: 10 };
//   if (avail.length === 0) return { score: 0 };

//   let moves = [];

//   for (let i of avail) {
//     let move = {};
//     move.index = i;
//     newBoard[i] = player;

//     let result = minimax(newBoard, player === 'O' ? 'X' : 'O');
//     move.score = result.score;

//     newBoard[i] = null;
//     moves.push(move);
//   }

//   return player === 'O'
//     ? moves.reduce((a,b)=> a.score>b.score?a:b)
//     : moves.reduce((a,b)=> a.score<b.score?a:b);
// }

// // ===== CHECK WIN =====
// function checkWinner(player) {
//   return WIN_COMBOS.some(combo =>
//     combo.every(i => board[i] === player)
//   );
// }

// function checkWinBoard(board, player) {
//   return WIN_COMBOS.some(combo =>
//     combo.every(i => board[i] === player)
//   );
// }

// // ===== END GAME =====
// function endGame(result) {
//   gameOver = true;

//   if (result === 'draw') {
//     scores.draw++;
//     drawEl.innerHTML = scores.draw;
//     messageContent.innerHTML = 'It is a <h2>Draw</h2>';
//   } else {
//     scores[result]++;
//     result === 'X'
//       ? score1El.innerHTML = scores.X
//       : score2El.innerHTML = scores.O;
//     messageContent.innerHTML = result + ' is the <h2>winner</h2>';
//   }

//   overlay.style.display = 'flex';
// }

// // ===== RESET =====
// resetBtn.onclick = resetBoard;

// function resetBoard() {
//   board.fill(null);
//   cells.forEach(c => c.innerHTML = '');
//   currentPlayer = 'X';
//   gameOver = false;
//   currentTurnEl.innerHTML = 'X';
//   overlay.style.display = 'none';
// }
// // const closeBtn = document.getElementById('close');
// // closeBtn.onclick = () => {
// //   overlay.style.display = 'none';
// // };
// // overlay.addEventListener('click', (e) => {
// //   // لو ضغط على زر X فقط
// //   if (e.target.id === 'close' || e.target.classList.contains('close')) {
// //     resetBoard();
// //   }
// // });

// const closeBtn = document.getElementById('close');

// closeBtn.addEventListener('click', (e) => {
//   e.stopPropagation();   // يمنع أي تعارض
//   resetBoard();          // يمسح X و O
// });

/* =========================
   TIC TAC TOE – FINAL ENGINE
   ========================= */

/* ===== DOM ===== */
let cells = document.querySelectorAll('.cell');
const currentTurnEl = document.querySelector('.current-turn');
const resetBtn = document.querySelector('.reset');
const overlay = document.getElementById('overlay');
const messageContent = document.querySelector('.content');
const closeBtn = document.getElementById('close');
const choicesEl = document.getElementById('choices');
const messageEl = document.getElementById('message');

const score1El = document.querySelector('.score1');
const score2El = document.querySelector('.score2');
const drawEl = document.querySelector('.draw');

/* ===== GAME STATE ===== */
let board = Array(9).fill(null);
let currentPlayer = 'X';
let gameOver = false;
let currentMode = null; // 'pvp' | 'easy' | 'hard'

let scores = { X: 0, O: 0, draw: 0 };

/* ===== CONSTANTS ===== */
const WIN_COMBOS = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6]
];

/* ===== MODE BUTTONS ===== */
document.getElementById('choice1').onclick = () => startGame('pvp');
document.getElementById('choice2').onclick = () => startGame('easy');
document.getElementById('choice3').onclick = () => startGame('hard');

function showOverlay() {
  overlay.classList.add('show');
}

function hideOverlay() {
  overlay.classList.remove('show');
}

function openLevelModal() {
  showOverlay();
  if (messageEl) messageEl.style.display = 'none';
  if (choicesEl) choicesEl.style.display = 'block';
}

function closeLevelModal() {
  if (choicesEl) choicesEl.style.display = 'none';
  hideOverlay();
}

function showWinnerModal() {
  showOverlay();
  if (choicesEl) choicesEl.style.display = 'none';
  if (messageEl) messageEl.style.display = 'flex';
}

function hideWinnerModal() {
  if (messageEl) messageEl.style.display = 'none';
  hideOverlay();
}

document.getElementById('choiceButton').onclick = () => {
  openLevelModal();
};

document.getElementById('closeButton').onclick = () => {
  closeLevelModal();
};

/* ===== START GAME ===== */
function startGame(mode) {
  clearListeners();
  resetScores();       // تصفير العدادات عند تغيير المود
  resetBoard();
  currentMode = mode;
  bindCells();
  document.getElementById('choices').style.display = 'none';
}

/* ===== RESET SCORES ===== */
function resetScores() {
  scores.X = scores.O = scores.draw = 0;
  score1El.innerHTML = 0;
  score2El.innerHTML = 0;
  drawEl.innerHTML = 0;
}

/* ===== CLEAR OLD LISTENERS ===== */
function clearListeners() {
  cells.forEach(cell => {
    const newCell = cell.cloneNode(true);
    cell.replaceWith(newCell);
  });
  cells = document.querySelectorAll('.cell');
}

/* ===== BIND CELLS ===== */
function bindCells() {
  cells.forEach((cell, index) => {
    cell.addEventListener('click', () => handleMove(index));
  });
}

/* ===== HANDLE MOVE ===== */
function handleMove(index) {
  if (board[index] || gameOver) return;

  makeMove(index, currentPlayer);

  if (checkWinner(currentPlayer)) {
    endGame(currentPlayer);
    return;
  }

  if (board.every(c => c)) {
    endGame('draw');
    return;
  }

  switchTurn();

  if (currentMode !== 'pvp' && currentPlayer === 'O') {
    setTimeout(aiMove, 120); // أسرع
  }
}

/* ===== MAKE MOVE ===== */
function makeMove(index, player) {
  board[index] = player;
  cells[index].innerHTML =
    player === 'X'
      ? '<i class="fa fa-close"></i>'
      : '<i class="fa-regular fa-circle"></i>';
}

/* ===== SWITCH TURN ===== */
function switchTurn() {
  currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
  currentTurnEl.innerHTML = currentPlayer;
}

/* ===== AI MOVE ===== */
function aiMove() {
  if (gameOver) return;

  let move;
  if (currentMode === 'easy') {
    move = randomMove();
  } else {
    move = getBestMove(); // AI غير قابل للهزيمة
  }

  makeMove(move, 'O');

  if (checkWinner('O')) {
    endGame('O');
    return;
  }

  if (board.every(c => c)) {
    endGame('draw');
    return;
  }

  switchTurn();
}

/* ===== EASY AI ===== */
function randomMove() {
  const empty = board
    .map((v, i) => v === null ? i : null)
    .filter(v => v !== null);
  return empty[Math.floor(Math.random() * empty.length)];
}

/* ===== HARD AI (UNBEATABLE) ===== */
function getBestMove() {
  // فوز مباشر
  for (let i = 0; i < 9; i++) {
    if (!board[i]) {
      board[i] = 'O';
      if (checkWinner('O')) {
        board[i] = null;
        return i;
      }
      board[i] = null;
    }
  }

  // منع فوز اللاعب
  for (let i = 0; i < 9; i++) {
    if (!board[i]) {
      board[i] = 'X';
      if (checkWinner('X')) {
        board[i] = null;
        return i;
      }
      board[i] = null;
    }
  }

  return minimax(board, 0, true, -Infinity, Infinity).index;
}

function minimax(state, depth, isMax, alpha, beta) {
  if (checkWinBoard(state, 'O')) return { score: 10 - depth };
  if (checkWinBoard(state, 'X')) return { score: depth - 10 };

  const avail = state
    .map((v, i) => v === null ? i : null)
    .filter(v => v !== null);

  if (avail.length === 0) return { score: 0 };

  let bestMove = -1;
  const order = [4, 0, 2, 6, 8, 1, 3, 5, 7].filter(i => avail.includes(i));

  if (isMax) {
    let maxEval = -Infinity;
    for (let i of order) {
      state[i] = 'O';

      const score = minimax(state, depth + 1, false, alpha, beta).score;

      state[i] = null;

      if (score > maxEval) {
        maxEval = score;
        bestMove = i;
      }

      alpha = Math.max(alpha, score);
      if (beta <= alpha) break;
    }
    return { score: maxEval, index: bestMove };
  } else {
    let minEval = Infinity;
    for (let i of order) {
      state[i] = 'X';

      const score = minimax(state, depth + 1, true, alpha, beta).score;

      state[i] = null;

      if (score < minEval) {
        minEval = score;
        bestMove = i;
      }

      beta = Math.min(beta, score);
      if (beta <= alpha) break;
    }
    return { score: minEval, index: bestMove };
  }

}

/* ===== CHECK WIN ===== */
function checkWinner(player) {
  return WIN_COMBOS.some(combo =>
    combo.every(i => board[i] === player)
  );
}

function checkWinBoard(state, player) {
  return WIN_COMBOS.some(combo =>
    combo.every(i => state[i] === player)
  );
}

/* ===== END GAME ===== */
function endGame(result) {
  gameOver = true;

  if (result === 'draw') {
    scores.draw++;
    drawEl.innerHTML = scores.draw;
    messageContent.innerHTML = 'It is a <h2>Draw</h2>';
  } else {
    scores[result]++;
    result === 'X'
      ? score1El.innerHTML = scores.X
      : score2El.innerHTML = scores.O;
    messageContent.innerHTML = result + ' is the <h2>winner</h2>';
  }

  showWinnerModal();
}

/* ===== RESET ===== */
resetBtn.onclick = resetBoard;
closeBtn.onclick = resetBoard;

function resetBoard() {
  board.fill(null);
  cells.forEach(c => c.innerHTML = '');
  currentPlayer = 'X';
  gameOver = false;
  currentTurnEl.innerHTML = 'X';
  if (choicesEl) choicesEl.style.display = 'none';
  if (messageEl) messageEl.style.display = 'none';
  hideOverlay();
}
