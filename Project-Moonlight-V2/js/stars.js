/* ===========================================================
   PROJECT MOONLIGHT V2
   UPDATE #1
=========================================================== */

const canvas = document.getElementById("stars");
const ctx = canvas.getContext("2d");

let stars = [];
let shootingStars = [];

function resizeCanvas() {

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

}

window.addEventListener("resize", resizeCanvas);
resizeCanvas();

/* ============================
   CREATE STARS
============================ */

function createStars() {

    stars = [];

    for (let i = 0; i < 350; i++) {

        stars.push({

            x: Math.random() * canvas.width,

            y: Math.random() * canvas.height,

            radius: Math.random() * 2,

            alpha: Math.random(),

            speed: Math.random() * 0.02 + 0.005

        });

    }

}

/* ============================
   SHOOTING STAR
============================ */

function createShootingStar() {

    shootingStars.push({

        x: Math.random() * canvas.width,

        y: Math.random() * canvas.height * 0.4,

        length: Math.random() * 120 + 80,

        speed: Math.random() * 10 + 8,

        alpha: 1

    });

}

setInterval(createShootingStar, 4000);

/* ============================
   DRAW
============================ */

function drawStars() {

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    /* Normal Stars */

    stars.forEach(star => {

        star.alpha += (Math.random() - 0.5) * star.speed;

        if (star.alpha < 0.2) star.alpha = 0.2;
        if (star.alpha > 1) star.alpha = 1;

        ctx.beginPath();

        ctx.arc(

            star.x,

            star.y,

            star.radius,

            0,

            Math.PI * 2

        );

        ctx.fillStyle = `rgba(255,255,255,${star.alpha})`;

        ctx.fill();

    });

    /* Shooting Stars */

    shootingStars.forEach((star, index) => {

        ctx.beginPath();

        ctx.moveTo(star.x, star.y);

        ctx.lineTo(

            star.x - star.length,

            star.y + star.length * 0.35

        );

        ctx.strokeStyle = `rgba(255,255,255,${star.alpha})`;

        ctx.lineWidth = 2;

        ctx.stroke();

        star.x += star.speed;
        star.y += star.speed * 0.35;

        star.alpha -= 0.01;

        if (star.alpha <= 0) {

            shootingStars.splice(index, 1);

        }

    });

    requestAnimationFrame(drawStars);

}

/* ============================
   START
============================ */

createStars();

drawStars();