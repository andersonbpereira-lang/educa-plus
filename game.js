/* =========================================
   EDUCA PLUS
   SISTEMA COMPLETO
========================================= */


/* =========================================
   DADOS DO JOGADOR
========================================= */

let player = {

    name: "",

    xp: 0,

    level: 1,

    stars: 0,

    unlocked: {}

};


/* =========================================
   CARREGAR PROGRESSO
========================================= */

const savedPlayer =
    localStorage.getItem("educaPlusPlayer");

if (savedPlayer) {

    try {

        player =
            JSON.parse(savedPlayer);

    } catch {

        console.log(
            "Não foi possível carregar o progresso."
        );

    }

}


/* =========================================
   MATÉRIAS
========================================= */

const subjects = {

    matematica: {

        name: "Matemática",

        icon: "📐",

        questions: [

            ["Quanto é 2 + 2?", ["3","4","5","6"], "4"],

            ["Quanto é 5 + 3?", ["6","7","8","9"], "8"],

            ["Quanto é 10 - 4?", ["4","5","6","7"], "6"],

            ["Quanto é 3 × 2?", ["5","6","7","8"], "6"],

            ["Quanto é 12 ÷ 3?", ["2","3","4","5"], "4"],

            ["Qual número vem depois do 9?", ["8","10","11","12"], "10"],

            ["Quanto é 7 + 6?", ["11","12","13","14"], "13"],

            ["Quanto é 20 - 5?", ["10","15","20","25"], "15"],

            ["Qual é o dobro de 5?", ["5","8","10","12"], "10"],

            ["Qual é a metade de 10?", ["2","5","6","8"], "5"]

        ]

    },


    portugues: {

        name: "Português",

        icon: "📖",

        questions: [

            ["Qual é a primeira letra do alfabeto?", ["A","B","C","D"], "A"],

            ["Qual letra vem depois do B?", ["A","C","D","E"], "C"],

            ["Qual palavra começa com P?", ["Casa","Bola","Pato","Gato"], "Pato"],

            ["Qual é o plural de 'gato'?", ["gatos","gatoes","gatas","gatinho"], "gatos"],

            ["Qual palavra está escrita corretamente?", ["caza","cassa","casa","kasa"], "casa"],

            ["Qual palavra começa com M?", ["Mesa","Bola","Gato","Pato"], "Mesa"],

            ["Qual é o contrário de 'alto'?", ["Grande","Baixo","Forte","Largo"], "Baixo"],

            ["Qual palavra rima com 'coração'?", ["Mão","Casa","Livro","Mesa"], "Mão"],

            ["Qual é uma fruta?", ["Cadeira","Maçã","Lápis","Janela"], "Maçã"],

            ["Qual palavra indica uma ação?", ["Correr","Casa","Azul","Mesa"], "Correr"]

        ]

    },


    ciencias: {

        name: "Ciências",

        icon: "🔬",

        questions: [

            ["Qual animal faz 'miau'?", ["Cachorro","Gato","Vaca","Pato"], "Gato"],

            ["Qual animal vive na água?", ["Peixe","Gato","Cavalo","Galinha"], "Peixe"],

            ["Qual estrela ilumina a Terra?", ["Lua","Sol","Marte","Vênus"], "Sol"],

            ["Qual órgão usamos para respirar?", ["Coração","Pulmão","Estômago","Braço"], "Pulmão"],

            ["A água pode virar gelo quando...", ["Esquenta","Congela","Ferve","Evapora"], "Congela"],

            ["Qual animal é mamífero?", ["Cachorro","Galinha","Peixe","Sapo"], "Cachorro"],

            ["As plantas precisam de luz para...", ["Crescer","Dormir","Correr","Voar"], "Crescer"],

            ["Qual parte da planta fica geralmente no solo?", ["Flor","Folha","Raiz","Fruto"], "Raiz"],

            ["Qual sentido usamos para enxergar?", ["Tato","Visão","Paladar","Audição"], "Visão"],

            ["Qual é o estado sólido da água?", ["Vapor","Chuva","Gelo","Nuvem"], "Gelo"]

        ]

    },


    historia: {

        name: "História",

        icon: "🏛️",

        questions: [

            ["Onde vivem os reis em histórias antigas?", ["Castelo","Escola","Fábrica","Mercado"], "Castelo"],

            ["As pirâmides do Egito são construções...", ["Modernas","Antigas","Futuras","Digitais"], "Antigas"],

            ["Quem usava armaduras em muitos períodos medievais?", ["Cavaleiros","Astronautas","Pilotos","Cientistas"], "Cavaleiros"],

            ["História estuda acontecimentos do...", ["Futuro","Passado","Espaço","Sonho"], "Passado"],

            ["Museus ajudam a preservar...", ["História","Chuva","Comida","Jogos"], "História"],

            ["Uma carta antiga pode ser uma fonte...", ["Histórica","Musical","Esportiva","Digital"], "Histórica"],

            ["Castelos são associados principalmente à...", ["Idade Média","Era Espacial","Pré-história digital","Futuro"], "Idade Média"],

            ["Quem estudava muitos acontecimentos antigos?", ["Historiadores","Pilotos","Jogadores","Cozinheiros"], "Historiadores"],

            ["Uma fotografia antiga pode registrar...", ["Um momento","Um planeta","Uma conta","Um jogo"], "Um momento"],

            ["Uma linha do tempo mostra acontecimentos em...", ["Ordem","Desordem","Círculo","Aleatoriedade"], "Ordem"]

        ]

    },


    geografia: {

        name: "Geografia",

        icon: "🌎",

        questions: [

            ["Em qual planeta vivemos?", ["Marte","Terra","Júpiter","Saturno"], "Terra"],

            ["Qual é o maior oceano?", ["Atlântico","Pacífico","Índico","Ártico"], "Pacífico"],

            ["Qual instrumento representa lugares?", ["Mapa","Relógio","Balança","Termômetro"], "Mapa"],

            ["O Brasil fica em qual continente?", ["Ásia","Europa","América do Sul","África"], "América do Sul"],

            ["Qual é uma forma de relevo?", ["Montanha","Caderno","Mesa","Livro"], "Montanha"],

            ["Qual é uma fonte de água?", ["Rio","Rua","Casa","Carro"], "Rio"],

            ["O que mostra os pontos cardeais?", ["Bússola","Régua","Calculadora","Lápis"], "Bússola"],

            ["Qual direção fica oposta ao norte?", ["Sul","Leste","Oeste","Centro"], "Sul"],

            ["Qual é um continente?", ["África","Amazonas","Brasil","São Paulo"], "África"],

            ["O que é uma ilha?", ["Terra cercada de água","Montanha de neve","Cidade","Deserto"], "Terra cercada de água"]

        ]

    },


    ingles: {

        name: "Inglês",

        icon: "🇺🇸",

        questions: [

            ["Como se diz 'casa' em inglês?", ["House","Car","Book","Dog"], "House"],

            ["Como se diz 'gato'?", ["Cat","Dog","Bird","Fish"], "Cat"],

            ["Como se diz 'livro'?", ["Book","Pen","Table","School"], "Book"],

            ["Como se diz 'água'?", ["Water","Milk","Juice","Food"], "Water"],

            ["Como se diz 'sol'?", ["Moon","Sun","Star","Sky"], "Sun"],

            ["Como se diz 'cachorro'?", ["Cat","Dog","Bird","Horse"], "Dog"],

            ["Como se diz 'azul'?", ["Red","Green","Blue","Yellow"], "Blue"],

            ["Como se diz 'verde'?", ["Pink","Green","Black","White"], "Green"],

            ["Como se diz 'escola'?", ["School","House","Park","Store"], "School"],

            ["Como se diz 'obrigado'?", ["Hello","Thanks","Goodbye","Please"], "Thanks"]

        ]

    },


    informatica: {

        name: "Informática",

        icon: "💻",

        questions: [

            ["Qual aparelho usamos para digitar?", ["Teclado","Monitor","Caixa","Mesa"], "Teclado"],

            ["Qual aparelho mostra imagens?", ["Monitor","Mouse","Teclado","Cabo"], "Monitor"],

            ["Qual dispositivo usamos para clicar?", ["Mouse","Teclado","Monitor","Impressora"], "Mouse"],

            ["O que é a internet?", ["Rede de computadores","Um teclado","Uma cadeira","Um livro"], "Rede de computadores"],

            ["Qual destes é um navegador?", ["Chrome","Teclado","Mouse","Monitor"], "Chrome"],

            ["Qual símbolo é usado em muitos endereços de e-mail?", ["@","#","%","&"], "@"],

            ["O que usamos para guardar arquivos?", ["Armazenamento","Cadeira","Caneta","Mesa"], "Armazenamento"],

            ["Qual destes é um sistema operacional?", ["Windows","Mouse","Google","Teclado"], "Windows"],

            ["Qual aparelho pode imprimir documentos?", ["Impressora","Monitor","Mouse","Teclado"], "Impressora"],

            ["Qual linguagem é usada neste jogo?", ["JavaScript","HTML apenas","Excel","Paint"], "JavaScript"]

        ]

    },


    artes: {

        name: "Artes",

        icon: "🎨",

        questions: [

            ["Qual cor resulta de azul + amarelo?", ["Verde","Roxo","Rosa","Preto"], "Verde"],

            ["Qual material usamos para desenhar?", ["Lápis","Colher","Copo","Sapato"], "Lápis"],

            ["Qual destes é uma forma geométrica?", ["Círculo","Música","Som","Luz"], "Círculo"],

            ["Qual cor é formada por vermelho + amarelo?", ["Laranja","Verde","Azul","Roxo"], "Laranja"],

            ["Qual cor resulta de azul + vermelho?", ["Roxo","Verde","Amarelo","Laranja"], "Roxo"],

            ["Qual destes é usado para pintar?", ["Pincel","Teclado","Mouse","Régua"], "Pincel"],

            ["Uma escultura é uma forma de...", ["Arte","Matemática","Geografia","Esporte"], "Arte"],

            ["Qual destes é um instrumento musical?", ["Violão","Caderno","Lápis","Mesa"], "Violão"],

            ["Qual cor representa frequentemente o céu?", ["Azul","Marrom","Preto","Laranja"], "Azul"],

            ["O que um artista pode criar?", ["Obra de arte","Senha","Arquivo","Conta"], "Obra de arte"]

        ]

    }

};


/* =========================================
   ELEMENTOS
========================================= */

const loginScreen =
    document.getElementById("loginScreen");

const hubScreen =
    document.getElementById("hubScreen");

const levelsScreen =
    document.getElementById("levelsScreen");

const gameScreen =
    document.getElementById("gameScreen");

const playerNameInput =
    document.getElementById("playerName");

const playerDisplay =
    document.getElementById("playerDisplay");

const starsElement =
    document.getElementById("stars");

const levelElement =
    document.getElementById("playerLevel");

const xpFill =
    document.getElementById("xpFill");

const xpText =
    document.getElementById("xpText");

const levelsContainer =
    document.getElementById("levelsContainer");

const subjectTitle =
    document.getElementById("subjectTitle");

const gameSubject =
    document.getElementById("gameSubject");

const questionElement =
    document.getElementById("question");

const answersElement =
    document.getElementById("answers");

const questionNumber =
    document.getElementById("questionNumber");

const totalQuestions =
    document.getElementById("totalQuestions");

const questionFill =
    document.getElementById("questionFill");

const gameStars =
    document.getElementById("gameStars");

const completeModal =
    document.getElementById("completeModal");

const levelUpModal =
    document.getElementById("levelUpModal");

const newLevel =
    document.getElementById("newLevel");


/* =========================================
   ESTADO DO JOGO
========================================= */

let currentSubject = null;

let currentLevel = 1;

let currentQuestions = [];

let currentQuestionIndex = 0;

let correctAnswers = 0;


/* =========================================
   SALVAR
========================================= */

function savePlayer() {

    localStorage.setItem(
        "educaPlusPlayer",
        JSON.stringify(player)
    );

}


/* =========================================
   GARANTIR DADOS
========================================= */

function preparePlayer() {

    if (!player.unlocked) {

        player.unlocked = {};

    }

    Object.keys(subjects).forEach(subject => {

        if (!player.unlocked[subject]) {

            player.unlocked[subject] = 1;

        }

    });

}


/* =========================================
   FUNDO ANIMADO
========================================= */

function createBackground() {

    const background =
        document.getElementById(
            "animatedBackground"
        );

    const icons = [

        "⭐",
        "📚",
        "✏️",
        "🔢",
        "🎓",
        "🧩",
        "🎨",
        "🚀",
        "🌟",
        "🔬"

    ];

    for (let i = 0; i < 25; i++) {

        const element =
            document.createElement("span");

        element.className =
            "floating";

        element.textContent =
            icons[
                Math.floor(
                    Math.random() * icons.length
                )
            ];

        element.style.left =
            Math.random() * 100 + "%";

        element.style.animationDuration =
            8 + Math.random() * 10 + "s";

        element.style.animationDelay =
            Math.random() * 10 + "s";

        element.style.fontSize =
            20 + Math.random() * 25 + "px";

        background.appendChild(element);

    }

}


/* =========================================
   LOGIN
========================================= */

document
    .getElementById("loginButton")
    .addEventListener("click", login);


function login() {

    const name =
        playerNameInput.value.trim();

    if (!name) {

        playerNameInput.focus();

        playerNameInput.style.borderColor =
            "#e74c3c";

        return;

    }

    player.name = name;

    preparePlayer();

    savePlayer();

    playerDisplay.textContent =
        player.name;

    loginScreen.classList.remove(
        "active"
    );

    hubScreen.classList.add(
        "active"
    );

    updateUI();

}


/* ENTER */

playerNameInput
    .addEventListener(
        "keydown",
        event => {

            if (event.key === "Enter") {

                login();

            }

        }
    );


/* =========================================
   INTERFACE
========================================= */

function updateUI() {

    starsElement.textContent =
        player.stars;

    gameStars.textContent =
        player.stars;

    levelElement.textContent =
        player.level;

    xpFill.style.width =
        player.xp + "%";

    xpText.textContent =
        `${player.xp} / 100 XP`;

}


/* =========================================
   MATÉRIA
========================================= */

document
    .querySelectorAll(".subject-card")
    .forEach(button => {

        button.addEventListener(
            "click",
            () => {

                openSubject(
                    button.dataset.subject
                );

            }
        );

    });


function openSubject(subject) {

    currentSubject =
        subject;

    const data =
        subjects[subject];

    subjectTitle.textContent =
        data.icon + " " + data.name;

    hubScreen.classList.remove(
        "active"
    );

    levelsScreen.classList.add(
        "active"
    );

    renderLevels();

}


/* =========================================
   CRIAR NÍVEIS
========================================= */

function renderLevels() {

    levelsContainer.innerHTML = "";

    const unlocked =
        player.unlocked[currentSubject] || 1;


    for (let level = 1; level <= 50; level++) {

        const button =
            document.createElement("button");

        button.className =
            "level-button";

        if (level < unlocked) {

            button.classList.add(
                "completed"
            );

            button.innerHTML =
                `✅<br>Nível ${level}`;

        }

        else if (level === unlocked) {

            button.classList.add(
                "current"
            );

            button.innerHTML =
                `⭐<br>Nível ${level}`;

        }

        else {

            button.classList.add(
                "locked"
            );

            button.innerHTML =
                `🔒<br>Nível ${level}`;

        }


        if (level <= unlocked) {

            button.addEventListener(
                "click",
                () => {

                    startLevel(level);

                }
            );

        }

        levelsContainer.appendChild(
            button
        );

    }

}


/* =========================================
   VOLTAR HUB
========================================= */

document
    .getElementById("backToHub")
    .addEventListener(
        "click",
        () => {

            levelsScreen.classList.remove(
                "active"
            );

            hubScreen.classList.add(
                "active"
            );

        }
    );


/* =========================================
   INICIAR NÍVEL
========================================= */

function startLevel(level) {

    currentLevel =
        level;

    currentQuestionIndex =
        0;

    correctAnswers =
        0;

    const data =
        subjects[currentSubject];

    /*
       ANTI-REPETIÇÃO:

       Criamos uma cópia das perguntas
       e embaralhamos.

       Cada pergunta aparece apenas
       uma vez durante essa fase.
    */

    currentQuestions =
        shuffle(
            data.questions
        ).slice(
            0,
            Math.min(
                5,
                data.questions.length
            )
        );


    gameSubject.textContent =
        data.icon + " " + data.name;

    totalQuestions.textContent =
        currentQuestions.length;


    levelsScreen.classList.remove(
        "active"
    );

    gameScreen.classList.add(
        "active"
    );


    showQuestion();

}


/* =========================================
   EMBARALHAR
========================================= */

function shuffle(array) {

    const copy =
        [...array];

    for (
        let i = copy.length - 1;
        i > 0;
        i--
    ) {

        const j =
            Math.floor(
                Math.random() * (i + 1)
            );

        [
            copy[i],
            copy[j]
        ] =
        [
            copy[j],
            copy[i]
        ];

    }

    return copy;

}


/* =========================================
   MOSTRAR PERGUNTA
========================================= */

function showQuestion() {

    const data =
        currentQuestions[
            currentQuestionIndex
        ];


    questionNumber.textContent =
        currentQuestionIndex + 1;


    questionElement.textContent =
        data[0];


    answersElement.innerHTML =
        "";


    const answers =
        shuffle(data[1]);


    answers.forEach(answer => {

        const button =
            document.createElement(
                "button"
            );

        button.className =
            "answer";

        button.textContent =
            answer;

        button.addEventListener(
            "click",
            () => {

                checkAnswer(
                    button,
                    answer,
                    data[2]
                );

            }
        );

        answersElement.appendChild(
            button
        );

    });


    questionFill.style.width =
        (
            (
                currentQuestionIndex + 1
            )
            /
            currentQuestions.length
            *
            100
        ) + "%";

}


/* =========================================
   RESPOSTA
========================================= */

function checkAnswer(
    button,
    answer,
    correct
) {

    const buttons =
        document.querySelectorAll(
            ".answer"
        );


    buttons.forEach(
        btn => {

            btn.disabled =
                true;

        }
    );


    if (answer === correct) {

        button.classList.add(
            "correct"
        );

        correctAnswers++;

        player.stars++;

        updateUI();

        setTimeout(
            nextQuestion,
            700
        );

    }

    else {

        button.classList.add(
            "wrong"
        );


        buttons.forEach(
            btn => {

                if (
                    btn.textContent ===
                    correct
                ) {

                    btn.classList.add(
                        "correct"
                    );

                }

            }
        );


        setTimeout(
            nextQuestion,
            1000
        );

    }

}


/* =========================================
   PRÓXIMA
========================================= */

function nextQuestion() {

    currentQuestionIndex++;

    if (
        currentQuestionIndex >=
        currentQuestions.length
    ) {

        finishLevel();

        return;

    }


    showQuestion();

}


/* =========================================
   FINAL DA FASE
========================================= */

function finishLevel() {

    const xpGain =
        20;

    const oldLevel =
        player.level;


    player.xp +=
        xpGain;


    /*
       Quando chegar a 100 XP,
       sobe de nível.
    */

    let leveledUp =
        false;


    if (player.xp >= 100) {

        player.xp -= 100;

        player.level++;

        leveledUp =
            true;

    }


    /*
       Desbloqueia o próximo nível
       da matéria atual.
    */

    const currentUnlocked =
        player.unlocked[
            currentSubject
        ] || 1;


    if (
        currentLevel >=
        currentUnlocked
    ) {

        player.unlocked[
            currentSubject
        ] =
            Math.min(
                50,
                currentLevel + 1
            );

    }


    savePlayer();

    updateUI();

    createConfetti();


    if (leveledUp) {

        showLevelUp();

    }

    else {

        showComplete();

    }

}


/* =========================================
   FASE CONCLUÍDA
========================================= */

function showComplete() {

    completeModal.classList.add(
        "show"
    );

}


/* =========================================
   LEVEL UP
========================================= */

function showLevelUp() {

    newLevel.textContent =
        "NÍVEL " + player.level;

    levelUpModal.classList.add(
        "show"
    );

    createConfetti();

}


/* =========================================
   CONTINUAR
========================================= */

document
    .getElementById("completeButton")
    .addEventListener(
        "click",
        () => {

            completeModal.classList.remove(
                "show"
            );

            gameScreen.classList.remove(
                "active"
            );

            levelsScreen.classList.add(
                "active"
            );

            renderLevels();

        }
    );


document
    .getElementById("levelUpButton")
    .addEventListener(
        "click",
        () => {

            levelUpModal.classList.remove(
                "show"
            );

            gameScreen.classList.remove(
                "active"
            );

            levelsScreen.classList.add(
                "active"
            );

            renderLevels();

        }
    );


/* =========================================
   VOLTAR DOS NÍVEIS
========================================= */

document
    .getElementById("backToLevels")
    .addEventListener(
        "click",
        () => {

            gameScreen.classList.remove(
                "active"
            );

            levelsScreen.classList.add(
                "active"
            );

            renderLevels();

        }
    );


/* =========================================
   CONFETES
========================================= */

function createConfetti() {

    const container =
        document.getElementById(
            "confetti"
        );

    const icons = [

        "🎉",
        "⭐",
        "🌟",
        "✨",
        "🏆",
        "🎊",
        "🎓",
        "🚀"

    ];


    for (let i = 0; i < 50; i++) {

        const piece =
            document.createElement(
                "span"
            );

        piece.className =
            "confetti-piece";

        piece.textContent =
            icons[
                Math.floor(
                    Math.random() *
                    icons.length
                )
            ];

        piece.style.left =
            Math.random() * 100 +
            "vw";

        piece.style.animationDuration =
            2 +
            Math.random() * 2 +
            "s";

        piece.style.animationDelay =
            Math.random() * .5 +
            "s";

        container.appendChild(
            piece
        );


        setTimeout(
            () => {

                piece.remove();

            },
            4500
        );

    }

}


/* =========================================
   INICIALIZAÇÃO
========================================= */

preparePlayer();

createBackground();

updateUI();