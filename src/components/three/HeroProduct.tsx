"use client";

import React, { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Float, Sparkles, useGLTF } from "@react-three/drei";
import * as THREE from "three";
import { createCanisterLabelTexture } from "./CanisterTexture";
import { useStore } from "@/context/StoreContext";

interface HeroProductProps {
  position?: [number, number, number];
}

export function HeroProduct({ position = [0, 0, -4.6] }: HeroProductProps) {
  const { scrollProgress, reducedMotion, setHoveredProductLabel } = useStore();
  const canisterRef = useRef<THREE.Group>(null);
  const mineralRingRef = useRef<THREE.Group>(null);

  const gltf = useGLTF("/models/colgate-canister.glb");
  const labelTexture = useMemo(() => createCanisterLabelTexture(), []);

  // Clone scene and apply authentic PBR materials & label texture
  const canisterScene = useMemo(() => {
    const cloned = gltf.scene.clone(true);
    cloned.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        const mesh = child as THREE.Mesh;
        mesh.castShadow = true;
        mesh.receiveShadow = true;

        if (mesh.name === "CanisterBody") {
          mesh.material = new THREE.MeshPhysicalMaterial({
            map: labelTexture,
            roughness: 0.25,
            metalness: 0.04,
            clearcoat: 0.35,
            clearcoatRoughness: 0.2,
          });
        } else if (
          mesh.name === "RedShoulder" ||
          mesh.name === "ShoulderCollar" ||
          mesh.name === "FlipTopCap" ||
          mesh.name === "FlipTopCapLip"
        ) {
          mesh.material = new THREE.MeshPhysicalMaterial({
            color: new THREE.Color("#d9141b"),
            roughness: 0.22,
            metalness: 0.05,
            clearcoat: 0.55,
            clearcoatRoughness: 0.15,
          });
        } else if (mesh.name === "BottomRim") {
          mesh.material = new THREE.MeshStandardMaterial({
            color: new THREE.Color("#e2e8f0"),
            roughness: 0.18,
            metalness: 0.88,
          });
        }
      }
    });
    return cloned;
  }, [gltf.scene, labelTexture]);

  useEffect(() => {
    return () => {
      labelTexture.dispose();
    };
  }, [labelTexture]);

  useFrame((state, delta) => {
    if (!canisterRef.current) return;

    // Rise smoothly from pedestal during Sections 2–5
    const riseProgress = THREE.MathUtils.clamp((scrollProgress - 0.22) / 0.25, 0, 1);
    const targetY = 1.15 + riseProgress * 0.48;
    const hoverBob = reducedMotion ? 0 : Math.sin(state.clock.elapsedTime * 1.6) * 0.045;
    canisterRef.current.position.y = THREE.MathUtils.lerp(
      canisterRef.current.position.y,
      targetY + hoverBob,
      Math.min(1, delta * 5)
    );

    // Scroll-driven 360-degree rotation (peak in Section 3: 0.35 -> 0.65)
    const spinScroll = THREE.MathUtils.clamp((scrollProgress - 0.3) / 0.35, 0, 1);
    const baseSpin = spinScroll * Math.PI * 2;
    const idleSpin = reducedMotion ? 0 : state.clock.elapsedTime * 0.22;
    canisterRef.current.rotation.y = THREE.MathUtils.lerp(
      canisterRef.current.rotation.y,
      baseSpin + idleSpin,
      Math.min(1, delta * 5)
    );

    if (mineralRingRef.current && !reducedMotion) {
      mineralRingRef.current.rotation.y = -state.clock.elapsedTime * 0.35;
      mineralRingRef.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.5) * 0.08;
    }
  });

  return (
    <group position={position}>
      {/* Luxury Illuminated Display Pedestal */}
      <group position={[0, 0, 0]}>
        {/* Base plinth */}
        <mesh position={[0, 0.08, 0]} receiveShadow castShadow>
          <cylinderGeometry args={[1.15, 1.25, 0.16, 64]} />
          <meshStandardMaterial color="#f8fafc" roughness={0.18} metalness={0.1} />
        </mesh>

        {/* Glowing Colgate Red accent ring */}
        <mesh position={[0, 0.17, 0]}>
          <cylinderGeometry args={[1.08, 1.08, 0.03, 64]} />
          <meshStandardMaterial
            color="#d9141b"
            emissive="#d9141b"
            emissiveIntensity={0.6}
            roughness={0.2}
          />
        </mesh>

        {/* Pedestal column */}
        <mesh position={[0, 0.64, 0]} receiveShadow castShadow>
          <cylinderGeometry args={[0.82, 0.94, 0.92, 64]} />
          <meshPhysicalMaterial
            color="#ffffff"
            roughness={0.12}
            metalness={0.05}
            clearcoat={0.8}
          />
        </mesh>

        {/* Top illuminated glass disc */}
        <mesh position={[0, 1.12, 0]} receiveShadow>
          <cylinderGeometry args={[0.86, 0.86, 0.04, 64]} />
          <meshStandardMaterial
            color="#e0f2fe"
            emissive="#38bdf8"
            emissiveIntensity={0.45}
            roughness={0.1}
          />
        </mesh>
      </group>

      {/* Hero Colgate Super Rakshak / Dant Rakshak GLB Canister */}
      <group
        ref={canisterRef}
        position={[0, 1.15, 0]}
        scale={1.32}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHoveredProductLabel("Colgate Super Rakshak • Calcium + Minerals (100g)");
        }}
        onPointerOut={() => setHoveredProductLabel(null)}
      >
        <primitive object={canisterScene} />
      </group>

      {/* Floating Calcium & Mineral Crystalline Orbit */}
      <group ref={mineralRingRef} position={[0, 2.05, 0]}>
        {[0, 1, 2, 3, 4, 5].map((idx) => {
          const angle = (idx / 6) * Math.PI * 2;
          const radius = 1.25;
          const isBlue = idx % 2 === 0;
          return (
            <Float
              key={idx}
              speed={reducedMotion ? 0 : 1.8}
              rotationIntensity={0.4}
              floatIntensity={0.35}
            >
              <mesh
                position={[
                  Math.cos(angle) * radius,
                  Math.sin(idx * 1.4) * 0.35,
                  Math.sin(angle) * radius,
                ]}
              >
                <icosahedronGeometry args={[0.065, 1]} />
                <meshPhysicalMaterial
                  color={isBlue ? "#0ea5e9" : "#f8fafc"}
                  emissive={isBlue ? "#0284c7" : "#bae6fd"}
                  emissiveIntensity={0.35}
                  roughness={0.1}
                  metalness={0.1}
                  transmission={0.4}
                  thickness={0.5}
                />
              </mesh>
            </Float>
          );
        })}
      </group>

      {/* Subtle Fresh Mint / Mineral Sparkles */}
      {!reducedMotion && (
        <Sparkles
          position={[0, 2.0, 0]}
          count={28}
          scale={[2.6, 2.2, 2.6]}
          size={2.2}
          speed={0.35}
          color="#38bdf8"
          opacity={0.55}
        />
      )}

      {/* Dedicated Hero Spotlight */}
      <spotLight
        position={[1.8, 5.2, -2.5]}
        angle={0.45}
        penumbra={0.6}
        intensity={2.8}
        color="#ffffff"
        castShadow
      />
    </group>
  );
}

useGLTF.preload("/models/colgate-canister.glb");
