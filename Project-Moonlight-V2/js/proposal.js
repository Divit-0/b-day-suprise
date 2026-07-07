/* ==========================================================
   PROJECT MOONLIGHT
   FOREVER BEGINS
========================================================== */

const proposalScene = document.getElementById("proposalScene");
const proposalMoon = document.getElementById("proposalMoon");
const proposalQuote = document.getElementById("proposalQuote");
const proposalYes = document.getElementById("proposalYes");

const proposalLines = [

    "I searched",

    "the whole sky...",

    "for something",

    "as beautiful",

    "as you.",

    "I couldn't find it.",

    "Because...",

    "you were never",

    "in the sky.",

    "You were always...",

    "right here.",

    "Inside my heart.",

    "",

    "Papa...",

    "From the day",

    "you walked",

    "into my life...",

    "Home",

    "stopped being",

    "a place.",

    "It became",

    "a person.",

    "You.",

    "",

    "Every tomorrow",

    "I imagine...",

    "has you in it.",

    "",

    "So today...",

    "I have only",

    "one question",

    "left.",

    "",

    "Will you become...",

    "my forever?"
];

let proposalIndex = 0;

function startProposalScene() {

    proposalScene.classList.remove("hidden");
    proposalScene.classList.add("active");

    proposalQuote.innerHTML = "";

    proposalYes.classList.remove("show");

    proposalIndex = 0;

    proposalMoon.style.transform = "scale(1)";

    nextProposalLine();

}

function nextProposalLine() {

    if (proposalIndex >= proposalLines.length) {

        proposalYes.classList.add("show");

        return;

    }

    proposalQuote.innerHTML += proposalLines[proposalIndex] + "<br>";

    proposalIndex++;

    proposalQuote.classList.add("show");

    proposalQuote.scrollTop = proposalQuote.scrollHeight;

    setTimeout(nextProposalLine, 1700);

}

proposalYes.addEventListener("click", () => {

    proposalYes.disabled = true;

    proposalYes.innerHTML = "🖤 Yes, Always.";

    setTimeout(() => {

        proposalScene.classList.remove("active");
        proposalScene.classList.add("hidden");

        if (typeof startEndingScene === "function") {

            startEndingScene();

        }

    }, 2500);

});