"use client";

import React, { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import * as THREE from "three";
import { useStore } from "@/context/StoreContext";

export function Customer({
  position = [2.65, 0, -0.82],
}: {
  position?: [number, number, number];
}) {
  const { scrollProgress, doorsOpen, reducedMotion } = useStore();
  const torsoRef = useRef<THREE.Group>(null);
  const headRef = useRef<THREE.Group>(null);
  const rightArmRef = useRef<THREE.Group>(null);
  const leftArmRef = useRef<THREE.Group>(null);

  // Visible conversational dialogue while scrolling past the entrance toward the counter
  const isConversing = (doorsOpen || scrollProgress > 0.08) && scrollProgress < 0.42;

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    if (reducedMotion) return;

    // Subtle idle breathing & conversational posture shift
    if (torsoRef.current) {
      torsoRef.current.position.y = 1.06 + Math.sin(t * 1.9 + 0.8) * 0.007;
      torsoRef.current.rotation.y = Math.sin(t * 0.7) * 0.05;
    }

    // Attentive head nodding while talking with the shopkeeper
    if (headRef.current) {
      headRef.current.rotation.x = isConversing ? Math.sin(t * 3.1) * 0.06 : 0;
      headRef.current.rotation.y = 0.12 + Math.sin(t * 1.1) * 0.05;
    }

    // Conversational hand gesture when speaking at counter
    if (rightArmRef.current) {
      const targetRotX = isConversing ? -0.55 + Math.sin(t * 3.6) * 0.14 : -0.06;
      const targetRotZ = isConversing ? 0.18 : 0.06;
      rightArmRef.current.rotation.x = THREE.MathUtils.lerp(
        rightArmRef.current.rotation.x,
        targetRotX,
        Math.min(1, delta * 5)
      );
      rightArmRef.current.rotation.z = THREE.MathUtils.lerp(
        rightArmRef.current.rotation.z,
        targetRotZ,
        Math.min(1, delta * 5)
      );
    }

    if (leftArmRef.current) {
      leftArmRef.current.rotation.x = isConversing
        ? -0.25 + Math.cos(t * 2.8) * 0.08
        : 0;
    }
  });

  const skinColor = "#c28862";
  const hairColor = "#1f1b18";
  const jacketColor = "#1e3a5f"; // Smart-casual luxury navy

  return (
    <group position={position} rotation={[0, Math.PI - 0.25, 0]}>
      {/* Trousers */}
      <mesh position={[-0.1, 0.47, 0]} castShadow>
        <capsuleGeometry args={[0.082, 0.7, 8, 16]} />
        <meshStandardMaterial color="#334155" roughness={0.75} />
      </mesh>
      <mesh position={[0.1, 0.47, 0]} castShadow>
        <capsuleGeometry args={[0.082, 0.7, 8, 16]} />
        <meshStandardMaterial color="#334155" roughness={0.75} />
      </mesh>

      {/* Torso */}
      <group ref={torsoRef} position={[0, 1.06, 0]}>
        <mesh castShadow>
          <capsuleGeometry args={[0.185, 0.4, 12, 24]} />
          <meshStandardMaterial color={jacketColor} roughness={0.55} />
        </mesh>

        {/* Cream Inner Tee */}
        <mesh position={[0, 0.14, 0.175]}>
          <boxGeometry args={[0.1, 0.22, 0.025]} />
          <meshStandardMaterial color="#f8f5f0" roughness={0.5} />
        </mesh>

        {/* Neck */}
        <mesh position={[0, 0.3, 0]} castShadow>
          <cylinderGeometry args={[0.06, 0.068, 0.11, 20]} />
          <meshStandardMaterial color={skinColor} roughness={0.55} />
        </mesh>

        {/* Head */}
        <group ref={headRef} position={[0, 0.45, 0]}>
          <mesh castShadow scale={[0.92, 1.06, 0.96]}>
            <sphereGeometry args={[0.12, 32, 32]} />
            <meshStandardMaterial color={skinColor} roughness={0.5} />
          </mesh>

          {/* Hair */}
          <mesh position={[0, 0.045, -0.015]} scale={[0.96, 0.95, 0.98]} castShadow>
            <sphereGeometry args={[0.122, 28, 28, 0, Math.PI * 2, 0, Math.PI * 0.56]} />
            <meshStandardMaterial color={hairColor} roughness={0.82} />
          </mesh>

          {/* Eyes */}
          <mesh position={[-0.038, 0.014, 0.108]}>
            <sphereGeometry args={[0.011, 14, 14]} />
            <meshStandardMaterial color="#ffffff" roughness={0.2} />
          </mesh>
          <mesh position={[-0.038, 0.014, 0.116]}>
            <sphereGeometry args={[0.0065, 12, 12]} />
            <meshStandardMaterial color="#1c1917" roughness={0.1} />
          </mesh>
          <mesh position={[0.038, 0.014, 0.108]}>
            <sphereGeometry args={[0.011, 14, 14]} />
            <meshStandardMaterial color="#ffffff" roughness={0.2} />
          </mesh>
          <mesh position={[0.038, 0.014, 0.116]}>
            <sphereGeometry args={[0.0065, 12, 12]} />
            <meshStandardMaterial color="#1c1917" roughness={0.1} />
          </mesh>

          {/* Friendly Smile */}
          <mesh position={[0, -0.04, 0.108]} rotation={[0.1, 0, Math.PI]}>
            <torusGeometry args={[0.022, 0.005, 8, 16, Math.PI * 0.8]} />
            <meshStandardMaterial color="#ffffff" roughness={0.3} />
          </mesh>
        </group>

        {/* Left Arm */}
        <group ref={leftArmRef} position={[-0.22, 0.17, 0]}>
          <mesh position={[0, -0.15, 0]} castShadow>
            <capsuleGeometry args={[0.05, 0.23, 8, 16]} />
            <meshStandardMaterial color={jacketColor} roughness={0.55} />
          </mesh>
          <mesh position={[0, -0.36, 0.04]} rotation={[-0.25, 0, 0]} castShadow>
            <capsuleGeometry args={[0.04, 0.19, 8, 16]} />
            <meshStandardMaterial color={skinColor} roughness={0.55} />
          </mesh>
        </group>

        {/* Right Arm (Conversational Gesture) */}
        <group ref={rightArmRef} position={[0.22, 0.17, 0]}>
          <mesh position={[0, -0.15, 0]} castShadow>
            <capsuleGeometry args={[0.05, 0.23, 8, 16]} />
            <meshStandardMaterial color={jacketColor} roughness={0.55} />
          </mesh>
          <mesh position={[0, -0.36, 0.05]} rotation={[-0.35, 0, 0]} castShadow>
            <capsuleGeometry args={[0.04, 0.19, 8, 16]} />
            <meshStandardMaterial color={skinColor} roughness={0.55} />
          </mesh>
        </group>
      </group>

      {/* Customer Conversational Speech Bubble */}
      {isConversing && (
        <Html position={[0.2, 2.02, 0]} center distanceFactor={8}>
          <div className="pointer-events-none select-none w-52 rounded-2xl border border-slate-200/80 bg-white/92 px-3.5 py-2.5 text-center shadow-xl backdrop-blur-md">
            <p className="text-[10px] font-bold uppercase tracking-widest text-sky-700">
              Mall Visitor
            </p>
            <p className="mt-0.5 text-xs font-semibold leading-snug text-slate-900">
              &ldquo;Which pack is best for strong daily enamel?&rdquo;
            </p>
          </div>
        </Html>
      )}
    </group>
  );
}
