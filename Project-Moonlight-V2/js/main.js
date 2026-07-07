/* ==========================================================
   PROJECT MOONLIGHT V2
   Version 0.3.0
========================================================== */

document.addEventListener("DOMContentLoaded", () => {
    /* ==========================================
       REGISTER SCENES
    ========================================== */

    /* ==========================================
       ELEMENTS
    ========================================== */

    const intro = document.getElementById("intro");
    const birthday = document.getElementById("birthday");
    const memoryIntro = document.getElementById("memoryIntro");
    const galleryScene = document.getElementById("galleryScene");
    const letterIntro = document.getElementById("letterIntro");

    const moon = document.getElementById("moon");
    const touchButton = document.getElementById("touchMoon");

    const lines = document.querySelectorAll(".line");
    const nickname = document.getElementById("nickname");

    const beginJourney = document.getElementById("beginJourney");
    const openLetter = document.getElementById("openLetter");

    if (!intro || !birthday || !moon || !touchButton) {
        console.error("Main scene elements are missing.");
        return;
    }

    /* ==========================================
       NICKNAMES
    ========================================== */

    const nicknames = [

        "Papa 🖤",

        "Patteyyy 🖤",

        "Thangapulla 🖤",

        "Thangamailyeaaa 🖤",

        "Panjehhhh 🖤",

        "Panjumitaaiiii 🖤",

        "En Pondatieaaaaa 🖤💋"



    ];

    /* ==========================================
       INTRO TEXT
    ========================================== */

    lines.forEach((line, index) => {

        setTimeout(() => {

            line.style.opacity = "1";
            line.style.transform = "translateY(0)";

        }, index * 1200);

    });

    /* ==========================================
       TOUCH THE MOON
    ========================================== */
    const bgMusic = document.getElementById("bgMusic");

    touchButton.addEventListener("click", () => {
        console.log("Touch Moon clicked");

        bgMusic.volume = 0.4;

        bgMusic.play().catch(err => console.log(err));

        touchButton.disabled = true;

        touchButton.style.opacity = "0";

        moon.style.transform = "scale(8)";
        moon.style.opacity = "0";

        document.body.style.background = "#ffffff";

        setTimeout(() => {

            intro.classList.add("hidden");

            birthday.classList.remove("hidden");

            document.body.style.background = "#03030A";

            startBirthday();

        }, 1800);

    });

    /* ==========================================
       BIRTHDAY
    ========================================== */

    function startBirthday() {

        let current = 0;

        nickname.textContent = nicknames[current];

        const timer = setInterval(() => {

            nickname.style.opacity = "0";

            setTimeout(() => {

                current++;

                if (current < nicknames.length) {

                    nickname.textContent = nicknames[current];
                    nickname.style.opacity = "1";

                } else {

                    clearInterval(timer);

                    showMemoryIntro();

                }

            }, 400);

        }, 2200);

    }

    /* ==========================================
       MEMORY INTRO
    ========================================== */

    function showMemoryIntro() {

        birthday.style.opacity = "0";

        setTimeout(() => {

            birthday.classList.add("hidden");

            memoryIntro.classList.remove("hidden");

            memoryIntro.style.opacity = "0";

            requestAnimationFrame(() => {

                memoryIntro.style.opacity = "1";

            });

        }, 900);

    }

    /* ==========================================
       BEGIN JOURNEY
    ========================================== */

    beginJourney.addEventListener("click", () => {

        memoryIntro.style.opacity = "0";

        setTimeout(() => {

            memoryIntro.classList.add("hidden");

            galleryScene.classList.remove("hidden");

            galleryScene.style.opacity = "0";

            requestAnimationFrame(() => {

                galleryScene.style.opacity = "1";

            });

            if (typeof loadGallery === "function") {

                loadGallery();

            }

        }, 900);

    });

    /* ==========================================
       OPEN LETTER
    ========================================== */

    openLetter.addEventListener("click", () => {

        letterIntro.style.opacity = "0";

        setTimeout(() => {

            letterIntro.classList.add("hidden");

            if (typeof startLetter === "function") {

                startLetter();

            }

        }, 800);

    });

});

/* ==========================================
   GLOBAL FUNCTION
   Gallery will call this after last image
========================================== */

function showLetterIntro() {

    const gallery = document.getElementById("galleryScene");

    const intro = document.getElementById("letterIntro");

    gallery.style.opacity = "0";

    setTimeout(() => {

        gallery.classList.add("hidden");

        intro.classList.remove("hidden");

        intro.style.opacity = "0";

        requestAnimationFrame(() => {

            intro.style.opacity = "1";

        });

    }, 800);

}