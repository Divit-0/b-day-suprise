/* ==========================================================
   PROJECT MOONLIGHT V2
   Version 0.3.2
   LETTER SCENE
========================================================== */

let letter = "";
let typingIndex = 0;
let typingTimer = null;

/* ==========================================
   ELEMENTS
========================================== */

const letterScene = document.getElementById("letterScene");
const letterText = document.getElementById("letterText");
const continueButton = document.getElementById("continueAfterLetter");
const paper = document.querySelector(".paper");

/* ==========================================
   LOAD LETTER
========================================== */

async function loadLetter() {

    try {

        const response = await fetch("assets/letter/letter.txt");

        if (!response.ok) {

            throw new Error("Unable to load letter.txt");

        }

        letter = await response.text();

    }

    catch (error) {

        console.error(error);

        letter =
            `Dear Papa 🖤,

Happy Birthday.

If you can read this...

then it means my heart reached yours.

Love,

D 🖤 A`;

    }

}

/* ==========================================
   START LETTER
========================================== */

async function startLetter() {

    await loadLetter();

    letterScene.classList.remove("hidden");

    letterScene.style.opacity = "0";

    requestAnimationFrame(() => {

        letterScene.style.transition = "opacity .8s ease";

        letterScene.style.opacity = "1";

    });

    letterText.textContent = "";

    typingIndex = 0;

    continueButton.classList.remove("show");
    startTyping();

}

/* ==========================================
   TYPEWRITER
========================================== */

function startTyping() {

    if (typingTimer) {

        clearTimeout(typingTimer);

    }

    typeNextCharacter();

}

function typeNextCharacter() {

    if (typingIndex >= letter.length) {

        continueButton.classList.add("show");
        return;

    }

    letterText.textContent += letter.substr(typingIndex, 3);

    typingIndex += 3;

    typingTimer = setTimeout(typeNextCharacter, 12);

}

/* ==========================================
   SKIP TYPING
========================================== */

letterText.addEventListener("click", () => {

    if (typingIndex < letter.length) {

        clearTimeout(typingTimer);

        letterText.textContent = letter;

        typingIndex = letter.length;

        continueButton.style.display = "block";

    }

});

/* ==========================================
   CONTINUE
========================================== */

continueButton.addEventListener("click", () => {

    /* Prevent double clicks */

    continueButton.disabled = true;

    continueButton.style.pointerEvents = "none";

    continueButton.style.opacity = "0";

    /* Fold the paper */

    paper.classList.add("fold");

    /* Small pause before the wind */

    setTimeout(() => {

        paper.classList.add("fly");

    }, 900);

    /* Fade entire letter scene */

    setTimeout(() => {

        letterScene.style.transition = "opacity 1.5s ease";

        letterScene.style.opacity = "0";

    }, 2500);

    /* Switch to rain */

    setTimeout(() => {

        letterScene.classList.add("hidden");

        paper.classList.remove("fold");
        paper.classList.remove("fly");

        letterScene.style.opacity = "1";

        continueButton.disabled = false;
        continueButton.style.pointerEvents = "auto";
        continueButton.style.opacity = "1";

        // if (typeof startRainScene === "function") {

        //     startRainScene();

        // }
        console.log("Going to Rain...");

        if (typeof startRainScene === "function") {

            console.log("Rain function found.");

            startRainScene();

        } else {

            console.log("Rain function NOT found.");

        }

    }, 4000);

});