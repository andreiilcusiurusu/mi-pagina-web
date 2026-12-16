
function checkExercise(number, correctAnswer) {
  const input = document.getElementById("answer" + number);
  const feedback = document.getElementById("feedback" + number);

  const answer = Number(input.value);

  if (input.value.trim() === "") {
    feedback.textContent = "Escribe una respuesta primero.";
    feedback.className = "feedback error";
    return;
  }

  if (Math.abs(answer - correctAnswer) < 0.001) {
    feedback.textContent = "¡Correcto! Muy bien. 🎉";
    feedback.className = "feedback success";
  } else {
    feedback.textContent = "No es correcto. Inténtalo otra vez.";
    feedback.className = "feedback error";
  }
}

const questions = [
  {
    question: "¿Qué son los electrones de valencia?",
    answers: [
      "Los electrones de la última capa",
      "Los protones del núcleo",
      "Los neutrones del átomo"
    ],
    correct: 0
  },
  {
    question: "¿Qué es una molécula?",
    answers: [
      "Un único protón",
      "Una agrupación de átomos unidos químicamente",
      "Un tipo de electrón"
    ],
    correct: 1
  },
  {
    question: "¿Qué tipo de enlace implica compartir electrones?",
    answers: [
      "Enlace metálico",
      "Enlace iónico",
      "Enlace covalente"
    ],
    correct: 2
  },
  {
    question: "¿Qué representa la fórmula H₂O?",
    answers: [
      "Una molécula de agua",
      "Una molécula de oxígeno",
      "Una molécula de hidrógeno"
    ],
    correct: 0
  },
  {
    question: "¿Qué es un cristal?",
    answers: [
      "Un gas sin partículas",
      "Un sólido con partículas ordenadas",
      "Un átomo aislado"
    ],
    correct: 1
  },
  {
    question: "¿Cuál es la masa molecular relativa del agua? (H=1, O=16)",
    answers: [
      "16",
      "17",
      "18"
    ],
    correct: 2
  },
  {
    question: "¿Cuántas entidades contiene un mol?",
    answers: [
      "6,022 × 10²³",
      "100",
      "1.000"
    ],
    correct: 0
  },
  {
    question: "¿En qué unidad se expresa la masa molar?",
    answers: [
      "Metros",
      "Gramos por mol",
      "Litros"
    ],
    correct: 1
  }
];

const questionsContainer = document.getElementById("questions");
const quizForm = document.getElementById("quizForm");
const quizResult = document.getElementById("quizResult");
const retryButton = document.getElementById("retryQuiz");

function showQuestions() {
  questionsContainer.innerHTML = "";

  questions.forEach((question, index) => {
    const article = document.createElement("div");
    article.className = "question";

    const title = document.createElement("h3");
    title.textContent = `${index + 1}. ${question.question}`;
    article.appendChild(title);

    question.answers.forEach((answer, answerIndex) => {
      const label = document.createElement("label");
      const radio = document.createElement("input");

      radio.type = "radio";
      radio.name = "question" + index;
      radio.value = answerIndex;
      radio.required = true;

      label.appendChild(radio);
      label.appendChild(document.createTextNode(answer));
      article.appendChild(label);
    });

    questionsContainer.appendChild(article);
  });
}

quizForm.addEventListener("submit", function(event) {
  event.preventDefault();

  let score = 0;

  questions.forEach((question, index) => {
    const selected = document.querySelector(
      `input[name="question${index}"]:checked`
    );

    if (selected && Number(selected.value) === question.correct) {
      score++;
    }
  });

  const percentage = Math.round(score / questions.length * 100);

  quizResult.textContent =
    `Has conseguido ${score} de ${questions.length} respuestas correctas (${percentage}%).`;

  retryButton.hidden = false;
});

retryButton.addEventListener("click", function() {
  quizForm.reset();
  quizResult.textContent = "";
  retryButton.hidden = true;
  showQuestions();

  document.getElementById("test").scrollIntoView({
    behavior: "smooth"
  });
});

showQuestions();
