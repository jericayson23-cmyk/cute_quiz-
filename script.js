function resetNoButton() {
    noBtn.style.position = "";
    noBtn.style.left = "";
    noBtn.style.top = "";
}

const question = document.getElementById("question");
const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");

let questionNumber = 0;

const questions = [
    "Do you like me? 😊",
    "Are you sure? 😳",
    "Really? 💗",
    "Do you want to continue? 🥰"
];


// ===============================
// MOVE NO BUTTON
// ===============================

function moveNoButton() {

    const maxX = window.innerWidth - noBtn.offsetWidth - 20;
    const maxY = window.innerHeight - noBtn.offsetHeight - 20;

    const randomX = Math.random() * maxX;
    const randomY = Math.random() * maxY;

    noBtn.style.position = "fixed";
    noBtn.style.left = randomX + "px";
    noBtn.style.top = randomY + "px";
}


// ===============================
// RESET NO BUTTON
// ===============================

function resetNoButton() {

    noBtn.style.position = "";
    noBtn.style.left = "";
    noBtn.style.top = "";
}


// ===============================
// YES BUTTON
// ===============================

yesBtn.addEventListener("click", function () {

    // Babalik muna ang No button
    resetNoButton();

    questionNumber++;

    if (questionNumber < questions.length) {

        question.textContent = questions[questionNumber];

    } else {

        question.innerHTML = `
            💖 YAY! 💖<br>
            Thank you! 🥰
        `;

        yesBtn.style.display = "none";
        noBtn.style.display = "none";

        createHearts();

        setTimeout(function () {

            const restartBtn = document.createElement("button");

            restartBtn.textContent = "Restart 🔄";
            restartBtn.id = "restartBtn";

            document.querySelector(".container")
                .appendChild(restartBtn);

            restartBtn.addEventListener("click", function () {
                location.reload();
            });

        }, 1000);
    }
});


// ===============================
// NO BUTTON - COMPUTER
// ===============================

noBtn.addEventListener("mouseenter", function () {
    moveNoButton();
});


// ===============================
// NO BUTTON - PHONE
// ===============================

noBtn.addEventListener("touchstart", function (event) {

    event.preventDefault();

    moveNoButton();
});


// ===============================
// HEART ANIMATION
// ===============================

function createHearts() {

    for (let i = 0; i < 20; i++) {

        const heart = document.createElement("div");

        heart.classList.add("heart");

        heart.innerHTML = "💗";

        heart.style.left =
            Math.random() * 100 + "vw";

        heart.style.animationDuration =
            (2 + Math.random() * 3) + "s";

        document.body.appendChild(heart);

        setTimeout(function () {
            heart.remove();
        }, 5000);
    }
}