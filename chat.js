// const cells = document.querySelectorAll('.cell');
// const choice1Button = document.getElementById('choice1');
// const choice2Button = document.getElementById('choice2');
// const choice3Button = document.getElementById('choice3');
// let currentPlayer = 'X';
// let board = Array(9).fill(null);
// let gameMode = null; // 1 for PvP, 2 for Easy AI, 3 for Hard AI

// // Reset the board
// function resetBoard() {
//     board.fill(null);
//     cells.forEach(cell => {
//         cell.textContent = '';
//         cell.classList.remove('won');
//     });
//     currentPlayer = 'X';
// }

// // Check for a winner
// function checkWinner() {
//     const winningCombinations = [
//         [0, 1, 2],
//         [3, 4, 5],
//         [6, 7, 8],
//         [0, 3, 6],
//         [1, 4, 7],
//         [2, 5, 8],
//         [0, 4, 8],
//         [2, 4, 6]
//     ];

//     for (const combo of winningCombinations) {
//         const [a, b, c] = combo;
//         if (board[a] && board[a] === board[b] && board[a] === board[c]) {
//             combo.forEach(index => cells[index].classList.add('won'));
//             return board[a];
//         }
//     }

//     return board.every(cell => cell) ? 'Tie' : null;
// }

// // Player vs Player mode
// function playerVsPlayer(index) {
//     if (!board[index]) {
//         board[index] = currentPlayer;
//         cells[index].textContent = currentPlayer;
//         const winner = checkWinner();
//         if (winner) {
//             alert(winner === 'Tie' ? "It's a Tie!" : `${winner} Wins!`);
//             resetBoard();
//         } else {
//             currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
//         }
//     }
// }

// // Player vs Easy AI mode
// function playerVsEasyAI(index) {
//     if (!board[index]) {
//         board[index] = currentPlayer;
//         cells[index].textContent = currentPlayer;

//         const winner = checkWinner();
//         if (winner) {
//             alert(winner === 'Tie' ? "It's a Tie!" : `${winner} Wins!`);
//             resetBoard();
//             return;
//         }

//         // Easy AI makes a random move
//         currentPlayer = 'O';
//         const emptyCells = board.map((cell, i) => (cell === null ? i : null)).filter(i => i !== null);
//         if (emptyCells.length) {
//             const randomMove = emptyCells[Math.floor(Math.random() * emptyCells.length)];
//             board[randomMove] = currentPlayer;
//             cells[randomMove].textContent = currentPlayer;

//             const aiWinner = checkWinner();
//             if (aiWinner) {
//                 alert(aiWinner === 'Tie' ? "It's a Tie!" : `${aiWinner} Wins!`);
//                 resetBoard();
//                 return;
//             }
//         }

//         currentPlayer = 'X';
//     }
// }

// // Player vs Hard AI mode
// function playerVsHardAI(index) {
//     if (!board[index]) {
//         board[index] = currentPlayer;
//         cells[index].textContent = currentPlayer;

//         const winner = checkWinner();
//         if (winner) {
//             alert(winner === 'Tie' ? "It's a Tie!" : `${winner} Wins!`);
//             resetBoard();
//             return;
//         }

//         // Hard AI uses the minimax algorithm to find the best move
//         currentPlayer = 'O';
//         const bestMove = findBestMove();
//         if (bestMove !== null) {
//             board[bestMove] = currentPlayer;
//             cells[bestMove].textContent = currentPlayer;

//             const aiWinner = checkWinner();
//             if (aiWinner) {
//                 alert(aiWinner === 'Tie' ? "It's a Tie!" : `${aiWinner} Wins!`);
//                 resetBoard();
//                 return;
//             }
//         }

//         currentPlayer = 'X';
//     }
// }

// // Minimax algorithm to determine the best move for Hard AI
// function minimax(board, depth, isMaximizing) {
//     const winner = checkWinner();
//     if (winner === 'X') return -10 + depth; // Player X loses, negative score
//     if (winner === 'O') return 10 - depth;  // AI O wins, positive score
//     if (!board.includes(null)) return 0;    // Draw, no winner

//     if (isMaximizing) {
//         let bestScore = -Infinity;
//         for (let i = 0; i < board.length; i++) {
//             if (!board[i]) {
//                 board[i] = 'O'; // AI plays as 'O'
//                 let score = minimax(board, depth + 1, false);
//                 board[i] = null; // undo move
//                 bestScore = Math.max(score, bestScore);
//             }
//         }
//         return bestScore;
//     } else {
//         let bestScore = Infinity;
//         for (let i = 0; i < board.length; i++) {
//             if (!board[i]) {
//                 board[i] = 'X'; // Player plays as 'X'
//                 let score = minimax(board, depth + 1, true);
//                 board[i] = null; // undo move
//                 bestScore = Math.min(score, bestScore);
//             }
//         }
//         return bestScore;
//     }
// }

// // Find the best move for Hard AI
// function findBestMove() {
//     let bestScore = -Infinity;
//     let move = null;

//     for (let i = 0; i < board.length; i++) {
//         if (!board[i]) {
//             board[i] = 'O'; // AI plays as 'O'
//             let score = minimax(board, 0, false);
//             board[i] = null; // undo move
//             if (score > bestScore) {
//                 bestScore = score;
//                 move = i;
//             }
//         }
//     }
//     return move;
// }

// // Cell click handler
// cells.forEach((cell, index) => {
//     cell.addEventListener('click', () => {
//         if (gameMode === 1) {
//             playerVsPlayer(index);
//         } else if (gameMode === 2) {
//             playerVsEasyAI(index);
//         } else if (gameMode === 3) {
//             playerVsHardAI(index);
//         }
//     });
// });

// // Set game mode
// choice1Button.addEventListener('click', () => {
//     resetBoard();
//     gameMode = 1;
//     alert('Player vs Player Mode Selected!');
// });

// choice2Button.addEventListener('click', () => {
//     resetBoard();
//     gameMode = 2;
//     alert('Player vs Easy AI Mode Selected!');
// });

// choice3Button.addEventListener('click', () => {
//     resetBoard();
//     gameMode = 3;
//     alert('Player vs Hard AI Mode Selected!');
// });

















const cells = document.querySelectorAll('.cell');
const choice1Button = document.getElementById('choice1');
const choice2Button = document.getElementById('choice2');
const choice3Button = document.getElementById('choice3');
const overlay = document.getElementById('overlay'); // العنصر الذي سيعرض الرسائل
const messageContent = document.querySelector('.content'); // العنصر لعرض محتوى الرسالة
let currentPlayer = 'X';
let board = Array(9).fill(null);
let gameMode = null; // 1 for PvP, 2 for Easy AI, 3 for Hard AI

// Reset the board
function resetBoard() {
    board.fill(null);
    cells.forEach(cell => {
        cell.textContent = '';
        cell.classList.remove('won');
    });
    currentPlayer = 'X';
}

// Check for a winner
function checkWinner() {
    const winningCombinations = [
        [0, 1, 2],
        [3, 4, 5],
        [6, 7, 8],
        [0, 3, 6],
        [1, 4, 7],
        [2, 5, 8],
        [0, 4, 8],
        [2, 4, 6]
    ];

    for (const combo of winningCombinations) {
        const [a, b, c] = combo;
        if (board[a] && board[a] === board[b] && board[a] === board[c]) {
            combo.forEach(index => cells[index].classList.add('won'));
            showMessage(board[a] === 'X' ? 'Player X' : 'Player O', true);
            return board[a];
        }
    }

    if (board.every(cell => cell)) {
        showMessage(null, false); // Tie
        return 'Tie';
    }

    return null;
}

// Show the message
function showMessage(winner, isWinner) {
    overlay.style.display = 'flex';
    if (isWinner) {
        messageContent.innerHTML = winner + ' is the <h2>winner</h2>';
    } else {
        messageContent.innerHTML = 'It is a <h2>Draw</h2>';
    }
    resetBoard();
}

// Player vs Player mode
function playerVsPlayer(index) {
    if (!board[index]) {
        board[index] = currentPlayer;
        cells[index].textContent = currentPlayer;
        const winner = checkWinner();
        if (winner) {
            return; // Winner has been handled in checkWinner
        }
        currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
    }
}

// Player vs Easy AI mode
function playerVsEasyAI(index) {
    if (!board[index]) {
        board[index] = currentPlayer;
        cells[index].textContent = currentPlayer;

        const winner = checkWinner();
        if (winner) {
            return;
        }

        currentPlayer = 'O';
        const emptyCells = board.map((cell, i) => (cell === null ? i : null)).filter(i => i !== null);
        if (emptyCells.length) {
            const randomMove = emptyCells[Math.floor(Math.random() * emptyCells.length)];
            board[randomMove] = currentPlayer;
            cells[randomMove].textContent = currentPlayer;

            const aiWinner = checkWinner();
            if (aiWinner) {
                return;
            }
        }

        currentPlayer = 'X';
    }
}

// Player vs Hard AI mode
function playerVsHardAI(index) {
    if (!board[index]) {
        board[index] = currentPlayer;
        cells[index].textContent = currentPlayer;

        const winner = checkWinner();
        if (winner) {
            return;
        }

        currentPlayer = 'O';
        const bestMove = findBestMove();
        if (bestMove !== null) {
            board[bestMove] = currentPlayer;
            cells[bestMove].textContent = currentPlayer;

            const aiWinner = checkWinner();
            if (aiWinner) {
                return;
            }
        }

        currentPlayer = 'X';
    }
}

// Minimax algorithm to determine the best move for Hard AI
function minimax(board, depth, isMaximizing) {
    const winner = checkWinner();
    if (winner === 'X') return -10 + depth; // Player X loses, negative score
    if (winner === 'O') return 10 - depth;  // AI O wins, positive score
    if (!board.includes(null)) return 0;    // Draw, no winner

    if (isMaximizing) {
        let bestScore = -Infinity;
        for (let i = 0; i < board.length; i++) {
            if (!board[i]) {
                board[i] = 'O'; // AI plays as 'O'
                let score = minimax(board, depth + 1, false);
                board[i] = null; // undo move
                bestScore = Math.max(score, bestScore);
            }
        }
        return bestScore;
    } else {
        let bestScore = Infinity;
        for (let i = 0; i < board.length; i++) {
            if (!board[i]) {
                board[i] = 'X'; // Player plays as 'X'
                let score = minimax(board, depth + 1, true);
                board[i] = null; // undo move
                bestScore = Math.min(score, bestScore);
            }
        }
        return bestScore;
    }
}

// Find the best move for Hard AI
function findBestMove() {
    let bestScore = -Infinity;
    let move = null;

    for (let i = 0; i < board.length; i++) {
        if (!board[i]) {
            board[i] = 'O'; // AI plays as 'O'
            let score = minimax(board, 0, false);
            board[i] = null; // undo move
            if (score > bestScore) {
                bestScore = score;
                move = i;
            }
        }
    }
    return move;
}

// Cell click handler
cells.forEach((cell, index) => {
    cell.addEventListener('click', () => {
        if (gameMode === 1) {
            playerVsPlayer(index);
        } else if (gameMode === 2) {
            playerVsEasyAI(index);
        } else if (gameMode === 3) {
            playerVsHardAI(index);
        }
    });
});

// Set game mode
choice1Button.addEventListener('click', () => {
    resetBoard();
    gameMode = 1;
    alert('Player vs Player Mode Selected!');
});

choice2Button.addEventListener('click', () => {
    resetBoard();
    gameMode = 2;
    alert('Player vs Easy AI Mode Selected!');
});

choice3Button.addEventListener('click', () => {
    resetBoard();
    gameMode = 3;
    alert('Player vs Hard AI Mode Selected!');
});



