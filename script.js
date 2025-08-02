// DOM Elements
const startBtn = document.getElementById('start-btn');
const nextBtn = document.getElementById('next-btn');
const questionElement = document.getElementById('question');
const answerButtons = document.getElementById('answer-buttons');
const questionContainer = document.getElementById('question-container');
const timeDisplay = document.getElementById('time');
const scoreDisplay = document.getElementById('score');
const saveBtn = document.getElementById('save-btn');
const highScoresList = document.getElementById('score-list');

// Quiz Variables
let currentQuestionIndex = 0;
let score = 0;
let timeLeft = 120;
let timer;

const questions = [
  {
    question: "What does 'DOM' stand for in JavaScript?",
    answers: [
      { text: "Document Object Model", correct: true },
      { text: "Data Object Management", correct: false },
      { text: "Digital Output Mode", correct: false },
      { text: "Dynamic Object Method", correct: false }
    ]
  },
  {
    question: "Which method creates a new array by transforming every element?",
    answers: [
      { text: "forEach()", correct: false },
      { text: "map()", correct: true },
      { text: "filter()", correct: false },
      { text: "reduce()", correct: false }
    ]
  },
  {
    question: "What will 'typeof null' return in JavaScript?",
    answers: [
      { text: "'null'", correct: false },
      { text: "'undefined'", correct: false },
      { text: "'object'", correct: true },
      { text: "'number'", correct: false }
    ]
  },
  {
    question: "What is the purpose of the 'use strict' directive?",
    answers: [
      { text: "Makes JavaScript run faster", correct: false },
      { text: "Enforces stricter parsing and error handling", correct: true },
      { text: "Enables experimental features", correct: false },
      { text: "Automatically fixes syntax errors", correct: false }
    ]
  },
  {
    question: "Which of these is NOT a JavaScript framework?",
    answers: [
      { text: "React", correct: false },
      { text: "Angular", correct: false },
      { text: "Vue", correct: false },
      { text: "Flask", correct: true }
    ]
  },
  {
    question: "What does the '=== operator' check that '==' doesn't?",
    answers: [
      { text: "Value only", correct: false },
      { text: "Type only", correct: false },
      { text: "Both value and type", correct: true },
      { text: "Neither value nor type", correct: false }
    ]
  },
  {
    question: "What is a closure in JavaScript?",
    answers: [
      { text: "A function that closes the browser window", correct: false },
      { text: "A function with access to its outer function's scope", correct: true },
      { text: "A way to end a program", correct: false },
      { text: "A type of loop", correct: false }
    ]
  },
  {
    question: "Which method adds one or more elements to the end of an array?",
    answers: [
      { text: "push()", correct: true },
      { text: "pop()", correct: false },
      { text: "shift()", correct: false },
      { text: "unshift()", correct: false }
    ]
  },
  {
    question: "What does 'JSON' stand for?",
    answers: [
      { text: "JavaScript Object Notation", correct: true },
      { text: "JavaScript Oriented Network", correct: false },
      { text: "Java Standard Output Name", correct: false },
      { text: "Justified Structured Object Naming", correct: false }
    ]
  },
  {
    question: "What is the purpose of the 'this' keyword in JavaScript?",
    answers: [
      { text: "Refers to the current function", correct: false },
      { text: "Refers to the parent object", correct: false },
      { text: "Refers to the object it belongs to", correct: true },
      { text: "Refers to the global window object", correct: false }
    ]
  },
  {
    question: "What is the output of `console.log(1 + '1')` in JavaScript?",
    answers: [
      { text: "'11'", correct: true },
      { text: "2", correct: false },
      { text: "NaN", correct: false },
      { text: "TypeError", correct: false }
    ]
  },
  {
    question: "Which method is used to copy properties from one object to another?",
    answers: [
      { text: "Object.assign()", correct: true },
      { text: "Object.copy()", correct: false },
      { text: "Object.merge()", correct: false },
      { text: "Object.clone()", correct: false }
    ]
  },
  {
    question: "What does the `Promise.all()` method do?",
    answers: [
      { text: "Runs promises sequentially", correct: false },
      { text: "Waits for all promises to resolve or any to reject", correct: true },
      { text: "Executes the fastest promise", correct: false },
      { text: "Converts callbacks to promises", correct: false }
    ]
  },
  {
    question: "How do you prevent a variable from being reassigned?",
    answers: [
      { text: "Using let", correct: false },
      { text: "Using var", correct: false },
      { text: "Using const", correct: true },
      { text: "Using freeze", correct: false }
    ]
  },
  {
    question: "What is the purpose of the `event.preventDefault()` method?",
    answers: [
      { text: "Stops event propagation", correct: false },
      { text: "Cancels the default browser behavior", correct: true },
      { text: "Triggers the event immediately", correct: false },
      { text: "Removes the event listener", correct: false }
    ]
  },
  {
    question: "What will `console.log(typeof [])` output?",
    answers: [
      { text: "'array'", correct: false },
      { text: "'object'", correct: true },
      { text: "'list'", correct: false },
      { text: "'undefined'", correct: false }
    ]
  },
  {
    question: "Which ES6 feature allows extracting values from arrays/objects into distinct variables?",
    answers: [
      { text: "Arrow functions", correct: false },
      { text: "Template literals", correct: false },
      { text: "Destructuring", correct: true },
      { text: "Spread operator", correct: false }
    ]
  },
  {
    question: "What is a pure function?",
    answers: [
      { text: "A function with no parameters", correct: false },
      { text: "A function that modifies external state", correct: false },
      { text: "A function that always returns the same output for the same inputs", correct: true },
      { text: "A function that uses 'pure' keyword", correct: false }
    ]
  },
  {
    question: "How do you deep clone an object in JavaScript?",
    answers: [
      { text: "Object.assign({}, obj)", correct: false },
      { text: "{...obj}", correct: false },
      { text: "JSON.parse(JSON.stringify(obj))", correct: true },
      { text: "obj.clone()", correct: false }
    ]
  },
  {
    question: "What does the `debounce` function do?",
    answers: [
      { text: "Delays function execution until after a wait period", correct: true },
      { text: "Executes a function immediately", correct: false },
      { text: "Combines multiple function calls", correct: false },
      { text: "Measures function performance", correct: false }
    ]
  }
];

// Shuffle questions array
function shuffleQuestions() {
  for (let i = questions.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [questions[i], questions[j]] = [questions[j], questions[i]];
  }
}

// Event Listeners
startBtn.addEventListener('click', startQuiz);
nextBtn.addEventListener('click', nextQuestion);
saveBtn.addEventListener('click', saveScore);

// Initialize quiz
function startQuiz() {
  shuffleQuestions();
  startBtn.classList.add('hide');
  questionContainer.classList.remove('hide');
  currentQuestionIndex = 0;
  score = 0;
  timeLeft = 120;
  timeDisplay.textContent = timeLeft;
  clearInterval(timer);
  startTimer();
  showQuestion();
}

// Timer function
function startTimer() {
  timer = setInterval(() => {
    timeLeft--;
    timeDisplay.textContent = timeLeft;
    if (timeLeft <= 0) endQuiz();
  }, 1000);
}

// Display question
function showQuestion() {
  resetState();
  const question = questions[currentQuestionIndex];
  questionElement.textContent = question.question;
  question.answers.forEach(answer => {
    const button = document.createElement('button');
    button.textContent = answer.text;
    button.classList.add('btn');
    if (answer.correct) button.dataset.correct = answer.correct;
    button.addEventListener('click', selectAnswer);
    answerButtons.appendChild(button);
  });
}

// Reset question state
function resetState() {
  nextBtn.classList.add('hide');
  while (answerButtons.firstChild) {
    answerButtons.removeChild(answerButtons.firstChild);
  }
}

// Handle answer selection
function selectAnswer(e) {
  const selectedBtn = e.target;
  const correct = selectedBtn.dataset.correct === 'true';
  if (correct) {
    selectedBtn.classList.add('correct');
    score++;
  } else {
    selectedBtn.classList.add('incorrect');
  }
  Array.from(answerButtons.children).forEach(button => {
    button.disabled = true;
    if (button.dataset.correct === 'true') button.classList.add('correct');
  });
  nextBtn.classList.remove('hide');
}

// Move to next question
function nextQuestion() {
  currentQuestionIndex++;
  if (currentQuestionIndex < questions.length) {
    showQuestion();
  } else {
    endQuiz();
  }
}

// End quiz
function endQuiz() {
  clearInterval(timer);
  questionContainer.classList.add('hide');
  scoreDisplay.textContent = score;
  document.getElementById('score-display').classList.remove('hide');
}

// Save score
function saveScore() {
  const playerName = prompt("Enter your name:");
  if (playerName) {
    const highScores = JSON.parse(localStorage.getItem('highScores')) || [];
    highScores.push({ name: playerName, score });
    localStorage.setItem('highScores', JSON.stringify(highScores));
    displayHighScores();
  }
}

// Display high scores
function displayHighScores() {
  const highScores = JSON.parse(localStorage.getItem('highScores')) || [];
  highScoresList.innerHTML = highScores
    .sort((a, b) => b.score - a.score)
    .map(score => `<li>${score.name}: ${score.score}</li>`)
    .join('');
  document.getElementById('high-scores').classList.remove('hide');
}