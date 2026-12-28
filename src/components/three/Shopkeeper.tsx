"use client";

import React, { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import * as THREE from "three";
import { useStore } from "@/context/StoreContext";

export function Shopkeeper({
  position = [3.1, 0, -2.55],
}: {
  position?: [number, number, number];
}) {
  const { scrollProgress, doorsOpen, reducedMotion } = useStore();
  const torsoRef = useRef<THREE.Group>(null);
  const headRef = useRef<THREE.Group>(null);
  const rightArmRef = useRef<THREE.Group>(null);
  const leftArmRef = useRef<THREE.Group>(null);

  // Show greeting bubble when visitor enters or approaches checkout counter (Sections 1-2)
  const showGreeting = (doorsOpen || scrollProgress > 0.05) && scrollProgress < 0.36;

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    if (reducedMotion) return;

    // Subtle natural breathing
    if (torsoRef.current) {
      torsoRef.current.position.y = 1.08 + Math.sin(t * 2.1) * 0.008;
      torsoRef.current.rotation.y = Math.sin(t * 0.6) * 0.04;
    }

    // Friendly head nod & look toward visitor
    if (headRef.current) {
      headRef.current.rotation.y = -0.18 + Math.sin(t * 0.9) * 0.06;
      headRef.current.rotation.x = Math.sin(t * 1.4) * 0.03;
    }

    // Welcoming right-hand gesture when greeting is active
    if (rightArmRef.current) {
      const targetRotZ = showGreeting ? 0.55 + Math.sin(t * 4.2) * 0.16 : 0.08;
      const targetRotX = showGreeting ? -0.35 : -0.05;
      rightArmRef.current.rotation.z = THREE.MathUtils.lerp(
        rightArmRef.current.rotation.z,
        targetRotZ,
        Math.min(1, delta * 5)
      );
      rightArmRef.current.rotation.x = THREE.MathUtils.lerp(
        rightArmRef.current.rotation.x,
        targetRotX,
        Math.min(1, delta * 5)
      );
    }

    if (leftArmRef.current) {
      leftArmRef.current.rotation.z = -0.08 + Math.sin(t * 1.2) * 0.02;
    }
  });

  const skinColor = "#b47852";
  const hairColor = "#1a1715";
  const uniformRed = "#d9141b";

  return (
    <group position={position} rotation={[0, -0.22, 0]}>
      {/* Trousers / Lower Body */}
      <mesh position={[-0.11, 0.48, 0]} castShadow>
        <capsuleGeometry args={[0.085, 0.72, 8, 16]} />
        <meshStandardMaterial color="#1e293b" roughness={0.75} />
      </mesh>
      <mesh position={[0.11, 0.48, 0]} castShadow>
        <capsuleGeometry args={[0.085, 0.72, 8, 16]} />
        <meshStandardMaterial color="#1e293b" roughness={0.75} />
      </mesh>

      {/* Torso & Uniform */}
      <group ref={torsoRef} position={[0, 1.08, 0]}>
        {/* Crisp Colgate-red & white collared retail shirt */}
        <mesh castShadow>
          <capsuleGeometry args={[0.19, 0.42, 12, 24]} />
          <meshStandardMaterial color={uniformRed} roughness={0.55} />
        </mesh>

        {/* White polo collar & placket */}
        <mesh position={[0, 0.24, 0.04]}>
          <cylinderGeometry args={[0.11, 0.13, 0.08, 24]} />
          <meshStandardMaterial color="#ffffff" roughness={0.45} />
        </mesh>
        <mesh position={[0, 0.12, 0.185]}>
          <boxGeometry args={[0.05, 0.2, 0.02]} />
          <meshStandardMaterial color="#ffffff" roughness={0.4} />
        </mesh>

        {/* Colgate Name Badge */}
        <mesh position={[-0.1, 0.12, 0.185]}>
          <boxGeometry args={[0.085, 0.04, 0.015]} />
          <meshStandardMaterial color="#f8fafc" metalness={0.3} roughness={0.2} />
        </mesh>

        {/* Neck */}
        <mesh position={[0, 0.31, 0]} castShadow>
          <cylinderGeometry args={[0.062, 0.07, 0.12, 20]} />
          <meshStandardMaterial color={skinColor} roughness={0.58} />
        </mesh>

        {/* Head */}
        <group ref={headRef} position={[0, 0.46, 0]}>
          {/* Cranium / Face */}
          <mesh castShadow scale={[0.92, 1.08, 0.96]}>
            <sphereGeometry args={[0.125, 32, 32]} />
            <meshStandardMaterial color={skinColor} roughness={0.52} />
          </mesh>

          {/* Neat Dark Hair */}
          <mesh position={[0, 0.045, -0.015]} scale={[0.95, 0.95, 0.98]} castShadow>
            <sphereGeometry args={[0.126, 28, 28, 0, Math.PI * 2, 0, Math.PI * 0.56]} />
            <meshStandardMaterial color={hairColor} roughness={0.8} />
          </mesh>

          {/* Ears */}
          <mesh position={[-0.115, 0, 0]}>
            <sphereGeometry args={[0.024, 12, 12]} />
            <meshStandardMaterial color={skinColor} roughness={0.55} />
          </mesh>
          <mesh position={[0.115, 0, 0]}>
            <sphereGeometry args={[0.024, 12, 12]} />
            <meshStandardMaterial color={skinColor} roughness={0.55} />
          </mesh>

          {/* Eyebrows */}
          <mesh position={[-0.04, 0.032, 0.112]} rotation={[0, 0, 0.06]}>
            <boxGeometry args={[0.034, 0.008, 0.01]} />
            <meshStandardMaterial color={hairColor} roughness={0.8} />
          </mesh>
          <mesh position={[0.04, 0.032, 0.112]} rotation={[0, 0, -0.06]}>
            <boxGeometry args={[0.034, 0.008, 0.01]} />
            <meshStandardMaterial color={hairColor} roughness={0.8} />
          </mesh>

          {/* Eyes */}
          <mesh position={[-0.04, 0.014, 0.11]}>
            <sphereGeometry args={[0.012, 16, 16]} />
            <meshStandardMaterial color="#ffffff" roughness={0.2} />
          </mesh>
          <mesh position={[-0.04, 0.014, 0.118]}>
            <sphereGeometry args={[0.007, 12, 12]} />
            <meshStandardMaterial color="#1c1917" roughness={0.1} />
          </mesh>
          <mesh position={[0.04, 0.014, 0.11]}>
            <sphereGeometry args={[0.012, 16, 16]} />
            <meshStandardMaterial color="#ffffff" roughness={0.2} />
          </mesh>
          <mesh position={[0.04, 0.014, 0.118]}>
            <sphereGeometry args={[0.007, 12, 12]} />
            <meshStandardMaterial color="#1c1917" roughness={0.1} />
          </mesh>

          {/* Nose Bridge */}
          <mesh position={[0, -0.005, 0.12]} rotation={[0.2, 0, 0]}>
            <capsuleGeometry args={[0.011, 0.025, 6, 12]} />
            <meshStandardMaterial color={skinColor} roughness={0.5} />
          </mesh>

          {/* Warm Welcoming Smile */}
          <mesh position={[0, -0.045, 0.112]} rotation={[0.1, 0, Math.PI]}>
            <torusGeometry args={[0.024, 0.005, 8, 16, Math.PI * 0.8]} />
            <meshStandardMaterial color="#ffffff" roughness={0.3} />
          </mesh>
        </group>

        {/* Left Arm */}
        <group ref={leftArmRef} position={[-0.23, 0.18, 0]}>
          <mesh position={[0, -0.15, 0]} castShadow>
            <capsuleGeometry args={[0.052, 0.24, 8, 16]} />
            <meshStandardMaterial color={uniformRed} roughness={0.55} />
          </mesh>
          <mesh position={[0, -0.37, 0.04]} rotation={[-0.25, 0, 0]} castShadow>
            <capsuleGeometry args={[0.042, 0.2, 8, 16]} />
            <meshStandardMaterial color={skinColor} roughness={0.55} />
          </mesh>
          <mesh position={[0, -0.5, 0.07]}>
            <sphereGeometry args={[0.042, 14, 14]} />
            <meshStandardMaterial color={skinColor} roughness={0.55} />
          </mesh>
        </group>

        {/* Right Arm (Greeting Gesture) */}
        <group ref={rightArmRef} position={[0.23, 0.18, 0]}>
          <mesh position={[0, -0.15, 0]} castShadow>
            <capsuleGeometry args={[0.052, 0.24, 8, 16]} />
            <meshStandardMaterial color={uniformRed} roughness={0.55} />
          </mesh>
          <mesh position={[0, -0.37, 0.05]} rotation={[-0.35, 0, 0]} castShadow>
            <capsuleGeometry args={[0.042, 0.2, 8, 16]} />
            <meshStandardMaterial color={skinColor} roughness={0.55} />
          </mesh>
          <mesh position={[0, -0.5, 0.1]}>
            <sphereGeometry args={[0.042, 14, 14]} />
            <meshStandardMaterial color={skinColor} roughness={0.55} />
          </mesh>
        </group>
      </group>

      {/* Floating Glassmorphic Greeting Bubble */}
      {showGreeting && (
        <Html position={[-0.25, 2.08, 0.1]} center distanceFactor={8}>
          <div className="pointer-events-none select-none w-56 rounded-2xl border border-white/60 bg-white/85 px-4 py-3 text-center shadow-xl backdrop-blur-md">
            <p className="text-[10px] font-bold uppercase tracking-widest text-red-600">
              Smile Specialist • Aarav
            </p>
            <p className="mt-1 text-xs font-semibold leading-snug text-slate-900">
              &ldquo;Welcome! Looking after your smile today?&rdquo;
            </p>
          </div>
        </Html>
      )}
    </group>
  );
}
