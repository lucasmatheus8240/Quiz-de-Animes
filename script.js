// ------------------------------
// Perguntas
// ------------------------------
const questions = [
  //Questão 1
  {
    question: "Em Naruto, qual é o nome da técnica ocular que concede ao usuário a capacidade de copiar quase qualquer jutsu que ele veja?",
    answers: [
      { id: 1, text: "a) Rinnegan", correct: false },
      { id: 2, text: "b) Sharingan", correct: true },
      { id: 3, text: "c) Byakugan", correct: false },
      { id: 4, text: "d) Tenseigan", correct: false },
    ]
  },

   //Questão 2
  {
    question: "Em Dragon Ball Z, quem é o primeiro vilão a invadir a Terra e se revela como o irmão mais velho de Goku?",
    answers: [
      { id: 1, text: "a) Freeza", correct: false },
      { id: 2, text: "b) Cell", correct: false },
      { id: 3, text: "c) Raditz", correct: true },
      { id: 4, text: "d) Majin Boo", correct: false },
    ]
  },

   //Questão 3
   {
    question: "Qual é o nome do demônio que assassinou a família de Tanjiro Kamado e transformou sua irmã, Nezuko, em um demônio em Demon Slayer?",
    answers: [
      { id: 1, text: "a) Enmu", correct: false },
      { id: 2, text: "b) Akaza", correct: false },
      { id: 3, text: "c) Muzan Kibutsuji", correct: true },
      { id: 4, text: "d) Rui", correct: false },
    ]
  },

   //Questão 4
   {
    question: "Em Jujutsu Kaisen, qual é a especialidade de Satoru Gojo?",
    answers: [
      { id: 1, text: "a) Combate corpo a corpo", correct: false },
      { id: 2, text: "b) Feitiço de manipulação de bonecos", correct: false },
      { id: 3, text: "c) Técnica de Maldição Inversa", correct: false },
      { id: 4, text: "d) Técnica do Ilimitado", correct: true },
    ]
  },

   //Questão 5
   {
    question: " Em My Hero Academia, qual é o nome da individualidade do protagonista, Izuku Midoriya, herdada de All Might?",
    answers: [
      { id: 1, text: "a) Explosion", correct: false },
      { id: 2, text: "b) One For All", correct: true },
      { id: 3, text: "c) Zero Gravity", correct: false },
      { id: 4, text: "d) Half-Cold Half-Hot", correct: false },
    ]
  },

   //Questão 6
   {
    question: " Em Death Note, qual é o nome do shinigami (deus da morte) que deixa o caderno na Terra?",
    answers: [
      { id: 1, text: "a) Rem", correct: false },
      { id: 2, text: "b) Ryuk", correct: true },
      { id: 3, text: "c) Misa", correct: false },
      { id: 4, text: "d) Kira", correct: false },
    ]
  },

   //Questão 7
   {
    question: " Em Fullmetal Alchemist: Brotherhood, qual é o objetivo principal dos irmãos Edward e Alphonse Elric?",
    answers: [
      { id: 1, text: "a) Descobrir a verdade sobre o governo de Amestris", correct: false },
      { id: 2, text: "b) Ressucitar sua mãe", correct: false },
      { id: 3, text: "c) Encontrar a Pedra Filosofal para restaurar seus corpos", correct: true },
      { id: 4, text: "d) Derrotar os homúnculos", correct: false },
    ]
  },

   //Questão 8
   {
    question: "Qual é a idade de Meliodas em Nanatsu no Taizai?",
    answers: [
      { id: 1, text: "a) 100 anos", correct: false },
      { id: 2, text: "b) 2000 anos", correct: false },
      { id: 3, text: "c) 3000 anos", correct: true },
      { id: 4, text: "d) 500 anos", correct: false },
    ]
  },

   //Questão 9
   {
    question: "Qual é o nome do capitão dos chapéus de palha em one piece?",
    answers: [
      { id: 1, text: "a) Monkey D. Luffy", correct: true },
      { id: 2, text: "b) Shanks, O ruivo", correct: false },
      { id: 3, text: "c) Donquixo Doflamengo", correct: false },
      { id: 4, text: "d) Akainu", correct: false },
    ]
  },

   //Questão 10
   {
    question: "qual é o nome do protagonista de Sword Art Online?",
    answers: [
      { id: 1, text: "a) Kizaru", correct: false },
      { id: 2, text: "b) Asuna", correct: false },
      { id: 3, text: "c) Sinon", correct: false},
      { id: 4, text: "d) kirito", correct: true },
    ]
  },

   //Questão 11
   {
    question: "Qual é o principal objetivo do protagonista Saitama em One-Punch Man?",
    answers: [
      { id: 1, text: "a) Proteger a humanidade de monstros", correct: false },
      { id: 2, text: "b) Encontrar um adversário forte o suficiente para lutar a sério", correct: true },
      { id: 3, text: "c) Se tornar o herói número 1", correct: false},
      { id: 4, text: "d) Destruir a Associação de Monstros", correct: false },
    ]
  },

   //Questão 12
   {
    question: "Em Pokémon, qual é o nome do rival de Ash Ketchum em sua jornada inicial?",
    answers: [
      { id: 1, text: "a) Brock", correct: false },
      { id: 2, text: "b) Gary Oak", correct: true },
      { id: 3, text: "c) Misty", correct: false },
      { id: 4, text: "d) Paul", correct: false },
    ]
  },

   //Questão 13
   {
    question: "Qual é o nome do robô gigante pilotado por Shinji Ikari em Neon Genesis Evangelion?",
    answers: [
      { id: 1, text: "a) Gunbuster", correct: false },
      { id: 2, text: "b) Mazinger Z", correct: false },
      { id: 3, text: "c) Ideon", correct: false},
      { id: 4, text: "d) Eva-01", correct: true },
    ]
  },

   //Questão 14
   {
    question: "Qual é o nome do personagem principal em Code Geass?",
    answers: [
      { id: 1, text: "a) Suzaku Kururugi", correct: false },
      { id: 2, text: "b) C.C.", correct: false },
      { id: 3, text: "c) Lelouch Lamperouge", correct: true },
      { id: 4, text: "d) Kallen Kozuki", correct: false },
    ]
  },

   //Questão 15
  {
    question: "Em Attack on Titan, qual é o nome do protagonista que tem a habilidade de se transformar em um Titã?",
    answers: [
      { id: 1, text: "a) Levi Ackerman", correct: false },
      { id: 2, text: "b) Eren Yeager", correct: true },
      { id: 3, text: "c) Erwin Smith", correct: false },
      { id: 4, text: "d) Reiner Braun", correct: false },
    ]
  }
];

const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answer-buttons");
const nextButton = document.getElementById("next-btn");

let currentQuestionIndex = 0;
let score = 0;
let userName = "";

// ------------------------------
// Início do Quiz
// ------------------------------
function startQuiz() {
  userName = prompt("Digite seu nome para iniciar o quiz:");
  currentQuestionIndex = 0;
  score = 0;
  nextButton.innerHTML = "Próxima";
  showQuestion();
}

function resetState() {
  nextButton.style.display = "none";
  while (answerButtons.firstChild) {
    answerButtons.removeChild(answerButtons.firstChild);
  }
}

// ------------------------------
// Exibe pergunta
// ------------------------------
function showQuestion() {
  resetState();
  let currentQuestion = questions[currentQuestionIndex];
  let questionNo = currentQuestionIndex + 1;
  questionElement.innerHTML = questionNo + ". " + currentQuestion.question;

  currentQuestion.answers.forEach((answer) => {
    const button = document.createElement("button");
    button.innerHTML = answer.text;
    button.classList.add("btn");
    button.addEventListener("click", () => selectAnswer(answer.correct, button));
    answerButtons.appendChild(button);
  });
}

// ------------------------------
// Seleciona resposta
// ------------------------------
function selectAnswer(isCorrect, button) {
  if (isCorrect) {
    button.classList.add("correct");
    score++;
  } else {
    button.classList.add("incorrect");
  }

  Array.from(answerButtons.children).forEach((btn) => {
    btn.disabled = true;
    if (btn.innerText.includes("(Correta)")) return;
    if (btn.innerText.includes("(Errada)")) return;
  });

  nextButton.style.display = "block";
}

// ------------------------------
// Mostra resultados
// ------------------------------
function showScore() {
  resetState();

  const total = questions.length;
  const erros = total - score;
  const percentual = ((score / total) * 100).toFixed(1);

  let mensagem = "";
  if (percentual >= 80) {
    mensagem = "Excelente!";
  } else if (percentual >= 50) {
    mensagem = "Bom desempenho!";
  } else {
    mensagem = "Precisa melhorar.";
  }

  questionElement.innerHTML = `
    <h2>Resultado de ${userName}</h2>
    <p>✅ Acertos: ${score}</p>
    <p>❌ Erros: ${erros}</p>
    <p>📊 Aproveitamento: ${percentual}%</p>
    <h3>${mensagem}</h3>
    <canvas id="grafico" width="300" height="300"></canvas>
  `;

  gerarGrafico(score, erros);

  nextButton.innerHTML = "Jogar novamente";
  nextButton.style.display = "block";
}

// ------------------------------
// Gera gráfico com Chart.js
// ------------------------------
function gerarGrafico(acertos, erros) {
  const ctx = document.getElementById("grafico").getContext("2d");
  new Chart(ctx, {
    type: "pie",
    data: {
      labels: ["Acertos", "Erros"],
      datasets: [
        {
          data: [acertos, erros],
          backgroundColor: ["#4CAF50", "#F44336"],
        },
      ],
    },
  });
}

// ------------------------------
// Próxima questão
// ------------------------------
function handleNextButton() {
  currentQuestionIndex++;
  if (currentQuestionIndex < questions.length) {
    showQuestion();
  } else {
    showScore();
  }
}

nextButton.addEventListener("click", () => {
  if (currentQuestionIndex < questions.length) {
    handleNextButton();
  } else {
    startQuiz();
  }
});

startQuiz();
