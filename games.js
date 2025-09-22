// Dark Romance Games System

// Memory Game
class MemoryGame {
    constructor() {
        this.cards = ['🖤', '💀', '🗡️', '🕯️', '🦇', '🌹', '💀', '🖤', '🗡️', '🕯️', '🦇', '🌹'];
        this.flippedCards = [];
        this.matchedPairs = 0;
        this.moves = 0;
        this.gameStarted = false;
        this.board = document.getElementById('memory-board');
    }

    init() {
        this.shuffleCards();
        this.createBoard();
        this.addEventListeners();
    }

    shuffleCards() {
        for (let i = this.cards.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [this.cards[i], this.cards[j]] = [this.cards[j], this.cards[i]];
        }
    }

    createBoard() {
        this.board.innerHTML = '';
        this.cards.forEach((symbol, index) => {
            const card = document.createElement('div');
            card.className = 'memory-card';
            card.dataset.index = index;
            card.dataset.symbol = symbol;

            const cardInner = document.createElement('div');
            cardInner.className = 'memory-card-inner';

            const cardFront = document.createElement('div');
            cardFront.className = 'memory-card-front';
            cardFront.textContent = '?';

            const cardBack = document.createElement('div');
            cardBack.className = 'memory-card-back';
            cardBack.textContent = symbol;

            cardInner.appendChild(cardFront);
            cardInner.appendChild(cardBack);
            card.appendChild(cardInner);
            this.board.appendChild(card);
        });
    }

    addEventListeners() {
        this.board.addEventListener('click', (e) => {
            const card = e.target.closest('.memory-card');
            if (card && !card.classList.contains('flipped') && !card.classList.contains('matched')) {
                this.flipCard(card);
            }
        });
    }

    flipCard(card) {
        if (!this.gameStarted) {
            this.gameStarted = true;
        }

        card.classList.add('flipped');
        this.flippedCards.push(card);

        if (this.flippedCards.length === 2) {
            this.moves++;
            this.checkMatch();
        }
    }

    checkMatch() {
        const [card1, card2] = this.flippedCards;
        const symbol1 = card1.dataset.symbol;
        const symbol2 = card2.dataset.symbol;

        if (symbol1 === symbol2) {
            // Match found
            card1.classList.add('matched');
            card2.classList.add('matched');
            this.matchedPairs++;

            if (this.matchedPairs === this.cards.length / 2) {
                this.gameComplete();
            }
        } else {
            // No match
            setTimeout(() => {
                card1.classList.remove('flipped');
                card2.classList.remove('flipped');
            }, 1000);
        }

        this.flippedCards = [];
    }

    gameComplete() {
        setTimeout(() => {
            alert(`🎉 Congratulations! You completed the Memory Game!\n\n💀 Moves: ${this.moves}\n🖤 You have unlocked the secrets of our dark bond!`);
        }, 500);
    }

    reset() {
        this.flippedCards = [];
        this.matchedPairs = 0;
        this.moves = 0;
        this.gameStarted = false;
        this.shuffleCards();
        this.createBoard();
    }
}

// Gothic Love Quiz
class GothicQuiz {
    constructor() {
        this.questions = [
            {
                question: "What is the color of true love in our dark romance?",
                options: ["Midnight Black", "Blood Red", "Silver Moon", "Golden Light"],
                correct: 1,
                explanation: "Blood Red represents the passion that burns in our shadowed hearts."
            },
            {
                question: "Where do our souls meet in the darkness?",
                options: ["Under the pale moonlight", "In forgotten crypts", "Between heartbeats", "In eternal dreams"],
                correct: 2,
                explanation: "Our love exists in that sacred space between heartbeats, where eternity resides."
            },
            {
                question: "What symbol represents our unbreakable bond?",
                options: ["A raven's wing", "A black rose", "A silver chain", "A gothic heart"],
                correct: 3,
                explanation: "The gothic heart symbolizes the beautiful darkness that binds our souls together."
            },
            {
                question: "When does our love shine brightest?",
                options: ["In daylight", "Under starlight", "In candlelight", "In the witching hour"],
                correct: 3,
                explanation: "The witching hour is when our love's true power reveals itself."
            }
        ];

        this.currentQuestion = 0;
        this.score = 0;
        this.quizContainer = document.getElementById('quiz-questions');
    }

    init() {
        this.showQuestion();
    }

    showQuestion() {
        if (this.currentQuestion >= this.questions.length) {
            this.showResults();
            return;
        }

        const question = this.questions[this.currentQuestion];
        this.quizContainer.innerHTML = `
            <div class="quiz-question">
                <h3>Question ${this.currentQuestion + 1} of ${this.questions.length}</h3>
                <p>${question.question}</p>
                <div class="quiz-options">
                    ${question.options.map((option, index) =>
                        `<button class="quiz-option" data-index="${index}">${option}</button>`
                    ).join('')}
                </div>
            </div>
        `;

        // Add event listeners to options
        document.querySelectorAll('.quiz-option').forEach(button => {
            button.addEventListener('click', (e) => {
                const selectedIndex = parseInt(e.target.dataset.index);
                this.checkAnswer(selectedIndex);
            });
        });
    }

    checkAnswer(selectedIndex) {
        const question = this.questions[this.currentQuestion];
        const isCorrect = selectedIndex === question.correct;

        if (isCorrect) {
            this.score++;
        }

        // Show feedback
        const feedback = document.createElement('div');
        feedback.className = `quiz-feedback ${isCorrect ? 'correct' : 'incorrect'}`;
        feedback.innerHTML = `
            <p>${isCorrect ? '💀 Correct!' : '🖤 Not quite...'}</p>
            <p class="explanation">${question.explanation}</p>
        `;

        this.quizContainer.appendChild(feedback);

        setTimeout(() => {
            this.currentQuestion++;
            this.showQuestion();
        }, 3000);
    }

    showResults() {
        const percentage = (this.score / this.questions.length) * 100;
        let message = '';

        if (percentage === 100) {
            message = "💀 Perfect! You know the depths of our dark love completely!";
        } else if (percentage >= 75) {
            message = "🖤 Excellent! Your knowledge of our gothic romance is impressive!";
        } else if (percentage >= 50) {
            message = "🗡️ Good! You're learning the mysteries of our shadowed hearts!";
        } else {
            message = "🌹 Keep exploring! Our dark romance has many secrets to uncover!";
        }

        this.quizContainer.innerHTML = `
            <div class="quiz-results">
                <h3>Quiz Complete!</h3>
                <p class="final-score">Score: ${this.score}/${this.questions.length}</p>
                <p class="result-message">${message}</p>
                <button class="quiz-restart" onclick="gothicQuiz.reset()">Take Quiz Again</button>
            </div>
        `;
    }

    reset() {
        this.currentQuestion = 0;
        this.score = 0;
        this.showQuestion();
    }
}

// Initialize games when page 3 becomes active
let memoryGame;
let gothicQuiz;

function initGames() {
    // Initialize Memory Game
    memoryGame = new MemoryGame();
    document.getElementById('start-memory').addEventListener('click', () => {
        memoryGame.init();
        document.getElementById('start-memory').style.display = 'none';
    });

    // Initialize Gothic Quiz
    gothicQuiz = new GothicQuiz();
    document.getElementById('start-quiz').addEventListener('click', () => {
        gothicQuiz.init();
        document.getElementById('start-quiz').style.display = 'none';
    });
}

// Make functions global
window.initGames = initGames;
window.MemoryGame = MemoryGame;
window.GothicQuiz = GothicQuiz;
