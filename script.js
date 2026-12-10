
/* =================================
   1. OPEN BIRTHDAY SURPRISE
================================= */

const song = document.getElementById("birthdaySong");

function updateMusicPlayer() {

    const button = document.getElementById("musicButton");
    const musicCard = document.querySelector(".music-card");

    if (!song || !button || !musicCard) return;

    if (song.paused) {

        button.textContent = "♫ Play Music";

        musicCard.classList.remove("is-playing");

    } else {

        button.textContent = "♫ Pause Music";

        musicCard.classList.add("is-playing");

    }
}


function openSurprise() {

    document.getElementById("welcome").classList.add("hidden");

    document.getElementById("birthday").classList.remove("hidden");

    // Start music after the visitor clicks

    if (song) {

        song.play()
            .then(() => {
                updateMusicPlayer();
            })
            .catch(() => {
                updateMusicPlayer();
            });

    }

    createHearts();

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}


/* =================================
   2. MODERN MUSIC PLAYER
================================= */

function toggleMusic() {

    if (!song) return;

    if (song.paused) {

        song.play()
            .then(() => {
                updateMusicPlayer();
            })
            .catch(() => {

                updateMusicPlayer();

                alert("Please check your music file.");

            });

    } else {

        song.pause();

        updateMusicPlayer();

    }
}


// Keep the player synchronized if music ends
// or is paused by another control.

if (song) {

    song.addEventListener("play", updateMusicPlayer);

    song.addEventListener("pause", updateMusicPlayer);

    song.addEventListener("ended", updateMusicPlayer);

}


/* =================================
   3. FLOATING HEARTS
================================= */

function createHearts() {

    const container = document.getElementById("hearts");

    if (!container) return;

    // Avoid creating multiple heart animations

    if (container.dataset.started === "true") return;

    container.dataset.started = "true";

    const heartSymbols = ["♡", "💗", "💕", "♥"];

    setInterval(() => {

        const heart = document.createElement("span");

        heart.classList.add("floating-heart");

        heart.textContent =
            heartSymbols[
                Math.floor(Math.random() * heartSymbols.length)
            ];

        heart.style.left = Math.random() * 100 + "vw";

        heart.style.fontSize =
            (Math.random() * 15 + 15) + "px";

        const duration = Math.random() * 5 + 6;

        heart.style.animationDuration = duration + "s";

        container.appendChild(heart);

        setTimeout(() => {
            heart.remove();
        }, duration * 1000);

    }, 700);
}


/* =================================
   4. OPEN AND CLOSE LOVE LETTER
================================= */

function openLetter() {

    const envelope = document.getElementById("envelope");

    const hint = document.getElementById("letterHint");

    if (!envelope || !hint) return;

    envelope.classList.toggle("open");

    if (envelope.classList.contains("open")) {

        hint.textContent =
            "A little message from my heart ♡";

    } else {

        hint.textContent =
            "Click to open your little letter.";

    }
}


/* =================================
   5. BIRTHDAY COUNTDOWN
================================= */

// CHANGE THESE TWO NUMBERS TO HIS BIRTHDAY!
// Example: January 15 = month 1, day 15.

const birthdayMonth = 12;
const birthdayDay = 14;


function updateCountdown() {

    const now = new Date();

    let birthday = new Date(
        now.getFullYear(),
        birthdayMonth - 1,
        birthdayDay,
        0, 0, 0
    );

    // If this year's birthday has passed,
    // count down to next year's birthday.

    if (birthday <= now) {

        birthday = new Date(
            now.getFullYear() + 1,
            birthdayMonth - 1,
            birthdayDay,
            0, 0, 0
        );

    }

    const difference = birthday - now;

    const days = Math.floor(
        difference / (1000 * 60 * 60 * 24)
    );

    const hours = Math.floor(
        (difference / (1000 * 60 * 60)) % 24
    );

    const minutes = Math.floor(
        (difference / (1000 * 60)) % 60
    );

    const seconds = Math.floor(
        (difference / 1000) % 60
    );

    const daysElement = document.getElementById("days");
    const hoursElement = document.getElementById("hours");
    const minutesElement = document.getElementById("minutes");
    const secondsElement = document.getElementById("seconds");

    if (daysElement) {
        daysElement.textContent =
            String(days).padStart(2, "0");
    }

    if (hoursElement) {
        hoursElement.textContent =
            String(hours).padStart(2, "0");
    }

    if (minutesElement) {
        minutesElement.textContent =
            String(minutes).padStart(2, "0");
    }

    if (secondsElement) {
        secondsElement.textContent =
            String(seconds).padStart(2, "0");
    }

}

updateCountdown();

setInterval(updateCountdown, 1000);


/* =================================
   6. FINAL BIRTHDAY SURPRISE
================================= */

function showFinalSurprise() {

    const message = document.getElementById("finalMessage");

    if (!message) return;

    message.classList.remove("hidden");

    // Scroll down to the revealed message

    message.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

    // Add some extra hearts

    const container = document.getElementById("hearts");

    if (!container) return;

    for (let i = 0; i < 15; i++) {

        const heart = document.createElement("span");

        heart.textContent = "💗";

        heart.classList.add("floating-heart");

        heart.style.left = Math.random() * 100 + "vw";

        heart.style.fontSize = "25px";

        heart.style.animationDuration = "5s";

        container.appendChild(heart);

        setTimeout(() => {
            heart.remove();
        }, 5000);

    }

}
