/* ==========================================================
   PROJECT MOONLIGHT
   APOLOGY SCENE
========================================================== */

let apology = "";
let apologyIndex = 0;
let apologyTimer = null;

const apologyScene = document.getElementById("apologyScene");
const apologyText = document.getElementById("apologyText");
const continueApology = document.getElementById("continueApology");

/* ========================================== */

async function loadApology() {

    try {

        const response = await fetch("assets/apology/apology.txt");

        if (!response.ok) {

            throw new Error("Unable to load apology.");

        }

        apology = await response.text();

    }

    catch {

        apology = "I'm sorry...";

    }

}

/* ========================================== */

async function startApologyScene() {

    await loadApology();

    apologyScene.classList.remove("hidden");

    apologyScene.style.opacity = "0";

    requestAnimationFrame(() => {

        apologyScene.style.transition = "opacity .8s ease";

        apologyScene.style.opacity = "1";

    });

    apologyText.textContent = "";

    apologyIndex = 0;

    apologyText.scrollTop = 0;

    continueApology.classList.remove("show");

    startApologyTyping();

}

/* ========================================== */

function startApologyTyping() {

    if (apologyTimer) {

        clearTimeout(apologyTimer);

    }

    typeNextApologyCharacter();

}

/* ========================================== */

function typeNextApologyCharacter() {

    if (apologyIndex >= apology.length) {

        continueApology.classList.add("show");

        return;

    }

    apologyText.textContent += apology.substr(apologyIndex, 3);

    apologyIndex += 3;

    apologyTimer = setTimeout(typeNextApologyCharacter, 10);

}

/* ========================================== */

apologyText.addEventListener("click", () => {

    if (apologyIndex < apology.length) {

        clearTimeout(apologyTimer);

        apologyText.textContent = apology;

        apologyIndex = apology.length;

        continueApology.classList.add("show");

    }

});

/* ========================================== */

continueApology.addEventListener("click", () => {

    continueApology.disabled = true;

    apologyScene.style.opacity = "0";

    setTimeout(() => {

        apologyScene.classList.add("hidden");

        apologyScene.style.opacity = "1";

        continueApology.disabled = false;

        continueApology.classList.remove("show");

        if (typeof startHopeScene === "function") {

            startHopeScene();

        }

    }, 1000);

});