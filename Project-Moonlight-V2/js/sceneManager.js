/* ==========================================================
   PROJECT MOONLIGHT
   Scene Manager
   Version 5.0
========================================================== */

const SceneManager = {

    currentScene: null,

    scenes: {},

    register(name, element) {

        this.scenes[name] = element;

    },

    hideAll() {

        Object.values(this.scenes).forEach(scene => {

            if (!scene) return;

            scene.classList.add("hidden");

            scene.classList.remove("active");

            scene.style.opacity = "0";

        });

    },

    goto(name) {

        this.hideAll();

        const scene = this.scenes[name];

        if (!scene) {

            console.warn("Scene not found:", name);

            return;

        }

        scene.classList.remove("hidden");

        requestAnimationFrame(() => {

            scene.classList.add("active");

            scene.style.opacity = "1";

        });

        this.currentScene = name;

        console.log("Current Scene:", name);

    }

};