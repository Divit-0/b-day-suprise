/* ==========================================================
   PROJECT MOONLIGHT V2
   Version 0.2.1
   Gallery System
========================================================== */

const memories = [

    {
        image: "assets/gallery/1.jpeg",
        title: "Our First Memory 🖤",
        caption: "This will become one of our favourite memories forever."
    },

    {
        image: "assets/gallery/2.jpeg",
        title: "Smiles We Shared ✨",
        caption: "Every smile with you became another reason to love life."
    },

    {
        image: "assets/gallery/3.jpeg",
        title: "You & Me 🌙",
        caption: "No matter where we were, my favourite place was beside you."
    },

    {
        image: "assets/gallery/4.jpeg",
        title: "Forever Begins ❤️",
        caption: "Some moments deserve to be remembered forever."
    },

    {
        image: "assets/gallery/5.jpeg",
        title: "My Safe Place 🖤",
        caption: "You became the calm in every storm."
    },

    {
        image: "assets/gallery/6.jpeg",
        title: "To Many More Memories ✨",
        caption: "This is only the beginning of our journey together."
    }

];

let currentMemory = 0;

const image =
    document.getElementById("galleryImage");

const title =
    document.getElementById("galleryTitle");

const caption =
    document.getElementById("galleryCaption");

const previous =
    document.getElementById("previousMemory");

const next =
    document.getElementById("nextMemory");

/* ==========================================
   LOAD MEMORY
========================================== */

function loadGallery() {

    showMemory(currentMemory);

}

/* ==========================================
   SHOW MEMORY
========================================== */

function showMemory(index) {

    const memory = memories[index];

    image.style.opacity = 0;

    title.style.opacity = 0;

    caption.style.opacity = 0;

    setTimeout(() => {

        image.src = memory.image;

        title.textContent = memory.title;

        caption.textContent = memory.caption;

        image.style.opacity = 1;

        title.style.opacity = 1;

        caption.style.opacity = 1;

    }, 250);

}

/* ==========================================
   NEXT
========================================== */

next.addEventListener("click", () => {

    currentMemory++;

    if (currentMemory >= memories.length) {
        showLetterIntro();
        return;
    }
    
    showMemory(currentMemory);

});

/* ==========================================
   PREVIOUS
========================================== */

previous.addEventListener("click", () => {

    currentMemory--;

    if (currentMemory < 0) {

        currentMemory = memories.length - 1;

    }

    showMemory(currentMemory);

});