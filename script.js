// Filtros e pesquisa
function mostrarTudo() {
  document
    .querySelectorAll(".problema, .solucao")
    .forEach((el) => (el.style.display = "block"));
  document.getElementById("quiz").style.display = "none";
  document.getElementById("cards-container").style.display = "block";
}
function mostrarProblemas() {
  document
    .querySelectorAll(".problema")
    .forEach((el) => (el.style.display = "block"));
  document
    .querySelectorAll(".solucao")
    .forEach((el) => (el.style.display = "none"));
  document.getElementById("quiz").style.display = "none";
  document.getElementById("cards-container").style.display = "block";
}
function mostrarSolucoes() {
  document
    .querySelectorAll(".problema")
    .forEach((el) => (el.style.display = "none"));
  document
    .querySelectorAll(".solucao")
    .forEach((el) => (el.style.display = "block"));
  document.getElementById("quiz").style.display = "none";
  document.getElementById("cards-container").style.display = "block";
}
function mostrarQuiz() {
  document
    .querySelectorAll(".problema, .solucao")
    .forEach((el) => (el.style.display = "none"));
  document.getElementById("cards-container").style.display = "none";
  document.getElementById("quiz").style.display = "block";
}

function pesquisar() {
  let input = document.getElementById("search").value.toLowerCase();
  document.querySelectorAll(".card").forEach((card) => {
    card.style.display = card.innerText.toLowerCase().includes(input)
      ? "block"
      : "none";
  });
}

// Dark mode
function toggleDarkMode() {
  document.body.classList.toggle("dark");
}

// Gráfico interativo Chart.js
const ctx = document.getElementById("graficoInterativo");
let tipoGrafico = "pie";
const dados = {
  labels: [
    "Desigualdade",
    "Educação",
    "Violência",
    "Corrupção",
    "Desemprego",
    "Saúde",
    "Fome",
    "Meio Ambiente",
    "Transporte",
    "Moradia",
    "Quiz",
  ],
  datasets: [
    {
      label: "Percepção da População (%)",
      data: [20, 15, 12, 10, 8, 10, 7, 6, 7, 5],
      backgroundColor: [
        "#ff6384",
        "#36a2eb",
        "#ffce56",
        "#9966ff",
        "#4bc0c0",
        "#ff9f40",
        "#c9cbcf",
        "#66bb6a",
        "#d32f2f",
        "#1976d2",
      ],
    },
  ],
};

let grafico = new Chart(ctx, { type: tipoGrafico, data: dados });

function alternarGrafico() {
  tipoGrafico = tipoGrafico === "pie" ? "bar" : "pie";
  grafico.destroy();
  grafico = new Chart(ctx, { type: tipoGrafico, data: dados });
}

// Perguntas do quiz
const perguntas = [
  {
    pergunta:
      "Qual é um dos principais problemas causados pela desigualdade social?",
    alternativas: [
      "Superlotação dos transportes",
      "Falta de saneamento básico",
      "Grande disparidade entre ricos e pobres",
      "Baixa qualidade da internet",
    ],
    correta: 2,
  },
  {
    pergunta: "Qual é uma solução para melhorar a educação no Brasil?",
    alternativas: [
      "Diminuir o número de professores",
      "Investir em tecnologia e ensino técnico",
      "Aumentar impostos sobre escolas",
      "Fechar escolas pequenas",
    ],
    correta: 1,
  },
  {
    pergunta: "O que pode ajudar a reduzir a violência e a criminalidade?",
    alternativas: [
      "Construir mais presídios apenas",
      "Policiamento comunitário e geração de empregos",
      "Ignorar crimes menores",
      "Reduzir fiscalização",
    ],
    correta: 1,
  },
  {
    pergunta: "Qual é uma medida importante contra a fome no Brasil?",
    alternativas: [
      "Apoiar a agricultura familiar",
      "Reduzir produção de alimentos",
      "Aumentar desperdício de comida",
      "Exportar todo o arroz e feijão",
    ],
    correta: 0,
  },
  {
    pergunta: "O que ajuda a combater o desmatamento?",
    alternativas: [
      "Fiscalizar queimadas e incentivar energias renováveis",
      "Queimar mais florestas",
      "Diminuir áreas de preservação",
      "Parar de reciclar",
    ],
    correta: 0,
  },
];

window.onload = () => {
  const quizContainer = document.getElementById("quiz-container");

  perguntas.forEach((q, index) => {
    const div = document.createElement("div");
    div.style.marginBottom = "15px";
    div.innerHTML = `
      <p><strong>${index + 1}. ${q.pergunta}</strong></p>
      ${q.alternativas
        .map(
          (alt, i) => `
        <label>
          <input type="radio" name="pergunta${index}" value="${i}">
          ${alt}
        </label><br>
      `
        )
        .join("")}
    `;
    quizContainer.appendChild(div);
  });
};

function verResultado() {
  let pontos = 0;
  perguntas.forEach((q, index) => {
    const resposta = document.querySelector(
      `input[name="pergunta${index}"]:checked`
    );
    if (resposta && parseInt(resposta.value) === q.correta) {
      pontos++;
    }
  });

  const resultado = document.getElementById("resultado");
  resultado.innerHTML = `Você acertou <span style="color:#004080;">${pontos}</span> de ${perguntas.length} perguntas!`;

  if (pontos === perguntas.length) {
    resultado.innerHTML +=
      " 🎉 Excelente! Você entende muito bem os problemas sociais do Brasil.";
  } else if (pontos >= 3) {
    resultado.innerHTML += " 👍 Bom trabalho! Mas ainda dá para aprender mais.";
  } else {
    resultado.innerHTML += " 🤔 Continue estudando, você pode melhorar!";
  }
}
