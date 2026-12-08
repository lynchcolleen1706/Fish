//code for fish id matching game
const questions = [
  {
    image: "images/alewife.jpg",
    name: "Alewife",
    options: ["Alewife", "Smallmouth Bass", "Bluegill"]
  },
  {
    image: "images/bluegill.jpg",
    name: "Bluegill",
    options: ["Bluegill", "Large Mouth Bass", "Smallmouth Bass"]
  },
  {
    image: "images/yellowperch.jpg",
    name: "Yellow Perch",
    options: ["Yellow Perch", "Northern Pike", "Largemouth Bass"]
  },
  {
    image: "images/northernpike.jpg",
    name: "Northern Pike",
    options: ["Northern Pike", "Yellow Perch", "Largemouth Bass"]
  },
  {
    image: "images/smallmouthbass.jpg",
    name: "Smallmouth Bass",
    options: ["Smallmouth Bass", "Bluegill", "Largemouth Bass"]
  },
  {
    image: "images/largemouthbass.jpg",
    name: "Largemouth Bass",
    options: ["Largemouth Bass", "Smallmouth Bass", "Bluegill"]
  },
  {
    image: "images/sealamprey.jpeg",
    name: "Sea Lamprey",
    options: ["Sea Lamprey", "Alewife", "Bluegill"]
  }
];

let matchScore = 0;
let currentQuestionIndex = 0;
let selectedOption = "";
let answered = false;

function loadQuestion() {
  const imageContainer = document.getElementById("image");
  const optionsContainer = document.getElementById("options");
  const feedback = document.getElementById("feedback");
  const nextBtn = document.getElementById("nextBtn");
  const submitBtn = document.getElementById("submitBtn");

  if (!imageContainer || !optionsContainer || !feedback || !nextBtn || !submitBtn) {
    return; // prevents crash if page not ready
  }

  selectedOption = "";
  answered = false;

  const question = questions[currentQuestionIndex];

  imageContainer.innerHTML = `<img src="${question.image}" class="match-img">`;
  optionsContainer.innerHTML = "";

  question.options.forEach(option => {
    const optionElement = document.createElement("div");
    optionElement.classList.add("match-name");
    optionElement.textContent = option;

    optionElement.onclick = function (event) {
      selectOption(option, event);
    };

    optionsContainer.appendChild(optionElement);
  });

  feedback.textContent = "";
  nextBtn.style.display = "none";
  submitBtn.style.display = "inline-block";
}

function selectOption(option, event) {
  if (answered) return;

  selectedOption = option;

  document.querySelectorAll(".match-name").forEach(opt => {
    opt.classList.remove("selected");
  });

  event.target.classList.add("selected");
}

function checkAnswer() {
  if (answered) return;

  const feedback = document.getElementById("feedback");

  if (!selectedOption) {
    feedback.textContent = "Please select an answer!";
    return;
  }

  answered = true;

  const question = questions[currentQuestionIndex];

  if (selectedOption === question.name) {
    matchScore++;
    feedback.textContent = "Correct! Great job!";
    feedback.className = "correct";
  } else {
    feedback.textContent = "Wrong! The correct answer was " + question.name;
    feedback.className = "wrong";
  }

  document.getElementById("nextBtn").style.display = "inline-block";
  document.getElementById("submitBtn").style.display = "none";
}

function nextQuestion() {
  currentQuestionIndex++;

  if (currentQuestionIndex < questions.length) {
    loadQuestion();
  } else {
    document.getElementById("image").innerHTML = "";
    document.getElementById("options").innerHTML = "";
    document.getElementById("feedback").textContent =
      "Game over! Your score is " + matchScore + "/" + questions.length;

    document.getElementById("nextBtn").style.display = "none";
    document.getElementById("submitBtn").style.display = "none";
    document.getElementById("restartBtn").style.display = "inline-block";
  }
}

function restartGame() {
  matchScore = 0;
  currentQuestionIndex = 0;
  document.getElementById("matchScore").textContent = "";
  document.getElementById("restartBtn").style.display = "none";
  loadQuestion();
}

const gameSubmit = document.getElementById("submitBtn");
const gameNext = document.getElementById("nextBtn");
const gameRestart = document.getElementById("restartBtn");

if (gameSubmit && gameNext && gameRestart) {
  gameSubmit.addEventListener("click", checkAnswer);
  gameNext.addEventListener("click", nextQuestion);
  gameRestart.addEventListener("click", restartGame);
  loadQuestion();
}

//code for form

const catchForm = document.getElementById("catchForm");

if (catchForm) {
  catchForm.addEventListener("submit", event => {
    event.preventDefault();

    const entries = JSON.parse(localStorage.getItem("formEntries") || "[]");
    entries.push({
      species: document.getElementById("species").value,
      location: document.getElementById("location").value,
      date: document.getElementById("date").value,
      length: document.getElementById("length").value,
      weight: document.getElementById("weight").value,
      notes: document.getElementById("notes").value
    });

    localStorage.setItem("formEntries", JSON.stringify(entries));
    window.location.href = "catchlog.html";
  });
}

const tableBody = document.getElementById("catchLogTableBody");

if (tableBody) {
  const entries = JSON.parse(localStorage.getItem("formEntries") || "[]");

  entries.forEach(entry => {
    const row = document.createElement("tr");

    [entry.species, entry.location, entry.date, entry.length, entry.weight, entry.notes]
      .forEach(value => {
        const cell = document.createElement("td");
        cell.textContent = value || "";
        row.appendChild(cell);
      });

    tableBody.appendChild(row);
  });
}
