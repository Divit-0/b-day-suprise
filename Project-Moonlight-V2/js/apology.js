/* ==========================================================
   PROJECT MOONLIGHT
   APOLOGY REMASTERED
========================================================== */

const apologyScene = document.getElementById("apologyScene");
const apologyText = document.getElementById("apologyText");
const continueApology = document.getElementById("continueApology");

/* ==========================================
   LOAD APOLOGY
========================================== */

let paragraphs = [];

async function loadApology() {

    try {

        const response = await fetch("assets/apology/apology.txt");

        if (!response.ok) throw new Error();

        const text = await response.text();

        paragraphs = text
            .split(/\n\s*\n/)
            .map(p => p.trim())
            .filter(p => p.length > 0);

    }

    catch {

        paragraphs = [

            "Papa...",

            "I know I haven't been the easiest person lately.",

            "Sometimes my actions hurt you even though my heart never wanted to.",

            "I never stopped loving you... I only forgot how to show it properly.",

            "Thank you for staying beside me even when I made things difficult.",

            "If you'll allow me... I'd like to start again."

        ];

    }

}

/* ==========================================
   START
========================================== */

async function startApologyScene() {

    await loadApology();

    apologyScene.classList.remove("hidden");
    apologyScene.classList.add("active");

    apologyText.innerHTML = "";

    continueApology.style.display = "none";

    showParagraph(0);

}

/* ==========================================
   PARAGRAPH ANIMATION
========================================== */

function showParagraph(index) {

    if (index >= paragraphs.length) {

        setTimeout(() => {

            continueApology.style.display = "block";

        }, 800);

        return;

    }

    const p = document.createElement("div");

    p.className = "apologyParagraph";

    p.textContent = paragraphs[index];

    apologyText.appendChild(p);

    requestAnimationFrame(() => {

        p.classList.add("show");

    });

    apologyText.scrollTop = apologyText.scrollHeight;



    const delay = Math.max(500, paragraphs[index].length * 20);

    setTimeout(() => {

        showParagraph(index + 1);

    }, delay);

}

/* ==========================================
   CONTINUE
========================================== */

continueApology.addEventListener("click", () => {

    continueApology.disabled = true;

    apologyScene.style.opacity = "0";

    setTimeout(() => {

        apologyScene.classList.remove("active");
        apologyScene.classList.add("hidden");

        apologyScene.style.opacity = "1";

        continueApology.disabled = false;

        if (typeof startHopeScene === "function") {

            startHopeScene();

        }

    }, 1000);

});