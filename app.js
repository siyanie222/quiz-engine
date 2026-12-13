let currentQuestion = 0;
let totalScore = 0;

const container = document.querySelector(".quiz-container");

function showQuestion() {
  const question = quizConfig.questions[currentQuestion];

  container.innerHTML = `
    <h1>${quizConfig.title}</h1>
    <p>Вопрос ${currentQuestion + 1} из ${quizConfig.questions.length}</p>
    <h2>${question.text}</h2>

    <div id="answers">
      ${question.answers.map((answer, index) => `
        <button class="answer" data-index="${index}">
          ${answer.text}
        </button>
      `).join("")}
    </div>
  `;

  const buttons = document.querySelectorAll(".answer");

  buttons.forEach(button => {
    button.addEventListener("click", function() {
      const index = Number(this.dataset.index);
      totalScore += question.answers[index].score;

      currentQuestion++;

      if (currentQuestion < quizConfig.questions.length) {
        showQuestion();
      } else {
        showResult();
      }
    });
  });
}

function showResult() {
  container.innerHTML = `
    <h1>Тест завершён!</h1>
    <p>Твой результат: ${totalScore} баллов</p>
    <p>Спасибо за прохождение!</p>
    <button onclick="location.reload()">Пройти ещё раз</button>
  `;
}

document.getElementById("start-button").addEventListener("click", showQuestion);

// Проверяем, открыт ли тест внутри Telegram
if (window.Telegram && window.Telegram.WebApp) {
    const tg = window.Telegram.WebApp;

    tg.ready();
    tg.expand();

    console.log("Тест открыт внутри Telegram");
} else {
    console.log("Тест открыт в обычном браузере");
}