
/* =================================
   1. CREATE RANDOM STARS
================================= */

const starsContainer = document.getElementById("stars");

for (let i = 0; i < 150; i++) {
    const star = document.createElement("div");

    star.className = "star";

    star.style.left = Math.random() * 100 + "%";
    star.style.top = Math.random() * 100 + "%";

    star.style.animationDelay = Math.random() * 3 + "s";
    star.style.opacity = Math.random();

    starsContainer.appendChild(star);
}


/* =================================
   2. NEW YEAR COUNTDOWN
================================= */

// January 1, 2027 at midnight (local time)
const newYear = new Date(2027, 0, 1, 0, 0, 0).getTime();

const daysElement = document.getElementById("days");
const hoursElement = document.getElementById("hours");
const minutesElement = document.getElementById("minutes");
const secondsElement = document.getElementById("seconds");

const countdownLabel = document.getElementById("countdownLabel");

function updateCountdown() {

    const now = Date.now();
    const difference = newYear - now;

    if (difference <= 0) {

        daysElement.textContent = "00";
        hoursElement.textContent = "00";
        minutesElement.textContent = "00";
        secondsElement.textContent = "00";

        countdownLabel.textContent = "🎉 HAPPY NEW YEAR 2027! 🎉";

        return;
    }

    const days = Math.floor(difference / (1000 * 60 * 60 * 24));

    const hours = Math.floor(
        (difference / (1000 * 60 * 60)) % 24
    );

    const minutes = Math.floor(
        (difference / (1000 * 60)) % 60
    );

    const seconds = Math.floor(
        (difference / 1000) % 60
    );

    daysElement.textContent = String(days).padStart(2, "0");
    hoursElement.textContent = String(hours).padStart(2, "0");
    minutesElement.textContent = String(minutes).padStart(2, "0");
    secondsElement.textContent = String(seconds).padStart(2, "0");
}

updateCountdown();

setInterval(updateCountdown, 1000);


/* =================================
   3. FIREWORKS CANVAS
================================= */

const canvas = document.getElementById("fireworks");
const ctx = canvas.getContext("2d");

let particles = [];

function resizeCanvas() {

    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = window.innerWidth * dpr;
    canvas.height = window.innerHeight * dpr;

    canvas.style.width = window.innerWidth + "px";
    canvas.style.height = window.innerHeight + "px";

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

resizeCanvas();

window.addEventListener("resize", resizeCanvas);


class Particle {

    constructor(x, y, color, speed, angle) {

        this.x = x;
        this.y = y;

        this.color = color;

        this.speed = speed;

        this.angle = angle;

        this.velocityX = Math.cos(angle) * speed;
        this.velocityY = Math.sin(angle) * speed;

        this.alpha = 1;

        this.gravity = 0.045;

        this.size = Math.random() * 2.5 + 1;
    }

    update() {

        this.x += this.velocityX;
        this.y += this.velocityY;

        this.velocityY += this.gravity;

        this.velocityX *= 0.99;
        this.velocityY *= 0.99;

        this.alpha -= 0.012;
    }

    draw() {

        ctx.save();

        ctx.globalAlpha = Math.max(this.alpha, 0);

        ctx.fillStyle = this.color;

        ctx.shadowBlur = 15;
        ctx.shadowColor = this.color;

        ctx.beginPath();

        ctx.arc(
            this.x,
            this.y,
            this.size,
            0,
            Math.PI * 2
        );

        ctx.fill();

        ctx.restore();
    }
}


/* =================================
   4. CREATE FIREWORK EXPLOSION
================================= */

function createFirework(x, y) {

    const colors = [
        "#ffd700",
        "#ff4d8d",
        "#a879ff",
        "#42d9ff",
        "#ffffff",
        "#ff884d"
    ];

    const color = colors[
        Math.floor(Math.random() * colors.length)
    ];

    const particleCount = 100;

    for (let i = 0; i < particleCount; i++) {

        const angle =
            (Math.PI * 2 * i) / particleCount;

        const speed = Math.random() * 5 + 2;

        particles.push(
            new Particle(x, y, color, speed, angle)
        );
    }
}


/* =================================
   5. ANIMATION LOOP
================================= */

function animateFireworks() {

    ctx.clearRect(
        0,
        0,
        window.innerWidth,
        window.innerHeight
    );

    particles.forEach((particle, index) => {

        particle.update();
        particle.draw();

        if (particle.alpha <= 0) {
            particles.splice(index, 1);
        }

    });

    requestAnimationFrame(animateFireworks);
}

animateFireworks();


/* =================================
   6. AUTOMATIC FIREWORKS
================================= */

function randomFireworks() {

    const x = Math.random() * window.innerWidth;

    const y = Math.random() * window.innerHeight * 0.55;

    createFirework(x, y);
}

let fireworksInterval = null;

function startCelebration() {

    if (fireworksInterval) {
        return;
    }

    randomFireworks();

    fireworksInterval = setInterval(() => {

        randomFireworks();

        if (Math.random() > 0.5) {
            randomFireworks();
        }

    }, 650);
}

function stopCelebration() {

    clearInterval(fireworksInterval);

    fireworksInterval = null;
}


/* =================================
   7. CELEBRATE BUTTON
================================= */

const celebrateBtn = document.getElementById("celebrateBtn");

celebrateBtn.addEventListener("click", () => {

    startCelebration();

    celebrateBtn.textContent = "✨ The Magic Is Here!";

    setTimeout(() => {

        stopCelebration();

        celebrateBtn.innerHTML = "Celebrate Again ✦";

    }, 10000);

});


/* =================================
   8. PERSONALIZED WISH GENERATOR
================================= */

const wishBtn = document.getElementById("wishBtn");

const userName = document.getElementById("userName");

const wishResult = document.getElementById("wishResult");

const wishes = [

    "May your dreams turn into reality and your days be filled with happiness.",

    "May 2027 bring you endless opportunities, beautiful memories and success.",

    "May you find courage to chase your dreams and strength to overcome every challenge.",

    "May your life shine brighter than the stars and your heart stay full of happiness.",

    "A new year means new chances. Believe in yourself and make every moment count."

];

wishBtn.addEventListener("click", () => {

    const name = userName.value.trim();

    if (name === "") {

        wishResult.textContent =
            "Please enter your name to create your special wish!";

        return;
    }

    const randomWish =
        wishes[Math.floor(Math.random() * wishes.length)];

    wishResult.textContent =
        `✨ Happy New Year 2027, ${name}! ${randomWish}`;

    createFirework(
        window.innerWidth / 2,
        window.innerHeight / 2
    );

});


/* =================================
   9. SIMPLE BACKGROUND MELODY
================================= */

const musicBtn = document.getElementById("musicBtn");

let audioContext = null;
let musicInterval = null;
let musicPlaying = false;

const melody = [
    523.25,
    659.25,
    783.99,
    659.25,
    587.33,
    698.46,
    880,
    783.99
];

let melodyIndex = 0;

function playNote(frequency) {

    if (!audioContext) return;

    const oscillator = audioContext.createOscillator();

    const gain = audioContext.createGain();

    oscillator.type = "sine";

    oscillator.frequency.value = frequency;

    gain.gain.setValueAtTime(
        0.0001,
        audioContext.currentTime
    );

    gain.gain.exponentialRampToValueAtTime(
        0.08,
        audioContext.currentTime + 0.08
    );

    gain.gain.exponentialRampToValueAtTime(
        0.0001,
        audioContext.currentTime + 0.7
    );

    oscillator.connect(gain);

    gain.connect(audioContext.destination);

    oscillator.start();

    oscillator.stop(audioContext.currentTime + 0.75);
}

musicBtn.addEventListener("click", async () => {

    if (!audioContext) {

        const AudioContextClass =
            window.AudioContext || window.webkitAudioContext;

        if (!AudioContextClass) {
            musicBtn.textContent = "Music unavailable";
            return;
        }

        audioContext = new AudioContextClass();
    }

    if (audioContext.state === "suspended") {
        await audioContext.resume();
    }

    if (!musicPlaying) {

        musicPlaying = true;

        musicBtn.innerHTML = "♫ <span>Music ON</span>";

        playNote(melody[melodyIndex]);

        melodyIndex = (melodyIndex + 1) % melody.length;

        musicInterval = setInterval(() => {

            playNote(melody[melodyIndex]);

            melodyIndex =
                (melodyIndex + 1) % melody.length;

        }, 750);

    } else {

        musicPlaying = false;

        clearInterval(musicInterval);

        musicBtn.innerHTML = "♫ <span>Music OFF</span>";
    }

});


/* =================================
   10. NEW YEAR ALREADY ARRIVED
================================= */

if (Date.now() >= newYear) {

    countdownLabel.textContent = "🎉 HAPPY NEW YEAR 2027! 🎉";

    startCelebration();

}
