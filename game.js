"use strict";

const GAME_WIDTH = 960;
const GAME_HEIGHT = 540;

class AirCurrentGame {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas ? canvas.getContext("2d") : null;
    this.width = GAME_WIDTH;
    this.height = GAME_HEIGHT;
    this.elapsed = 0;
    this.lastTimestamp = 0;
    this.rafId = null;
  }

  start() {
    if (!this.ctx) return;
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
  }

  update(dt) {
    this.elapsed += dt;
  }

  render() {
    const { ctx, width, height } = this;
    if (!ctx) return;

    const skyGrad = ctx.createLinearGradient(0, 0, 0, height);
    skyGrad.addColorStop(0, "#63b8f6");
    skyGrad.addColorStop(0.65, "#aee3ff");
    skyGrad.addColorStop(1, "#e6f8ff");
    ctx.fillStyle = skyGrad;
    ctx.fillRect(0, 0, width, height);

    // Subtle horizon breeze waves so the single-screen stage feels alive.
    ctx.save();
    ctx.strokeStyle = "rgba(255, 255, 255, 0.45)";
    ctx.lineWidth = 3;
    ctx.lineCap = "round";
    for (let i = 0; i < 4; i++) {
      const baseY = 175 + i * 70;
      const shift = ((this.elapsed * (45 + i * 12) + i * 180) % (width + 240)) - 120;
      ctx.beginPath();
      ctx.moveTo(shift - 80, baseY);
      ctx.quadraticCurveTo(shift - 20, baseY - 12, shift + 40, baseY);
      ctx.quadraticCurveTo(shift + 90, baseY + 10, shift + 130, baseY - 2);
      ctx.stroke();
    }
    ctx.restore();

    // Title card inside the canvas stage.
    ctx.save();
    ctx.fillStyle = "rgba(255, 255, 255, 0.82)";
    ctx.beginPath();
    ctx.roundRect(width / 2 - 220, height / 2 - 64, 440, 128, 18);
    ctx.fill();

    ctx.fillStyle = "#0e3a5c";
    ctx.textAlign = "center";
    ctx.font = "800 36px 'Segoe UI', system-ui, sans-serif";
    ctx.fillText("Air Current", width / 2, height / 2 - 8);

    ctx.fillStyle = "#36658a";
    ctx.font = "600 16px 'Segoe UI', system-ui, sans-serif";
    ctx.fillText("Single-Screen 2D HTML5 Canvas Game", width / 2, height / 2 + 28);
    ctx.restore();
  }
}

if (typeof window !== "undefined" && typeof document !== "undefined") {
  window.addEventListener("DOMContentLoaded", () => {
    const canvas = document.getElementById("gameCanvas");
    if (canvas) {
      const game = new AirCurrentGame(canvas);
      game.start();
      window.airCurrentGame = game;
    }
  });
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = { AirCurrentGame, GAME_WIDTH, GAME_HEIGHT };
}
