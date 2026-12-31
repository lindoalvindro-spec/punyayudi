/**
 * ============================================================================
 * NAILONG NEW YEAR GREETING — INTERACTIVE ENGINE & 60FPS PARTICLE SYSTEM
 * ============================================================================
 */
(() => {
  const cfg = window.GREETING_CONFIG;
  if (!cfg) return;

  // ---------- DOM Helpers ----------
  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => Array.from(document.querySelectorAll(sel));

  // ---------- State ----------
  const state = {
    currentScreen: "lock",
    pinBuffer: "",
    pinLocked: false,
    wrongAttempts: 0,
    teaseCount: 0,
    celebrationActive: false,
    audioPlaying: false,
    audioInitialized: false,
  };

  // ---------- 1. Hydrate Content from config.js ----------
  function hydrateContent() {
    document.title = cfg.pageTitle;
    const s = cfg.screens;

    // Lock screen
    $("#lock-h1").textContent = s.lock.headingLine1;
    $("#lock-h2").textContent = s.lock.headingLine2;
    $("#lock-sub").textContent = s.lock.subtitle;
    $("#lock-clue").textContent = s.lock.clue;
    $("#lock-gif").src = s.lock.gif;
    $("#lock-gif").alt = s.lock.gifAlt;

    // Unlock screen
    $("#unlock-h1").textContent = s.unlock.headingLine1;
    $("#unlock-h2").textContent = s.unlock.headingLine2;
    $("#unlock-sub").textContent = s.unlock.subtitle;
    $("#unlock-btn .btn-label").textContent = s.unlock.buttonText;
    $("#unlock-btn .btn-icon").textContent = s.unlock.buttonIcon;
    $("#unlock-gif").src = s.unlock.gif;
    $("#unlock-gif").alt = s.unlock.gifAlt;

    // Question screen
    $("#question-h1").textContent = s.question.heading;
    $("#question-yes-btn").textContent = s.question.yesButtonText;
    $("#question-no-btn").textContent = s.question.noButtonText;
    $("#question-gif").src = s.question.gif;
    $("#question-gif").alt = s.question.gifAlt;

    // Excited screen
    $("#excited-h1").textContent = s.excited.heading;
    $("#excited-body").textContent = s.excited.body;
    $("#excited-btn .btn-label").textContent = s.excited.buttonText;
    $("#excited-btn .btn-icon").textContent = s.excited.buttonIcon;
    $("#excited-gif").src = s.excited.gif;
    $("#excited-gif").alt = s.excited.gifAlt;

    // Main greeting screen
    $("#greeting-h1").textContent = s.greeting.heading;
    $("#greeting-body").textContent = s.greeting.body;
    $("#greeting-btn .btn-label").textContent = s.greeting.buttonText;
    $("#greeting-btn .btn-icon").textContent = s.greeting.buttonIcon;
    $("#greeting-gif").src = s.greeting.gif;
    $("#greeting-gif").alt = s.greeting.gifAlt;

    // Long letter screen
    $("#letter-h1").textContent = s.letter.headingLine1;
    $("#letter-h2").textContent = s.letter.headingLine2;
    $("#letter-salutation").textContent = s.letter.salutation;
    const pContainer = $("#letter-paragraphs");
    pContainer.innerHTML = "";
    s.letter.paragraphs.forEach((text) => {
      const p = document.createElement("p");
      p.textContent = text;
      pContainer.appendChild(p);
    });
    $("#letter-closing").textContent = s.letter.closing;
    $("#letter-signature").textContent = s.letter.signature || "";
    $("#scroll-hint").textContent = s.letter.scrollHint;
    $("#letter-btn .btn-label").textContent = s.letter.buttonText;
    $("#letter-btn .btn-icon").textContent = s.letter.buttonIcon;

    // Cheers screen
    $("#cheers-h1").textContent = s.cheers.headingLine1;
    $("#cheers-h2").textContent = s.cheers.headingLine2;
    $("#cheers-body1").textContent = s.cheers.body1;
    $("#cheers-body2").textContent = s.cheers.body2;
    $("#cheers-btn .btn-label").textContent = s.cheers.buttonText;
    $("#cheers-btn .btn-icon").textContent = s.cheers.buttonIcon;
    $("#cheers-gif").src = s.cheers.gif;
    $("#cheers-gif").alt = s.cheers.gifAlt;

    // Finale screen
    $("#finale-h1").textContent = s.finale.headingLine1;
    $("#finale-h2").textContent = s.finale.headingLine2;
    $("#finale-body").textContent = s.finale.body;
    $("#finale-closing").textContent = s.finale.closingLine;
    $("#replay-btn .btn-label").textContent = s.finale.buttonText;
    $("#replay-btn .btn-icon").textContent = s.finale.buttonIcon;
    $("#finale-gif").src = s.finale.gif;
    $("#finale-gif").alt = s.finale.gifAlt;

    // Build PIN Heart Slots matching passcode length
    const pinContainer = $("#pin-dots");
    pinContainer.innerHTML = "";
    const len = String(cfg.passcode).length;
    for (let i = 0; i < len; i++) {
      const slot = document.createElement("span");
      slot.className = "pin-slot";
      slot.innerHTML = `
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 20.5s-7.5-4.7-9.4-9.1C1.1 7.8 3.6 4.5 7 4.5c2.1 0 3.7 1.1 5 2.7 1.3-1.6 2.9-2.7 5-2.7 3.4 0 5.9 3.3 4.4 6.9-1.9 4.4-9.4 9.1-9.4 9.1z"/>
        </svg>
        <span class="pin-filled-dot" aria-hidden="true"></span>
      `;
      pinContainer.appendChild(slot);
    }

    // Audio source
    const audioEl = $("#bgm-audio");
    audioEl.src = cfg.audio.src;
    audioEl.loop = cfg.audio.loop !== false;
    audioEl.volume = 0;
  }

  // ---------- 2. Audio Controller with Smooth Fade ----------
  const audioEl = $("#bgm-audio");
  const musicBtn = $("#music-toggle");
  let fadeRaf = null;

  function fadeAudioTo(targetVol, durationMs, onDone) {
    if (fadeRaf) cancelAnimationFrame(fadeRaf);
    const startVol = audioEl.volume;
    const startTime = performance.now();

    function step(now) {
      const progress = Math.min(1, (now - startTime) / durationMs);
      audioEl.volume = Math.max(0, Math.min(1, startVol + (targetVol - startVol) * progress));
      if (progress < 1) {
        fadeRaf = requestAnimationFrame(step);
      } else if (onDone) {
        onDone();
      }
    }
    fadeRaf = requestAnimationFrame(step);
  }

  function updateMusicUI() {
    musicBtn.classList.toggle("is-playing", state.audioPlaying);
    musicBtn.classList.toggle("is-muted", !state.audioPlaying);
    musicBtn.setAttribute("aria-pressed", String(state.audioPlaying));
  }

  function startMusic() {
    musicBtn.classList.remove("hidden");
    const target = typeof cfg.audio.volume === "number" ? cfg.audio.volume : 0.72;
    const playPromise = audioEl.play();
    if (playPromise && typeof playPromise.then === "function") {
      playPromise
        .then(() => {
          state.audioPlaying = true;
          state.audioInitialized = true;
          updateMusicUI();
          fadeAudioTo(target, 1100);
        })
        .catch(() => {
          state.audioPlaying = false;
          updateMusicUI();
        });
    }
  }

  function toggleMusic() {
    const target = typeof cfg.audio.volume === "number" ? cfg.audio.volume : 0.72;
    if (state.audioPlaying) {
      state.audioPlaying = false;
      updateMusicUI();
      fadeAudioTo(0, 320, () => audioEl.pause());
    } else {
      audioEl.play().then(() => {
        state.audioPlaying = true;
        updateMusicUI();
        fadeAudioTo(target, 500);
      }).catch(() => {});
    }
  }

  musicBtn.addEventListener("click", toggleMusic);

  // ---------- 3. Screen Navigation ----------
  function showScreen(name) {
    state.currentScreen = name;
    $$(".screen").forEach((sec) => {
      sec.classList.toggle("active", sec.dataset.screen === name);
    });

    if (name === "letter") {
      const scrollBox = $("#letter-scroll");
      const hint = $("#scroll-hint");
      scrollBox.scrollTop = 0;
      const canScroll = scrollBox.scrollHeight > scrollBox.clientHeight + 24;
      hint.classList.toggle("hidden", !canScroll);
    }

    if (name === "question") {
      state.teaseCount = 0;
      const note = $("#tease-note");
      note.textContent = "";
      note.classList.remove("visible");
    }
  }

  // ---------- 4. Passcode Logic ----------
  function renderPinDots() {
    const slots = $$("#pin-dots .pin-slot");
    slots.forEach((slot, idx) => {
      slot.classList.toggle("filled", idx < state.pinBuffer.length);
    });
  }

  function clearError() {
    const errEl = $("#pin-error");
    errEl.classList.remove("visible");
  }

  function handlePinDigit(digit) {
    if (state.pinLocked || state.currentScreen !== "lock") return;
    const expected = String(cfg.passcode);
    if (state.pinBuffer.length >= expected.length) return;

    clearError();
    state.pinBuffer += String(digit);
    renderPinDots();

    if (state.pinBuffer.length === expected.length) {
      state.pinLocked = true;
      if (state.pinBuffer === expected) {
        // Success!
        setTimeout(() => {
          state.celebrationActive = true;
          particles.burst(window.innerWidth / 2, window.innerHeight * 0.45, 30);
          startMusic();
          showScreen("unlock");
          state.pinLocked = false;
        }, 230);
      } else {
        // Wrong passcode
        const dots = $("#pin-dots");
        const errEl = $("#pin-error");
        const msgs = cfg.screens.lock.wrongMessages;
        errEl.textContent = msgs[state.wrongAttempts % msgs.length];
        state.wrongAttempts += 1;
        errEl.classList.add("visible");

        dots.classList.remove("shake");
        void dots.offsetWidth;
        dots.classList.add("shake");

        setTimeout(() => {
          state.pinBuffer = "";
          renderPinDots();
          state.pinLocked = false;
        }, 620);
      }
    }
  }

  function handlePinBackspace() {
    if (state.pinLocked || state.currentScreen !== "lock") return;
    if (!state.pinBuffer.length) return;
    clearError();
    state.pinBuffer = state.pinBuffer.slice(0, -1);
    renderPinDots();
  }

  // Keypad clicks
  $$(".key-btn[data-key]").forEach((btn) => {
    btn.addEventListener("click", () => {
      btn.classList.add("pressed");
      setTimeout(() => btn.classList.remove("pressed"), 140);
      handlePinDigit(btn.dataset.key);
    });
  });

  const backBtn = $('.key-btn[data-action="backspace"]');
  if (backBtn) {
    backBtn.addEventListener("click", handlePinBackspace);
  }

  // Physical keyboard support for Lock screen
  window.addEventListener("keydown", (e) => {
    if (state.currentScreen !== "lock") return;
    if (e.key >= "0" && e.key <= "9") {
      const btn = $(`.key-btn[data-key="${e.key}"]`);
      if (btn) {
        btn.classList.add("pressed");
        setTimeout(() => btn.classList.remove("pressed"), 140);
      }
      handlePinDigit(e.key);
    } else if (e.key === "Backspace") {
      handlePinBackspace();
    }
  });

  // ---------- 5. Flow Button Handlers ----------
  $$("[data-next]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      const rect = btn.getBoundingClientRect();
      const cx = e.clientX || rect.left + rect.width / 2;
      const cy = e.clientY || rect.top + rect.height / 2;
      particles.burst(cx, cy, 14);
      // Ensure music plays if browser blocked earlier unlock play
      if (!state.audioInitialized && state.celebrationActive) {
        startMusic();
      }
      showScreen(btn.dataset.next);
    });
  });

  // Teasing "hmm pikir-pikir dulu" button
  $("#question-no-btn").addEventListener("click", () => {
    const responses = cfg.screens.question.teaseResponses;
    const note = $("#tease-note");
    note.textContent = responses[Math.min(state.teaseCount, responses.length - 1)];
    state.teaseCount += 1;
    note.classList.add("visible");

    // Gently nudge the Yes button
    const yesBtn = $("#question-yes-btn");
    yesBtn.classList.remove("nudge");
    void yesBtn.offsetWidth;
    yesBtn.classList.add("nudge");
  });

  // Letter scroll hint auto-hide
  $("#letter-scroll").addEventListener("scroll", function () {
    if (this.scrollTop > 18) {
      $("#scroll-hint").classList.add("hidden");
    }
  });

  // Replay button
  $("#replay-btn").addEventListener("click", (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    particles.burst(rect.left + rect.width / 2, rect.top + rect.height / 2, 18);
    state.pinBuffer = "";
    state.wrongAttempts = 0;
    state.celebrationActive = false;
    renderPinDots();
    clearError();
    showScreen("lock");
  });

  // ---------- 6. Handcrafted 60fps Canvas Particle Engine ----------
  // Draws vector glossy gold hearts, warm cocoa hearts, outline hearts,
  // 4-point golden sparkles, and delicate transparent golden starbursts
  // (replaces the awkward square dark-purple firework emoji!).
  const particles = (() => {
    const canvas = $("#particle-canvas");
    const ctx = canvas.getContext("2d");
    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const floaters = [];
    const bursts = [];
    const fireworks = [];

    function resize() {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    window.addEventListener("resize", resize);
    resize();

    function rand(min, max) {
      return min + Math.random() * (max - min);
    }

    function pickType() {
      const r = Math.random();
      if (r < 0.34) return "gold-heart";
      if (r < 0.56) return "outline-heart";
      if (r < 0.74) return "cocoa-heart";
      if (r < 0.92) return "sparkle";
      return "mini-starburst";
    }

    function spawnFloater(randomY = false) {
      const type = pickType();
      floaters.push({
        type,
        x: rand(14, width - 14),
        y: randomY ? rand(0, height) : height + rand(12, 48),
        vy: rand(0.38, 0.92),
        vx: rand(-0.22, 0.22),
        wobbleAmp: rand(0.2, 0.65),
        wobbleFreq: rand(0.01, 0.025),
        phase: rand(0, Math.PI * 2),
        size: type === "sparkle" ? rand(6, 11) : rand(7.5, 13.5),
        rot: rand(-0.28, 0.28),
        rotSpeed: rand(-0.006, 0.006),
        alpha: rand(0.55, 0.88),
        life: 0,
      });
    }

    function spawnFirework(x, y) {
      const rays = Math.floor(rand(8, 12));
      fireworks.push({
        x: x ?? rand(width * 0.12, width * 0.88),
        y: y ?? rand(height * 0.14, height * 0.76),
        radius: 0,
        maxRadius: rand(16, 28),
        rays,
        rotation: rand(0, Math.PI),
        alpha: 0.9,
        color: Math.random() < 0.6 ? "#E6B42C" : "#F09B7D",
      });
    }

    function burst(cx, cy, count = 18) {
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + rand(-0.25, 0.25);
        const speed = rand(1.4, 4.4);
        bursts.push({
          type: Math.random() < 0.62 ? "gold-heart" : "sparkle",
          x: cx,
          y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - rand(0.4, 1.4),
          gravity: 0.06,
          size: rand(6, 11),
          rot: rand(-0.4, 0.4),
          alpha: 0.95,
          decay: rand(0.016, 0.028),
        });
      }
      spawnFirework(cx, cy);
    }

    function drawHeart(x, y, size, rot, fillStyle, strokeStyle, glossy) {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rot);
      const s = size / 12;
      ctx.scale(s, s);
      ctx.beginPath();
      ctx.moveTo(0, 4.2);
      ctx.bezierCurveTo(-1.2, 2.2, -6.5, -0.5, -6.5, -4);
      ctx.bezierCurveTo(-6.5, -7.2, -2.8, -8.5, 0, -5.2);
      ctx.bezierCurveTo(2.8, -8.5, 6.5, -7.2, 6.5, -4);
      ctx.bezierCurveTo(6.5, -0.5, 1.2, 2.2, 0, 4.2);
      ctx.closePath();

      if (fillStyle) {
        ctx.fillStyle = fillStyle;
        ctx.fill();
      }
      if (strokeStyle) {
        ctx.strokeStyle = strokeStyle;
        ctx.lineWidth = 1.4;
        ctx.stroke();
      }
      if (glossy) {
        ctx.beginPath();
        ctx.ellipse(-2.5, -4.3, 1.5, 0.9, -0.5, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(255, 255, 255, 0.62)";
        ctx.fill();
      }
      ctx.restore();
    }

    function drawSparkle(x, y, size, rot, color) {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rot);
      ctx.beginPath();
      const outer = size;
      const inner = size * 0.28;
      for (let i = 0; i < 8; i++) {
        const r = i % 2 === 0 ? outer : inner;
        const a = (i * Math.PI) / 4;
        const px = Math.cos(a) * r;
        const py = Math.sin(a) * r;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.fillStyle = color;
      ctx.fill();
      ctx.restore();
    }

    function drawFirework(fw) {
      ctx.save();
      ctx.translate(fw.x, fw.y);
      ctx.rotate(fw.rotation);
      ctx.globalAlpha = Math.max(0, fw.alpha);
      ctx.strokeStyle = fw.color;
      ctx.lineWidth = 1.6;
      ctx.lineCap = "round";

      const innerR = fw.radius * 0.38;
      for (let i = 0; i < fw.rays; i++) {
        const a = (Math.PI * 2 * i) / fw.rays;
        ctx.beginPath();
        ctx.moveTo(Math.cos(a) * innerR, Math.sin(a) * innerR);
        ctx.lineTo(Math.cos(a) * fw.radius, Math.sin(a) * fw.radius);
        ctx.stroke();

        // Delicate tip dot
        ctx.beginPath();
        ctx.arc(Math.cos(a) * (fw.radius + 2.5), Math.sin(a) * (fw.radius + 2.5), 1.3, 0, Math.PI * 2);
        ctx.fillStyle = "#FFD659";
        ctx.fill();
      }
      ctx.restore();
    }

    // Ambient calm sparkles on lock screen
    for (let i = 0; i < 8; i++) {
      spawnFloater(true);
    }

    let frameTick = 0;

    function loop() {
      ctx.clearRect(0, 0, width, height);
      frameTick += 1;

      const targetCount = state.celebrationActive ? 28 : 8;
      if (floaters.length < targetCount && frameTick % (state.celebrationActive ? 14 : 45) === 0) {
        spawnFloater(false);
      }

      // Gentle occasional golden starbursts during celebration
      if (state.celebrationActive && frameTick % 85 === 0 && fireworks.length < 4) {
        spawnFirework();
      }

      // Render & update floating particles
      for (let i = floaters.length - 1; i >= 0; i--) {
        const p = floaters[i];
        p.life += 1;
        p.y -= p.vy;
        p.x += p.vx + Math.sin(p.life * p.wobbleFreq + p.phase) * p.wobbleAmp;
        p.rot += p.rotSpeed;

        // Soft fade at top & bottom edges, and softer opacity over the long letter
        let edgeFade = 1;
        if (p.y < 80) edgeFade = Math.max(0, p.y / 80);
        else if (p.y > height - 60) edgeFade = Math.max(0, (height - p.y) / 60);

        const letterDim = state.currentScreen === "letter" ? 0.55 : 1;
        const lockDim = !state.celebrationActive ? 0.48 : 1;
        ctx.globalAlpha = p.alpha * edgeFade * letterDim * lockDim;

        if (p.type === "gold-heart") {
          drawHeart(p.x, p.y, p.size, p.rot, "#FCD14D", "#E3AA20", true);
        } else if (p.type === "cocoa-heart") {
          drawHeart(p.x, p.y, p.size * 0.88, p.rot, "#846440", null, false);
        } else if (p.type === "outline-heart") {
          drawHeart(p.x, p.y, p.size, p.rot, null, "#D9A832", false);
        } else if (p.type === "sparkle") {
          const twinkle = 0.72 + 0.28 * Math.sin(p.life * 0.08 + p.phase);
          ctx.globalAlpha *= twinkle;
          drawSparkle(p.x, p.y, p.size, p.rot, "#EAC044");
        } else {
          // mini-starburst drifting sparkle
          drawSparkle(p.x, p.y, p.size * 0.78, p.rot * 2, "#D99F22");
        }

        if (p.y < -28) {
          floaters.splice(i, 1);
        }
      }

      // Render & update tap/unlock bursts
      for (let i = bursts.length - 1; i >= 0; i--) {
        const b = bursts[i];
        b.x += b.vx;
        b.y += b.vy;
        b.vy += b.gravity;
        b.vx *= 0.985;
        b.alpha -= b.decay;

        if (b.alpha <= 0) {
          bursts.splice(i, 1);
          continue;
        }
        ctx.globalAlpha = b.alpha;
        if (b.type === "gold-heart") {
          drawHeart(b.x, b.y, b.size, b.rot, "#FCD14D", "#E3AA20", true);
        } else {
          drawSparkle(b.x, b.y, b.size * 0.85, b.rot, "#EBB938");
        }
      }

      // Render & update delicate pastel golden starbursts
      for (let i = fireworks.length - 1; i >= 0; i--) {
        const fw = fireworks[i];
        fw.radius += (fw.maxRadius - fw.radius) * 0.11;
        fw.alpha -= 0.017;
        if (fw.alpha <= 0) {
          fireworks.splice(i, 1);
          continue;
        }
        drawFirework(fw);
      }

      ctx.globalAlpha = 1;
      requestAnimationFrame(loop);
    }

    requestAnimationFrame(loop);

    return { burst };
  })();

  // Initialize
  hydrateContent();
})();
