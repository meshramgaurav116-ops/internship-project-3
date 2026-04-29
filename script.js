// Quiz Questions
let questions = [
  {
    question: "HTML stands for?",
    options: ["Hyper Text Markup Language", "High Text Machine", "Home Tool", "None"],
    answer: 0
  },
  {
    question: "CSS is used for?",
    options: ["Structure", "Styling", "Database", "Logic"],
    answer: 1
  },
  {
    question: "JavaScript is used for?",
    options: ["Design", "Interaction", "Storage", "None"],
    answer: 1
  }
];

let current = 0;
let score = 0;

// Load Question
function loadQuestion() {
  let q = questions[current];
  document.getElementById("question").textContent = q.question;

  let optionsDiv = document.getElementById("options");
  optionsDiv.innerHTML = "";

  q.options.forEach((opt, index) => {
    let btn = document.createElement("button");
    btn.textContent = opt;
    btn.classList.add("option");

    btn.onclick = function() {
      if (index === q.answer) {
        score++;
        alert("Correct!");
      } else {
        alert("Wrong!");
      }
    };

    optionsDiv.appendChild(btn);
  });
}

// Next Question
function nextQuestion() {
  current++;
  if (current < questions.length) {
    loadQuestion();
  } else {
    document.getElementById("quiz").innerHTML = "<h2>Quiz Finished!</h2>";
    document.getElementById("score").textContent = "Your Score: " + score;
  }
}

// Joke API
function getJoke() {
  fetch("https://official-joke-api.appspot.com/random_joke")
    .then(res => res.json())
    .then(data => {
      document.getElementById("joke").textContent =
        data.setup + " 😂 " + data.punchline;
    });
}

// Load first question
loadQuestion();
