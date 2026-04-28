const answerButtons = document.querySelectorAll(".answer-btn");
const searchInput = document.querySelector("#searchInput");
const searchableCards = document.querySelectorAll(".searchable");
const resultCount = document.querySelector("#resultCount");
const quizForm = document.querySelector("#quizForm");
const quizResults = document.querySelector("#quizResults");

const quizAnswers = {
  q1: {
    answer: "a",
    explanation: "A variable is a letter that can stand for an unknown number."
  },
  q2: {
    answer: "b",
    explanation: "Add 5 to both sides: 3 + 5 = 8, so x = 8."
  },
  q3: {
    answer: "a",
    explanation: "2x and 4x are like terms. Add 2 + 4 to get 6x."
  },
  q4: {
    answer: "b",
    explanation: "Subtract 1 to get 2x = 8, then divide by 2. x = 4."
  }
};

const readableAnswers = {
  q1: "A letter that can stand for a number",
  q2: "x = 8",
  q3: "6x",
  q4: "x = 4"
};

// Show or hide a practice explanation when its button is clicked.
answerButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const answer = document.querySelector(`#${button.dataset.target}`);
    const isVisible = answer.classList.toggle("visible");

    button.textContent = isVisible ? "Hide Answer" : "Show Answer";
    button.setAttribute("aria-expanded", String(isVisible));
  });
});

// Filter lesson and practice cards by text typed into the search box.
searchInput.addEventListener("input", () => {
  const query = searchInput.value.trim().toLowerCase();
  let visibleCount = 0;

  searchableCards.forEach((card) => {
    const searchableText = `${card.textContent} ${card.dataset.keywords}`.toLowerCase();
    const matches = searchableText.includes(query);

    card.classList.toggle("hidden", !matches);

    if (matches) {
      visibleCount += 1;
    }
  });

  if (!query) {
    resultCount.textContent = "";
    return;
  }

  resultCount.textContent =
    visibleCount === 1
      ? "Showing 1 matching card."
      : `Showing ${visibleCount} matching cards.`;
});

// Grade the quiz and show a clear review for every question.
quizForm.addEventListener("submit", (event) => {
  event.preventDefault();

  let score = 0;
  const total = Object.keys(quizAnswers).length;
  const reviewItems = [];

  Object.entries(quizAnswers).forEach(([questionName, questionData], index) => {
    const selected = quizForm.elements[questionName].value;
    const isCorrect = selected === questionData.answer;

    if (isCorrect) {
      score += 1;
    }

    reviewItems.push(`
      <div class="result-item ${isCorrect ? "correct" : ""}">
        <strong>Question ${index + 1}: ${isCorrect ? "Correct" : "Incorrect"}</strong>
        <p>Your answer: ${selected ? selected.toUpperCase() : "No answer selected"}</p>
        <p>Correct answer: ${readableAnswers[questionName]}</p>
        <p>${questionData.explanation}</p>
      </div>
    `);
  });

  quizResults.innerHTML = `
    <h3>Your Score: ${score} out of ${total}</h3>
    ${reviewItems.join("")}
  `;
  quizResults.classList.add("visible");
  quizResults.scrollIntoView({ behavior: "smooth", block: "start" });
});
