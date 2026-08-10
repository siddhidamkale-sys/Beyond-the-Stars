// ================================
// Smooth Scroll
// ================================

const startBtn = document.getElementById("startBtn");
const planetSection = document.getElementById("planets");

startBtn.addEventListener("click", function () {

    planetSection.scrollIntoView({
        behavior: "smooth"
    });

});


// ================================
// Mission Form
// ================================

const form = document.getElementById("missionForm");
const message = document.getElementById("successMessage");

form.addEventListener("submit", function (event) {

    event.preventDefault();

    message.innerHTML =
        "🎉 Mission Registered Successfully!<br>See you Beyond the Stars, Commander! 🚀";

    launchConfetti();

    form.reset();

});
// ================================
// Confetti Effect
// ================================

function launchConfetti() {

    for (let i = 0; i < 30; i++) {

        const confetti = document.createElement("div");

        confetti.classList.add("confetti");

        confetti.style.left = Math.random() * window.innerWidth + "px";

        confetti.style.backgroundColor =
            `hsl(${Math.random() * 360},100%,60%)`;

        confetti.style.animationDuration =
            (2 + Math.random()) + "s";

        document.body.appendChild(confetti);

        setTimeout(function () {

            confetti.remove();

        },3000);

    }

}