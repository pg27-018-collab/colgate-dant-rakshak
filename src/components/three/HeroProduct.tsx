"use client";

import React, { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { useGLTF } from "@react-three/drei";
import * as THREE from "three";
import { createCanisterLabelTexture } from "./CanisterTexture";
import { useStore } from "@/context/StoreContext";

interface HeroProductProps {
  position?: [number, number, number];
}

export function HeroProduct({ position = [0, 0, -4.6] }: HeroProductProps) {
  const { scrollProgress, reducedMotion, setHoveredProductLabel, selectedVariant } = useStore();
  const canisterRef = useRef<THREE.Group>(null);

  const gltf = useGLTF("/models/colgate-canister.glb");
  const labelTexture = useMemo(() => createCanisterLabelTexture(), []);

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
            roughness: 0.22,
            metalness: 0.04,
            clearcoat: 0.45,
            clearcoatRoughness: 0.16,
          });
        } else if (
          mesh.name === "RedShoulder" ||
          mesh.name === "ShoulderCollar" ||
          mesh.name === "FlipTopCap" ||
          mesh.name === "FlipTopCapLip"
        ) {
          mesh.material = new THREE.MeshPhysicalMaterial({
            color: new THREE.Color("#d9141b"),
            roughness: 0.18,
            metalness: 0.06,
            clearcoat: 0.65,
            clearcoatRoughness: 0.12,
          });
        } else if (mesh.name === "BottomRim") {
          mesh.material = new THREE.MeshStandardMaterial({
            color: new THREE.Color("#e2e8f0"),
            roughness: 0.16,
            metalness: 0.9,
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

    // Smooth elevation from luxury pedestal
    const riseProgress = THREE.MathUtils.clamp((scrollProgress - 0.22) / 0.25, 0, 1);
    const targetY = 1.16 + riseProgress * 0.42;
    const hoverBob = reducedMotion ? 0 : Math.sin(state.clock.elapsedTime * 1.4) * 0.025;
    canisterRef.current.position.y = THREE.MathUtils.lerp(
      canisterRef.current.position.y,
      targetY + hoverBob,
      Math.min(1, delta * 5)
    );

    // Smooth size transition when user picks 50g / 100g / 200g
    const targetScale =
      selectedVariant.weightGrams === 50
        ? 1.05
        : selectedVariant.weightGrams === 200
        ? 1.62
        : 1.32;
    const nextScale = THREE.MathUtils.lerp(
      canisterRef.current.scale.x,
      targetScale,
      Math.min(1, delta * 6)
    );
    canisterRef.current.scale.setScalar(nextScale);

    // Scroll-driven 360-degree rotation (peak in Section 3)
    const spinScroll = THREE.MathUtils.clamp((scrollProgress - 0.3) / 0.35, 0, 1);
    const baseSpin = spinScroll * Math.PI * 2;
    const idleSpin = reducedMotion ? 0 : state.clock.elapsedTime * 0.16;
    canisterRef.current.rotation.y = THREE.MathUtils.lerp(
      canisterRef.current.rotation.y,
      baseSpin + idleSpin,
      Math.min(1, delta * 5)
    );
  });

  const spotTarget = useMemo(() => {
    const obj = new THREE.Object3D();
    obj.position.set(0, 1.35, 0);
    return obj;
  }, []);

  return (
    <group position={position}>
      {/* Fixed Spotlight Target (does NOT rotate with canister) */}
      <primitive object={spotTarget} />

      {/* Minimal Luxury Display Pedestal */}
      <group position={[0, 0, 0]}>
        <mesh position={[0, 0.08, 0]} receiveShadow castShadow>
          <cylinderGeometry args={[1.15, 1.25, 0.16, 64]} />
          <meshStandardMaterial color="#2b0205" roughness={0.18} metalness={0.25} />
        </mesh>

        {/* Champagne Gold Accent Ring */}
        <mesh position={[0, 0.17, 0]}>
          <cylinderGeometry args={[1.08, 1.08, 0.025, 64]} />
          <meshStandardMaterial
            color="#d4af37"
            roughness={0.2}
            metalness={0.9}
          />
        </mesh>

        {/* Pedestal Column */}
        <mesh position={[0, 0.64, 0]} receiveShadow castShadow>
          <cylinderGeometry args={[0.82, 0.94, 0.92, 64]} />
          <meshPhysicalMaterial
            color="#ffffff"
            roughness={0.1}
            metalness={0.05}
            clearcoat={0.85}
          />
        </mesh>

        {/* Top Illuminated Gold-Warm Disc */}
        <mesh position={[0, 1.12, 0]} receiveShadow>
          <cylinderGeometry args={[0.85, 0.85, 0.035, 64]} />
          <meshStandardMaterial
            color="#fffbeb"
            emissive="#fde68a"
            emissiveIntensity={0.45}
            roughness={0.12}
          />
        </mesh>
      </group>

      {/* Hero Colgate Super Rakshak GLB Canister (rotates independently) */}
      <group
        ref={canisterRef}
        position={[0, 1.16, 0]}
        scale={1.32}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHoveredProductLabel("Colgate Super Rakshak • Calcium + Minerals (100g)");
        }}
        onPointerOut={() => setHoveredProductLabel(null)}
      >
        <primitive object={canisterScene} />
      </group>

      {/* Fixed Ceiling Spotlight (stationary in world space, never rotates with product) */}
      <spotLight
        position={[0, 5.0, 0]}
        target={spotTarget}
        angle={0.36}
        penumbra={0.55}
        intensity={4.5}
        distance={12}
        color="#fff8eb"
        castShadow
      />
    </group>
  );
}

useGLTF.preload("/models/colgate-canister.glb");
