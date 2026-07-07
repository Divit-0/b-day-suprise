/* ==========================================================
   PROJECT MOONLIGHT
   Rain Scene V4.3
========================================================== */

(() => {

    const rainScene = document.getElementById("rainScene");
    const rainCanvas = document.getElementById("rainCanvas");
    const rainQuote = document.getElementById("rainQuote");
    const rainContinue = document.getElementById("rainContinue");
    const lightning = document.getElementById("lightning");

    if (!rainCanvas) {
        console.warn("Rain canvas not found.");
        return;
    }

    const rainCtx = rainCanvas.getContext("2d");

    let drops = [];
    let animationRunning = false;

    /* ========================================= */

    function resizeRainCanvas() {

        rainCanvas.width = window.innerWidth;
        rainCanvas.height = window.innerHeight;

    }

    window.addEventListener("resize", resizeRainCanvas);

    resizeRainCanvas();

    /* ========================================= */

    function createRain() {

        drops = [];

        for (let i = 0; i < 1000; i++) {

            drops.push({

                x: Math.random() * rainCanvas.width,
                y: Math.random() * rainCanvas.height,

                length: 10 + Math.random() * 18,
                speed: 12 + Math.random() * 10,

                opacity: 0.15 + Math.random() * 0.45,
                wind: 2 + Math.random() * 2

            });

        }

    }

    /* ========================================= */

    function animateRain() {

        if (!animationRunning) return;

        rainCtx.clearRect(0, 0, rainCanvas.width, rainCanvas.height);

        rainCtx.lineWidth = 1.2;

        for (const d of drops) {

            rainCtx.beginPath();

            rainCtx.strokeStyle = `rgba(220,230,255,${d.opacity})`;

            rainCtx.moveTo(d.x, d.y);

            rainCtx.lineTo(
                d.x - d.wind,
                d.y + d.length
            );

            rainCtx.stroke();

            d.x -= d.wind;
            d.y += d.speed;

            if (d.y > rainCanvas.height) {

                d.y = -30;
                d.x = Math.random() * rainCanvas.width;

            }

        }

        requestAnimationFrame(animateRain);

    }

    /* ========================================= */

    function flashLightning() {

        if (!lightning) return;

        lightning.style.transition = "none";
        lightning.style.opacity = "0.95";

        setTimeout(() => {

            lightning.style.transition = ".15s";
            lightning.style.opacity = "0";

        }, 80);

        setTimeout(() => {

            lightning.style.transition = "none";
            lightning.style.opacity = ".45";

            setTimeout(() => {

                lightning.style.transition = ".3s";
                lightning.style.opacity = "0";

            }, 60);

        }, 220);

    }

    /* ========================================= */

    function randomLightning() {

        if (!animationRunning) return;

        flashLightning();

        const next = 5000 + Math.random() * 7000;

        setTimeout(randomLightning, next);

    }

    /* ========================================= */
    window.startRainScene = function () {

        rainScene.classList.remove("hidden");
        rainScene.classList.add("active");

        rainQuote.classList.remove("show");
        rainContinue.classList.remove("show");

        animationRunning = true;

        createRain();
        animateRain();

        if (!rainScene) return;

        rainScene.classList.add("active");

        rainQuote.classList.remove("show");
        rainContinue.classList.remove("show");

        animationRunning = true;

        createRain();
        animateRain();

        setTimeout(() => {

            rainQuote.textContent = "";

        }, 600);

        setTimeout(() => {

            rainQuote.textContent =
                `Sometimes...

love isn't hurt

because we stop loving.

It's hurt...

because

we stop understanding.`;

            rainQuote.classList.add("show");

        }, 3500);

        setTimeout(() => {

            rainContinue.classList.add("show");

        }, 9000);

        randomLightning();

    };

    /* ========================================= */

    if (rainContinue) {

        rainContinue.addEventListener("click", () => {

            animationRunning = false;

            rainScene.classList.remove("active");
            rainScene.classList.add("hidden");

            if (typeof startApologyScene === "function") {

                startApologyScene();

            }

        });

    }

})();