// Sample quiz questions
const questions = [
    {
        question: "What is the capital of Ethiopia?",
        answers: ["Harar", "Makalle", "Addis Ababa", "BahrDar"],
        correctAnswer: "Addis Ababa"
    },
    {
        question: "Which planet is known as the Red Planet?",
        answers: ["Earth", "Mars", "Jupiter", "Saturn"],
        correctAnswer: "Mars"
    },
    {
        question: "Which Country has largest population?",
        answers: ["China", "India", "America", "Russia"],
        correctAnswer: "India"
    },
];

// Variables to keep track of quiz state
let currentQuestionIndex = 0;
let score = 0;

// DOM elements
const questionElement = document.getElementById('question');
const answerListElement = document.getElementById('answer-list');
const nextButton = document.getElementById('next-button');
const resultContainer = document.getElementById('result-container');
const scoreElement = document.getElementById('score');
const restartButton = document.getElementById('restart-button');

// Start the quiz
function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    nextButton.classList.remove('hidden');
    resultContainer.classList.add('hidden');
    showQuestion(questions[currentQuestionIndex]);
}

// Show question and answers
function showQuestion(question) {
    questionElement.textContent = question.question;
    answerListElement.innerHTML = '';

    question.answers.forEach(answer => {
        const li = document.createElement('li');
        li.textContent = answer;
        li.addEventListener('click', () => selectAnswer(answer));
        answerListElement.appendChild(li);
    });
}

// Handle answer selection
function selectAnswer(selectedAnswer) {
    const currentQuestion = questions[currentQuestionIndex];
    
    if (selectedAnswer === currentQuestion.correctAnswer) {
        score++;
        alert("Correct!");
    } else {
        alert("Wrong! The correct answer was " + currentQuestion.correctAnswer);
    }
    
    currentQuestionIndex++;

    if (currentQuestionIndex < questions.length) {
        showQuestion(questions[currentQuestionIndex]);
    } else {
        showResult();
    }
}

// Show the result of the quiz
function showResult() {
    nextButton.classList.add('hidden');
    resultContainer.classList.remove('hidden');
    scoreElement.textContent = score + "/" + questions.length;
}

// Restart the quiz
restartButton.addEventListener('click', startQuiz);

// Initialize the quiz when the page loads
startQuiz();
