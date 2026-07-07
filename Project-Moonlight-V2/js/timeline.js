/* ==========================================================
   PROJECT MOONLIGHT
   Timeline Engine
   Version 5.1
========================================================== */

class Timeline {

    constructor() {

        this.steps = [];

    }

    wait(ms) {

        this.steps.push(() => {

            return new Promise(resolve => {

                setTimeout(resolve, ms);

            });

        });

        return this;

    }

    call(fn) {

        this.steps.push(() => {

            fn();

            return Promise.resolve();

        });

        return this;

    }

    async play() {

        for (const step of this.steps) {

            await step();

        }

    }

}