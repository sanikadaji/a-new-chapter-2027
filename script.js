
let selectedPerson = "";
let selectedWish = "";

const wishes = {
    "Best Friend": [
        "May this year bring you happiness, success and beautiful memories. 💗",
        "Another year of friendship, laughter and unforgettable moments. ✨",
        "Keep smiling, dreaming and shining. You deserve the best! 🌸"
    ],

    "Friend": [
        "Wishing you a year full of happiness, success and new beginnings. 🌷",
        "May every day bring you new reasons to smile. ✨",
        "Hope this year is filled with wonderful memories and achievements. 💕"
    ],

    "Mummy": [
        "May your year be filled with good health, peace and happiness. ❤️",
        "You deserve all the love and beautiful moments in the world. 🩷",
        "May every day bring you smiles, blessings and endless joy. 🌸"
    ],

    "Papa": [
        "Wishing you good health, success and happiness this year. 💙",
        "May this year bring you peace and wonderful achievements. ⭐",
        "Thank you for always guiding me. Have a beautiful year ahead! ✨"
    ],

    "Sister": [
        "May all your dreams come true and your smile shine brighter. 🦋",
        "Wishing you success, laughter and beautiful memories. 💗",
        "Keep growing, glowing and achieving great things. 🌸"
    ],

    "Brother": [
        "May this year bring you success, happiness and exciting adventures. ⭐",
        "Keep working towards your dreams. Wishing you the best! 💙",
        "May your year be full of achievements and happy moments. ✨"
    ],

    "Other Family Member": [
        "Wishing you happiness, good health and endless blessings. ❤️",
        "May your home always be filled with love and laughter. 🌸",
        "May this year bring peace, success and beautiful memories. ✨"
    ]
};

function showChoices() {
    document.getElementById("welcome").style.display = "none";
    document.getElementById("choices").style.display = "flex";
}

function selectPerson(person) {
    selectedPerson = person;

    document.getElementById("choices").style.display = "none";
    document.getElementById("nameScreen").style.display = "flex";

    document.getElementById("personText").innerText =
        "Enter the name of your " + person;

    document.getElementById("personName").value = "";
}

function showWish() {
    let name = document.getElementById("personName").value.trim();

    if (name === "") {
        alert("Please enter a name!");
        return;
    }

    document.getElementById("nameScreen").style.display = "none";
    document.getElementById("wishScreen").style.display = "flex";
}

function createAnother() {
    document.getElementById("greetingScreen").style.display = "none";
    document.getElementById("welcome").style.display = "flex";

    document.getElementById("personName").value = "";
    selectedPerson = "";
    selectedWish = "";
}

function downloadCard() {
    let card = document.querySelector(".greeting-card");

    html2canvas(card, {
        scale: 2,
        backgroundColor: null
    }).then(function(canvas) {

        let link = document.createElement("a");

        let name = document.getElementById("personName").value.trim();

        link.download = "New-Year-2027-" + name + ".png";
        link.href = canvas.toDataURL("image/png");

        link.click();
    });
}
async function shareCard() {

    let card = document.querySelector(".greeting-card");

    let canvas = await html2canvas(card, {
        scale: 2,
        backgroundColor: null
    });

    let blob = await new Promise(resolve => {
        canvas.toBlob(resolve, "image/png");
    });

    let file = new File(
        [blob],
        "New-Year-2027-Greeting.png",
        { type: "image/png" }
    );

    if (navigator.canShare && navigator.canShare({ files: [file] })) {

        await navigator.share({
            title: "Happy New Year 2027",
            text: "A special New Year greeting for you! ✨",
            files: [file]
        });

    } else {
        alert("Image sharing is not supported here. Please download your card and share it manually.");
    }
}
function surpriseWish() {
    let personWishes = wishes[selectedPerson];

    selectedWish = personWishes[
        Math.floor(Math.random() * personWishes.length)
    ];

    displayGreeting();
}

function chooseWish() {
    let personWishes = wishes[selectedPerson];

    let wishNumber = prompt(
        "Choose your wish:\n\n" +
        "1. " + personWishes[0] + "\n\n" +
        "2. " + personWishes[1] + "\n\n" +
        "3. " + personWishes[2] + "\n\n" +
        "Enter 1, 2 or 3:"
    );

    if (wishNumber === "1" || wishNumber === "2" || wishNumber === "3") {
        selectedWish = personWishes[Number(wishNumber) - 1];
        displayGreeting();
    } else {
        alert("Please select 1, 2 or 3.");
    }
}

function displayGreeting() {
    let name = document.getElementById("personName").value.trim();

    document.getElementById("wishScreen").style.display = "none";
    document.getElementById("greetingScreen").style.display = "flex";

    document.getElementById("greetingName").innerText = "Dear " + name;
    document.getElementById("relationshipText").innerText =
    "A special New Year wish for my " + selectedPerson + " ♡";
    document.getElementById("greetingMessage").innerText = selectedWish;
}
function goBackToWishes() {
    document.getElementById("greetingScreen").style.display = "none";
    document.getElementById("wishScreen").style.display = "flex";
}
function updateCountdown() {
    let newYear = new Date("January 1, 2027 00:00:00").getTime();
    let now = new Date().getTime();

    let difference = newYear - now;

    if (difference <= 0) {
        document.getElementById("timer").innerText =
            "Happy New Year 2027! 🎉";
        return;
    }

    let days = Math.floor(difference / (1000 * 60 * 60 * 24));
    let hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
    let minutes = Math.floor((difference / (1000 * 60)) % 60);
    let seconds = Math.floor((difference / 1000) % 60);

    document.getElementById("timer").innerText =
        days + " Days " + hours + " Hours " +
        minutes + " Minutes " + seconds + " Seconds";
}

updateCountdown();
setInterval(updateCountdown, 1000);
function toggleMusic() {
    let music = document.getElementById("newYearMusic");
    let button = document.getElementById("musicButton");

    if (music.paused) {
        music.play();
        button.innerText = "🔊 Pause Music";
    } else {
        music.pause();
        button.innerText = "🎵 Play Music";
    }
}
function backToWelcome() {
    document.getElementById("choices").style.display = "none";
    document.getElementById("welcome").style.display = "flex";
}
function backToChoices() {
    document.getElementById("nameScreen").style.display = "none";
    document.getElementById("choices").style.display = "flex";
}
function backToName() {
    document.getElementById("wishScreen").style.display = "none";
    document.getElementById("nameScreen").style.display = "flex";
}
function copyWish() {
    let name = document.getElementById("personName").value.trim();

    let message =
        "Happy New Year 2027! ✨\n\n" +
        "Dear " + name + ",\n\n" +
        selectedWish + "\n\n" +
        "With lots of love ♡";

    navigator.clipboard.writeText(message)
        .then(function() {
            alert("Your greeting has been copied! ♡");
        })
        .catch(function() {
            alert("Please use the Download Card option instead.");
        });
}
