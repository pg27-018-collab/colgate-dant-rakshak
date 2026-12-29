"use client";

import * as THREE from "three";

/**
 * Generates a seamless 360° cylindrical wrap texture for the Colgate Super Rakshak / Dant Rakshak canister.
 * Aligns the Colgate Red top, Yellow band, and Pearl White body seamlessly across both front and back artwork.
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
    // 1. Seamless Pearl-White Base
    ctx.fillStyle = "#f4f4f5";
    ctx.fillRect(0, 0, width, height);

    // 2. Colgate Red Top Band (flat at y=330 on the back halves, graceful wave on the front center)
    ctx.fillStyle = "#d9141b";
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(width, 0);
    ctx.lineTo(width, 330);
    ctx.lineTo(width * 0.76, 330);
    ctx.bezierCurveTo(width * 0.63, 375, width * 0.37, 260, width * 0.24, 330);
    ctx.lineTo(0, 330);
    ctx.closePath();
    ctx.fill();

    // 3. Yellow Band (y=330..425 flat on back halves so it aligns 100% flush with back label's yellow band)
    ctx.fillStyle = "#facc15";
    ctx.beginPath();
    ctx.moveTo(0, 330);
    ctx.lineTo(width * 0.24, 330);
    ctx.bezierCurveTo(width * 0.37, 260, width * 0.63, 375, width * 0.76, 330);
    ctx.lineTo(width, 330);
    ctx.lineTo(width, 425);
    ctx.lineTo(width * 0.76, 425);
    ctx.bezierCurveTo(width * 0.63, 470, width * 0.37, 355, width * 0.24, 425);
    ctx.lineTo(0, 425);
    ctx.closePath();
    ctx.fill();

    // 4. Front Panel (centered at x = width * 0.5)
    const cx = width * 0.5;

    ctx.fillStyle = "#ffffff";
    ctx.font = "italic 900 132px Georgia, serif";
    ctx.textAlign = "center";
    ctx.fillText("Colgate", cx, 205);

    ctx.font = "700 26px Arial, sans-serif";
    ctx.fillText("TOOTHPOWDER", cx + 150, 255);

    ctx.fillStyle = "#d9141b";
    ctx.font = "900 52px Arial, sans-serif";
    ctx.fillText("SUPER RAKSHAK", cx - 40, 374);

    // Calcium + Minerals blue badge
    const badgeX = cx + 245;
    const badgeY = 402;
    const badgeGrad = ctx.createRadialGradient(
      badgeX - 18,
      badgeY - 18,
      10,
      badgeX,
      badgeY,
      76
    );
    badgeGrad.addColorStop(0, "#7dd3fc");
    badgeGrad.addColorStop(1, "#0284c7");
    ctx.fillStyle = badgeGrad;
    ctx.beginPath();
    ctx.arc(badgeX, badgeY, 74, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 4;
    ctx.stroke();

    ctx.fillStyle = "#ffffff";
    ctx.font = "700 25px Arial, sans-serif";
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
    ctx.fillText("Stronger Healthier Teeth", cx, 885);

    ctx.fillStyle = "#d9141b";
    ctx.font = "800 36px Arial, sans-serif";
    ctx.fillText(weightLabel, cx, 940);

    // 5. Seamless Authentic Back Panel (aligned flush at y=330 so yellow band & white body match 100%)
    if (backImgCache) {
      const sx = backImgCache.width * 0.155;
      const sy = backImgCache.height * 0.402;
      const sw = backImgCache.width * 0.69;
      const sh = backImgCache.height * 0.408;

      const backWidth = 980;
      const backHeight = 684; // 330 + 684 = 1014, leaving clean bottom edge
      const destY = 330;

      ctx.save();
      ctx.globalCompositeOperation = "multiply";
      // Left half of back label -> right edge of canvas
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
      // Right half of back label -> left edge of canvas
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
      ctx.restore();

      // Dynamically replace "50g" after "NET WT." without overlapping "NET WT."
      const wtPatchY = destY + backHeight * 0.715;
      ctx.fillStyle = "#f2f2f3";
      ctx.fillRect(6, wtPatchY, 56, 26);

      ctx.fillStyle = "#d9141b";
      ctx.font = "800 19px Arial, sans-serif";
      ctx.textAlign = "left";
      ctx.fillText(weightLabel, 10, wtPatchY + 19);
    }

    // Subtle cylindrical shading overlay
    const shadeGrad = ctx.createLinearGradient(0, 0, width, 0);
    shadeGrad.addColorStop(0, "rgba(0,0,0,0.03)");
    shadeGrad.addColorStop(0.5, "rgba(255,255,255,0.06)");
    shadeGrad.addColorStop(1, "rgba(0,0,0,0.03)");
    ctx.fillStyle = shadeGrad;
    ctx.fillRect(0, 0, width, height);
  };

  drawLabel();

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.ClampToEdgeWrapping;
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
