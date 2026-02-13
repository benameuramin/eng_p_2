// Game State
let currentQuestionIndex = 0;
let score = 0;
const POINTS_PER_QUESTION = 10;
const WINNING_SCORE = 100;

// Questions Database - Travel & Countries Knowledge
const questions = [
    {
        question: "What is the capital city of Australia?",
        answers: ["Sydney", "Melbourne", "Canberra", "Brisbane"],
        correct: 2
    },
    {
        question: "Which country is home to the ancient city of Petra?",
        answers: ["Egypt", "Jordan", "Greece", "Turkey"],
        correct: 1
    },
    {
        question: "What is the longest river in the world?",
        answers: ["Amazon River", "Nile River", "Yangtze River", "Mississippi River"],
        correct: 1
    },
    {
        question: "In which country would you find the Taj Mahal?",
        answers: ["Pakistan", "Bangladesh", "India", "Nepal"],
        correct: 2
    },
    {
        question: "What is the smallest country in the world by area?",
        answers: ["Monaco", "Vatican City", "San Marino", "Liechtenstein"],
        correct: 1
    },
    {
        question: "Which city is known as the 'City of Love'?",
        answers: ["Venice", "Paris", "Rome", "Vienna"],
        correct: 1
    },
    {
        question: "What is the official language of Brazil?",
        answers: ["Spanish", "Portuguese", "English", "French"],
        correct: 1
    },
    {
        question: "Which country has the most natural lakes?",
        answers: ["United States", "Russia", "Canada", "Finland"],
        correct: 2
    },
    {
        question: "What is the currency used in Japan?",
        answers: ["Yuan", "Won", "Yen", "Ringgit"],
        correct: 2
    },
    {
        question: "Which African country is known as the 'Rainbow Nation'?",
        answers: ["Kenya", "Nigeria", "South Africa", "Ethiopia"],
        correct: 2
    }
];

// DOM Elements
const welcomeScreen = document.getElementById('welcome-screen');
const gameScreen = document.getElementById('game-screen');
const winnerScreen = document.getElementById('winner-screen');
const gameoverScreen = document.getElementById('gameover-screen');

// Buttons
const startBtn = document.getElementById('start-btn'); // Only in index.html, but now it's a link <a>
const playAgainWinnerBtn = document.getElementById('play-again-winner');
const playAgainGameoverBtn = document.getElementById('play-again-gameover');

// Game UI
const scoreDisplay = document.getElementById('score');
const currentQuestionDisplay = document.getElementById('current-question');
const progressBar = document.getElementById('progress-bar');
const questionText = document.getElementById('question-text');
const answersContainer = document.getElementById('answers-container');
const reachedScoreDisplay = document.getElementById('reached-score');

// Initialization
document.addEventListener('DOMContentLoaded', () => {
    // If we are on the game page (gameScreen exists)
    if (gameScreen) {
        initGame();

        // Event Listeners for Game Page
        if (playAgainWinnerBtn) playAgainWinnerBtn.addEventListener('click', resetGame);
        if (playAgainGameoverBtn) playAgainGameoverBtn.addEventListener('click', resetGame);

        // Keyboard navigation for game
        document.addEventListener('keydown', (e) => {
            if (gameScreen.classList.contains('active')) {
                const answerButtons = document.querySelectorAll('.answer-btn');
                if (e.key >= '1' && e.key <= '4') {
                    const index = parseInt(e.key) - 1;
                    if (answerButtons[index] && !answerButtons[index].disabled) {
                        answerButtons[index].click();
                    }
                }
            }
        });
    }
});

// Functions
function initGame() {
    // Initialize game state
    currentQuestionIndex = 0;
    score = 0;
    showScreen('game');
    updateScore();
    updateProgress();
    updateMarkers();
    loadQuestion();
}

function startGame() {
    // Legacy function, might not be needed if navigation is via HTML link
    // But kept if referenced
    if (gameScreen) initGame();
}

function resetGame() {
    // Reset to first question
    currentQuestionIndex = 0;
    score = 0;
    showScreen('game');
    updateScore();
    updateProgress();
    updateMarkers();
    loadQuestion();
}

function showScreen(screenName) {
    // Only manage game screens
    if (gameScreen) gameScreen.classList.remove('active');
    if (winnerScreen) winnerScreen.classList.remove('active');
    if (gameoverScreen) gameoverScreen.classList.remove('active');

    switch (screenName) {
        case 'game':
            if (gameScreen) gameScreen.classList.add('active');
            break;
        case 'winner':
            if (winnerScreen) winnerScreen.classList.add('active');
            break;
        case 'gameover':
            if (gameoverScreen) gameoverScreen.classList.add('active');
            break;
    }
}

function loadQuestion() {
    const question = questions[currentQuestionIndex];
    if (!questionText || !currentQuestionDisplay) return;

    questionText.textContent = question.question;
    currentQuestionDisplay.textContent = currentQuestionIndex + 1;

    // Clear previous answers
    answersContainer.innerHTML = '';

    // Create answer buttons
    question.answers.forEach((answer, index) => {
        const button = document.createElement('button');
        button.classList.add('answer-btn');
        button.textContent = answer;
        button.addEventListener('click', () => checkAnswer(index));
        answersContainer.appendChild(button);
    });
}

function checkAnswer(selectedIndex) {
    const question = questions[currentQuestionIndex];
    const answerButtons = document.querySelectorAll('.answer-btn');

    // Disable all buttons
    answerButtons.forEach(btn => btn.disabled = true);

    if (selectedIndex === question.correct) {
        // Correct answer
        answerButtons[selectedIndex].classList.add('correct');
        score += POINTS_PER_QUESTION;
        updateScore();
        updateMarkers();

        setTimeout(() => {
            if (score >= WINNING_SCORE) {
                // Player wins!
                showScreen('winner');
            } else {
                // Move to next question
                currentQuestionIndex++;
                updateProgress();
                loadQuestion();
            }
        }, 1500);
    } else {
        // Wrong answer
        answerButtons[selectedIndex].classList.add('wrong');
        answerButtons[question.correct].classList.add('correct');

        setTimeout(() => {
            // Show game over screen with current score
            if (reachedScoreDisplay) reachedScoreDisplay.textContent = score;
            showScreen('gameover');

            // Reset to first question and zero score
            currentQuestionIndex = 0;
            score = 0;
        }, 2000);
    }
}

function updateScore() {
    if (scoreDisplay) scoreDisplay.textContent = score;
}

function updateProgress() {
    // Progress bar shows score progress (0-100)
    if (progressBar) {
        const progress = (score / WINNING_SCORE) * 100;
        progressBar.style.height = progress + '%';
    }
}

function updateMarkers() {
    const markers = document.querySelectorAll('.marker');
    markers.forEach((marker, index) => {
        const questionNum = parseInt(marker.getAttribute('data-question'));
        const completedQuestions = score / POINTS_PER_QUESTION;

        if (questionNum <= completedQuestions) {
            marker.classList.add('active');
        } else {
            marker.classList.remove('active');
        }
    });
}
