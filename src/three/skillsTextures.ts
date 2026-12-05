import * as THREE from "three";

/**
 * Generates a crisp floating glass-tile CanvasTexture for a technology node in the 3D Skills Galaxy.
 */
export function createSkillBadgeTexture(
  shortCode: string,
  name: string,
  accent: string
): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 176;
  const ctx = canvas.getContext("2d");

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;

  if (!ctx) return texture;

  ctx.clearRect(0, 0, 256, 176);

  // Dark-red glass rounded backdrop
  const bg = ctx.createLinearGradient(0, 0, 256, 176);
  bg.addColorStop(0, "rgba(23, 16, 24, 0.94)");
  bg.addColorStop(1, "rgba(11, 8, 12, 0.96)");
  ctx.fillStyle = bg;
  ctx.strokeStyle = accent;
  ctx.lineWidth = 4;

  ctx.beginPath();
  ctx.roundRect(10, 10, 236, 156, 26);
  ctx.fill();
  ctx.stroke();

  // Top highlight bar
  ctx.fillStyle = accent;
  ctx.globalAlpha = 0.16;
  ctx.beginPath();
  ctx.roundRect(16, 16, 224, 34, 16);
  ctx.fill();
  ctx.globalAlpha = 1;

  // Glowing shortCode monogram
  ctx.fillStyle = accent;
  ctx.font = "700 44px monospace";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.shadowColor = accent;
  ctx.shadowBlur = 14;
  ctx.fillText(shortCode, 128, 76);

  // Crisp technology label
  ctx.shadowBlur = 0;
  ctx.fillStyle = "#FFFFFF";
  const fontSize = name.length > 12 ? 20 : 23;
  ctx.font = `600 ${fontSize}px sans-serif`;
  ctx.fillText(name, 128, 132);

  texture.needsUpdate = true;
  return texture;
}

