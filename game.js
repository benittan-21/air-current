"use strict";

const GAME_WIDTH = 960;
const GAME_HEIGHT = 540;

const ZONE_PALETTES = {
  tailwind: {
    fill: "rgba(38, 198, 218, 0.16)",
    border: "rgba(0, 151, 167, 0.45)",
    label: "Tailwind"
  },
  updraft: {
    fill: "rgba(76, 209, 138, 0.18)",
    border: "rgba(34, 153, 84, 0.48)",
    label: "Updraft"
  },
  headwind: {
    fill: "rgba(255, 167, 38, 0.16)",
    border: "rgba(230, 126, 34, 0.48)",
    label: "Headwind"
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

function createStageLayout() {
  return {
    platforms: [
      { x: 36, y: 430, width: 200, height: 28 },
      { x: 290, y: 390, width: 175, height: 26 },
      { x: 520, y: 340, width: 160, height: 26 },
      { x: 720, y: 240, width: 195, height: 28 },
      { x: 470, y: 175, width: 165, height: 24 }
    ],
    windZones: [
      { x: 240, y: 270, width: 230, height: 150, type: "tailwind" },
      { x: 505, y: 175, width: 185, height: 220, type: "updraft" },
      { x: 300, y: 120, width: 165, height: 120, type: "headwind" }
    ]
  };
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
    const layout = createStageLayout();
    this.platforms = layout.platforms;
    this.windZones = layout.windZones;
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
    for (const cloud of this.clouds) {
      cloud.x += cloud.speed * dt;
      if (cloud.x - 100 > this.width) {
        cloud.x = -110;
      }
    }
  }

  render() {
    const { ctx } = this;
    if (!ctx) return;

    this.renderSkyBackdrop(ctx);
    this.renderClouds(ctx);
    this.renderWindZones(ctx);
    this.renderPlatforms(ctx);
  }

  renderSkyBackdrop(ctx) {
    const { width, height } = this;

    const skyGrad = ctx.createLinearGradient(0, 0, 0, height);
    skyGrad.addColorStop(0, "#4eb2f7");
    skyGrad.addColorStop(0.55, "#9fe0ff");
    skyGrad.addColorStop(1, "#e9f9ff");
    ctx.fillStyle = skyGrad;
    ctx.fillRect(0, 0, width, height);

    // Warm sun & soft radiant halo.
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

    // Soft distant horizon cloud bank along the bottom.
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
    for (const zone of this.windZones) {
      const palette = ZONE_PALETTES[zone.type] || ZONE_PALETTES.tailwind;
      ctx.save();
      ctx.fillStyle = palette.fill;
      ctx.strokeStyle = palette.border;
      ctx.lineWidth = 2;
      ctx.setLineDash([8, 6]);
      ctx.beginPath();
      ctx.roundRect(zone.x, zone.y, zone.width, zone.height, 14);
      ctx.fill();
      ctx.stroke();

      ctx.setLineDash([]);
      ctx.fillStyle = palette.border;
      ctx.font = "700 12px 'Segoe UI', system-ui, sans-serif";
      ctx.fillText(palette.label.toUpperCase(), zone.x + 12, zone.y + 20);
      ctx.restore();
    }
  }

  renderPlatforms(ctx) {
    for (const p of this.platforms) {
      ctx.save();

      // Drop shadow for crisp separation from sky and wind zones.
      ctx.fillStyle = "rgba(18, 68, 108, 0.14)";
      ctx.beginPath();
      ctx.roundRect(p.x + 2, p.y + 5, p.width, p.height, 10);
      ctx.fill();

      // Solid stone/earth sky-island base.
      const bodyGrad = ctx.createLinearGradient(p.x, p.y, p.x, p.y + p.height);
      bodyGrad.addColorStop(0, "#f5d7a1");
      bodyGrad.addColorStop(0.45, "#d89c60");
      bodyGrad.addColorStop(1, "#a76c3f");
      ctx.fillStyle = bodyGrad;
      ctx.beginPath();
      ctx.roundRect(p.x, p.y, p.width, p.height, 10);
      ctx.fill();

      // Bright lush grass top cap.
      ctx.fillStyle = "#56c96a";
      ctx.beginPath();
      ctx.roundRect(p.x, p.y, p.width, 10, [10, 10, 4, 4]);
      ctx.fill();

      // Top highlight line for unmistakable platform edges.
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
  module.exports = {
    AirCurrentGame,
    GAME_WIDTH,
    GAME_HEIGHT,
    ZONE_PALETTES,
    createDefaultClouds,
    createStageLayout
  };
}
