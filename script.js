const questions = [
  {
    question: "What does HTML stand for?",
    options: [
      "Hyper Trainer Marking Language",
      "Hyper Text Markup Language",
      "Hyper Text Marketing Language",
      "Hyper Tool Multi Language"
    ],
    answer: "Hyper Text Markup Language"
  },
  {
    question: "What does CSS stand for?",
    options: [
      "Creative Style Sheet",
      "Cascading Style Sheet",
      "Computer Style Sheet",
      "Colorful Style Sheet"
    ],
    answer: "Cascading Style Sheet"
  },
  {
    question: "Which language runs in a web browser?",
    options: ["Python", "C++", "Java", "JavaScript"],
    answer: "JavaScript"
  },
  {
    question: "Which tag is used to create a hyperlink in HTML?",
    options: ["<link>", "<a>", "<href>", "<url>"],
    answer: "<a>"
  },
  {
    question: "Which of the following is a JavaScript framework?",
    options: ["Laravel", "React", "Django", "Flask"],
    answer: "React"
  }
];

let currentQuestion = 0;
let score = 0;
let timeLeft = 30;
let timer;

const questionElement = document.getElementById("question");
const optionsElement = document.getElementById("options");
const nextButton = document.getElementById("next-btn");
const resultContainer = document.getElementById("result-container");
const scoreElement = document.getElementById("score");
const timeDisplay = document.getElementById("time");

function startQuiz() {
  showQuestion();
  startTimer();
}

function showQuestion() {
  resetState();
  let current = questions[currentQuestion];
  questionElement.innerText = current.question;

  current.options.forEach(option => {
    const button = document.createElement("button");
    button.innerText = option;
    button.classList.add("option-btn");
    button.addEventListener("click", () => selectAnswer(button, current.answer));
    optionsElement.appendChild(button);
  });
}

function resetState() {
  nextButton.classList.add("hidden");
  optionsElement.innerHTML = "";
}

function selectAnswer(selectedButton, correctAnswer) {
  const buttons = document.querySelectorAll(".option-btn");

  buttons.forEach(button => {
    button.disabled = true;
    if (button.innerText === correctAnswer) {
      button.classList.add("correct");
    } else {
      button.classList.add("wrong");
    }
  });

  if (selectedButton.innerText === correctAnswer) {
    score++;
  }

  clearInterval(timer);
  nextButton.classList.remove("hidden");
}

nextButton.addEventListener("click", () => {
  currentQuestion++;
  if (currentQuestion < questions.length) {
    timeLeft = 30;
    showQuestion();
    startTimer();
  } else {
    showResult();
  }
});

function showResult() {
  document.getElementById("question-container").classList.add("hidden");
  resultContainer.classList.remove("hidden");
  scoreElement.innerText = `${score} / ${questions.length}`;
}

function startTimer() {
  timeDisplay.innerText = timeLeft;
  timer = setInterval(() => {
    timeLeft--;
    timeDisplay.innerText = timeLeft;
    if (timeLeft === 0) {
      clearInterval(timer);
      nextButton.classList.remove("hidden");
      disableOptions();
    }
  }, 1000);
}

function disableOptions() {
  const buttons = document.querySelectorAll(".option-btn");
  buttons.forEach(btn => btn.disabled = true);
}

// Start on load
startQuiz();

