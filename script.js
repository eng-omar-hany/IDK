
const SECRET_PASSWORD = "love";

const heartsBg = document.getElementById("hearts-bg");
const loginForm = document.getElementById("login-form");
const passwordInput = document.getElementById("password-input");
const errorMsg = document.getElementById("error-msg");
const loginScreen = document.getElementById("login-screen");
const storyScreen = document.getElementById("story-screen");
const finalPage = document.getElementById("final-page");
const giftPage = document.getElementById("gift-page");
const giftTypewriterEl = document.getElementById("gift-typewriter");
const flowersOverlay = document.getElementById("flowers-overlay");

const rosesCanvas = document.getElementById("roses-canvas");
const rosesCtx = rosesCanvas ? rosesCanvas.getContext("2d") : null;

const letterEmoji = document.getElementById("letter-emoji");
const typewriterEl = document.getElementById("typewriter-text");
const nextBtn = document.getElementById("next-btn");

const storyMusic = document.getElementById("story-music");
const playPauseBtn = document.getElementById("play-pause-btn");
const nextSongBtn = document.getElementById("next-song-btn");
const songTitleEl = document.getElementById("song-title");
const songCountEl = document.getElementById("song-count");

const messages = [
  {
    emoji: "💝",
    text: "انا عملت الهديه الصغيره دي مخصوص علشانك و ان شاء الله تعجبك"
  },
  {
    emoji: "💘",
    text: "احنا اه ممكن متعرفين علي بعض بقالنا فتره قليله بس عمرك مهتعرفي انا حبيتك قد ايه"
  },
  {
    emoji: "💓",
    text: "و كنت عايز اقولك انك احسن حاجه حصلتلي السنه دي و نفسي بجد تكمل معايا طول العمر"
  },
  {
    emoji: "💖",
    text: "و عايزك تعرفي ان مهما الوقت يعدي هتفضلي دايما احسن و اجمل حاجه حصلتلي."
  }
];

const storyPlaylist = [
  { title: "ASHAN HABEEBY//TUL8TE", src: "song1.mp3" },
  { title: "SANIORO", src: "song2.mp3" }
];

const finalSong = {
  title: "WALA ASH WALA KAN✨",
  src: "wala_aash_wala_kan.mp3"
};

const giftMessageText = "دي كانت هديتي ليكي يا روحي و يارب تكون عجبتك ❤️";
const giftSong = {
  title: "SANIORA",
  src: "song2.mp3"
};

const finalLines = [
  {
    startSec: 16.04,
    parts: [
      { text: "العينين سابقة الكلام", special: false }
    ]
  },
  {
    startSec: 19.81,
    parts: [
      { text: "وأنا عيني ليك مافهاش كلام", special: false }
    ]
  },
  {
    startSec: 24.33,
    parts: [
      { text: "نفسي أعيش كل الليالي وياك، وياك", special: true }
    ]
  },
  {
    startSec: 31.77,
    parts: [
      { text: "واللي قالوا هسيب إيديك", special: false }
    ]
  },
  {
    startSec: 35.15,
    parts: [
      { text: "يا حبيبي، دول ضاحكين عليك", special: true }
    ]
  },
  {
    startSec: 39.79,
    parts: [
      { text: "مهما كان، دايمًا مكاني ", special: false },
      { text: "وياك، وياك", special: false }
    ]
  },
  {
    startSec: 46.7,
    parts: [
      { text: "آه، ولا عاش ولا كان ده اللي يبكيك", special: true }
    ]
  },
  {
    startSec: 50.67,
    parts: [
      { text: "ده أنا أبيع الناس ولا أفرط فيك", special: true }
    ]
  },
  {
    startSec: 54.23,
    parts: [
      { text: "بقى ده اسمه كلام؟ ", special: false },
      { text: "يا حبيبي، الله يخليك، خليك", special: true }
    ]
  },
  {
    startSec: 62.21,
    parts: [
      { text: "آه، ولا عاش ولا كان يوم اللي يقول", special: false }
    ]
  },
  {
    startSec: 66.44,
    parts: [
      { text: "ييجي بُعد ما بينا، حبيبي يطول", special: false }
    ]
  },
  {
    startSec: 70.14,
    parts: [
      { text: "ولا تيجي في يوم، تلاقي الباب مقفول ", special: false },
      { text: "معقول؟", special: false }
    ]
  },
  {
    startSec: 108.72,
    parts: [
      { text: "إنتي فين، والباقي فين؟", special: false }
    ]
  },
  {
    startSec: 111.66,
    parts: [
      { text: "بقى دول عينين ينفع يناموا يوم زعلانين؟", special: true }
    ]
  },
  {
    startSec: 117.39,
    parts: [
      { text: "هو إنتي مين زيك هنا؟", special: true }
    ]
  },
  {
    startSec: 124.11,
    parts: [
      { text: "إنتي جايبالي الكلام", special: false }
    ]
  },
  {
    startSec: 127.18,
    parts: [
      { text: "هو في إيه؟ ده بيسألوني زعلانة ليه؟", special: false }
    ]
  },
  {
    startSec: 132.99,
    parts: [
      { text: "وموقعاني في مشكلة", special: false }
    ]
  },
  {
    startSec: 147.42,
    parts: [
      { text: "آه، ولا عاش ولا كان ده اللي يبكيك", special: true }
    ]
  },
  {
    startSec: 151.45,
    parts: [
      { text: "ده أنا أبيع الناس ولا أفرط فيك", special: true }
    ]
  },
  {
    startSec: 155.19,
    parts: [
      { text: "بقى ده اسمه كلام؟ ", special: false },
      { text: "يا حبيبي، الله يخليك، خليك", special: true }
    ]
  },
  {
    startSec: 162.94,
    parts: [
      { text: "آه، ولا عاش ولا كان يوم اللي يقول", special: false }
    ]
  },
  {
    startSec: 167.05,
    parts: [
      { text: "ييجي بُعد ما بينا، حبيبي يطول", special: false }
    ]
  },
  {
    startSec: 171.24,
    parts: [
      { text: "ولا تيجي في يوم، ولا تيجي في يوم، تلاقي الباب مقفول ", special: false },
      { text: "معقول؟ (معقول؟)", special: false }
    ]
  }
];

let currentMsgIndex = 0;
let currentSongIndex = 0;
let typingTimer = null;
let giftTypingTimer = null;
let lyricsSyncRafId = null;
let isTransitioningToGift = false;

let finalAudio = null;
let finalPlayBtn = null;
let giftAudio = null;
let giftPlayBtn = null;

const heartEmojis = ["💖", "💕", "💗", "❤️", "💘", "💓"];

function spawnHeart() {
  if (!heartsBg) return;

  const heart = document.createElement("span");
  heart.className = "floating-heart";
  heart.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];

  const size = Math.floor(Math.random() * 14) + 16;
  const leftPos = Math.random() * 100;
  const duration = Math.random() * 4 + 4;

  heart.style.fontSize = `${size}px`;
  heart.style.left = `${leftPos}%`;
  heart.style.animationDuration = `${duration}s`;

  heartsBg.appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, duration * 1000);
}

for (let i = 0; i < 8; i++) {
  setTimeout(spawnHeart, i * 350);
}
setInterval(spawnHeart, 550);

function stopAllAudio() {
  if (storyMusic) {
    storyMusic.pause();
    storyMusic.currentTime = 0;
    if (playPauseBtn) playPauseBtn.textContent = "▶";
  }

  if (finalAudio) {
    finalAudio.pause();
    finalAudio.currentTime = 0;
    if (finalPlayBtn) finalPlayBtn.textContent = "▶";
  }

  if (giftAudio) {
    giftAudio.pause();
    giftAudio.currentTime = 0;
    if (giftPlayBtn) giftPlayBtn.textContent = "▶";
  }
}

function drawPeonyRose(ctx, cx, cy, radius, palette, rotation, progress) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(rotation);
  ctx.scale(progress, progress);

  ctx.fillStyle = "rgba(138, 166, 126, 0.85)";
  for (let l = 0; l < 5; l++) {
    ctx.save();
    ctx.rotate((l * Math.PI * 2) / 5 + 0.35);
    ctx.beginPath();
    ctx.ellipse(radius * 0.85, 0, radius * 0.45, radius * 0.22, 0.25, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  const rings = [
    { count: 12, dist: 0.68, r: 0.52, color: palette.outer },
    { count: 10, dist: 0.46, r: 0.44, color: palette.mid },
    { count: 8, dist: 0.25, r: 0.34, color: palette.inner },
    { count: 5, dist: 0.08, r: 0.22, color: palette.core }
  ];

  rings.forEach((ring, rIdx) => {
    for (let i = 0; i < ring.count; i++) {
      const angle = (i * Math.PI * 2) / ring.count + rIdx * 0.42;
      const px = Math.cos(angle) * radius * ring.dist;
      const py = Math.sin(angle) * radius * ring.dist;

      ctx.save();
      ctx.translate(px, py);
      ctx.rotate(angle);
      ctx.fillStyle = ring.color;
      ctx.strokeStyle = "rgba(140, 55, 95, 0.14)";
      ctx.lineWidth = 1;

      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.bezierCurveTo(
        radius * ring.r * 0.5,
        -radius * ring.r * 0.95,
        radius * ring.r * 1.15,
        -radius * ring.r * 0.35,
        radius * ring.r * 0.9,
        radius * ring.r * 0.45
      );
      ctx.bezierCurveTo(
        radius * ring.r * 0.45,
        radius * ring.r * 0.85,
        -radius * ring.r * 0.2,
        radius * ring.r * 0.55,
        0,
        0
      );
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }
  });

  ctx.restore();
}

function playRosesAnimation(onReveal, onComplete) {
  if (!rosesCanvas || !rosesCtx || !flowersOverlay) {
    if (onReveal) onReveal();
    if (onComplete) onComplete();
    return;
  }

  rosesCanvas.width = window.innerWidth;
  rosesCanvas.height = window.innerHeight;

  flowersOverlay.classList.remove("hidden", "fade-out");
  flowersOverlay.classList.add("show");

  const palettes = [
    { outer: "#d486ab", mid: "#e8a8c7", inner: "#f7d4e5", core: "#fff7fa" },
    { outer: "#fffdf9", mid: "#f9edf1", inner: "#f4dce6", core: "#e6b3c8" },
    { outer: "#c67199", mid: "#df96b8", inner: "#f3c5da", core: "#ffeaf3" },
    { outer: "#f7eef2", mid: "#fffcf9", inner: "#f2d3e0", core: "#d894b2" }
  ];

  const w = rosesCanvas.width;
  const h = rosesCanvas.height;
  const centerX = w / 2;
  const centerY = h / 2;
  const maxDist = Math.hypot(centerX, centerY);

  const roses = [];
  const totalRoses = 110;

  for (let i = 0; i < totalRoses; i++) {
    const x = Math.random() * (w + 140) - 70;
    const y = Math.random() * (h + 140) - 70;
    const dist = Math.hypot(x - centerX, y - centerY);
    const delay = (dist / maxDist) * 1250 + Math.random() * 280;

    roses.push({
      x,
      y,
      radius: Math.random() * 34 + 46,
      palette: palettes[i % palettes.length],
      rotation: Math.random() * Math.PI * 2,
      delay,
      duration: 600
    });
  }

  roses.sort((a, b) => a.delay - b.delay);

  const startTime = performance.now();
  let revealed = false;
  let fadeStarted = false;
  let finished = false;

  function animateBloom(now) {
    const elapsed = now - startTime;
    rosesCtx.clearRect(0, 0, w, h);

    roses.forEach((rose) => {
      if (elapsed >= rose.delay) {
        const t = Math.min((elapsed - rose.delay) / rose.duration, 1);
        const eased = 1 - Math.pow(1 - t, 3);
        drawPeonyRose(rosesCtx, rose.x, rose.y, rose.radius, rose.palette, rose.rotation, eased);
      }
    });

    if (elapsed >= 2100 && !revealed) {
      revealed = true;
      if (onReveal) onReveal();
    }

    if (elapsed >= 2500 && !fadeStarted) {
      fadeStarted = true;
      flowersOverlay.classList.add("fade-out");
      setTimeout(() => {
        flowersOverlay.classList.add("hidden");
        if (!finished) {
          finished = true;
          if (onComplete) onComplete();
        }
      }, 1400);
    }

    if (elapsed < 4000) {
      requestAnimationFrame(animateBloom);
    } else if (!finished) {
      finished = true;
      flowersOverlay.classList.add("hidden");
      if (onComplete) onComplete();
    }
  }

  requestAnimationFrame(animateBloom);
}

function loadStorySong(index, shouldPlay = false) {
  if (!storyMusic || !storyPlaylist.length) return;
  stopAllAudio();

  currentSongIndex = (index + storyPlaylist.length) % storyPlaylist.length;
  const track = storyPlaylist[currentSongIndex];

  storyMusic.src = track.src;
  storyMusic.load();

  if (songTitleEl) songTitleEl.textContent = track.title;
  if (songCountEl) songCountEl.textContent = `${currentSongIndex + 1}/${storyPlaylist.length}`;

  if (shouldPlay) {
    storyMusic.play().then(() => {
      if (playPauseBtn) playPauseBtn.textContent = "⏸";
    }).catch(() => {
      if (playPauseBtn) playPauseBtn.textContent = "▶";
    });
  }
}

function syncLyricsWithAudio() {
  if (lyricsSyncRafId) {
    cancelAnimationFrame(lyricsSyncRafId);
    lyricsSyncRafId = null;
  }

  const box = document.getElementById("sequential-lines");
  if (!box || !Array.isArray(finalLines) || !finalLines.length) return;

  box.innerHTML = "";

  finalLines.forEach((lineObj) => {
    const p = document.createElement("p");
    p.className = "seq-line";

    const parts = lineObj.parts || [{ text: lineObj.text || "", special: !!lineObj.special }];
    parts.forEach((part) => {
      const span = document.createElement("span");
      span.textContent = part.text;
      if (part.special) {
        span.className = "seq-special";
      }
      p.appendChild(span);
    });

    box.appendChild(p);
  });

  const lineEls = Array.from(box.querySelectorAll(".seq-line"));
  let lastActive = -1;

  function updateByTime() {
    if (!finalAudio) return;
    const nowSec = finalAudio.currentTime || 0;

    let currentIdx = 0;
    for (let i = 0; i < finalLines.length; i++) {
      const start = typeof finalLines[i].startSec === "number" ? finalLines[i].startSec : 0;
      if (nowSec >= start) {
        currentIdx = i;
      } else {
        break;
      }
    }

    if (currentIdx !== lastActive) {
      lastActive = currentIdx;
      lineEls.forEach((el, k) => el.classList.toggle("is-active", k === currentIdx));
      if (lineEls[currentIdx]) {
        lineEls[currentIdx].scrollIntoView({ behavior: "smooth", block: "center" });
      }
    }

    if (!finalAudio.paused && !finalAudio.ended) {
      lyricsSyncRafId = requestAnimationFrame(updateByTime);
    }
  }

  updateByTime();
}

function startGiftTypewriter() {
  clearInterval(giftTypingTimer);
  if (!giftTypewriterEl) return;

  giftTypewriterEl.textContent = "";
  let idx = 0;

  giftTypingTimer = setInterval(() => {
    giftTypewriterEl.textContent += giftMessageText.charAt(idx);
    idx++;
    if (idx >= giftMessageText.length) {
      clearInterval(giftTypingTimer);
    }
  }, 65);
}

function mountGiftPlayerAndPlay() {
  if (!giftPage) return;

  let playerEl = document.getElementById("gift-mini-player");
  if (!playerEl) {
    playerEl = document.createElement("div");
    playerEl.className = "mini-player";
    playerEl.id = "gift-mini-player";

    playerEl.innerHTML = `
      <button type="button" id="gift-play-btn" class="play-btn">▶</button>
      <span class="song-title">${giftSong.title}</span>
      <span class="song-count">1/1</span>
    `;

    giftAudio = document.createElement("audio");
    giftAudio.id = "gift-music";
    giftAudio.loop = true;

    playerEl.appendChild(giftAudio);
    giftPage.appendChild(playerEl);

    giftPlayBtn = document.getElementById("gift-play-btn");
    giftPlayBtn.addEventListener("click", () => {
      if (!giftAudio) return;
      if (giftAudio.paused) {
        giftAudio.play().then(() => {
          giftPlayBtn.textContent = "⏸";
        }).catch(() => {});
      } else {
        giftAudio.pause();
        giftPlayBtn.textContent = "▶";
      }
    });
  }

  if (giftAudio) {
    giftAudio.src = giftSong.src;
    giftAudio.load();
    giftAudio.play().then(() => {
      if (giftPlayBtn) giftPlayBtn.textContent = "⏸";
    }).catch(() => {
      if (giftPlayBtn) giftPlayBtn.textContent = "▶";
    });
  }
}

function openGiftPageAfterSong() {
  if (isTransitioningToGift) return;
  isTransitioningToGift = true;

  if (lyricsSyncRafId) {
    cancelAnimationFrame(lyricsSyncRafId);
    lyricsSyncRafId = null;
  }

  playRosesAnimation(
    () => {
      if (finalPage) finalPage.classList.add("hidden");
      if (giftPage) giftPage.classList.remove("hidden");
      startGiftTypewriter();
      mountGiftPlayerAndPlay();
    },
    () => {
      isTransitioningToGift = false;
    }
  );
}

function mountFinalPlayerAndPlay() {
  if (!finalPage) return;
  stopAllAudio();
  isTransitioningToGift = false;

  let playerEl = document.getElementById("final-mini-player");
  if (!playerEl) {
    playerEl = document.createElement("div");
    playerEl.className = "mini-player";
    playerEl.id = "final-mini-player";

    playerEl.innerHTML = `
      <button type="button" id="final-play-btn" class="play-btn">▶</button>
      <span class="song-title">${finalSong.title}</span>
      <span class="song-count">1/1</span>
    `;

    finalAudio = document.createElement("audio");
    finalAudio.id = "final-music";
    finalAudio.loop = false;

    finalAudio.addEventListener("play", () => {
      if (finalPlayBtn) finalPlayBtn.textContent = "⏸";
      syncLyricsWithAudio();
    });

    finalAudio.addEventListener("pause", () => {
      if (finalPlayBtn) finalPlayBtn.textContent = "▶";
    });

    finalAudio.addEventListener("ended", () => {
      if (finalPlayBtn) finalPlayBtn.textContent = "▶";
      openGiftPageAfterSong();
    });

    playerEl.appendChild(finalAudio);
    finalPage.appendChild(playerEl);

    finalPlayBtn = document.getElementById("final-play-btn");
    finalPlayBtn.addEventListener("click", () => {
      if (!finalAudio) return;
      if (finalAudio.paused) {
        finalAudio.play().then(() => {
          finalPlayBtn.textContent = "⏸";
        }).catch(() => {});
      } else {
        finalAudio.pause();
        finalPlayBtn.textContent = "▶";
      }
    });
  } else {
    finalAudio.loop = false;
  }

  if (finalAudio) {
    finalAudio.src = finalSong.src;
    finalAudio.load();
    finalAudio.play().then(() => {
      if (finalPlayBtn) finalPlayBtn.textContent = "⏸";
    }).catch(() => {
      if (finalPlayBtn) finalPlayBtn.textContent = "▶";
    });
  }
}

function openFinalPage() {
  clearInterval(typingTimer);
  clearInterval(giftTypingTimer);
  stopAllAudio();

  if (loginScreen) loginScreen.classList.add("hidden");
  if (storyScreen) storyScreen.classList.add("hidden");
  if (giftPage) giftPage.classList.add("hidden");
  if (finalPage) finalPage.classList.remove("hidden");

  mountFinalPlayerAndPlay();
  syncLyricsWithAudio();
}

function showRosesThenStartStory() {
  stopAllAudio();
  playRosesAnimation(() => {
    if (loginScreen) loginScreen.classList.add("hidden");
    if (storyScreen) storyScreen.classList.remove("hidden");
    loadStorySong(0, true);
    startMessage(0);
  });
}

function startMessage(index) {
  clearInterval(typingTimer);
  const msg = messages[index];
  if (!msg || !typewriterEl || !letterEmoji) return;

  letterEmoji.textContent = msg.emoji;
  typewriterEl.textContent = "";

  let charIdx = 0;
  typingTimer = setInterval(() => {
    typewriterEl.textContent += msg.text.charAt(charIdx);
    charIdx++;
    if (charIdx >= msg.text.length) {
      clearInterval(typingTimer);
    }
  }, 60);
}

if (nextBtn) {
  nextBtn.addEventListener("click", () => {
    if (currentMsgIndex < messages.length - 1) {
      currentMsgIndex++;
      startMessage(currentMsgIndex);
    } else {
      openFinalPage();
    }
  });
}

if (playPauseBtn && storyMusic) {
  playPauseBtn.addEventListener("click", () => {
    if (!storyMusic.src) loadStorySong(currentSongIndex, false);
    if (storyMusic.paused) {
      storyMusic.play().then(() => {
        playPauseBtn.textContent = "⏸";
      }).catch(() => {});
    } else {
      storyMusic.pause();
      playPauseBtn.textContent = "▶";
    }
  });
}

if (nextSongBtn) {
  nextSongBtn.addEventListener("click", () => {
    loadStorySong(currentSongIndex + 1, true);
  });
}

if (loginForm) {
  loginForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const entered = passwordInput.value.trim().toLowerCase();

    if (entered === SECRET_PASSWORD) {
      errorMsg.textContent = "";
      currentMsgIndex = 0;
      showRosesThenStartStory();
    } else {
      errorMsg.textContent = "كلمة المرور غير صحيحة، جرب تاني 💕";
      passwordInput.focus();
    }
  });
}
