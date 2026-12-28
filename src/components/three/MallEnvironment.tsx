"use client";

import React, { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { MeshReflectorMaterial, Text } from "@react-three/drei";
import * as THREE from "three";
import { useStore } from "@/context/StoreContext";

export function MallEnvironment() {
  const { doorsOpen, scrollProgress, reducedMotion } = useStore();
  const leftDoorRef = useRef<THREE.Group>(null);
  const rightDoorRef = useRef<THREE.Group>(null);

  // Doors open automatically when CTA is clicked OR as visitor approaches z=2.5
  const shouldOpen = doorsOpen || scrollProgress > 0.06;

  useFrame((_, delta) => {
    const targetOffset = shouldOpen ? 1.55 : 0;
    const speed = reducedMotion ? 12 : 4.2;

    if (leftDoorRef.current) {
      leftDoorRef.current.position.x = THREE.MathUtils.lerp(
        leftDoorRef.current.position.x,
        -0.95 - targetOffset,
        Math.min(1, delta * speed)
      );
    }
    if (rightDoorRef.current) {
      rightDoorRef.current.position.x = THREE.MathUtils.lerp(
        rightDoorRef.current.position.x,
        0.95 + targetOffset,
        Math.min(1, delta * speed)
      );
    }
  });

  return (
    <group>
      {/* Polished Reflective Luxury Mall & Store Floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 4]} receiveShadow>
        <planeGeometry args={[48, 56]} />
        <MeshReflectorMaterial
          blur={[320, 100]}
          resolution={512}
          mixBlur={0.85}
          mixStrength={32}
          roughness={0.18}
          depthScale={1.0}
          minDepthThreshold={0.4}
          maxDepthThreshold={1.4}
          color="#240104"
          metalness={0.28}
          mirror={0.55}
        />
      </mesh>

      {/* Subtle Red Carpet Runner leading into the store */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.005, 5.2]} receiveShadow>
        <planeGeometry args={[2.8, 10.5]} />
        <meshStandardMaterial color="#59060b" roughness={0.85} metalness={0.02} />
      </mesh>

      {/* Mall Atrium Columns (Left & Right) */}
      {[
        [-6.5, 8],
        [6.5, 8],
        [-6.5, 16],
        [6.5, 16],
        [-11, 12],
        [11, 12],
      ].map(([cx, cz], i) => (
        <group key={i} position={[cx, 0, cz]}>
          {/* Column base */}
          <mesh position={[0, 0.35, 0]} castShadow receiveShadow>
            <boxGeometry args={[1.25, 0.7, 1.25]} />
            <meshStandardMaterial color="#3b0307" roughness={0.28} />
          </mesh>
          {/* Main shaft */}
          <mesh position={[0, 4.5, 0]} castShadow receiveShadow>
            <cylinderGeometry args={[0.48, 0.52, 8.4, 32]} />
            <meshStandardMaterial color="#3b0307" roughness={0.26} />
          </mesh>
          {/* Warm champagne/brass accent ring */}
          <mesh position={[0, 4.2, 0]}>
            <cylinderGeometry args={[0.51, 0.51, 0.14, 32]} />
            <meshStandardMaterial color="#d4af37" roughness={0.22} metalness={0.88} />
          </mesh>
          {/* Vertical architectural light strip */}
          <mesh position={[cx < 0 ? 0.49 : -0.49, 4.5, 0]}>
            <boxGeometry args={[0.04, 6.4, 0.08]} />
            <meshStandardMaterial
              color="#fff7ed"
              emissive="#fde68a"
              emissiveIntensity={0.85}
            />
          </mesh>
        </group>
      ))}

      {/* Mall Atrium Skylight Ribs Overhead with Luxury Recessed Gold Downlights */}
      {[4, 8, 12, 16, 20].map((rz, idx) => (
        <group key={idx} position={[0, 8.8, rz]}>
          <mesh>
            <boxGeometry args={[26, 0.32, 0.45]} />
            <meshStandardMaterial color="#3b0307" roughness={0.35} metalness={0.25} />
          </mesh>
          {[-4, 0, 4].map((lx, lIdx) => (
            <mesh key={lIdx} position={[lx, -0.17, 0]} rotation={[Math.PI / 2, 0, 0]}>
              <circleGeometry args={[0.18, 24]} />
              <meshStandardMaterial
                color="#fffbeb"
                emissive="#fde68a"
                emissiveIntensity={1.4}
              />
            </mesh>
          ))}
        </group>
      ))}

      {/* Storefront Facade at z = 2.5 */}
      <group position={[0, 0, 2.5]}>
        {/* Left & Right Glass Side Walls */}
        <mesh position={[-4.5, 2.4, 0]}>
          <boxGeometry args={[5.0, 4.8, 0.1]} />
          <meshPhysicalMaterial
            color="#e0f2fe"
            transparent
            opacity={0.22}
            roughness={0.05}
            metalness={0.1}
            reflectivity={0.9}
          />
        </mesh>
        <mesh position={[4.5, 2.4, 0]}>
          <boxGeometry args={[5.0, 4.8, 0.1]} />
          <meshPhysicalMaterial
            color="#e0f2fe"
            transparent
            opacity={0.22}
            roughness={0.05}
            metalness={0.1}
            reflectivity={0.9}
          />
        </mesh>

        {/* Brushed Aluminum Storefront Portal Pillars */}
        {[-2.0, 2.0, -7.0, 7.0].map((px, i) => (
          <mesh key={i} position={[px, 2.4, 0]} castShadow>
            <boxGeometry args={[0.18, 4.8, 0.28]} />
            <meshStandardMaterial color="#cbd5e1" roughness={0.25} metalness={0.85} />
          </mesh>
        ))}

        {/* Automatic Sliding Glass Doors (Center 3.8m portal) */}
        <group ref={leftDoorRef} position={[-0.95, 1.85, 0]}>
          <mesh>
            <boxGeometry args={[1.88, 3.7, 0.06]} />
            <meshPhysicalMaterial
              color="#bae6fd"
              transparent
              opacity={0.28}
              roughness={0.05}
              metalness={0.1}
            />
          </mesh>
          {/* Door frame & handle */}
          <mesh position={[0.88, 0, 0]}>
            <boxGeometry args={[0.06, 3.7, 0.1]} />
            <meshStandardMaterial color="#94a3b8" metalness={0.85} roughness={0.2} />
          </mesh>
          <mesh position={[0.76, -0.1, 0.06]}>
            <cylinderGeometry args={[0.02, 0.02, 0.65, 16]} />
            <meshStandardMaterial color="#e2e8f0" metalness={0.9} roughness={0.15} />
          </mesh>
        </group>

        <group ref={rightDoorRef} position={[0.95, 1.85, 0]}>
          <mesh>
            <boxGeometry args={[1.88, 3.7, 0.06]} />
            <meshPhysicalMaterial
              color="#bae6fd"
              transparent
              opacity={0.28}
              roughness={0.05}
              metalness={0.1}
            />
          </mesh>
          <mesh position={[-0.88, 0, 0]}>
            <boxGeometry args={[0.06, 3.7, 0.1]} />
            <meshStandardMaterial color="#94a3b8" metalness={0.85} roughness={0.2} />
          </mesh>
          <mesh position={[-0.76, -0.1, 0.06]}>
            <cylinderGeometry args={[0.02, 0.02, 0.65, 16]} />
            <meshStandardMaterial color="#e2e8f0" metalness={0.9} roughness={0.15} />
          </mesh>
        </group>

        {/* Illuminated Colgate Red Fascia Header */}
        <mesh position={[0, 4.45, 0.08]} castShadow>
          <boxGeometry args={[14.4, 1.35, 0.35]} />
          <meshStandardMaterial
            color="#d9141b"
            roughness={0.2}
            metalness={0.1}
            emissive="#991b1b"
            emissiveIntensity={0.25}
          />
        </mesh>

        {/* Prominent 3D Storefront Signage */}
        <Text
          position={[0, 4.62, 0.28]}
          fontSize={0.58}
          color="#ffffff"
          anchorX="center"
          anchorY="middle"
          fontWeight={800}
          letterSpacing={0.04}
        >
          Colgate
        </Text>
        <Text
          position={[0, 4.08, 0.28]}
          fontSize={0.25}
          color="#fef08a"
          anchorX="center"
          anchorY="middle"
          fontWeight={700}
          letterSpacing={0.18}
        >
          DANT RAKSHAK • FLAGSHIP STORE
        </Text>

        {/* Subtle glowing white trim under fascia */}
        <mesh position={[0, 3.76, 0.12]}>
          <boxGeometry args={[14.4, 0.06, 0.3]} />
          <meshStandardMaterial
            color="#ffffff"
            emissive="#ffffff"
            emissiveIntensity={1.2}
          />
        </mesh>
      </group>
    </group>
  );
}
