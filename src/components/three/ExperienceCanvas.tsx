"use client";

import React, { Suspense, useEffect, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { ContactShadows, Environment, Lightformer } from "@react-three/drei";
import { MallEnvironment } from "./MallEnvironment";
import { RetailStoreInterior } from "./RetailStoreInterior";
import { Shopkeeper } from "./Shopkeeper";
import { Customer } from "./Customer";
import { HeroProduct } from "./HeroProduct";
import { CameraRig } from "./CameraRig";
import { useStore } from "@/context/StoreContext";

function detectWebGL(): boolean {
  if (typeof window === "undefined") return true;
  try {
    const canvas = document.createElement("canvas");
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext("webgl2") || canvas.getContext("webgl"))
    );
  } catch {
    return false;
  }
}

export function ExperienceCanvas() {
  const { hoveredProductLabel } = useStore();
  const [webglSupported, setWebglSupported] = useState(true);

  useEffect(() => {
    setWebglSupported(detectWebGL());
  }, []);

  if (!webglSupported) {
    return (
      <div className="fixed inset-0 -z-10 flex items-center justify-center bg-gradient-to-b from-slate-50 via-white to-red-50">
        <div className="text-center px-6">
          <img
            src="/images/colgate-super-rakshak.png"
            alt="Colgate Super Rakshak 100g"
            className="mx-auto h-72 w-72 object-contain drop-shadow-2xl"
          />
          <p className="mt-4 text-xs font-semibold uppercase tracking-widest text-red-600">
            2D Fallback Mode (WebGL Unavailable)
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 -z-10 h-screen w-screen overflow-hidden">
      <Canvas
        shadows
        dpr={[1, 1.75]}
        camera={{ position: [0, 2.1, 13.5], fov: 44, near: 0.1, far: 120 }}
        gl={{ antialias: true, powerPreference: "high-performance" }}
      >
        <color attach="background" args={["#3b0307"]} />
        <fog attach="fog" args={["#3b0307", 16, 48]} />

        {/* Architectural & Luxury Boutique Lighting */}
        <ambientLight intensity={0.38} />
        <directionalLight
          position={[6, 12, 10]}
          intensity={1.35}
          color="#fffaf0"
          castShadow
          shadow-mapSize-width={1024}
          shadow-mapSize-height={1024}
          shadow-camera-far={35}
          shadow-camera-left={-12}
          shadow-camera-right={12}
          shadow-camera-top={12}
          shadow-camera-bottom={-12}
        />
        <pointLight position={[0, 4.2, -3.5]} intensity={1.8} color="#f0f9ff" distance={15} />
        <pointLight position={[3.1, 3.2, -2.0]} intensity={1.1} color="#fff7ed" distance={8} />

        {/* Studio & Mall Environment Reflections */}
        <Environment resolution={256}>
          <group rotation={[-Math.PI / 3, 0, 1]}>
            <Lightformer
              form="rect"
              intensity={2.2}
              position={[0, 5, -9]}
              scale={[12, 4, 1]}
              color="#ffffff"
            />
            <Lightformer
              form="rect"
              intensity={1.6}
              position={[-6, 3, 2]}
              scale={[8, 3, 1]}
              color="#e0f2fe"
            />
            <Lightformer
              form="rect"
              intensity={1.4}
              position={[6, 3, 2]}
              scale={[8, 3, 1]}
              color="#fef3c7"
            />
          </group>
        </Environment>

        <Suspense fallback={null}>
          <CameraRig />
          <MallEnvironment />
          <RetailStoreInterior />
          <Shopkeeper />
          <Customer />
          <HeroProduct />
          <ContactShadows
            position={[0, 0.01, -4.6]}
            opacity={0.35}
            scale={10}
            blur={2.2}
            far={4}
          />
        </Suspense>
      </Canvas>

      {/* Floating 3D Shelf / Product Hover Tooltip */}
      {hoveredProductLabel && (
        <div className="pointer-events-none fixed bottom-24 left-1/2 z-30 -translate-x-1/2 rounded-full border border-white/60 bg-slate-900/85 px-5 py-2 text-xs font-semibold tracking-wide text-white shadow-2xl backdrop-blur-md">
          {hoveredProductLabel}
        </div>
      )}
    </div>
  );
}
