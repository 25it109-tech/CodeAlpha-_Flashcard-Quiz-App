const startBtn = document.getElementById("startBtn");
const categorySelect = document.getElementById("categorySelect");
const quizArea = document.getElementById("quizArea");
const questionBox = document.getElementById("questionBox");
const optionsList = document.getElementById("optionsList");
const progressText = document.getElementById("progressText");
const scoreText = document.getElementById("scoreText");
const timer = document.getElementById("timer");
const nextBtn = document.getElementById("nextBtn");
const resultArea = document.getElementById("resultArea");
const finalScore = document.getElementById("finalScore");
const restartBtn = document.getElementById("restartBtn");

let questions = [];
let currentIndex = 0;
let score = 0;
let countdown;
let timeLeft = 10;
let selected = false;

const questionData = {
  math: [
    {
      question: "What is 5 + 3?",
      options: ["6", "7", "8", "9"],
      answer: 2
    },
    {
      question: "What is 12 ÷ 4?",
      options: ["2", "3", "4", "6"],
      answer: 1
    }
  ],
  science: [
    {
      question: "What planet is known as the Red Planet?",
      options: ["Earth", "Mars", "Jupiter", "Venus"],
      answer: 1
    },
    {
      question: "What gas do plants absorb?",
      options: ["Oxygen", "Carbon Dioxide", "Nitrogen", "Hydrogen"],
      answer: 1
    }
  ],
  history: [
    {
      question: "Who was the first President of the USA?",
      options: ["Abraham Lincoln", "George Washington", "John Adams", "Thomas Jefferson"],
      answer: 1
    },
    {
      question: "In which year did World War II end?",
      options: ["1942", "1945", "1948", "1950"],
      answer: 1
    }
  ]
};

function startQuiz() {
  const category = categorySelect.value;
  questions = questionData[category];
  currentIndex = 0;
  score = 0;
  quizArea.classList.remove("hidden");
  resultArea.classList.add("hidden");
  showQuestion();
}

function showQuestion() {
  selected = false;
  clearInterval(countdown);
  timeLeft = 10;
  timer.textContent = timeLeft;
  countdown = setInterval(() => {
    timeLeft--;
    timer.textContent = timeLeft;
    if (timeLeft === 0) {
      clearInterval(countdown);
      nextBtn.click();
    }
  }, 1000);

  const q = questions[currentIndex];
  questionBox.textContent = q.question;
  optionsList.innerHTML = "";
  q.options.forEach((opt, i) => {
    const li = document.createElement("li");
    li.textContent = opt;
    li.onclick = () => selectOption(i, li);
    optionsList.appendChild(li);
  });

  progressText.textContent = `Question ${currentIndex + 1} of ${questions.length}`;
  scoreText.textContent = `Score: ${score}`;
}

function selectOption(index, element) {
  if (selected) return;
  selected = true;
  const correct = questions[currentIndex].answer;
  if (index === correct) {
    element.style.backgroundColor = "#90ee90";
    score++;
  } else {
    element.style.backgroundColor = "#ffcccb";
    optionsList.children[correct].style.backgroundColor = "#90ee90";
  }
  clearInterval(countdown);
}

nextBtn.onclick = () => {
  if (currentIndex < questions.length - 1) {
    currentIndex++;
    showQuestion();
  } else {
    quizArea.classList.add("hidden");
    resultArea.classList.remove("hidden");
    finalScore.textContent = `Your final score is ${score} out of ${questions.length}`;
  }
};

startBtn.onclick = startQuiz;
restartBtn.onclick = startQuiz;