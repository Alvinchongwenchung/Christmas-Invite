/* ==========================================================================
   CUSTOMIZE EVERYTHING HERE!
   ========================================================================== */
const CONFIG = {
  // 1. Put your email address here so her choices get sent to you!
  yourEmail: "your.email@example.com",

  // Optional: If you create a free Formspree form (formspree.io), paste the
  // endpoint URL here (e.g. "https://formspree.io/f/xxxxxxx") so it sends
  // silently in the background without opening her email app.
  // Leave blank ("") to use the built-in email opener fallback!
  formspreeEndpoint: "",

  // 2. Her name & your message
  crushName: "Hey there",
  openingWords:
    "I honestly didn't really know how to ask you this in person without getting nervous, so I made this little corner of the internet for you instead.\n\nChristmas always feels a little more magical when you get to spend it with someone you genuinely enjoy being around...",
  questionText: "Would you want to go on a Christmas date/hangout with me? 🎄✨",

  // 3. Playful escalating lines when she clicks "No"
  noResponses: [
    { noText: "Are you sure?", totoroSays: "Wait—Totoro heard a misclick! 👀", spawnYes: "Please? 🥺" },
    { noText: "Think again!", totoroSays: "Even the soot sprites are rooting for us!", spawnYes: "Pretty please? 🎄" },
    { noText: "Still no?!", totoroSays: "I'll bring warm hot chocolate & snacks! ☕", spawnYes: "Okay fine, maybe? ✨" },
    { noText: "Don't break Totoro's heart", totoroSays: "Look how big the Yes button is getting...", spawnYes: "Yes, let's hang out! 🎁" },
    { noText: "Last chance to say no...", totoroSays: "Resistance is futile against Christmas magic!", spawnYes: "I'll click Yes! ❄️" }
  ],

  // 4. Activity choices once she clicks "Yes"
  activities: [
    { id: "lights", emoji: "✨", title: "Christmas Lights Walk", desc: "Stroll around & take cute festive photos" },
    { id: "cafe", emoji: "☕", title: "Cozy Cafe & Hot Cocoa", desc: "Warm drinks, pastries & good conversation" },
    { id: "dinner", emoji: "🍝", title: "Christmas Dinner Date", desc: "Good food at a cozy restaurant" },
    { id: "movies", emoji: "🎬", title: "Ghibli / Christmas Movie", desc: "Cozy watch session + snacks" },
    { id: "market", emoji: "🎁", title: "Christmas Market & Treats", desc: "Browse stalls & try festive desserts" },
    { id: "arcade", emoji: "🕹️", title: "Arcade / Mini Golf", desc: "Friendly competition & prizes" }
  ]
};

/* ==========================================================================
   MP3 BACKGROUND MUSIC PLAYER
   ========================================================================== */
const bgMusic = document.getElementById("bg-music");
const musicIcon = document.getElementById("music-icon");
const musicLabel = document.getElementById("music-label");
let isMusicPlaying = false;

function updateMusicUI() {
  musicIcon.textContent = isMusicPlaying ? "🎵" : "🔇";
  musicLabel.textContent = isMusicPlaying ? "Music On" : "Music Off";
}

async function startMusic() {
  if (!bgMusic || isMusicPlaying) return;
  try {
    bgMusic.volume = 0.65; // Adjust volume from 0.0 (mute) to 1.0 (full)
    await bgMusic.play();
    isMusicPlaying = true;
    updateMusicUI();
  } catch (err) {
    // Browser blocked playback or MP3 path was not found yet
    isMusicPlaying = false;
    updateMusicUI();
  }
}

function stopMusic() {
  if (!bgMusic) return;
  bgMusic.pause();
  isMusicPlaying = false;
  updateMusicUI();
}

function toggleMusic() {
  if (isMusicPlaying) stopMusic();
  else startMusic();
}

/* ==========================================================================
   FALLING SNOW CANVAS
   ========================================================================== */
const canvas = document.getElementById("snow-canvas");
const ctx = canvas.getContext("2d");
let flakes = [];

function resizeSnow() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener("resize", resizeSnow);
resizeSnow();

for (let i = 0; i < 65; i++) {
  flakes.push({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: Math.random() * 3 + 1.5,
    speedY: Math.random() * 1 + 0.4,
    drift: Math.random() * 0.6 - 0.3
  });
}

function animateSnow() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "rgba(255, 255, 255, 0.78)";
  ctx.beginPath();
  for (const f of flakes) {
    ctx.moveTo(f.x, f.y);
    ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
    f.y += f.speedY;
    f.x += f.drift;
    if (f.y > canvas.height) {
      f.y = -5;
      f.x = Math.random() * canvas.width;
    }
  }
  ctx.fill();
  requestAnimationFrame(animateSnow);
}
animateSnow();

/* ==========================================================================
   APP INTERACTIVITY
   ========================================================================== */
document.getElementById("greeting-heading").textContent = `${CONFIG.crushName},`;
document.getElementById("confession-message").textContent = CONFIG.openingWords;
document.getElementById("big-question").textContent = CONFIG.questionText;

const introScreen = document.getElementById("intro-screen");
const questionScreen = document.getElementById("question-screen");
const activitiesScreen = document.getElementById("activities-screen");

document.getElementById("open-seal-btn").addEventListener("click", () => {
  musicBox.start();
  introScreen.classList.add("hidden");
  questionScreen.classList.remove("hidden");
});

document.getElementById("music-toggle").addEventListener("click", () => {
  musicBox.toggle();
});

// Playful "No" button mechanics
let noCount = 0;
let yesScale = 1;
const yesBtn = document.getElementById("yes-btn");
const noBtn = document.getElementById("no-btn");
const speechBubble = document.getElementById("speech-bubble");
const extraButtons = document.getElementById("extra-buttons");

function goToActivities() {
  questionScreen.classList.add("hidden");
  activitiesScreen.classList.remove("hidden");
  renderActivities();
}

yesBtn.addEventListener("click", goToActivities);

noBtn.addEventListener("click", () => {
  if (noCount < CONFIG.noResponses.length) {
    const step = CONFIG.noResponses[noCount];
    noBtn.textContent = step.noText;
    speechBubble.textContent = step.totoroSays;

    // Grow the main Yes button
    yesScale += 0.16;
    yesBtn.style.transform = `scale(${yesScale})`;

    // Spawn an extra playful pleading button that also leads to Yes!
    const chip = document.createElement("button");
    chip.className = "plead-chip";
    chip.textContent = step.spawnYes;
    chip.addEventListener("click", goToActivities);
    extraButtons.appendChild(chip);

    noCount++;
  } else {
    // Final stage: transform the No button itself into a Yes button
    noBtn.textContent = "Okay, Yes!! 🎄💖";
    noBtn.classList.remove("btn-no");
    noBtn.classList.add("btn-yes");
    speechBubble.textContent = "Totoro knew you'd say yes! 🎉";
    noBtn.removeEventListener("click", arguments.callee);
    noBtn.addEventListener("click", goToActivities);
  }
});

// Render Activity Cards
const selectedActivities = new Set();

function renderActivities() {
  const grid = document.getElementById("activity-grid");
  grid.innerHTML = "";

  CONFIG.activities.forEach((act) => {
    const card = document.createElement("div");
    card.className = "activity-card";
    card.innerHTML = `
      <div class="activity-emoji">${act.emoji}</div>
      <div class="activity-info">
        <h4>${act.title}</h4>
        <p>${act.desc}</p>
      </div>
    `;
    card.addEventListener("click", () => {
      card.classList.toggle("selected");
      if (selectedActivities.has(act.title)) {
        selectedActivities.delete(act.title);
      } else {
        selectedActivities.add(act.title);
      }
    });
    grid.appendChild(card);
  });
}

// Send Answer via Formspree (if configured) or Mailto fallback
document.getElementById("send-answer-btn").addEventListener("click", async () => {
  const statusEl = document.getElementById("send-status");
  const customNote = document.getElementById("custom-idea").value.trim();
  const chosenList = selectedActivities.size > 0
    ? Array.from(selectedActivities).map((item) => `• ${item}`).join("\n")
    : "• Anything works for me!";

  const messageBody =
    `She said YES to the Christmas hangout! 🎄✨\n\n` +
    `Activities she picked:\n${chosenList}\n\n` +
    `Her note:\n${customNote || "(No extra note added)"}`;

  if (CONFIG.formspreeEndpoint) {
    statusEl.textContent = "Sending your answer to Santa & him... 🎅";
    try {
      const res = await fetch(CONFIG.formspreeEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          subject: "She said YES to your Christmas Date! 🎄",
          message: messageBody
        })
      });
      if (res.ok) {
        statusEl.textContent = "Sent! Can't wait for our Christmas hangout! 🎄💖";
        return;
      }
    } catch (err) {
      // Fall through to mailto if network request fails
    }
  }

  const subject = encodeURIComponent("Yes! Our Christmas Date Plans 🎄✨");
  const body = encodeURIComponent(messageBody);
  statusEl.textContent = "Opening your email app so you can hit Send! 💌";
  window.location.href = `mailto:${CONFIG.yourEmail}?subject=${subject}&body=${body}`;
});