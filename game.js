/* ======================================
   KIDS-EDUCA
   Sistema de Login + Fases + XP + Level Up
====================================== */


/* =========================
   ESTADO DO JOGADOR
========================= */

let player = {
    name: "",
    level: 1,
    xp: 0,
    stars: 0,
    unlockedLevel: 1
};

let currentLevel = 1;
let currentQuestion = 0;
let score = 0;


/* =========================
   PERGUNTAS
========================= */

const questions = {

    1: [
        {
            question: "Quanto é 2 + 2?",
            answers: ["3", "4", "5", "6"],
            correct: "4"
        },

        {
            question: "Quanto é 5 + 3?",
            answers: ["6", "7", "8", "9"],
            correct: "8"
        },

        {
            question: "Quanto é 10 - 4?",
            answers: ["4", "5", "6", "7"],
            correct: "6"
        },

        {
            question: "Quanto é 3 × 2?",
            answers: ["5", "6", "7", "8"],
            correct: "6"
        },

        {
            question: "Qual número vem depois do 9?",
            answers: ["8", "10", "11", "12"],
            correct: "10"
        }
    ],

    2: [
        {
            question: "Qual letra começa a palavra ABACAXI?",
            answers: ["A", "B", "C", "D"],
            correct: "A"
        },

        {
            question: "Qual letra vem depois do B?",
            answers: ["A", "C", "D", "E"],
            correct: "C"
        },

        {
            question: "Qual palavra começa com P?",
            answers: ["Casa", "Bola", "Pato", "Gato"],
            correct: "Pato"
        },

        {
            question: "Qual é a primeira letra do alfabeto?",
            answers: ["A", "B", "C", "D"],
            correct: "A"
        },

        {
            question: "Qual letra aparece em 'ESCOLA'?",
            answers: ["X", "E", "Z", "Q"],
            correct: "E"
        }
    ],

    3: [
        {
            question: "Qual animal faz 'miau'?",
            answers: ["Cachorro", "Gato", "Vaca", "Pato"],
            correct: "Gato"
        },

        {
            question: "Qual animal voa?",
            answers: ["Peixe", "Cachorro", "Pássaro", "Cavalo"],
            correct: "Pássaro"
        },

        {
            question: "Qual animal vive na água?",
            answers: ["Peixe", "Gato", "Leão", "Galinha"],
            correct: "Peixe"
        },

        {
            question: "Qual animal é conhecido como rei da selva?",
            answers: ["Leão", "Coelho", "Pato", "Cobra"],
            correct: "Leão"
        },

        {
            question: "Qual animal bota ovos?",
            answers: ["Galinha", "Cachorro", "Gato", "Cavalo"],
            correct: "Galinha"
        }
    ],

    4: [
        {
            question: "Qual é o planeta onde vivemos?",
            answers: ["Marte", "Terra", "Júpiter", "Saturno"],
            correct: "Terra"
        },

        {
            question: "Quantos dias tem uma semana?",
            answers: ["5", "6", "7", "8"],
            correct: "7"
        },

        {
            question: "Qual estrela ilumina a Terra?",
            answers: ["Lua", "Sol", "Marte", "Vênus"],
            correct: "Sol"
        },

        {
            question: "Qual é a cor formada por azul + amarelo?",
            answers: ["Verde", "Roxo", "Laranja", "Rosa"],
            correct: "Verde"
        },

        {
            question: "Quantos meses existem em um ano?",
            answers: ["10", "11", "12", "13"],
            correct: "12"
        }
    ]
};


/* =========================
   ELEMENTOS
========================= */

const loginScreen = document.getElementById("loginScreen");
const hubScreen = document.getElementById("hubScreen");
const gameScreen = document.getElementById("gameScreen");

const playerName = document.getElementById("playerName");
const displayName = document.getElementById("displayName");

const starsElement = document.getElementById("stars");
const levelElement = document.getElementById("level");

const progressFill = document.getElementById("progressFill");
const progressText = document.getElementById("progressText");

const gameTitle = document.getElementById("gameTitle");
const gameStars = document.getElementById("gameStars");

const questionElement = document.getElementById("question");
const questionNumber = document.getElementById("questionNumber");
const answersElement = document.getElementById("answers");

const questionProgress = document.getElementById("questionProgress");

const completeModal = document.getElementById("completeModal");
const levelUpModal = document.getElementById("levelUpModal");

const newLevelElement = document.getElementById("newLevel");


/* =========================
   LOGIN
========================= */

document.getElementById("loginButton").addEventListener("click", () => {

    const name = playerName.value.trim();

    if (!name) {
        playerName.focus();
        playerName.style.borderColor = "#e74c3c";
        return;
    }

    player.name = name;

    displayName.textContent = player.name;

    loginScreen.classList.remove("active");
    hubScreen.classList.add("active");

    updateUI();

});


/* ENTER NO INPUT */

playerName.addEventListener("keydown", event => {

    if (event.key === "Enter") {
        document.getElementById("loginButton").click();
    }

});


/* =========================
   ATUALIZAR INTERFACE
========================= */

function updateUI() {

    starsElement.textContent = player.stars;
    levelElement.textContent = player.level;

    gameStars.textContent = player.stars;

    const percentage = player.xp;

    progressFill.style.width = percentage + "%";

    progressText.textContent = `${player.xp} / 100 XP`;

    updateLevels();

}


/* =========================
   ATUALIZAR FASES
========================= */

function updateLevels() {

    const cards = document.querySelectorAll(".level-card");

    cards.forEach(card => {

        const level = Number(card.dataset.level);

        const status = card.querySelector(".status");

        if (level <= player.unlockedLevel) {

            card.classList.remove("locked");
            card.classList.add("unlocked");

            status.textContent = "▶ Jogar";

        } else {

            card.classList.add("locked");
            card.classList.remove("unlocked");

            status.textContent = "🔒 Bloqueado";

        }

    });

}


/* =========================
   SELECIONAR FASE
========================= */

document.querySelectorAll(".level-card").forEach(card => {

    card.addEventListener("click", () => {

        const level = Number(card.dataset.level);

        if (level > player.unlockedLevel) {
            return;
        }

        startLevel(level);

    });

});


/* =========================
   INICIAR FASE
========================= */

function startLevel(level) {

    currentLevel = level;
    currentQuestion = 0;
    score = 0;

    hubScreen.classList.remove("active");
    gameScreen.classList.add("active");

    gameTitle.textContent = `Fase ${level}`;

    showQuestion();

}


/* =========================
   MOSTRAR PERGUNTA
========================= */

function showQuestion() {

    const levelQuestions = questions[currentLevel];

    const question = levelQuestions[currentQuestion];

    questionNumber.textContent = currentQuestion + 1;

    questionElement.textContent = question.question;

    answersElement.innerHTML = "";

    questionProgress.style.width =
        ((currentQuestion + 1) / levelQuestions.length * 100) + "%";


    question.answers.forEach(answer => {

        const button = document.createElement("button");

        button.className = "answer";

        button.textContent = answer;

        button.addEventListener("click", () => {

            checkAnswer(button, answer, question.correct);

        });

        answersElement.appendChild(button);

    });

}


/* =========================
   VERIFICAR RESPOSTA
========================= */

function checkAnswer(button, answer, correct) {

    const buttons = document.querySelectorAll(".answer");

    buttons.forEach(btn => {
        btn.disabled = true;
    });


    if (answer === correct) {

        button.classList.add("correct");

        score++;

        player.stars++;

        gameStars.textContent = player.stars;

        setTimeout(() => {

            nextQuestion();

        }, 700);

    } else {

        button.classList.add("wrong");

        buttons.forEach(btn => {

            if (btn.textContent === correct) {
                btn.classList.add("correct");
            }

        });

        setTimeout(() => {

            nextQuestion();

        }, 1000);

    }

}


/* =========================
   PRÓXIMA PERGUNTA
========================= */

function nextQuestion() {

    currentQuestion++;

    if (currentQuestion >= questions[currentLevel].length) {

        completeLevel();

    } else {

        showQuestion();

    }

}


/* =========================
   COMPLETAR FASE
========================= */

function completeLevel() {

    player.xp += 20;

    if (player.xp >= 100) {

        player.xp = player.xp - 100;

        player.level++;

        player.unlockedLevel =
            Math.max(player.unlockedLevel, player.level);

        completeModal.classList.remove("show");

        showLevelUp();

    } else {

        showComplete();

    }

    updateUI();

}


/* =========================
   MODAL FASE CONCLUÍDA
========================= */

function showComplete() {

    completeModal.classList.add("show");

    createConfetti();

}


/* =========================
   MODAL LEVEL UP
========================= */

function showLevelUp() {

    newLevelElement.textContent = player.level;

    levelUpModal.classList.add("show");

    createConfetti();

    setTimeout(() => {
        createConfetti();
    }, 600);

}


/* =========================
   CONTINUAR FASE
========================= */

document.getElementById("continueButton").addEventListener("click", () => {

    completeModal.classList.remove("show");

    hubScreen.classList.add("active");
    gameScreen.classList.remove("active");

    updateUI();

});


document.getElementById("levelContinueButton").addEventListener("click", () => {

    levelUpModal.classList.remove("show");

    hubScreen.classList.add("active");
    gameScreen.classList.remove("active");

    updateUI();

});


/* =========================
   VOLTAR
========================= */

document.getElementById("backButton").addEventListener("click", () => {

    gameScreen.classList.remove("active");
    hubScreen.classList.add("active");

    updateUI();

});


/* =========================
   CONFETES
========================= */

function createConfetti() {

    const container =
        document.getElementById("confettiContainer");

    const emojis = [
        "🎉",
        "⭐",
        "🌟",
        "🎊",
        "✨",
        "🏆",
        "🎈"
    ];

    for (let i = 0; i < 35; i++) {

        const confetti =
            document.createElement("div");

        confetti.className = "confetti";

        confetti.textContent =
            emojis[Math.floor(Math.random() * emojis.length)];

        confetti.style.left =
            Math.random() * 100 + "vw";

        confetti.style.animationDuration =
            (2 + Math.random() * 2) + "s";

        confetti.style.fontSize =
            (18 + Math.random() * 20) + "px";

        container.appendChild(confetti);


        setTimeout(() => {

            confetti.remove();

        }, 4000);

    }

}


/* =========================
   INICIALIZAÇÃO
========================= */

updateUI();