let userName = prompt("Please enter your name:");
let currentHour = new Date().getHours();
let greeting = "";

if (currentHour < 12) {
    greeting = `Good morning, ${userName}!`;
} else if (currentHour < 18) {
    greeting = `Good afternoon, ${userName}!`;
} else {
    greeting = `Good evening, ${userName}!`;
}

console.log(greeting);

let birthYear = prompt("Please enter your birth year:");
let age = 2026 - Number(birthYear);
let daysLived = age * 365;

console.log(`You have lived for approximately ${daysLived} days!`);

if (age >= 18) {
    console.log("You are an adult.");
} else {
    console.log("You are a minor.");
}

// ==========================================
// Week 11: DOM & Dynamic Dark Mode Toggle
// ==========================================
const themeButton = document.querySelector("#theme-toggle");

if (themeButton) {
    themeButton.addEventListener("click", function () {
        document.body.classList.toggle("dark-mode");
    });
}

// ==========================================
// Week 12: Step 1 - Hobby List Rendering
// ==========================================
const hobbies = ["Painting", "Music", "Coding", "Reading"];
const listContainer = document.getElementById("hobby-list");

if (listContainer) {
    const ul = document.createElement("ul");

    for (let i = 0; i < hobbies.length; i++) {
        const li = document.createElement("li");
        li.textContent = hobbies[i];
        ul.appendChild(li);
    }

    listContainer.appendChild(ul);
}

// ==========================================
// Week 12 & 13: Hobby Gallery & Parallel Array Sync
// ==========================================
const galleryImages = [
    "https://picsum.photos/id/1015/300/200",
    "https://picsum.photos/id/1025/300/200",
    "https://picsum.photos/id/1069/300/200"
];

const galleryDescriptions = [
    "Scenic mountain and river view — inspiration for landscape painting.",
    "Cozy puppy portrait — relaxing with pets and music.",
    "Vibrant jellyfish in deep water — curiosity and exploring new ideas."
];

let currentIndex = 0;

const galleryImg = document.getElementById("gallery-img");
const galleryDesc = document.getElementById("gallery-desc");
const nextBtn = document.getElementById("next-btn");

if (nextBtn && galleryImg) {
    // Sync initial caption with index 0 if #gallery-desc exists
    if (galleryDesc && galleryDescriptions[currentIndex]) {
        galleryDesc.textContent = galleryDescriptions[currentIndex];
    }

    nextBtn.addEventListener("click", function () {
        currentIndex++;

        if (currentIndex >= galleryImages.length) {
            currentIndex = 0;
        }

        galleryImg.src = galleryImages[currentIndex];

        if (galleryDesc && galleryDescriptions[currentIndex]) {
            galleryDesc.textContent = galleryDescriptions[currentIndex];
        }
    });
}