


const cells = document.querySelectorAll('.cell');
const resetBtn = document.querySelector('.reset');
const currentTurn = document.querySelector('.current-turn');
const player1score = document.querySelector('.score1');
const player2score = document.querySelector('.score2');
const draw = document.querySelector('.draw');
const messageContent = document.querySelector('.content');
const overlay = document.getElementById('overlay');
const closeBtn = document.getElementById('close');

const winCombos = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];

let turn = true; // true for player1, false for AI
let usedCells = [];
let winner = false;
let ties = 0;

let player1 = {
    symbol: ' <i class="fa fa-close"></i>',
    played: [],
    score: 0
};

let ai = {
    symbol: '<i class="fa-regular fa-circle"></i>',
    played: [],
    score: 0
};

checkTurn();

for (let i = 0; i < 9; i++) {
    cells[i].addEventListener('click', () => {
        if (isEmpty(i) && turn) {
            addSymbol(player1, i);
            checkWin(player1);
            turn = false;
            checkTurn();
            if (!winner) {
                aiMove();
            }
        } else {
            alert('Choose an empty cell');
        }
    });
}

function addSymbol(player, i) {
    cells[i].innerHTML = player.symbol;
    player.played.push(i);
    usedCells.push(i);
}

function checkWin(player) {
    if (!winner) {
        winCombos.some(combo => {
            if (combo.every(index => player.played.includes(index))) {
                winner = true;
                player.score++;
                showScore();
                setTimeout(showMessage, 500, player, winner);
                return true;
            }
        });
    }

    if (!winner && usedCells.length === 9) {
        ties++;
        showScore();
        setTimeout(showMessage, 500, null, false);
    }
}

function isEmpty(i) {
    return !usedCells.includes(i);
}

function reset() {
    cells.forEach(cell => {
        cell.innerHTML = '';
    });

    usedCells = [];
    player1.played = [];
    ai.played = [];
    turn = true;
    winner = false;
    checkTurn();
}

resetBtn.addEventListener('click', reset);

function checkTurn() {
    currentTurn.innerHTML = turn ? player1.symbol : ai.symbol;
}

function showScore() {
    player1score.innerHTML = player1.score;
    player2score.innerHTML = ai.score;
    draw.innerHTML = ties;
}

closeBtn.addEventListener('click', () => {
    overlay.style.display = 'none';
});

function showMessage(player, isWinner) {
    overlay.style.display = 'flex';
    messageContent.innerHTML = isWinner ? player.symbol + ' is the <h2>winner</h2>' : 'It is a <h2>Draw</h2>';
    reset();
}

// Minimax algorithm for AI move
function aiMove() {
    const bestMove = minimax(ai, player1, usedCells, true).index;
    addSymbol(ai, bestMove);
    checkWin(ai);
    turn = true;
    checkTurn();
}

// Minimax algorithm implementation
function minimax(aiPlayer, humanPlayer, availableCells, isMaximizing) {
    const scores = {
        [ai.symbol]: 1,
        [player1.symbol]: -1,
        'draw': 0
    };

    let bestScore = isMaximizing ? -Infinity : Infinity;
    let bestMove = -1;

    if (checkWinner(aiPlayer.played)) {
        return { score: scores[ai.symbol] };
    }
    if (checkWinner(humanPlayer.played)) {
        return { score: scores[player1.symbol] };
    }
    if (availableCells.length === 9) {
        return { score: 0 }; // Draw
    }

    for (let i = 0; i < 9; i++) {
        if (isEmpty(i)) {
            usedCells.push(i);
            (isMaximizing ? aiPlayer.played : humanPlayer.played).push(i);

            let score = minimax(aiPlayer, humanPlayer, usedCells, !isMaximizing).score;

            usedCells.pop();
            (isMaximizing ? aiPlayer.played : humanPlayer.played).pop();

            if (isMaximizing) {
                if (score > bestScore) {
                    bestScore = score;
                    bestMove = i;
                }
            } else {
                if (score < bestScore) {
                    bestScore = score;
                    bestMove = i;
                }
            }
        }
    }

    return { score: bestScore, index: bestMove };
}

function checkWinner(played) {
    return winCombos.some(combo => combo.every(index => played.includes(index)));
}

// Trigger for the 'Choice 3' button
const choice3Button = document.getElementById('choice3');

choice3Button.addEventListener('click', () => {
    // Reset the game when 'Choice 3' is clicked
    reset();

    // Optionally, you can add more logic here specific to Choice 3, such as starting the game with a certain setting.
});
