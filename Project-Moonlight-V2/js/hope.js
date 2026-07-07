/* ==========================================================
   PROJECT MOONLIGHT
   HOPE SCENE
   Version 5.2
========================================================== */

const hopeScene = document.getElementById("hopeScene");
const hopeMoon = document.getElementById("hopeMoon");
const hopeStars = document.getElementById("hopeStars");
const hopeQuote = document.getElementById("hopeQuote");
const hopeContinue = document.getElementById("hopeContinue");

/* ==========================================================
   START HOPE
========================================================== */

function startHopeScene() {

    hopeScene.classList.remove("hidden");
    hopeScene.classList.add("active");

    hopeMoon.classList.remove("show");
    hopeStars.classList.remove("show");
    hopeQuote.classList.remove("show");
    hopeContinue.classList.remove("show");

    hopeQuote.textContent = "";

    /* Moon appears */

    setTimeout(() => {

        hopeMoon.classList.add("show");

    }, 1200);

    /* Stars slowly return */

    setTimeout(() => {

        hopeStars.classList.add("show");

    }, 2600);

    /* Quote */

    setTimeout(() => {

        hopeQuote.textContent =

            `Every storm ends...

if two hearts

choose to stay.`;

        hopeQuote.classList.add("show");

    }, 4300);

    /* Continue button */

    setTimeout(() => {

        hopeContinue.classList.add("show");

    }, 7200);

}

/* ==========================================================
   CONTINUE
========================================================== */

hopeContinue.addEventListener("click", () => {

    hopeScene.style.opacity = "0";

    setTimeout(() => {



        hopeScene.classList.remove("active");
        hopeScene.classList.add("hidden");

        hopeScene.style.opacity = "1";

        /* Proposal starts here */

        if (typeof startProposalScene === "function") {

            startProposalScene();

        }

    }, 1200);

});