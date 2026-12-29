"use client";

import * as THREE from "three";

/**
 * Generates a high-resolution cylindrical wrap texture for the Colgate Super Rakshak / Dant Rakshak canister.
 * Composites both the authentic front product artwork and the authentic back-label information (with dynamic NET WT.).
 */
export function createCanisterLabelTexture(weightLabel = "100g"): THREE.CanvasTexture {
  const width = 2048;
  const height = 1024;
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d")!;

  let frontImgCache: HTMLImageElement | undefined;
  let backImgCache: HTMLImageElement | undefined;

  const drawLabel = () => {
    // 1. Clean pearl-white background
    ctx.fillStyle = "#f9fafb";
    ctx.fillRect(0, 0, width, height);

    // Subtle cylindrical sheen gradient
    const bgGrad = ctx.createLinearGradient(0, 0, width, 0);
    bgGrad.addColorStop(0, "rgba(0,0,0,0.04)");
    bgGrad.addColorStop(0.25, "rgba(255,255,255,0.0)");
    bgGrad.addColorStop(0.5, "rgba(255,255,255,0.18)");
    bgGrad.addColorStop(0.75, "rgba(255,255,255,0.0)");
    bgGrad.addColorStop(1, "rgba(0,0,0,0.04)");
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, width, height);

    // 2. Colgate Red top band with curved wave
    ctx.fillStyle = "#d9141b";
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(width, 0);
    ctx.lineTo(width, 330);
    ctx.bezierCurveTo(width * 0.75, 400, width * 0.25, 240, 0, 330);
    ctx.closePath();
    ctx.fill();

    // 3. Yellow "SUPER RAKSHAK" ribbon wave
    ctx.fillStyle = "#facc15";
    ctx.beginPath();
    ctx.moveTo(0, 330);
    ctx.bezierCurveTo(width * 0.25, 240, width * 0.75, 400, width, 330);
    ctx.lineTo(width, 430);
    ctx.bezierCurveTo(width * 0.75, 500, width * 0.25, 340, 0, 430);
    ctx.closePath();
    ctx.fill();

    // 4. Front Panel (centered at x = width * 0.5)
    const cx = width * 0.5;

    ctx.fillStyle = "#ffffff";
    ctx.font = "italic 900 135px Georgia, serif";
    ctx.textAlign = "center";
    ctx.fillText("Colgate", cx, 210);

    ctx.font = "700 28px Arial, sans-serif";
    ctx.fillText("TOOTHPOWDER", cx + 150, 260);

    ctx.fillStyle = "#d9141b";
    ctx.font = "900 54px Arial, sans-serif";
    ctx.fillText("SUPER RAKSHAK", cx - 40, 378);

    // Calcium + Minerals blue badge
    const badgeX = cx + 245;
    const badgeY = 405;
    const badgeGrad = ctx.createRadialGradient(
      badgeX - 18,
      badgeY - 18,
      10,
      badgeX,
      badgeY,
      78
    );
    badgeGrad.addColorStop(0, "#7dd3fc");
    badgeGrad.addColorStop(1, "#0284c7");
    ctx.fillStyle = badgeGrad;
    ctx.beginPath();
    ctx.arc(badgeX, badgeY, 76, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 4;
    ctx.stroke();

    ctx.fillStyle = "#ffffff";
    ctx.font = "700 26px Arial, sans-serif";
    ctx.fillText("Calcium", badgeX, badgeY - 14);
    ctx.fillText("+", badgeX, badgeY + 12);
    ctx.fillText("Minerals", badgeX, badgeY + 38);

    if (frontImgCache) {
      ctx.save();
      ctx.globalCompositeOperation = "multiply";
      ctx.drawImage(
        frontImgCache,
        frontImgCache.width * 0.28,
        frontImgCache.height * 0.5,
        frontImgCache.width * 0.44,
        frontImgCache.height * 0.34,
        cx - 210,
        475,
        420,
        330
      );
      ctx.restore();
    } else {
      ctx.strokeStyle = "#0077c8";
      ctx.lineWidth = 18;
      ctx.beginPath();
      ctx.arc(cx, 635, 130, 0.2, Math.PI * 1.15);
      ctx.stroke();
    }

    // Green 100% Vegetarian mark (Front)
    const vegX = cx + 275;
    const vegY = 635;
    ctx.strokeStyle = "#15803d";
    ctx.lineWidth = 5;
    ctx.strokeRect(vegX - 28, vegY - 28, 56, 56);
    ctx.fillStyle = "#15803d";
    ctx.beginPath();
    ctx.arc(vegX, vegY, 16, 0, Math.PI * 2);
    ctx.fill();
    ctx.font = "700 20px Arial, sans-serif";
    ctx.fillText("100% Vegetarian", vegX, vegY + 56);

    ctx.fillStyle = "#0369a1";
    ctx.font = "800 40px Arial, sans-serif";
    ctx.fillText("Stronger Healthier Teeth", cx, 880);

    ctx.fillStyle = "#d9141b";
    ctx.font = "800 36px Arial, sans-serif";
    ctx.fillText(weightLabel, cx, 935);

    // 5. Authentic Back Panel (centered at seam x = 0 / width, wrapped cleanly across both edges)
    if (backImgCache) {
      const sx = backImgCache.width * 0.15;
      const sy = backImgCache.height * 0.402;
      const sw = backImgCache.width * 0.7;
      const sh = backImgCache.height * 0.408;

      const backWidth = 920;
      const backHeight = 960;
      const destY = 42;

      // Draw left half of back label on right edge of canvas, right half on left edge (wraps seamlessly at x=0/width)
      ctx.drawImage(
        backImgCache,
        sx,
        sy,
        sw * 0.5,
        sh,
        width - backWidth * 0.5,
        destY,
        backWidth * 0.5,
        backHeight
      );
      ctx.drawImage(
        backImgCache,
        sx + sw * 0.5,
        sy,
        sw * 0.5,
        sh,
        0,
        destY,
        backWidth * 0.5,
        backHeight
      );

      // Dynamically update NET WT. value (50g / 100g / 200g) on the back label
      // In the cropped back image, NET WT. "50g" sits just left of center (~48% across, ~72% down)
      const wtX = width - 48;
      const wtY = destY + backHeight * 0.73;
      ctx.fillStyle = "#f4f4f5";
      ctx.fillRect(wtX - 58, wtY - 24, 58, 30);
      ctx.fillStyle = "#d9141b";
      ctx.font = "800 22px Arial, sans-serif";
      ctx.textAlign = "right";
      ctx.fillText(weightLabel, wtX - 4, wtY - 2);
    }
  };

  drawLabel();

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.ClampToEdgeWrapping;
  // Align front of cylinder (+Z) with center of canvas (x = width * 0.5)
  texture.offset.x = 0.25;
  texture.needsUpdate = true;

  if (typeof window !== "undefined") {
    const frontImg = new Image();
    frontImg.crossOrigin = "anonymous";
    frontImg.onload = () => {
      frontImgCache = frontImg;
      drawLabel();
      texture.needsUpdate = true;
    };
    frontImg.src = "/images/colgate-super-rakshak.png";

    const backImg = new Image();
    backImg.crossOrigin = "anonymous";
    backImg.onload = () => {
      backImgCache = backImg;
      drawLabel();
      texture.needsUpdate = true;
    };
    backImg.src = "/images/colgate-super-rakshak-back.png";
  }

  return texture;
}
