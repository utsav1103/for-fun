/* Typing Animation */
const text = "Will you marry me?";
let index = 0;
const typingEl = document.getElementById("typingText");

const loveFill = document.getElementById("loveFill");
let loveLevel = 0;
let yesClicks = 0;

function typeText() {
  if (index < text.length) {
    typingEl.textContent += text.charAt(index);
    index++;
    setTimeout(typeText, 80);
  }
}
typeText();

/* Yes Button Growing */
function spawnHeart() {
  const heart = document.createElement("div");
  heart.className = "floating-heart";
  heart.innerText = "💗";

  heart.style.left = Math.random() * window.innerWidth + "px";
  heart.style.fontSize = (20 + Math.random() * 30) + "px";

  document.body.appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 4000);
}


const yesBtn = document.getElementById("yesBtn");
let scale = 1;

function createConfetti() {
  const conf = document.createElement("div");
  conf.innerHTML = "✨";
  conf.style.position = "fixed";
  conf.style.left = Math.random() * 100 + "vw";
  conf.style.top = "-10px";
  conf.style.fontSize = "20px";
  conf.style.pointerEvents = "none";
  conf.style.animation = "fall 3s linear forwards";

  document.body.appendChild(conf);

  setTimeout(() => conf.remove(), 3000);
}
yesBtn.addEventListener("click", () => {

  
  // 💗 SPAWN HEARTS HERE
  for (let i = 0; i < 6; i++) {
    setTimeout(spawnHeart, i * 150);
  }

  // Love Meter
  loveLevel += 20;
  if (loveLevel > 100) loveLevel = 100;
  loveFill.style.width = loveLevel + "%";

  // Scale Animation
  scale += 0.15;
  yesBtn.style.transform = `scale(${scale})`;

  // ⭐ Trigger Result
  if (scale > 1.8) {

    // Hide proposal box
    document.getElementById("proposalBox").style.display = "none";

    // Show result box
    document.getElementById("resultBox").style.display = "block";

    setTimeout(() => {
      document.getElementById("resultBox").classList.add("celebrate-glow");
    }, 200);

    createFireworks();
  }
});


/* No Button Dodge */
const noBtn = document.getElementById("noBtn");
const noTexts = [
  "Are you sure? 🥺",
  "Think again 😭",
  "Last chance 💔",
  "Please? 🥹",
  "Don't do this 😭",
  "You can't escape 😏"
];

let noIndex = 0;

noBtn.addEventListener("mouseenter", () => {
  noBtn.textContent = noTexts[noIndex % noTexts.length];
  noIndex++;
  moveNoBtn();
});

noBtn.addEventListener("click", moveNoBtn);


function moveNoBtn() {
  const x = Math.random() * 200 - 100;
  const y = Math.random() * 200 - 100;
  noBtn.style.transform = `translate(${x}px, ${y}px)`;
}

/* Floating Hearts */
function createHeart() {
  const items = ["❤️", "🌹", "✨", "💗"];
  const randomItem = items[Math.floor(Math.random() * items.length)];

  const heart = document.createElement("div");
  heart.classList.add("heart");
  heart.innerHTML = randomItem;

  heart.style.left = Math.random() * 100 + "vw";
  heart.style.animationDuration = Math.random() * 3 + 4 + "s";

  document.body.appendChild(heart);

  setTimeout(() => heart.remove(), 6000);
}


setInterval(createHeart, 350);

/* Background Music Start On First Click */
window.addEventListener("click", () => {
  const music = document.getElementById("bgMusic");
  music.volume = 0.4; // soft volume
  music.play().catch(()=>{
    console.log("Music autoplay blocked");
  });
}, { once: true });


/* Cursor Heart Trail */
let lastHeartTime = 0;

document.addEventListener("mousemove", (e) => {
  const now = Date.now();

  // Create heart only every 120ms
  if (now - lastHeartTime < 60) return;
  lastHeartTime = now;

  const heart = document.createElement("div");
  heart.className = "cursor-heart";
  heart.innerHTML = "💗";
  heart.style.left = e.clientX + "px";
  heart.style.top = e.clientY + "px";

  document.body.appendChild(heart);

  setTimeout(() => heart.remove(), 3000);
});

const themeBtn = document.getElementById("themeToggle");
let nightMode = false;

themeBtn.addEventListener("click", () => {
  nightMode = !nightMode;

  if (nightMode) {
    document.body.classList.add("night-mode");
    themeBtn.textContent = "☀ Day Mode";
    createStars();
  } else {
    document.body.classList.remove("night-mode");
    themeBtn.textContent = "🌙 Night Mode";
    removeStars();
  }
});

function createStars() {
  for (let i = 0; i < 60; i++) {
    const star = document.createElement("div");
    star.className = "star";
    star.innerHTML = "✦";
    star.style.left = Math.random() * 100 + "vw";
    star.style.top = Math.random() * 100 + "vh";
    document.body.appendChild(star);
  }
}

function removeStars() {
  document.querySelectorAll(".star").forEach(s => s.remove());
}


/* Secret Easter Egg - Press L */
document.addEventListener("keydown", (e) => {
  if (e.key.toLowerCase() === "l") {
    showSecretMessage();
  }
});

function showSecretMessage() {
  if (document.querySelector(".secret-popup")) return;

  const popup = document.createElement("div");
  popup.className = "secret-popup";
  popup.innerHTML = `
    <h2>💗 Secret Message 💗</h2>
    <p>You found the hidden love message 😄</p>
  `;

  document.body.appendChild(popup);

  setTimeout(() => popup.classList.add("show"), 50);
  setTimeout(() => popup.remove(), 4000);
}


function createFireworks() {
  const items = ["🎆", "✨", "💗"];

  for (let i = 0; i < 25; i++) {
    const fw = document.createElement("div");
    fw.className = "firework";
    fw.innerHTML = items[Math.floor(Math.random() * items.length)];

    fw.style.left = Math.random() * 100 + "vw";
    fw.style.top = Math.random() * 100 + "vh";

    document.body.appendChild(fw);

    setTimeout(() => fw.remove(), 1200);
  }
}


const unlockBtn = document.getElementById("unlockBtn");
const puzzleInput = document.getElementById("puzzleInput");
const puzzleError = document.getElementById("puzzleError");

unlockBtn.addEventListener("click", checkPuzzle);

function checkPuzzle() {
  const answer = puzzleInput.value.toLowerCase().trim();

  if (answer === "mann") {   // 👈 CHANGE ANSWER HERE IF YOU WANT
    document.getElementById("puzzleScreen").style.display = "none";
    document.getElementById("mainContent").style.display = "block";
  } else {
    puzzleError.textContent = "Hint: 4 letter feeling 💗";
  }
}

