const questionElement = document.getElementById("question");
const answersElement = document.getElementById("answers");
const nextButton = document.getElementById("nextBtn");
const scoreElement = document.getElementById("score");
const progressBar = document.getElementById("progressBar");
const totalQuestions = document.getElementById("totalQuestions");

totalQuestions.innerText = quizQuestions.length;

let currentQuestion = 0;
let score = 0;
let selectedAnswer = null;
let quizStarted = false;

// Load Question
function loadQuestion() {

    selectedAnswer = null;

    const q = quizQuestions[currentQuestion];

    questionElement.innerHTML =
        `Question ${currentQuestion + 1} of ${quizQuestions.length}<br><br>${q.question}`;

    answersElement.innerHTML = "";

    q.options.forEach((option, index) => {

        const button = document.createElement("button");

        button.className = "answer-btn";

        button.innerText = option;

        button.addEventListener("click", () => {

            document.querySelectorAll(".answer-btn").forEach(btn => {

                btn.style.background = "#161b2d";
                btn.style.border = "2px solid transparent";

            });

            button.style.background = "#0f2745";
            button.style.border = "2px solid #00e5ff";

            selectedAnswer = index;

        });

        answersElement.appendChild(button);

    });

    progressBar.style.width =
        ((currentQuestion + 1) / quizQuestions.length) * 100 + "%";

    nextButton.innerText =
        currentQuestion === quizQuestions.length - 1
            ? "Finish Quiz"
            : "Next Question";

}

// Result
function showResult() {

    questionElement.innerHTML = `
        <h1>🎉 Quiz Completed</h1>
        <h2>Your Score</h2>
        <h1>${score}/${quizQuestions.length}</h1>
    `;

    answersElement.innerHTML = "";

    progressBar.style.width = "100%";

    nextButton.innerText = "Play Again";

    quizStarted = false;

}

// Button Click
nextButton.addEventListener("click", () => {

    // Start
    if (!quizStarted) {

        quizStarted = true;

        currentQuestion = 0;
        score = 0;

        scoreElement.innerText = score;

        loadQuestion();

        return;

    }

    // Play Again
    if (nextButton.innerText === "Play Again") {

        currentQuestion = 0;
        score = 0;

        scoreElement.innerText = score;

        quizStarted = true;

        loadQuestion();

        return;

    }

    if (selectedAnswer === null) {

        alert("Please select an answer!");

        return;

    }

    if (selectedAnswer === quizQuestions[currentQuestion].answer) {

        score++;

    }

    scoreElement.innerText = score;

    currentQuestion++;

    if (currentQuestion < quizQuestions.length) {

        loadQuestion();

    } else {

        showResult();

    }

});