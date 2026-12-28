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
  const rootRef = useRef<THREE.Group>(null);
  const torsoRef = useRef<THREE.Group>(null);
  const headRef = useRef<THREE.Group>(null);
  const leftLegRef = useRef<THREE.Group>(null);
  const rightLegRef = useRef<THREE.Group>(null);
  const rightArmRef = useRef<THREE.Group>(null);
  const leftArmRef = useRef<THREE.Group>(null);

  const showGreeting = (doorsOpen || scrollProgress > 0.05) && scrollProgress < 0.36;

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    if (reducedMotion || !rootRef.current) return;

    // Natural walking patrol behind the checkout counter (x: -0.75 to +0.75 relative to base)
    const walkCycleSpeed = 0.65;
    const walkPhase = t * walkCycleSpeed;
    const offsetX = Math.sin(walkPhase) * 0.72;
    const walkVelocity = Math.cos(walkPhase); // positive = walking right, negative = walking left
    const stepFreq = t * 4.4;
    const strideAmplitude = Math.min(1, Math.abs(walkVelocity) * 1.4);

    rootRef.current.position.x = position[0] + offsetX;
    // Slight forward turn toward the customer, angled subtly in walking direction
    const targetFacing = -0.22 + walkVelocity * 0.35;
    rootRef.current.rotation.y = THREE.MathUtils.lerp(
      rootRef.current.rotation.y,
      targetFacing,
      Math.min(1, delta * 4)
    );

    // Leg walking stride
    if (leftLegRef.current && rightLegRef.current) {
      leftLegRef.current.rotation.x = Math.sin(stepFreq) * 0.28 * strideAmplitude;
      rightLegRef.current.rotation.x = -Math.sin(stepFreq) * 0.28 * strideAmplitude;
    }

    // Torso bounce & cheerful energy
    if (torsoRef.current) {
      const walkBob = Math.abs(Math.sin(stepFreq)) * 0.018 * strideAmplitude;
      torsoRef.current.position.y = 1.08 + walkBob + Math.sin(t * 2.4) * 0.006;
      torsoRef.current.rotation.y = Math.sin(stepFreq) * 0.04 * strideAmplitude;
    }

    // Happy head nod & attentive look toward visitor
    if (headRef.current) {
      headRef.current.rotation.y = -walkVelocity * 0.22 + Math.sin(t * 1.2) * 0.07;
      headRef.current.rotation.x = -0.04 + Math.sin(t * 2.2) * 0.04;
    }

    // Right arm: cheerful wave when greeting, natural arm swing when walking
    if (rightArmRef.current) {
      const targetRotZ = showGreeting ? 0.62 + Math.sin(t * 5.0) * 0.18 : 0.08;
      const targetRotX = showGreeting
        ? -0.4
        : -Math.sin(stepFreq) * 0.22 * strideAmplitude;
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

    // Left arm natural walking swing
    if (leftArmRef.current) {
      leftArmRef.current.rotation.x = Math.sin(stepFreq) * 0.22 * strideAmplitude;
      leftArmRef.current.rotation.z = -0.08;
    }
  });

  const skinColor = "#b47852";
  const hairColor = "#1a1715";
  const uniformRed = "#d9141b";

  return (
    <group ref={rootRef} position={position} rotation={[0, -0.22, 0]}>
      {/* Articulated Walking Legs */}
      <group ref={leftLegRef} position={[-0.11, 0.84, 0]}>
        <mesh position={[0, -0.36, 0]} castShadow>
          <capsuleGeometry args={[0.085, 0.72, 8, 16]} />
          <meshStandardMaterial color="#1e293b" roughness={0.75} />
        </mesh>
      </group>
      <group ref={rightLegRef} position={[0.11, 0.84, 0]}>
        <mesh position={[0, -0.36, 0]} castShadow>
          <capsuleGeometry args={[0.085, 0.72, 8, 16]} />
          <meshStandardMaterial color="#1e293b" roughness={0.75} />
        </mesh>
      </group>

      {/* Torso & Uniform */}
      <group ref={torsoRef} position={[0, 1.08, 0]}>
        <mesh castShadow>
          <capsuleGeometry args={[0.19, 0.42, 12, 24]} />
          <meshStandardMaterial color={uniformRed} roughness={0.5} />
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

        {/* Gold/White Name Badge */}
        <mesh position={[-0.1, 0.12, 0.185]}>
          <boxGeometry args={[0.085, 0.04, 0.015]} />
          <meshStandardMaterial color="#fef3c7" metalness={0.4} roughness={0.2} />
        </mesh>

        {/* Neck */}
        <mesh position={[0, 0.31, 0]} castShadow>
          <cylinderGeometry args={[0.062, 0.07, 0.12, 20]} />
          <meshStandardMaterial color={skinColor} roughness={0.55} />
        </mesh>

        {/* Happy Head */}
        <group ref={headRef} position={[0, 0.46, 0]}>
          <mesh castShadow scale={[0.92, 1.08, 0.96]}>
            <sphereGeometry args={[0.125, 32, 32]} />
            <meshStandardMaterial color={skinColor} roughness={0.5} />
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

          {/* Cheerful Raised Eyebrows */}
          <mesh position={[-0.04, 0.038, 0.112]} rotation={[0, 0, 0.12]}>
            <boxGeometry args={[0.034, 0.008, 0.01]} />
            <meshStandardMaterial color={hairColor} roughness={0.8} />
          </mesh>
          <mesh position={[0.04, 0.038, 0.112]} rotation={[0, 0, -0.12]}>
            <boxGeometry args={[0.034, 0.008, 0.01]} />
            <meshStandardMaterial color={hairColor} roughness={0.8} />
          </mesh>

          {/* Bright Friendly Eyes */}
          <mesh position={[-0.04, 0.014, 0.11]}>
            <sphereGeometry args={[0.013, 16, 16]} />
            <meshStandardMaterial color="#ffffff" roughness={0.2} />
          </mesh>
          <mesh position={[-0.04, 0.014, 0.119]}>
            <sphereGeometry args={[0.0075, 12, 12]} />
            <meshStandardMaterial color="#1c1917" roughness={0.1} />
          </mesh>
          <mesh position={[0.04, 0.014, 0.11]}>
            <sphereGeometry args={[0.013, 16, 16]} />
            <meshStandardMaterial color="#ffffff" roughness={0.2} />
          </mesh>
          <mesh position={[0.04, 0.014, 0.119]}>
            <sphereGeometry args={[0.0075, 12, 12]} />
            <meshStandardMaterial color="#1c1917" roughness={0.1} />
          </mesh>

          {/* Warm Rosy Cheeks */}
          <mesh position={[-0.068, -0.016, 0.098]}>
            <sphereGeometry args={[0.016, 12, 12]} />
            <meshStandardMaterial color="#c97a63" roughness={0.65} />
          </mesh>
          <mesh position={[0.068, -0.016, 0.098]}>
            <sphereGeometry args={[0.016, 12, 12]} />
            <meshStandardMaterial color="#c97a63" roughness={0.65} />
          </mesh>

          {/* Nose Bridge */}
          <mesh position={[0, -0.005, 0.12]} rotation={[0.2, 0, 0]}>
            <capsuleGeometry args={[0.011, 0.025, 6, 12]} />
            <meshStandardMaterial color={skinColor} roughness={0.5} />
          </mesh>

          {/* Big Happy Colgate Smile */}
          <mesh position={[0, -0.042, 0.112]} rotation={[0.1, 0, Math.PI]}>
            <torusGeometry args={[0.03, 0.0075, 10, 20, Math.PI * 0.88]} />
            <meshStandardMaterial color="#ffffff" roughness={0.2} />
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

        {/* Right Arm (Happy Greeting Wave) */}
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
          <div className="pointer-events-none select-none w-56 rounded-2xl border border-amber-200/70 bg-white/90 px-4 py-3 text-center shadow-2xl backdrop-blur-md">
            <p className="text-[10px] font-bold uppercase tracking-widest text-[#d9141b]">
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
