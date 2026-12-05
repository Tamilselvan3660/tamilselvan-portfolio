import * as THREE from "three";

function configureTexture(canvas: HTMLCanvasElement, repeat = false): THREE.CanvasTexture {
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  if (repeat) {
    texture.wrapS = THREE.RepeatWrapping;
    texture.wrapT = THREE.RepeatWrapping;
  }
  texture.needsUpdate = true;
  return texture;
}

/**
 * Generates a high-contrast Midnight Black + Crimson IDE & AI telemetry CanvasTexture.
 */
export function createMonitorTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 512;
  const ctx = canvas.getContext("2d");
  if (!ctx) return configureTexture(canvas);

  // Midnight Black base
  const bg = ctx.createLinearGradient(0, 0, 1024, 512);
  bg.addColorStop(0, "#08080C");
  bg.addColorStop(0.55, "#110D12");
  bg.addColorStop(1, "#171018");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 1024, 512);

  // Subtle crimson grid
  ctx.strokeStyle = "rgba(185, 28, 59, 0.09)";
  ctx.lineWidth = 1;
  for (let x = 0; x < 1024; x += 32) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, 512);
    ctx.stroke();
  }
  for (let y = 0; y < 512; y += 32) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(1024, y);
    ctx.stroke();
  }

  // Top IDE Window Bar
  ctx.fillStyle = "rgba(23, 16, 24, 0.94)";
  ctx.fillRect(0, 0, 1024, 44);
  ctx.strokeStyle = "rgba(185, 28, 59, 0.5)";
  ctx.beginPath();
  ctx.moveTo(0, 44);
  ctx.lineTo(1024, 44);
  ctx.stroke();

  const dots = ["#B91C3B", "#FF1744", "#FF647C"];
  dots.forEach((color, idx) => {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(28 + idx * 22, 22, 6, 0, Math.PI * 2);
    ctx.fill();
  });

  ctx.fillStyle = "#A0A0AA";
  ctx.font = "500 15px monospace";
  ctx.fillText("tamilselvan.dev // neural-workspace.tsx", 112, 27);

  ctx.fillStyle = "#FF647C";
  ctx.fillText("FPS: 60.0  ·  GPU: ACTIVE", 760, 27);

  // Left Sidebar (File Tree)
  ctx.fillStyle = "rgba(17, 13, 18, 0.85)";
  ctx.fillRect(0, 44, 210, 468);
  ctx.strokeStyle = "rgba(255,255,255,0.08)";
  ctx.beginPath();
  ctx.moveTo(210, 44);
  ctx.lineTo(210, 512);
  ctx.stroke();

  const files = [
    { name: "src/three/Workspace.tsx", active: true },
    { name: "src/ai/InferenceCore.ts", active: false },
    { name: "src/shaders/CrimsonGlow.glsl", active: false },
    { name: "src/app/api/agent.ts", active: false },
    { name: "src/styles/tokens.css", active: false },
  ];
  files.forEach((f, i) => {
    const y = 84 + i * 38;
    if (f.active) {
      ctx.fillStyle = "rgba(185, 28, 59, 0.28)";
      ctx.fillRect(10, y - 22, 190, 30);
      ctx.fillStyle = "#FF1744";
      ctx.fillRect(10, y - 22, 3, 30);
    }
    ctx.fillStyle = f.active ? "#FFFFFF" : "#A0A0AA";
    ctx.font = "13px monospace";
    ctx.fillText(f.name, 22, y);
  });

  // Main Code Editor Pane
  const codeLines: Array<[string, string][]> = [
    [
      ["import ", "#FF647C"],
      ["{ NeuralScene } ", "#FF1744"],
      ["from ", "#FF647C"],
      ['"@/ai/spatial";', "#A0A0AA"],
    ],
    [
      ["export async function ", "#B91C3B"],
      ["synthesizeExperience", "#FF647C"],
      ["() {", "#FFFFFF"],
    ],
    [
      ["  const ", "#FF647C"],
      ["pipeline ", "#FFFFFF"],
      ["= await ", "#FF647C"],
      ["AgentRuntime.boot({", "#FF1744"],
    ],
    [
      ["    architecture: ", "#A0A0AA"],
      ['"FullStack + AI + WebGL"', "#FF647C"],
      [",", "#FFFFFF"],
    ],
    [
      ["    latencyBudgetMs: ", "#A0A0AA"],
      ["16.6", "#FF1744"],
      [",", "#FFFFFF"],
    ],
    [
      ["    precision: ", "#A0A0AA"],
      ['"production-ready"', "#FF647C"],
    ],
    [["  });", "#FFFFFF"]],
    [
      ["  return ", "#FF647C"],
      ["pipeline.render(", "#FFFFFF"],
      ["Tamilselvan.vision", "#FF1744"],
      [");", "#FFFFFF"],
    ],
    [["}", "#FFFFFF"]],
  ];

  ctx.font = "16px monospace";
  codeLines.forEach((tokens, lineIdx) => {
    const y = 94 + lineIdx * 34;
    ctx.fillStyle = "#5A5360";
    ctx.fillText(String(lineIdx + 1).padStart(2, "0"), 232, y);
    let x = 272;
    tokens.forEach(([text, color]) => {
      ctx.fillStyle = color;
      ctx.fillText(text, x, y);
      x += ctx.measureText(text).width;
    });
  });

  // Right Mini Telemetry Widget inside Monitor
  ctx.fillStyle = "rgba(23, 16, 24, 0.78)";
  ctx.strokeStyle = "rgba(255, 23, 68, 0.42)";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.roundRect(745, 72, 250, 340, 14);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = "#FF647C";
  ctx.font = "600 13px monospace";
  ctx.fillText("AI TELEMETRY // LIVE", 765, 104);

  // Waveform / Spectrum bars
  const barHeights = [44, 72, 56, 98, 128, 86, 114, 68, 92, 134, 78, 52];
  barHeights.forEach((h, idx) => {
    const bx = 768 + idx * 17;
    const by = 270 - h;
    const grad = ctx.createLinearGradient(bx, by, bx, 270);
    grad.addColorStop(0, "#FF647C");
    grad.addColorStop(0.55, "#FF1744");
    grad.addColorStop(1, "#B91C3B");
    ctx.fillStyle = grad;
    ctx.fillRect(bx, by, 10, h);
  });

  ctx.fillStyle = "#FFFFFF";
  ctx.font = "600 22px sans-serif";
  ctx.fillText("99.8% Uptime", 765, 326);
  ctx.fillStyle = "#A0A0AA";
  ctx.font = "13px monospace";
  ctx.fillText("NEURAL STACK SYNCHRONIZED", 765, 356);

  // Bottom terminal strip
  ctx.fillStyle = "rgba(8, 8, 12, 0.92)";
  ctx.fillRect(210, 434, 814, 78);
  ctx.strokeStyle = "rgba(185, 28, 59, 0.45)";
  ctx.beginPath();
  ctx.moveTo(210, 434);
  ctx.lineTo(1024, 434);
  ctx.stroke();

  ctx.fillStyle = "#FF647C";
  ctx.font = "14px monospace";
  ctx.fillText("✓ compiled 3D spatial workspace in 42ms · shaders linked · ready", 232, 478);

  return configureTexture(canvas);
}

/**
 * Generates crisp translucent neon-red holographic code screen textures.
 */
export function createHoloScreenTexture(
  title: string,
  accent: string,
  lines: string[]
): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 320;
  const ctx = canvas.getContext("2d");
  if (!ctx) return configureTexture(canvas);

  ctx.clearRect(0, 0, 512, 320);

  ctx.fillStyle = "rgba(17, 13, 18, 0.86)";
  ctx.strokeStyle = accent;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.roundRect(8, 8, 496, 304, 20);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = accent;
  ctx.globalAlpha = 0.16;
  ctx.fillRect(10, 10, 492, 54);
  ctx.globalAlpha = 1;

  ctx.fillStyle = accent;
  ctx.font = "700 17px monospace";
  ctx.fillText(title, 28, 44);

  ctx.font = "15px monospace";
  lines.forEach((line, i) => {
    ctx.fillStyle = i % 2 === 0 ? "#FFFFFF" : "#A0A0AA";
    ctx.fillText(line, 28, 98 + i * 32);
  });

  const barGrad = ctx.createLinearGradient(28, 0, 480, 0);
  barGrad.addColorStop(0, "#B91C3B");
  barGrad.addColorStop(0.5, "#FF1744");
  barGrad.addColorStop(1, "#FF647C");
  ctx.fillStyle = barGrad;
  ctx.fillRect(28, 278, 456, 4);

  return configureTexture(canvas);
}

/**
 * Generates a glowing red programming symbol texture ({ }, </>, =>, λ).
 */
export function createSymbolTexture(symbol: string, color: string): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext("2d");
  if (!ctx) return configureTexture(canvas);

  ctx.clearRect(0, 0, 256, 256);

  const glow = ctx.createRadialGradient(128, 128, 12, 128, 128, 110);
  glow.addColorStop(0, `${color}44`);
  glow.addColorStop(1, "rgba(8, 8, 12, 0)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, 256, 256);

  ctx.fillStyle = color;
  ctx.font = "700 96px monospace";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.shadowColor = color;
  ctx.shadowBlur = 22;
  ctx.fillText(symbol, 128, 132);

  return configureTexture(canvas);
}

/**
 * Generates a floating red-glowing technology badge texture.
 */
export function createTechBadgeTexture(
  code: string,
  sublabel: string,
  accent: string
): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext("2d");
  if (!ctx) return configureTexture(canvas);

  ctx.clearRect(0, 0, 256, 256);

  ctx.fillStyle = "rgba(23, 16, 24, 0.92)";
  ctx.strokeStyle = accent;
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.roundRect(16, 16, 224, 224, 44);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = "#FFFFFF";
  ctx.font = "700 68px sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(code, 128, 112);

  ctx.fillStyle = accent;
  ctx.font = "600 22px monospace";
  ctx.fillText(sublabel, 128, 182);

  return configureTexture(canvas);
}

/**
 * Generates a matte black circuit grid texture with crimson rim trace for the desk pad.
 */
export function createDeskMatTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext("2d");
  if (!ctx) return configureTexture(canvas);

  ctx.fillStyle = "#0B090D";
  ctx.fillRect(0, 0, 512, 256);

  ctx.strokeStyle = "rgba(185, 28, 59, 0.16)";
  ctx.lineWidth = 1;
  for (let x = 0; x <= 512; x += 24) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, 256);
    ctx.stroke();
  }
  for (let y = 0; y <= 256; y += 24) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(512, y);
    ctx.stroke();
  }

  const borderGrad = ctx.createLinearGradient(0, 0, 512, 256);
  borderGrad.addColorStop(0, "#B91C3B");
  borderGrad.addColorStop(0.5, "#FF1744");
  borderGrad.addColorStop(1, "#FF647C");
  ctx.strokeStyle = borderGrad;
  ctx.lineWidth = 4;
  ctx.strokeRect(4, 4, 504, 248);

  return configureTexture(canvas);
}
