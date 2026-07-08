/* ==========================================================
   PROJECT MOONLIGHT
   ENDING SCENE
   Version 1.1
========================================================== */

(() => {

    const endingScene = document.getElementById("endingScene");
    const endingMoon = document.getElementById("endingMoon");
    const endingText = document.getElementById("endingText");
    const endingSubtitle = document.getElementById("endingSubtitle");
    const fadeBlack = document.querySelector(".fadeBlack");
    const endingFinal = document.getElementById("endingFinal");


    const starCanvas = document.getElementById("starCanvas");

    if (!starCanvas) {
        console.warn("Ending canvas not found.");
        return;
    }

    const endingCtx = starCanvas.getContext("2d");

    let endingStars = [];
    let animationRunning = false;

    /* =============================================
       Resize Canvas
    ============================================= */

    function resizeEndingCanvas() {

        starCanvas.width = window.innerWidth;
        starCanvas.height = window.innerHeight;

    }

    window.addEventListener("resize", resizeEndingCanvas);

    resizeEndingCanvas();

    /* =============================================
       Create Stars
    ============================================= */

    function createStars() {

        endingStars = [];

        for (let i = 0; i < 450; i++) {

            endingStars.push({

                x: Math.random() * starCanvas.width,
                y: Math.random() * starCanvas.height,

                dx: Math.random() * starCanvas.width,
                dy: Math.random() * starCanvas.height,

                size: Math.random() * 2 + 1,
                alpha: Math.random()

            });

        }

    }

    /* =============================================
       Draw Stars
    ============================================= */

    function drawStars() {

        if (!animationRunning) return;

        endingCtx.clearRect(0, 0, starCanvas.width, starCanvas.height);

        endingStars.forEach((star) => {

            star.x += (star.dx - star.x) * 0.015;
            star.y += (star.dy - star.y) * 0.015;

            endingCtx.beginPath();

            endingCtx.fillStyle = `rgba(255,255,255,${star.alpha})`;

            endingCtx.arc(
                star.x,
                star.y,
                star.size,
                0,
                Math.PI * 2
            );

            endingCtx.fill();

        });

        requestAnimationFrame(drawStars);

    }

    /* =============================================
       Create Letter Targets
    ============================================= */

    function createLetterTargets() {

        const tempCanvas = document.createElement("canvas");

        tempCanvas.width = starCanvas.width;
        tempCanvas.height = starCanvas.height;

        const tempCtx = tempCanvas.getContext("2d");

        tempCtx.fillStyle = "#ffffff";
        tempCtx.textAlign = "center";
        tempCtx.textBaseline = "middle";
        tempCtx.font = "bold 180px Arial";

        tempCtx.fillText(
            "D 🖤 A",
            tempCanvas.width / 2,
            tempCanvas.height / 2
        );

        const image = tempCtx.getImageData(
            0,
            0,
            tempCanvas.width,
            tempCanvas.height
        ).data;

        const points = [];

        for (let y = 0; y < tempCanvas.height; y += 8) {

            for (let x = 0; x < tempCanvas.width; x += 8) {

                const index = (y * tempCanvas.width + x) * 4;

                if (image[index + 3] > 150) {

                    points.push({ x, y });

                }

            }

        }

        return points;

    }

    /* =============================================
       Move Stars
    ============================================= */

    function moveStarsToLetters() {

        const points = createLetterTargets();

        endingStars.forEach((star, index) => {

            const point = points[index % points.length];

            star.dx = point.x;
            star.dy = point.y;

        });

    }

    /* =============================================
       Public Function
    ============================================= */

    window.startEndingScene = function () {

        if (!endingScene) return;

        endingScene.classList.remove("hidden");
        endingScene.classList.add("active");

        endingText.classList.remove("show");
        endingSubtitle.classList.remove("show");
        endingFinal.classList.remove("show");
        fadeBlack.classList.remove("show");

        endingMoon.classList.remove("zoom");

        animationRunning = true;

        createStars();

        drawStars();

        /* Moon Zoom */

        /* Moon Zoom */

        setTimeout(() => {

            endingMoon.classList.add("zoom");

        }, 1000);

        /* Stars become D 🖤 A */

        setTimeout(() => {

            moveStarsToLetters();

        }, 5000);

        /* D 🖤 A */

        setTimeout(() => {

            endingText.classList.add("show");

        }, 8500);

        /* Forever Begins */

        setTimeout(() => {

            endingSubtitle.classList.add("show");

        }, 10500);

        /* Happy Birthday */

        setTimeout(() => {

            endingFinal.classList.add("show");

        }, 12500);

        /* Fade Out */

        setTimeout(() => {

            fadeBlack.classList.add("show");

        }, 17000);

    };

})();