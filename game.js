"use strict";

const GAME_WIDTH = 960;
const GAME_HEIGHT = 540;

const PLAYER_CONFIG = {
  width: 28,
  height: 36,
  moveSpeed: 235,
  groundAccel: 1850,
  airAccel: 1450,
  groundFriction: 1750,
  gravity: 1080,
  jumpSpeed: 475,
  coyoteTime: 0.13,
  jumpBufferTime: 0.13,
  maxFallSpeed: 540,
  windResponseRate: 6.0,
  windDecayRate: 4.5
};

const ZONE_PALETTES = {
  tailwind: {
    fill: "rgba(38, 198, 218, 0.17)",
    fillDeep: "rgba(0, 172, 193, 0.06)",
    border: "rgba(0, 151, 167, 0.55)",
    badgeBg: "rgba(0, 151, 167, 0.88)",
    particle: "rgba(0, 145, 170, 0.55)",
    arrow: "rgba(0, 131, 143, 0.45)",
    label: "Tailwind →",
    hint: "Tailwind! Jump to ride the forward breeze."
  },
  updraft: {
    fill: "rgba(76, 209, 138, 0.19)",
    fillDeep: "rgba(39, 174, 96, 0.06)",
    border: "rgba(34, 153, 84, 0.58)",
    badgeBg: "rgba(34, 153, 84, 0.88)",
    particle: "rgba(34, 153, 84, 0.55)",
    arrow: "rgba(25, 135, 72, 0.45)",
    label: "Updraft ↑",
    hint: "Updraft! Float upward to reach high platforms."
  },
  headwind: {
    fill: "rgba(255, 167, 38, 0.17)",
    fillDeep: "rgba(230, 126, 34, 0.06)",
    border: "rgba(211, 104, 24, 0.58)",
    badgeBg: "rgba(211, 104, 24, 0.9)",
    particle: "rgba(211, 104, 24, 0.55)",
    arrow: "rgba(196, 88, 16, 0.48)",
    label: "← Headwind",
    hint: "Headwind! Hold direction steadily to push through."
  },
  glide: {
    fill: "rgba(108, 130, 245, 0.17)",
    fillDeep: "rgba(79, 98, 214, 0.06)",
    border: "rgba(79, 98, 214, 0.58)",
    badgeBg: "rgba(79, 98, 214, 0.9)",
    particle: "rgba(79, 98, 214, 0.55)",
    arrow: "rgba(63, 81, 181, 0.48)",
    label: "↗ Crosswind",
    hint: "Crosswind! Steer gently along the diagonal lift."
  }
};

function createDefaultClouds() {
  return [
    { x: 90, y: 78, scale: 1.05, speed: 14, alpha: 0.9 },
    { x: 340, y: 56, scale: 0.85, speed: 10, alpha: 0.82 },
    { x: 610, y: 92, scale: 1.15, speed: 16, alpha: 0.88 },
    { x: 840, y: 66, scale: 0.9, speed: 12, alpha: 0.8 },
    { x: 220, y: 155, scale: 0.72, speed: 8, alpha: 0.65 },
    { x: 720, y: 165, scale: 0.78, speed: 9, alpha: 0.68 }
  ];
}

function createLevels() {
  return [
    {
      number: 1,
      name: "Level 1: Breeze Basics",
      timeLimit: 60,
      spawn: { x: 60, y: 394 },
      exit: { x: 862, y: 130, width: 42, height: 60 },
      platforms: [
        // Safe tutorial floor across the bottom so beginners never die easily here.
        { x: 20, y: 488, width: 920, height: 28 },
        { x: 178, y: 458, width: 62, height: 30 },
        { x: 24, y: 430, width: 150, height: 28 },
        { x: 245, y: 405, width: 145, height: 26 },
        { x: 548, y: 235, width: 165, height: 26 },
        { x: 710, y: 355, width: 165, height: 24 },
        { x: 775, y: 190, width: 155, height: 26 }
      ],
      windZones: [
        {
          id: "l1-tailwind",
          x: 145,
          y: 295,
          width: 210,
          height: 185,
          type: "tailwind",
          wx: 130,
          wy: 0,
          gravityScale: 0.82,
          hint: "Step 1 — Tailwind! Jump right to glide smoothly across."
        },
        {
          id: "l1-updraft",
          x: 398,
          y: 115,
          width: 140,
          height: 365,
          type: "updraft",
          wx: 20,
          wy: -235,
          gravityScale: 0.22,
          hint: "Step 2 — Updraft! Ride the rising wind up to Cloud Terrace."
        },
        {
          id: "l1-headwind",
          x: 685,
          y: 85,
          width: 145,
          height: 135,
          type: "headwind",
          wx: -75,
          wy: 0,
          gravityScale: 0.94,
          hint: "Step 3 — Gentle Headwind! Hold right steadily to reach the Exit."
        }
      ],
      hazards: [],
      tokens: [
        { id: "l1-t1", x: 245, y: 335, radius: 13, value: 100 },
        { id: "l1-t2", x: 468, y: 285, radius: 13, value: 100 },
        { id: "l1-t3", x: 472, y: 165, radius: 13, value: 100 },
        { id: "l1-t4", x: 745, y: 120, radius: 13, value: 100 }
      ]
    },
    {
      number: 2,
      name: "Level 2: Gale Crossing",
      timeLimit: 75,
      spawn: { x: 52, y: 419 },
      exit: { x: 845, y: 55, width: 42, height: 60 },
      platforms: [
        // Lower-left launch island -> wide gap across tailwind -> narrow landing pad
        { x: 24, y: 455, width: 135, height: 26 },
        { x: 340, y: 425, width: 125, height: 24 },
        // East perch after diagonal crosswind lift
        { x: 695, y: 335, width: 145, height: 24 },
        // Mid-center terrace reached by doubling back left against crosswind
        { x: 505, y: 265, width: 125, height: 24 },
        // Upper bridge reached via west updraft shaft
        { x: 465, y: 135, width: 185, height: 24 },
        // Final exit terrace past upper headwind
        { x: 735, y: 115, width: 185, height: 26 }
      ],
      windZones: [
        {
          id: "l2-tailwind",
          x: 165,
          y: 315,
          width: 215,
          height: 155,
          type: "tailwind",
          wx: 155,
          wy: 0,
          gravityScale: 0.82,
          hint: "Strong Tailwind! Ease off right mid-air to stick the narrow landing."
        },
        {
          id: "l2-glide",
          x: 475,
          y: 285,
          width: 215,
          height: 165,
          type: "glide",
          wx: 115,
          wy: -165,
          gravityScale: 0.34,
          hint: "Crosswind Lift! Ride the diagonal current up to East Perch."
        },
        {
          id: "l2-pushback",
          x: 615,
          y: 175,
          width: 110,
          height: 125,
          type: "glide",
          wx: 75,
          wy: 0,
          gravityScale: 0.9,
          hint: "Side Breeze! Time a clean left jump onto Center Terrace."
        },
        {
          id: "l2-updraft",
          x: 310,
          y: 70,
          width: 135,
          height: 205,
          type: "updraft",
          wx: 20,
          wy: -245,
          gravityScale: 0.2,
          hint: "High Updraft! Float past the gap and steer right onto Upper Bridge."
        },
        {
          id: "l2-headwind",
          x: 615,
          y: 35,
          width: 145,
          height: 115,
          type: "headwind",
          wx: -95,
          wy: 0,
          gravityScale: 0.94,
          hint: "Final Headwind! Take a running jump from the edge to reach the Exit."
        }
      ],
      hazards: [
        {
          id: "l2-storm-1",
          type: "stormCloud",
          startX: 245,
          startY: 285,
          endX: 245,
          endY: 420,
          width: 56,
          height: 34,
          period: 3.6,
          phase: Math.PI,
          x: 245,
          y: 420
        },
        {
          id: "l2-storm-2",
          type: "stormCloud",
          startX: 660,
          startY: 32,
          endX: 660,
          endY: 168,
          width: 56,
          height: 34,
          period: 3.8,
          phase: 0,
          x: 660,
          y: 32
        }
      ],
      tokens: [
        { id: "l2-t1", x: 265, y: 325, radius: 13, value: 100 },
        { id: "l2-t2", x: 575, y: 318, radius: 13, value: 100 },
        { id: "l2-t3", x: 565, y: 210, radius: 13, value: 100 },
        { id: "l2-t4", x: 378, y: 105, radius: 13, value: 100 },
        { id: "l2-t5", x: 688, y: 58, radius: 13, value: 100 }
      ]
    }
  ];
}

function createPlayer(spawn) {
  return {
    x: spawn.x,
    y: spawn.y,
    width: PLAYER_CONFIG.width,
    height: PLAYER_CONFIG.height,
    vx: 0,
    vy: 0,
    windVx: 0,
    windVy: 0,
    facing: 1,
    grounded: true,
    coyoteTimer: 0,
    jumpBufferTimer: 0,
    walkCycle: 0,
    scarfWave: 0
  };
}

function rectsOverlap(a, b) {
  return (
    a.x < b.x + b.width &&
    a.x + a.width > b.x &&
    a.y < b.y + b.height &&
    a.y + a.height > b.y
  );
}

function getHazardHitbox(hazard) {
  // Forgiving inner collision box slightly smaller than the visual storm cloud.
  return {
    x: hazard.x + 8,
    y: hazard.y + 6,
    width: Math.max(10, hazard.width - 16),
    height: Math.max(10, hazard.height - 12)
  };
}

function updateHazardPositions(hazards, time) {
  for (const h of hazards) {
    const t = 0.5 - 0.5 * Math.cos((time * Math.PI * 2) / h.period + (h.phase || 0));
    const prevX = h.x;
    const prevY = h.y;
    h.x = h.startX + (h.endX - h.startX) * t;
    h.y = h.startY + (h.endY - h.startY) * t;
    h.dirY = h.y - prevY;
    h.dirX = h.x - prevX;
  }
}

function getActiveWindZones(player, windZones) {
  return windZones.filter((zone) => rectsOverlap(player, zone));
}

function computeWindForce(activeZones) {
  if (activeZones.length === 0) {
    return { wx: 0, wy: 0, gravityScale: 1 };
  }
  let wx = 0;
  let wy = 0;
  let gravityScaleSum = 0;
  for (const zone of activeZones) {
    wx += zone.wx;
    wy += zone.wy;
    gravityScaleSum += zone.gravityScale !== undefined ? zone.gravityScale : 1;
  }
  return {
    wx: wx / activeZones.length,
    wy: wy / activeZones.length,
    gravityScale: gravityScaleSum / activeZones.length
  };
}

function easeValue(current, target, rate, dt) {
  const factor = 1 - Math.exp(-rate * dt);
  return current + (target - current) * factor;
}

function createZoneParticles(windZones) {
  const particles = [];
  for (let zi = 0; zi < windZones.length; zi++) {
    const zone = windZones[zi];
    const area = zone.width * zone.height;
    const count = Math.max(10, Math.min(26, Math.round(area / 2200)));
    const mag = Math.hypot(zone.wx, zone.wy) || 1;
    const dirX = zone.wx / mag;
    const dirY = zone.wy / mag;

    for (let i = 0; i < count; i++) {
      // Deterministic pseudo-random spacing so initial layout is balanced.
      const seedA = ((i * 73 + zi * 41) % 100) / 100;
      const seedB = ((i * 37 + zi * 83) % 100) / 100;
      particles.push({
        zoneIndex: zi,
        rx: seedA * zone.width,
        ry: seedB * zone.height,
        dirX,
        dirY,
        speed: 75 + (i % 5) * 22,
        length: 14 + (i % 4) * 5,
        alpha: 0.45 + (i % 3) * 0.18
      });
    }
  }
  return particles;
}

function moveToward(current, target, maxDelta) {
  if (Math.abs(target - current) <= maxDelta) return target;
  return current + Math.sign(target - current) * maxDelta;
}

class AirCurrentGame {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas ? canvas.getContext("2d") : null;
    this.width = GAME_WIDTH;
    this.height = GAME_HEIGHT;
    this.elapsed = 0;
    this.lastTimestamp = 0;
    this.rafId = null;

    this.clouds = createDefaultClouds();
    this.levels = createLevels();
    this.levelIndex = 0;
    this.status = "playing";
    this.transitionTimer = 0;
    this.score = 0;
    this.levelStartScore = 0;
    this.totalTokensCollected = 0;
    this.levelStartTokens = 0;
    this.lossReason = null;
    this.endTitle = "";
    this.endMessage = "";
    this.popups = [];
    this.overlay = null;
    this.keys = {
      left: false,
      right: false,
      jumpHeld: false,
      jumpPressed: false
    };

    this._onKeyDown = (e) => this.handleKeyDown(e);
    this._onKeyUp = (e) => this.handleKeyUp(e);
    this._onBlur = () => this.resetInputs();

    this.loadLevel(0);
  }

  attachUI(ui) {
    this.overlay = ui;
    if (ui.restartBtn) {
      ui.restartBtn.addEventListener("click", () => {
        ui.restartBtn.blur();
        this.restart();
      });
    }
    if (ui.overlayRestartBtn) {
      ui.overlayRestartBtn.addEventListener("click", () => {
        ui.overlayRestartBtn.blur();
        this.restart();
      });
    }
    if (ui.overlayLevelOneBtn) {
      ui.overlayLevelOneBtn.addEventListener("click", () => {
        ui.overlayLevelOneBtn.blur();
        this.restartFromBeginning();
      });
    }
    this.syncOverlay();
  }

  loadLevel(index, preserveProgress = false) {
    this.levelIndex = index;
    const level = this.levels[index];
    this.currentLevel = level;
    if (!preserveProgress) {
      if (index === 0) {
        this.score = 0;
        this.totalTokensCollected = 0;
      }
      this.levelStartScore = this.score;
      this.levelStartTokens = this.totalTokensCollected;
    } else {
      this.score = this.levelStartScore;
      this.totalTokensCollected = this.levelStartTokens;
    }

    this.spawn = { ...level.spawn };
    this.exit = { ...level.exit };
    this.platforms = level.platforms.map((p) => ({ ...p }));
    this.windZones = level.windZones.map((z) => ({ ...z }));
    this.hazards = (level.hazards || []).map((h) => ({ ...h }));
    this.tokens = (level.tokens || []).map((t) => ({ ...t, collected: false }));
    this.popups = [];
    this.levelTime = 0;
    this.timeLeft = level.timeLimit || 60;
    this.lossReason = null;
    this.endTitle = "";
    this.endMessage = "";
    updateHazardPositions(this.hazards, this.levelTime);
    this.zoneParticles = createZoneParticles(this.windZones);
    this.player = createPlayer(this.spawn);
    this.activeWindZones = [];
    this.lastHintZoneId = null;
    this.zoneHint = {
      text: `${level.name} — Follow the wind currents to the Exit Gate!`,
      type: "tailwind",
      timer: 3.4,
      maxTimer: 3.4
    };
    this.status = "playing";
    this.resetInputs();
    this.syncOverlay();
  }

  restart() {
    if (this.status === "won") {
      this.loadLevel(0, false);
    } else {
      this.loadLevel(this.levelIndex, true);
    }
  }

  restartFromBeginning() {
    this.loadLevel(0, false);
  }

  triggerLoss(reason, title, message) {
    if (this.status !== "playing") return;
    this.status = "lost";
    this.lossReason = reason;
    this.endTitle = title;
    this.endMessage = message;
    this.resetInputs();
    this.syncOverlay();
  }

  syncOverlay() {
    if (!this.overlay || !this.overlay.container) return;
    const {
      container,
      badge,
      title,
      message,
      stats,
      overlayRestartBtn,
      overlayLevelOneBtn
    } = this.overlay;
    if (this.status !== "won" && this.status !== "lost") {
      container.hidden = true;
      return;
    }

    container.hidden = false;
    const isWin = this.status === "won";
    badge.textContent = isWin ? "VICTORY" : "TRY AGAIN";
    badge.classList.toggle("is-lose", !isWin);
    title.textContent = this.endTitle;
    message.textContent = this.endMessage;
    stats.textContent = `Score: ${this.score}  •  Tokens Collected: ${this.totalTokensCollected}  •  Time Left: ${Math.ceil(this.timeLeft)}s`;
    if (overlayRestartBtn) {
      overlayRestartBtn.textContent = isWin ? "Play Again (R)" : "Restart Level (R)";
    }
    if (overlayLevelOneBtn) {
      overlayLevelOneBtn.hidden = isWin || this.levelIndex === 0;
    }
  }

  start() {
    if (!this.ctx) return;
    if (typeof window !== "undefined") {
      window.addEventListener("keydown", this._onKeyDown);
      window.addEventListener("keyup", this._onKeyUp);
      window.addEventListener("blur", this._onBlur);
    }
    this.lastTimestamp = performance.now();
    const tick = (timestamp) => {
      const dt = Math.min((timestamp - this.lastTimestamp) / 1000, 0.05);
      this.lastTimestamp = timestamp;
      this.update(dt);
      this.render();
      this.rafId = requestAnimationFrame(tick);
    };
    this.rafId = requestAnimationFrame(tick);
  }

  stop() {
    if (this.rafId !== null && typeof cancelAnimationFrame === "function") {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
    if (typeof window !== "undefined") {
      window.removeEventListener("keydown", this._onKeyDown);
      window.removeEventListener("keyup", this._onKeyUp);
      window.removeEventListener("blur", this._onBlur);
    }
  }

  resetInputs() {
    this.keys.left = false;
    this.keys.right = false;
    this.keys.jumpHeld = false;
    this.keys.jumpPressed = false;
  }

  handleKeyDown(event) {
    const code = event.code || event.key;
    if (code === "KeyR" || code === "r" || code === "R") {
      if (event.preventDefault) event.preventDefault();
      this.restart();
      return;
    }
    if (code === "ArrowLeft" || code === "KeyA" || code === "a" || code === "A") {
      if (event.preventDefault && code === "ArrowLeft") event.preventDefault();
      this.keys.left = true;
    } else if (code === "ArrowRight" || code === "KeyD" || code === "d" || code === "D") {
      if (event.preventDefault && code === "ArrowRight") event.preventDefault();
      this.keys.right = true;
    } else if (
      code === "Space" ||
      code === " " ||
      code === "ArrowUp" ||
      code === "KeyW" ||
      code === "w" ||
      code === "W"
    ) {
      if (event.preventDefault) event.preventDefault();
      if (!this.keys.jumpHeld) {
        this.keys.jumpPressed = true;
      }
      this.keys.jumpHeld = true;
    }
  }

  handleKeyUp(event) {
    const code = event.code || event.key;
    if (code === "ArrowLeft" || code === "KeyA" || code === "a" || code === "A") {
      this.keys.left = false;
    } else if (code === "ArrowRight" || code === "KeyD" || code === "d" || code === "D") {
      this.keys.right = false;
    } else if (
      code === "Space" ||
      code === " " ||
      code === "ArrowUp" ||
      code === "KeyW" ||
      code === "w" ||
      code === "W"
    ) {
      this.keys.jumpHeld = false;
    }
  }

  update(dt) {
    this.elapsed += dt;
    for (const cloud of this.clouds) {
      cloud.x += cloud.speed * dt;
      if (cloud.x - 100 > this.width) {
        cloud.x = -110;
      }
    }
    if (this.status === "playing") {
      this.levelTime += dt;
      this.timeLeft = Math.max(0, this.timeLeft - dt);
      if (this.timeLeft <= 0) {
        this.triggerLoss(
          "timeout",
          "Time's Up!",
          "The sky clock ran out before you reached the exit."
        );
        return;
      }
      updateHazardPositions(this.hazards, this.levelTime);
      this.updatePlayer(dt);
      if (this.status !== "playing") return;
      this.checkTokenCollections();
      this.checkHazardCollisions();
      if (this.status === "playing") {
        this.checkExitReached();
        this.updateZoneHint(dt);
      }
    } else if (this.status === "transition") {
      this.transitionTimer -= dt;
      if (this.transitionTimer <= 0) {
        this.loadLevel(this.levelIndex + 1);
      }
    }
    this.updatePopups(dt);
    this.updateZoneParticles(dt);
  }

  checkTokenCollections() {
    const p = this.player;
    for (const token of this.tokens) {
      if (token.collected) continue;
      const box = {
        x: token.x - token.radius,
        y: token.y - token.radius,
        width: token.radius * 2,
        height: token.radius * 2
      };
      if (rectsOverlap(p, box)) {
        token.collected = true;
        this.score += token.value;
        this.totalTokensCollected += 1;
        this.popups.push({
          x: token.x,
          y: token.y - 10,
          text: `+${token.value}`,
          timer: 0.9,
          maxTimer: 0.9
        });
      }
    }
  }

  updatePopups(dt) {
    for (const pop of this.popups) {
      pop.y -= 28 * dt;
      pop.timer -= dt;
    }
    this.popups = this.popups.filter((pop) => pop.timer > 0);
  }

  checkHazardCollisions() {
    for (const hazard of this.hazards) {
      if (rectsOverlap(this.player, getHazardHitbox(hazard))) {
        this.onHazardHit();
        return;
      }
    }
  }

  onHazardHit() {
    this.triggerLoss(
      "hazard",
      "Struck by a Storm Cloud!",
      "Watch the dashed patrol tracks and time your jump."
    );
  }

  checkExitReached() {
    if (this.exit && rectsOverlap(this.player, this.exit)) {
      const clearBonus = 200 + Math.ceil(this.timeLeft) * 10;
      this.score += clearBonus;
      if (this.levelIndex + 1 < this.levels.length) {
        this.status = "transition";
        this.transitionTimer = 1.25;
      } else {
        this.status = "won";
        this.endTitle = "All Currents Mastered!";
        this.endMessage = "You rode every wind current and reached the final sky exit!";
        this.resetInputs();
        this.syncOverlay();
      }
    }
  }

  updateZoneParticles(dt) {
    for (const pt of this.zoneParticles) {
      const zone = this.windZones[pt.zoneIndex];
      if (!zone) continue;
      pt.rx = (pt.rx + pt.dirX * pt.speed * dt + zone.width) % zone.width;
      pt.ry = (pt.ry + pt.dirY * pt.speed * dt + zone.height) % zone.height;
    }
  }

  updateZoneHint(dt) {
    const primary = this.activeWindZones[0] || null;
    if (primary && primary.id !== this.lastHintZoneId) {
      this.lastHintZoneId = primary.id;
      const palette = ZONE_PALETTES[primary.type] || ZONE_PALETTES.tailwind;
      this.zoneHint = {
        text: primary.hint || palette.hint,
        type: primary.type,
        timer: 3.2,
        maxTimer: 3.2
      };
    } else if (!primary) {
      this.lastHintZoneId = null;
    }

    if (this.zoneHint) {
      this.zoneHint.timer -= dt;
      if (this.zoneHint.timer <= 0) {
        this.zoneHint = null;
      }
    }
  }

  updatePlayer(dt) {
    const p = this.player;
    const moveDir = (this.keys.right ? 1 : 0) - (this.keys.left ? 1 : 0);

    if (moveDir !== 0) {
      p.facing = moveDir;
      const accel = p.grounded ? PLAYER_CONFIG.groundAccel : PLAYER_CONFIG.airAccel;
      p.vx = moveToward(p.vx, moveDir * PLAYER_CONFIG.moveSpeed, accel * dt);
    } else {
      const decel = p.grounded ? PLAYER_CONFIG.groundFriction : PLAYER_CONFIG.airAccel * 0.45;
      p.vx = moveToward(p.vx, 0, decel * dt);
    }

    if (p.grounded) {
      p.coyoteTimer = PLAYER_CONFIG.coyoteTime;
    } else {
      p.coyoteTimer = Math.max(0, p.coyoteTimer - dt);
    }

    if (this.keys.jumpPressed) {
      p.jumpBufferTimer = PLAYER_CONFIG.jumpBufferTime;
      this.keys.jumpPressed = false;
    } else {
      p.jumpBufferTimer = Math.max(0, p.jumpBufferTimer - dt);
    }

    if (p.jumpBufferTimer > 0 && p.coyoteTimer > 0) {
      p.vy = -PLAYER_CONFIG.jumpSpeed;
      p.grounded = false;
      p.coyoteTimer = 0;
      p.jumpBufferTimer = 0;
    }

    this.activeWindZones = getActiveWindZones(p, this.windZones);
    const windTarget = computeWindForce(this.activeWindZones);
    const hasWind = this.activeWindZones.length > 0;

    // Keep standing players safely planted on ledges; boost moving/airborne players smoothly.
    const blendRate = hasWind ? PLAYER_CONFIG.windResponseRate : PLAYER_CONFIG.windDecayRate;
    const groundedHorizontalScale = p.grounded ? (moveDir !== 0 ? 0.25 : 0) : 1;
    const targetWindX = windTarget.wx * groundedHorizontalScale;
    const targetWindY = p.grounded ? 0 : windTarget.wy;

    p.windVx = easeValue(p.windVx, targetWindX, blendRate, dt);
    p.windVy = easeValue(p.windVy, targetWindY, blendRate, dt);

    // Apply gentle gravity modulation and vertical buoyancy only for rising currents.
    const effectiveGravity = PLAYER_CONFIG.gravity * windTarget.gravityScale;
    p.vy += effectiveGravity * dt;
    if (!p.grounded && targetWindY <= -80) {
      p.vy = easeValue(p.vy, Math.min(p.vy, targetWindY), 3.6, dt);
    }
    p.vy = Math.min(p.vy, PLAYER_CONFIG.maxFallSpeed);

    const totalVx = p.vx + p.windVx;
    const totalVy = p.vy;

    // Resolve X axis first so horizontal movement never snags on platform tops.
    p.x += totalVx * dt;
    if (p.x < 0) {
      p.x = 0;
      p.vx = 0;
      p.windVx = 0;
    } else if (p.x + p.width > this.width) {
      p.x = this.width - p.width;
      p.vx = 0;
      p.windVx = 0;
    }

    for (const plat of this.platforms) {
      if (rectsOverlap(p, plat)) {
        if (totalVx > 0) {
          p.x = plat.x - p.width;
        } else if (totalVx < 0) {
          p.x = plat.x + plat.width;
        }
        p.vx = 0;
        p.windVx = 0;
      }
    }

    // Resolve Y axis for landing on tops and bumping undersides.
    p.y += totalVy * dt;
    p.grounded = false;
    if (p.y < 0) {
      p.y = 0;
      if (p.vy < 0) p.vy = 0;
    }

    for (const plat of this.platforms) {
      if (rectsOverlap(p, plat)) {
        if (totalVy >= 0) {
          p.y = plat.y - p.height;
          p.vy = 0;
          p.windVy = 0;
          p.grounded = true;
        } else {
          p.y = plat.y + plat.height;
          p.vy = 0;
        }
      }
    }

    if (p.y > this.height + 40) {
      this.triggerLoss(
        "fall",
        "Fell Below the Clouds!",
        "You drifted below the sky platforms into the open air."
      );
      return;
    }

    if (p.grounded && Math.abs(p.vx) > 15) {
      p.walkCycle += dt * 11;
    } else {
      p.walkCycle = 0;
    }
    p.scarfWave += dt * (4 + Math.abs(p.vx) * 0.03);
  }

  render() {
    const { ctx } = this;
    if (!ctx) return;

    this.renderSkyBackdrop(ctx);
    this.renderClouds(ctx);
    this.renderWindZones(ctx);
    this.renderPlatforms(ctx);
    this.renderTokens(ctx);
    this.renderExit(ctx);
    this.renderHazards(ctx);
    this.renderPlayer(ctx);
    this.renderPopups(ctx);
    this.renderHUD(ctx);
    this.renderZoneHint(ctx);
    if (this.status === "transition") {
      this.renderSimpleBanner(
        ctx,
        `${this.currentLevel.name} Cleared!`,
        `Launching ${this.levels[this.levelIndex + 1].name}...`
      );
    } else if ((this.status === "won" || this.status === "lost") && (!this.overlay || !this.overlay.container)) {
      this.renderSimpleBanner(ctx, this.endTitle, this.endMessage);
    }
  }

  renderSkyBackdrop(ctx) {
    const { width, height } = this;

    const skyGrad = ctx.createLinearGradient(0, 0, 0, height);
    skyGrad.addColorStop(0, "#4eb2f7");
    skyGrad.addColorStop(0.55, "#9fe0ff");
    skyGrad.addColorStop(1, "#e9f9ff");
    ctx.fillStyle = skyGrad;
    ctx.fillRect(0, 0, width, height);

    const sunX = 115;
    const sunY = 92;
    const sunHalo = ctx.createRadialGradient(sunX, sunY, 16, sunX, sunY, 110);
    sunHalo.addColorStop(0, "rgba(255, 249, 196, 0.95)");
    sunHalo.addColorStop(0.4, "rgba(255, 236, 140, 0.4)");
    sunHalo.addColorStop(1, "rgba(255, 236, 140, 0)");
    ctx.fillStyle = sunHalo;
    ctx.beginPath();
    ctx.arc(sunX, sunY, 110, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#fff5b8";
    ctx.beginPath();
    ctx.arc(sunX, sunY, 34, 0, Math.PI * 2);
    ctx.fill();

    ctx.save();
    ctx.fillStyle = "rgba(255, 255, 255, 0.55)";
    ctx.beginPath();
    ctx.moveTo(0, height);
    for (let x = 0; x <= width + 80; x += 80) {
      const peakY = height - 42 - Math.sin(x * 0.015) * 14;
      ctx.quadraticCurveTo(x + 40, peakY - 22, x + 80, peakY);
    }
    ctx.lineTo(width, height);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  renderClouds(ctx) {
    for (const cloud of this.clouds) {
      ctx.save();
      ctx.translate(cloud.x, cloud.y);
      ctx.scale(cloud.scale, cloud.scale);
      ctx.fillStyle = `rgba(255, 255, 255, ${cloud.alpha})`;
      ctx.beginPath();
      ctx.arc(-28, 6, 20, 0, Math.PI * 2);
      ctx.arc(-4, -6, 26, 0, Math.PI * 2);
      ctx.arc(24, 2, 22, 0, Math.PI * 2);
      ctx.arc(42, 10, 15, 0, Math.PI * 2);
      ctx.roundRect(-40, 2, 90, 22, 11);
      ctx.fill();
      ctx.restore();
    }
  }

  renderWindZones(ctx) {
    for (let zi = 0; zi < this.windZones.length; zi++) {
      const zone = this.windZones[zi];
      const palette = ZONE_PALETTES[zone.type] || ZONE_PALETTES.tailwind;
      const isActive = this.activeWindZones.some((z) => z.id === zone.id);
      const angle = Math.atan2(zone.wy, zone.wx);
      const mag = Math.hypot(zone.wx, zone.wy) || 1;
      const dirX = zone.wx / mag;
      const dirY = zone.wy / mag;

      ctx.save();

      const zoneGrad = ctx.createLinearGradient(
        zone.x,
        zone.y,
        zone.x + zone.width,
        zone.y + zone.height
      );
      zoneGrad.addColorStop(0, palette.fill);
      zoneGrad.addColorStop(1, palette.fillDeep);
      ctx.fillStyle = zoneGrad;
      ctx.strokeStyle = palette.border;
      ctx.lineWidth = isActive ? 3 : 2;
      ctx.setLineDash([9, 6]);
      ctx.beginPath();
      ctx.roundRect(zone.x, zone.y, zone.width, zone.height, 14);
      ctx.fill();
      ctx.stroke();

      // Clip interior arrows and flowing wind particles cleanly inside the zone.
      ctx.beginPath();
      ctx.roundRect(zone.x, zone.y, zone.width, zone.height, 14);
      ctx.clip();

      this.renderZoneArrows(ctx, zone, palette, angle, dirX, dirY);
      this.renderZoneParticles(ctx, zi, zone, palette);

      ctx.setLineDash([]);
      ctx.fillStyle = palette.badgeBg;
      ctx.beginPath();
      ctx.roundRect(zone.x + 10, zone.y + 8, 98, 22, 11);
      ctx.fill();

      ctx.fillStyle = "#ffffff";
      ctx.font = "700 11px 'Segoe UI', system-ui, sans-serif";
      ctx.textBaseline = "middle";
      ctx.fillText(palette.label.toUpperCase(), zone.x + 20, zone.y + 19);
      ctx.restore();
    }
  }

  renderZoneArrows(ctx, zone, palette, angle, dirX, dirY) {
    const spacingX = 76;
    const spacingY = 64;
    const travel = (this.elapsed * 38) % 64;

    ctx.save();
    ctx.strokeStyle = palette.arrow;
    ctx.lineWidth = 2.5;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";

    for (let gx = zone.x + 28; gx < zone.x + zone.width; gx += spacingX) {
      for (let gy = zone.y + 42; gy < zone.y + zone.height; gy += spacingY) {
        const ax = gx + dirX * travel * 0.45;
        const ay = gy + dirY * travel * 0.45;

        ctx.save();
        ctx.translate(ax, ay);
        ctx.rotate(angle);
        ctx.beginPath();
        ctx.moveTo(-7, -6);
        ctx.lineTo(2, 0);
        ctx.lineTo(-7, 6);
        ctx.moveTo(1, -6);
        ctx.lineTo(10, 0);
        ctx.lineTo(1, 6);
        ctx.stroke();
        ctx.restore();
      }
    }
    ctx.restore();
  }

  renderZoneParticles(ctx, zoneIndex, zone, palette) {
    ctx.save();
    ctx.strokeStyle = palette.particle;
    ctx.lineWidth = 2;
    ctx.lineCap = "round";

    for (const pt of this.zoneParticles) {
      if (pt.zoneIndex !== zoneIndex) continue;
      const sx = zone.x + pt.rx;
      const sy = zone.y + pt.ry;
      ctx.globalAlpha = pt.alpha;
      ctx.beginPath();
      ctx.moveTo(sx - pt.dirX * pt.length, sy - pt.dirY * pt.length);
      ctx.lineTo(sx, sy);
      ctx.stroke();
    }
    ctx.restore();
  }

  renderHazards(ctx) {
    for (const h of this.hazards) {
      const startCx = h.startX + h.width / 2;
      const startCy = h.startY + h.height / 2;
      const endCx = h.endX + h.width / 2;
      const endCy = h.endY + h.height / 2;
      const cx = h.x + h.width / 2;
      const cy = h.y + h.height / 2;

      ctx.save();

      // Clearly signaled repeating patrol guide rail + endpoint markers.
      ctx.strokeStyle = "rgba(255, 193, 7, 0.65)";
      ctx.lineWidth = 2.5;
      ctx.setLineDash([6, 6]);
      ctx.beginPath();
      ctx.moveTo(startCx, startCy);
      ctx.lineTo(endCx, endCy);
      ctx.stroke();

      ctx.setLineDash([]);
      ctx.fillStyle = "rgba(255, 193, 7, 0.78)";
      for (const [ex, ey] of [[startCx, startCy], [endCx, endCy]]) {
        ctx.beginPath();
        ctx.arc(ex, ey, 4, 0, Math.PI * 2);
        ctx.fill();
      }

      // Soft warning aura pulsing around the storm cloud.
      const warnPulse = 0.55 + Math.sin(this.elapsed * 9) * 0.25;
      ctx.fillStyle = `rgba(255, 183, 3, ${0.22 * warnPulse})`;
      ctx.beginPath();
      ctx.ellipse(cx, cy, h.width * 0.68, h.height * 0.76, 0, 0, Math.PI * 2);
      ctx.fill();

      // Dark storm cloud puffs.
      ctx.fillStyle = "#333952";
      ctx.beginPath();
      ctx.arc(h.x + 14, h.y + 18, 13, 0, Math.PI * 2);
      ctx.arc(h.x + 28, h.y + 12, 16, 0, Math.PI * 2);
      ctx.arc(h.x + 43, h.y + 18, 13, 0, Math.PI * 2);
      ctx.roundRect(h.x + 6, h.y + 14, h.width - 12, h.height - 14, 9);
      ctx.fill();

      ctx.strokeStyle = "#ffca3a";
      ctx.lineWidth = 1.6;
      ctx.stroke();

      // Crackling lightning spark beneath the storm cloud.
      if (Math.sin(this.elapsed * 16 + (h.phase || 0)) > -0.2) {
        ctx.strokeStyle = "#ffd166";
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.moveTo(cx - 3, h.y + h.height - 2);
        ctx.lineTo(cx - 8, h.y + h.height + 6);
        ctx.lineTo(cx - 2, h.y + h.height + 6);
        ctx.lineTo(cx - 6, h.y + h.height + 14);
        ctx.stroke();
      }

      // Directional motion chevron inside storm cloud.
      const moveAngle = Math.atan2(h.dirY || 0, h.dirX || 0);
      if (Math.hypot(h.dirX || 0, h.dirY || 0) > 0.01) {
        ctx.save();
        ctx.translate(cx, cy + 2);
        ctx.rotate(moveAngle);
        ctx.strokeStyle = "#ffd166";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(-3, -4);
        ctx.lineTo(3, 0);
        ctx.lineTo(-3, 4);
        ctx.stroke();
        ctx.restore();
      }

      ctx.restore();
    }
  }

  renderTokens(ctx) {
    for (let i = 0; i < this.tokens.length; i++) {
      const token = this.tokens[i];
      if (token.collected) continue;
      const bobY = token.y + Math.sin(this.elapsed * 4 + i * 1.3) * 4;
      const spinScale = 0.72 + Math.abs(Math.cos(this.elapsed * 3.2 + i)) * 0.28;

      ctx.save();
      ctx.translate(token.x, bobY);

      const glow = ctx.createRadialGradient(0, 0, 2, 0, 0, token.radius * 1.7);
      glow.addColorStop(0, "rgba(255, 236, 110, 0.78)");
      glow.addColorStop(1, "rgba(56, 189, 248, 0)");
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(0, 0, token.radius * 1.7, 0, Math.PI * 2);
      ctx.fill();

      ctx.scale(spinScale, 1);

      ctx.fillStyle = "#ffd166";
      ctx.beginPath();
      ctx.arc(0, 0, token.radius, 0, Math.PI * 2);
      ctx.fill();

      ctx.lineWidth = 2;
      ctx.strokeStyle = "#f48c06";
      ctx.stroke();

      ctx.fillStyle = "#38bdf8";
      ctx.beginPath();
      ctx.arc(0, 0, token.radius * 0.56, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = "#ffffff";
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.arc(0, 0, token.radius * 0.34, -0.4, Math.PI * 1.15);
      ctx.stroke();

      ctx.restore();
    }
  }

  renderPopups(ctx) {
    for (const pop of this.popups) {
      ctx.save();
      ctx.globalAlpha = Math.min(1, pop.timer / 0.35);
      ctx.font = "800 15px 'Segoe UI', system-ui, sans-serif";
      ctx.textAlign = "center";
      ctx.fillStyle = "#0e3a5c";
      ctx.fillText(pop.text, pop.x + 1, pop.y + 1);
      ctx.fillStyle = "#ffd166";
      ctx.fillText(pop.text, pop.x, pop.y);
      ctx.restore();
    }
  }

  renderHUD(ctx) {
    const collectedHere = this.tokens.filter((t) => t.collected).length;
    const totalHere = this.tokens.length;
    const seconds = Math.ceil(this.timeLeft);
    const lowTime = seconds <= 12;

    ctx.save();
    ctx.font = "700 13px 'Segoe UI', system-ui, sans-serif";
    ctx.textBaseline = "middle";

    // Left pill: current level
    ctx.fillStyle = "rgba(14, 42, 71, 0.82)";
    ctx.beginPath();
    ctx.roundRect(14, 10, 224, 32, 16);
    ctx.fill();
    ctx.fillStyle = "#e0f4ff";
    ctx.textAlign = "left";
    ctx.fillText(
      `Level ${this.currentLevel.number}/${this.levels.length} • ${this.currentLevel.name.split(": ")[1]}`,
      28,
      26
    );

    // Center pill: countdown timer
    const timerW = 128;
    const timerX = (this.width - timerW) / 2;
    ctx.fillStyle = lowTime ? "rgba(180, 40, 40, 0.9)" : "rgba(14, 42, 71, 0.82)";
    ctx.beginPath();
    ctx.roundRect(timerX, 10, timerW, 32, 16);
    ctx.fill();
    ctx.fillStyle = lowTime ? "#fff3cd" : "#ffffff";
    ctx.textAlign = "center";
    ctx.fillText(`Time: ${seconds}s`, this.width / 2, 26);

    // Right pill: score & wind tokens
    const rightW = 228;
    const rightX = this.width - rightW - 14;
    ctx.fillStyle = "rgba(14, 42, 71, 0.82)";
    ctx.beginPath();
    ctx.roundRect(rightX, 10, rightW, 32, 16);
    ctx.fill();
    ctx.fillStyle = "#ffd166";
    ctx.textAlign = "left";
    ctx.fillText(`Score: ${this.score}`, rightX + 16, 26);
    ctx.fillStyle = "#7dd3fc";
    ctx.textAlign = "right";
    ctx.fillText(`Tokens: ${collectedHere}/${totalHere}`, rightX + rightW - 16, 26);

    ctx.restore();
  }

  renderExit(ctx) {
    if (!this.exit) return;
    const { x, y, width, height } = this.exit;
    const cx = x + width / 2;
    const cy = y + height / 2;
    const pulse = 1 + Math.sin(this.elapsed * 4) * 0.08;

    ctx.save();
    // Outer soft beacon halo.
    const glow = ctx.createRadialGradient(cx, cy, 6, cx, cy, 44 * pulse);
    glow.addColorStop(0, "rgba(255, 238, 120, 0.85)");
    glow.addColorStop(0.55, "rgba(102, 232, 180, 0.35)");
    glow.addColorStop(1, "rgba(102, 232, 180, 0)");
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(cx, cy, 44 * pulse, 0, Math.PI * 2);
    ctx.fill();

    // Archway frame.
    ctx.fillStyle = "#1d4e73";
    ctx.beginPath();
    ctx.roundRect(x, y, width, height, [21, 21, 6, 6]);
    ctx.fill();

    // Swirling inner portal core.
    const coreGrad = ctx.createLinearGradient(x, y + 6, x, y + height);
    coreGrad.addColorStop(0, "#fff59d");
    coreGrad.addColorStop(0.5, "#5ce1e6");
    coreGrad.addColorStop(1, "#38b6ff");
    ctx.fillStyle = coreGrad;
    ctx.beginPath();
    ctx.roundRect(x + 6, y + 7, width - 12, height - 10, [15, 15, 3, 3]);
    ctx.fill();

    // Crisp EXIT tag above gate.
    ctx.fillStyle = "#0e3a5c";
    ctx.font = "800 11px 'Segoe UI', system-ui, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("EXIT", cx, y - 8);
    ctx.restore();
  }

  renderSimpleBanner(ctx, title, subtitle) {
    ctx.save();
    ctx.fillStyle = "rgba(12, 36, 60, 0.58)";
    ctx.fillRect(0, 0, this.width, this.height);
    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.roundRect(this.width / 2 - 220, this.height / 2 - 60, 440, 120, 18);
    ctx.fill();
    ctx.fillStyle = "#0e3a5c";
    ctx.textAlign = "center";
    ctx.font = "800 28px 'Segoe UI', system-ui, sans-serif";
    ctx.fillText(title, this.width / 2, this.height / 2 - 12);
    ctx.fillStyle = "#36658a";
    ctx.font = "600 15px 'Segoe UI', system-ui, sans-serif";
    ctx.fillText(subtitle, this.width / 2, this.height / 2 + 24);
    ctx.restore();
  }
  renderZoneHint(ctx) {
    if (!this.zoneHint) return;
    const { text, type, timer } = this.zoneHint;
    const palette = ZONE_PALETTES[type] || ZONE_PALETTES.tailwind;
    const alpha = Math.min(1, timer / 0.45);

    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.font = "700 14px 'Segoe UI', system-ui, sans-serif";
    const textWidth = ctx.measureText(text).width;
    const boxWidth = Math.max(240, textWidth + 36);
    const bx = (this.width - boxWidth) / 2;
    const by = 52;

    ctx.fillStyle = "rgba(14, 42, 71, 0.84)";
    ctx.beginPath();
    ctx.roundRect(bx, by, boxWidth, 34, 17);
    ctx.fill();

    ctx.strokeStyle = palette.badgeBg;
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.fillStyle = "#ffffff";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(text, this.width / 2, by + 17);
    ctx.restore();
  }

  renderPlatforms(ctx) {
    for (const p of this.platforms) {
      ctx.save();

      ctx.fillStyle = "rgba(18, 68, 108, 0.14)";
      ctx.beginPath();
      ctx.roundRect(p.x + 2, p.y + 5, p.width, p.height, 10);
      ctx.fill();

      const bodyGrad = ctx.createLinearGradient(p.x, p.y, p.x, p.y + p.height);
      bodyGrad.addColorStop(0, "#f5d7a1");
      bodyGrad.addColorStop(0.45, "#d89c60");
      bodyGrad.addColorStop(1, "#a76c3f");
      ctx.fillStyle = bodyGrad;
      ctx.beginPath();
      ctx.roundRect(p.x, p.y, p.width, p.height, 10);
      ctx.fill();

      ctx.fillStyle = "#56c96a";
      ctx.beginPath();
      ctx.roundRect(p.x, p.y, p.width, 10, [10, 10, 4, 4]);
      ctx.fill();

      ctx.fillStyle = "rgba(255, 255, 255, 0.55)";
      ctx.fillRect(p.x + 8, p.y + 2, Math.max(0, p.width - 16), 2);

      ctx.strokeStyle = "#2b5c3f";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.roundRect(p.x, p.y, p.width, p.height, 10);
      ctx.stroke();

      ctx.restore();
    }
  }

  renderPlayer(ctx) {
    const p = this.player;
    const cx = p.x + p.width / 2;
    const bottomY = p.y + p.height;
    const stride = p.grounded ? Math.sin(p.walkCycle) * 3 : 0;

    ctx.save();

    // Flowing wind scarf behind the sky-explorer.
    const scarfDir = -p.facing;
    const flutter = Math.sin(p.scarfWave) * 4;
    ctx.strokeStyle = "#ff5f6d";
    ctx.lineWidth = 5;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(cx, p.y + 17);
    ctx.quadraticCurveTo(
      cx + scarfDir * 14,
      p.y + 15 + flutter,
      cx + scarfDir * 24,
      p.y + 20 - flutter * 0.6
    );
    ctx.stroke();

    // Feet.
    ctx.fillStyle = "#243b55";
    ctx.beginPath();
    ctx.roundRect(cx - 10 + stride, bottomY - 6, 8, 6, 3);
    ctx.roundRect(cx + 2 - stride, bottomY - 6, 8, 6, 3);
    ctx.fill();

    // Body tunic.
    ctx.fillStyle = "#2e86de";
    ctx.beginPath();
    ctx.roundRect(p.x + 3, p.y + 14, p.width - 6, 17, 7);
    ctx.fill();

    // Head.
    ctx.fillStyle = "#ffe0bd";
    ctx.beginPath();
    ctx.arc(cx, p.y + 10, 10, 0, Math.PI * 2);
    ctx.fill();

    // Aviator cap & goggles.
    ctx.fillStyle = "#1b4965";
    ctx.beginPath();
    ctx.arc(cx, p.y + 8, 10.5, Math.PI, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#ffca3a";
    ctx.beginPath();
    ctx.roundRect(cx + p.facing * 2 - 4, p.y + 3, 9, 5, 2.5);
    ctx.fill();

    // Expressive eye facing direction.
    ctx.fillStyle = "#102a43";
    ctx.beginPath();
    ctx.arc(cx + p.facing * 4, p.y + 11, 2, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  }
}

if (typeof window !== "undefined" && typeof document !== "undefined") {
  window.addEventListener("DOMContentLoaded", () => {
    const canvas = document.getElementById("gameCanvas");
    if (canvas) {
      const game = new AirCurrentGame(canvas);
      game.attachUI({
        restartBtn: document.getElementById("restartButton"),
        container: document.getElementById("stateOverlay"),
        badge: document.getElementById("overlayBadge"),
        title: document.getElementById("overlayTitle"),
        message: document.getElementById("overlayMessage"),
        stats: document.getElementById("overlayStats"),
        overlayRestartBtn: document.getElementById("overlayRestartBtn"),
        overlayLevelOneBtn: document.getElementById("overlayLevelOneBtn")
      });
      game.start();
      window.airCurrentGame = game;
    }
  });
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = {
    AirCurrentGame,
    GAME_WIDTH,
    GAME_HEIGHT,
    PLAYER_CONFIG,
    ZONE_PALETTES,
    createDefaultClouds,
    createLevels,
    createPlayer,
    createZoneParticles,
    rectsOverlap,
    getHazardHitbox,
    updateHazardPositions,
    getActiveWindZones,
    computeWindForce,
    easeValue
  };
}
