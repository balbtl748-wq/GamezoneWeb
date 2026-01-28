// إضافة مستمع الحدث للزر "Choice 2" باستخدام id
const choiceButton2 = document.getElementById('choice2');

choiceButton2.addEventListener('click', () => {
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

    let turn = true; // true means player1's turn (user), false means player2's turn (AI)
    let usedCells = [];
    let winner = false;
    let ties = 0;

    let player1 = {
        symbol: ' <i class="fa fa-close"></i>',
        played: [],
        score: 0
    };

    let player2 = {
        symbol: '<i class="fa-regular fa-circle"></i>',
        played: [],
        score: 0
    };

    checkTurn();

    for (let i = 0; i < 9; i++) {
        cells[i].addEventListener('click', () => {
            if (isEmpty(i)) {
                if (turn) {
                    addSymbol(player1, i);
                    turn = false; // بعد ما يلعب اللاعب، يتم تغيير الدور للذكاء الاصطناعي
                    checkWin(player1);
                    checkTurn();
                    if (!winner) {
                        setTimeout(aiMove, 500); // تحرك الذكاء الاصطناعي بعد اللاعب
                    }
                } else {
                    alert('It\'s the AI\'s turn.'); // إظهار الرسالة إذا كان دور الذكاء الاصطناعي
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
            setTimeout(showMessage, 500, player, false);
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
        player2.played = [];
        turn = true;
        winner = false;
        checkTurn();
    }

    resetBtn.addEventListener('click', reset);

    function checkTurn() {
        if (turn) {
            currentTurn.innerHTML = player1.symbol;
        } else {
            currentTurn.innerHTML = player2.symbol;
        }
    }

    function showScore() {
        player1score.innerHTML = player1.score;
        player2score.innerHTML = player2.score;
        draw.innerHTML = ties;
    }

    closeBtn.addEventListener('click', () => {
        overlay.style.display = 'none';
    });

    function showMessage(player, isWinner) {
        overlay.style.display = 'flex';
        if (isWinner) {
            messageContent.innerHTML = player.symbol + ' is the <h2>winner</h2>';
        } else {
            messageContent.innerHTML = 'It is a <h2>Draw</h2>';
        }
        reset();
    }

    function aiMove() {
        // تحقق من أن الذكاء الاصطناعي يمكنه اللعب فقط عندما يكون دوره
        if (!turn) {
            let availableCells = [];
            for (let i = 0; i < 9; i++) {
                if (isEmpty(i)) {
                    availableCells.push(i);
                }
            }

            // AI chooses a random empty cell
            const randomIndex = Math.floor(Math.random() * availableCells.length);
            const aiChoice = availableCells[randomIndex];

            addSymbol(player2, aiChoice);
            checkWin(player2);
            checkTurn();
            turn = true; // بعد تحرك الذكاء الاصطناعي، يعود الدور للمستخدم
        }
    }
});
