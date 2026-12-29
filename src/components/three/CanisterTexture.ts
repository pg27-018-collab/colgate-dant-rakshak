"use client";

import * as THREE from "three";

/**
 * Generates a seamless 360° cylindrical wrap texture for the Colgate Super Rakshak / Dant Rakshak canister.
 * Matches the yellow band height (y=330..396) and feathers the back-label edges so there is zero visible seam.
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

    // 2. Colgate Red Top Band (flat at y=330 on the back halves, graceful wave on the front)
    ctx.fillStyle = "#d9141b";
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(width, 0);
    ctx.lineTo(width, 330);
    ctx.lineTo(width * 0.74, 330);
    ctx.bezierCurveTo(width * 0.62, 370, width * 0.38, 265, width * 0.26, 330);
    ctx.lineTo(0, 330);
    ctx.closePath();
    ctx.fill();

    // 3. Yellow Band (y=330..396 flat on back halves to match back-label yellow band height 1:1)
    ctx.fillStyle = "#facc15";
    ctx.beginPath();
    ctx.moveTo(0, 330);
    ctx.lineTo(width * 0.26, 330);
    ctx.bezierCurveTo(width * 0.38, 265, width * 0.62, 370, width * 0.74, 330);
    ctx.lineTo(width, 330);
    ctx.lineTo(width, 396);
    ctx.lineTo(width * 0.74, 396);
    ctx.bezierCurveTo(width * 0.62, 436, width * 0.38, 331, width * 0.26, 396);
    ctx.lineTo(0, 396);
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
    ctx.font = "900 46px Arial, sans-serif";
    ctx.fillText("SUPER RAKSHAK", cx - 40, 362);

    // Calcium + Minerals blue badge
    const badgeX = cx + 245;
    const badgeY = 395;
    const badgeGrad = ctx.createRadialGradient(
      badgeX - 18,
      badgeY - 18,
      10,
      badgeX,
      badgeY,
      74
    );
    badgeGrad.addColorStop(0, "#7dd3fc");
    badgeGrad.addColorStop(1, "#0284c7");
    ctx.fillStyle = badgeGrad;
    ctx.beginPath();
    ctx.arc(badgeX, badgeY, 72, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 4;
    ctx.stroke();

    ctx.fillStyle = "#ffffff";
    ctx.font = "700 24px Arial, sans-serif";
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
        470,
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

    // 5. Seamless Feathered Back Panel
    if (backImgCache) {
      const sx = backImgCache.width * 0.16;
      const sy = backImgCache.height * 0.402;
      const sw = backImgCache.width * 0.68;
      const sh = backImgCache.height * 0.408;

      const backWidth = 960;
      const backHeight = 684;
      const destY = 330;

      // Render back label onto an offscreen canvas and feather left/right edges smoothly
      const off = document.createElement("canvas");
      off.width = backWidth;
      off.height = backHeight;
      const octx = off.getContext("2d")!;
      octx.drawImage(backImgCache, sx, sy, sw, sh, 0, 0, backWidth, backHeight);

      // Soft horizontal edge fade (alpha mask) so left/right edges blend smoothly into base
      octx.globalCompositeOperation = "destination-in";
      const maskGrad = octx.createLinearGradient(0, 0, backWidth, 0);
      maskGrad.addColorStop(0.0, "rgba(0,0,0,0)");
      maskGrad.addColorStop(0.08, "rgba(0,0,0,1)");
      maskGrad.addColorStop(0.92, "rgba(0,0,0,1)");
      maskGrad.addColorStop(1.0, "rgba(0,0,0,0)");
      octx.fillStyle = maskGrad;
      octx.fillRect(0, 0, backWidth, backHeight);

      ctx.save();
      ctx.globalCompositeOperation = "multiply";
      // Left half -> right edge of canvas
      ctx.drawImage(
        off,
        0,
        0,
        backWidth * 0.5,
        backHeight,
        width - backWidth * 0.5,
        destY,
        backWidth * 0.5,
        backHeight
      );
      // Right half -> left edge of canvas
      ctx.drawImage(
        off,
        backWidth * 0.5,
        0,
        backWidth * 0.5,
        backHeight,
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
    shadeGrad.addColorStop(0, "rgba(0,0,0,0.025)");
    shadeGrad.addColorStop(0.5, "rgba(255,255,255,0.05)");
    shadeGrad.addColorStop(1, "rgba(0,0,0,0.025)");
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
