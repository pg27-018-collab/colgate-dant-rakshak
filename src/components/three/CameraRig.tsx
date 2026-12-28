"use client";

import { useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { useStore } from "@/context/StoreContext";

interface Keyframe {
  t: number;
  pos: [number, number, number];
  look: [number, number, number];
}

// 7-point seamless camera path matching the 6 scroll sections + Hero entrance
const CAMERA_KEYFRAMES: Keyframe[] = [
  // 0.00: Hero — Outside luxury shopping mall looking at Colgate Dant Rakshak glass storefront
  { t: 0.0, pos: [0, 2.1, 13.5], look: [0, 2.2, 2.0] },
  // 0.16: Section 1 — Entering through automatic glass doors towards checkout counter & shopkeeper
  { t: 0.16, pos: [0.8, 1.85, 1.6], look: [2.6, 1.55, -2.2] },
  // 0.32: Section 2 — Shifting toward the central Hero Product pedestal
  { t: 0.32, pos: [-1.4, 1.95, -1.2], look: [0, 1.75, -4.6] },
  // 0.48: Section 3 — Orbiting hero canister during 360° scroll rotation
  { t: 0.48, pos: [1.65, 2.1, -2.3], look: [0, 1.9, -4.6] },
  // 0.64: Section 4 — Zooming close into authentic packaging label & Calcium + Minerals badge
  { t: 0.64, pos: [0, 1.95, -3.05], look: [0, 1.88, -4.6] },
  // 0.80: Section 5 — Clean bright oral-care visual environment around the elevated canister
  { t: 0.8, pos: [-1.3, 2.35, -2.5], look: [0, 2.0, -4.6] },
  // 1.00: Section 6 — Returning to wider retail store view showcasing shelves & variants
  { t: 1.0, pos: [0, 2.25, 0.8], look: [0, 1.75, -4.6] },
];

function sampleKeyframes(t: number) {
  const clamped = THREE.MathUtils.clamp(t, 0, 1);
  for (let i = 0; i < CAMERA_KEYFRAMES.length - 1; i++) {
    const a = CAMERA_KEYFRAMES[i];
    const b = CAMERA_KEYFRAMES[i + 1];
    if (clamped >= a.t && clamped <= b.t) {
      const localT = (clamped - a.t) / (b.t - a.t);
      const smooth = localT * localT * (3 - 2 * localT); // smoothstep
      return {
        pos: new THREE.Vector3().lerpVectors(
          new THREE.Vector3(...a.pos),
          new THREE.Vector3(...b.pos),
          smooth
        ),
        look: new THREE.Vector3().lerpVectors(
          new THREE.Vector3(...a.look),
          new THREE.Vector3(...b.look),
          smooth
        ),
      };
    }
  }
  const last = CAMERA_KEYFRAMES[CAMERA_KEYFRAMES.length - 1];
  return {
    pos: new THREE.Vector3(...last.pos),
    look: new THREE.Vector3(...last.look),
  };
}

export function CameraRig() {
  const { scrollProgress, reducedMotion } = useStore();
  const { camera, scene, pointer } = useThree();
  const currentLook = useRef(new THREE.Vector3(0, 2.2, 2.0));

  const mallBg = useRef(new THREE.Color("#3b0307"));
  const clinicalBg = useRef(new THREE.Color("#3b0307"));
  const tempColor = useRef(new THREE.Color());

  useFrame((_, delta) => {
    const { pos, look } = sampleKeyframes(scrollProgress);

    // Subtle cursor parallax
    const parallaxX = reducedMotion ? 0 : pointer.x * 0.22;
    const parallaxY = reducedMotion ? 0 : pointer.y * 0.12;
    pos.x += parallaxX;
    pos.y += parallaxY;

    const damp = Math.min(1, delta * 4.5);
    camera.position.lerp(pos, damp);
    currentLook.current.lerp(look, damp);
    camera.lookAt(currentLook.current);

    // Transition atmosphere smoothly into crisp clinical oral-care blue-white in Section 5 (~0.75-0.88)
    const clinicalWeight = Math.exp(-Math.pow((scrollProgress - 0.8) / 0.1, 2));
    tempColor.current.copy(mallBg.current).lerp(clinicalBg.current, clinicalWeight);
    scene.background = tempColor.current;
    if (scene.fog && scene.fog instanceof THREE.Fog) {
      scene.fog.color.copy(tempColor.current);
    }
  });

  return null;
}
