"use client";

import * as THREE from "three";

/**
 * Generates a high-resolution cylindrical wrap texture for the Colgate Super Rakshak / Dant Rakshak canister.
 * Composites the authentic product front artwork when available and renders crisp vector branding around the cylinder.
 */
export function createCanisterLabelTexture(weightLabel = "100g"): THREE.CanvasTexture {
  const width = 2048;
  const height = 1024;
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d")!;

  const drawBaseLabel = (productImg?: HTMLImageElement) => {
    // 1. Clean pearl-white background
    ctx.fillStyle = "#f9fafb";
    ctx.fillRect(0, 0, width, height);

    // Subtle metallic sheen gradient
    const bgGrad = ctx.createLinearGradient(0, 0, width, 0);
    bgGrad.addColorStop(0, "rgba(0,0,0,0.06)");
    bgGrad.addColorStop(0.25, "rgba(255,255,255,0.0)");
    bgGrad.addColorStop(0.5, "rgba(255,255,255,0.2)");
    bgGrad.addColorStop(0.75, "rgba(255,255,255,0.0)");
    bgGrad.addColorStop(1, "rgba(0,0,0,0.06)");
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

    // Colgate wordmark
    ctx.fillStyle = "#ffffff";
    ctx.font = "italic 900 135px Georgia, serif";
    ctx.textAlign = "center";
    ctx.fillText("Colgate", cx, 210);

    // TOOTHPOWDER sub-label
    ctx.font = "700 28px Arial, sans-serif";
    ctx.fillText("TOOTHPOWDER", cx + 150, 260);

    // SUPER RAKSHAK on yellow wave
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

    // Composite authentic product illustration/photo if loaded
    if (productImg) {
      // Draw cropped center hero tooth emblem from the authentic product image
      ctx.save();
      ctx.globalCompositeOperation = "multiply";
      ctx.drawImage(
        productImg,
        productImg.width * 0.28,
        productImg.height * 0.50,
        productImg.width * 0.44,
        productImg.height * 0.34,
        cx - 210,
        475,
        420,
        330
      );
      ctx.restore();
    } else {
      // Clean blue protective swoosh fallback
      ctx.strokeStyle = "#0077c8";
      ctx.lineWidth = 18;
      ctx.beginPath();
      ctx.arc(cx, 635, 130, 0.2, Math.PI * 1.15);
      ctx.stroke();
    }

    // Green 100% Vegetarian mark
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

    // Bottom tagline & weight
    ctx.fillStyle = "#0369a1";
    ctx.font = "800 40px Arial, sans-serif";
    ctx.fillText("Stronger Healthier Teeth", cx, 880);

    ctx.fillStyle = "#d9141b";
    ctx.font = "800 36px Arial, sans-serif";
    ctx.fillText(weightLabel, cx, 935);

    // 5. Back Panel (Nutrition / Directions / Barcode at x = width * 0.08 & 0.92)
    ctx.fillStyle = "#1f2937";
    ctx.textAlign = "left";
    ctx.font = "800 26px Arial, sans-serif";
    ctx.fillText("COLGATE SUPER RAKSHAK", 110, 500);
    ctx.font = "500 20px Arial, sans-serif";
    ctx.fillStyle = "#4b5563";
    const lines = [
      "• Calcium + Minerals for stronger teeth",
      "• Helps remove plaque & surface stains",
      "• Supports healthy gums & fresh breath",
      "• Brush twice daily for optimal care",
    ];
    lines.forEach((line, idx) => {
      ctx.fillText(line, 110, 545 + idx * 36);
    });

    // Barcode block on right back
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(width - 340, 680, 220, 120);
    ctx.fillStyle = "#111827";
    for (let i = 0; i < 32; i++) {
      const barW = i % 3 === 0 ? 5 : 2;
      ctx.fillRect(width - 325 + i * 6, 695, barW, 80);
    }
    ctx.font = "600 18px monospace";
    ctx.textAlign = "center";
    ctx.fillText("8 901314 010500", width - 230, 795);
  };

  drawBaseLabel();

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.ClampToEdgeWrapping;
  // Align front of cylinder (+Z) with center of canvas
  texture.offset.x = 0.25;
  texture.needsUpdate = true;

  // Load authentic uploaded product photo to composite the real tooth emblem
  if (typeof window !== "undefined") {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      drawBaseLabel(img);
      texture.needsUpdate = true;
    };
    img.src = "/images/colgate-super-rakshak.png";
  }

  return texture;
}
