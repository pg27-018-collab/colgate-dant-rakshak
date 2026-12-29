"use client";

import React, { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Text, useGLTF } from "@react-three/drei";
import * as THREE from "three";
import { createCanisterLabelTexture } from "./CanisterTexture";
import { useStore } from "@/context/StoreContext";

function ShelfCanister({
  position,
  scale = 0.38,
  rotationY = 0,
  label,
  canisterScene,
}: {
  position: [number, number, number];
  scale?: number;
  rotationY?: number;
  label: string;
  canisterScene: THREE.Group;
}) {
  const { setHoveredProductLabel } = useStore();
  const ref = useRef<THREE.Group>(null);
  const [hovered, setHovered] = React.useState(false);

  const instance = useMemo(() => canisterScene.clone(true), [canisterScene]);

  useFrame((_, delta) => {
    if (!ref.current) return;
    const targetY = hovered ? position[1] + 0.08 : position[1];
    ref.current.position.y = THREE.MathUtils.lerp(
      ref.current.position.y,
      targetY,
      Math.min(1, delta * 8)
    );
    if (hovered) {
      ref.current.rotation.y += delta * 1.4;
    }
  });

  return (
    <group
      ref={ref}
      position={position}
      scale={scale}
      rotation={[0, rotationY, 0]}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHovered(true);
        setHoveredProductLabel(label);
      }}
      onPointerOut={() => {
        setHovered(false);
        setHoveredProductLabel(null);
      }}
    >
      <primitive object={instance} />
    </group>
  );
}

export function RetailStoreInterior() {
  const { setHoveredProductLabel } = useStore();
  const gltf = useGLTF("/models/colgate-canister.glb");
  const labelTexture = useMemo(() => createCanisterLabelTexture(), []);

  const baseCanister = useMemo(() => {
    const cloned = gltf.scene.clone(true);
    cloned.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        const mesh = child as THREE.Mesh;
        if (mesh.name === "CanisterBody") {
          mesh.material = new THREE.MeshStandardMaterial({
            map: labelTexture,
            roughness: 0.28,
          });
        } else if (mesh.name === "BottomRim") {
          mesh.material = new THREE.MeshStandardMaterial({
            color: "#d4d8dd",
            metalness: 0.85,
            roughness: 0.2,
          });
        } else {
          mesh.material = new THREE.MeshStandardMaterial({
            color: "#d9141b",
            roughness: 0.24,
          });
        }
      }
    });
    return cloned;
  }, [gltf.scene, labelTexture]);

  return (
    <group>
      {/* Full-Width Seamless Two-Tone Store Back Wall (z = -9.5) */}
      {/* Lower Half — Warm Luxury Beige */}
      <mesh position={[0, 1.45, -9.5]} receiveShadow>
        <boxGeometry args={[14.4, 2.9, 0.25]} />
        <meshStandardMaterial color="#efe7dc" roughness={0.32} />
      </mesh>
      {/* Upper Half — Full-Width Colgate Red */}
      <mesh position={[0, 4.0, -9.5]} receiveShadow>
        <boxGeometry args={[14.4, 2.3, 0.25]} />
        <meshStandardMaterial color="#d9141b" roughness={0.22} />
      </mesh>
      {/* Full-Width Champagne Gold Architectural Divider */}
      <mesh position={[0, 2.9, -9.36]}>
        <boxGeometry args={[14.4, 0.06, 0.06]} />
        <meshStandardMaterial color="#d4af37" metalness={0.92} roughness={0.18} />
      </mesh>
      {/* Top Ceiling Crown Gold Trim */}
      <mesh position={[0, 5.08, -9.36]}>
        <boxGeometry args={[14.4, 0.06, 0.08]} />
        <meshStandardMaterial color="#d4af37" metalness={0.92} roughness={0.18} />
      </mesh>
      <Text
        position={[0, 4.18, -9.32]}
        fontSize={0.56}
        color="#ffffff"
        anchorX="center"
        anchorY="middle"
        fontWeight={800}
        letterSpacing={0.03}
      >
        Colgate DANT RAKSHAK
      </Text>
      <Text
        position={[0, 3.56, -9.32]}
        fontSize={0.2}
        color="#fef08a"
        anchorX="center"
        anchorY="middle"
        letterSpacing={0.16}
      >
        CALCIUM + MINERALS • STRONGER HEALTHIER TEETH
      </Text>

      {/* Left & Right Store Walls — Warm Luxury Beige */}
      <mesh position={[-7.1, 2.6, -3.5]} receiveShadow>
        <boxGeometry args={[0.25, 5.2, 12.2]} />
        <meshStandardMaterial color="#efe7dc" roughness={0.32} />
      </mesh>
      <mesh position={[7.1, 2.6, -3.5]} receiveShadow>
        <boxGeometry args={[0.25, 5.2, 12.2]} />
        <meshStandardMaterial color="#efe7dc" roughness={0.32} />
      </mesh>

      {/* Store Ceiling — Warm Ivory Beige */}
      <mesh position={[0, 5.2, -3.5]}>
        <boxGeometry args={[14.4, 0.25, 12.2]} />
        <meshStandardMaterial color="#f5efe6" roughness={0.4} />
      </mesh>
      {[-6.5, -3.5, -0.5].map((lz, i) => (
        <mesh key={i} position={[0, 5.05, lz]}>
          <boxGeometry args={[8.5, 0.04, 0.22]} />
          <meshStandardMaterial
            color="#fff7ed"
            emissive="#fde68a"
            emissiveIntensity={1.0}
          />
        </mesh>
      ))}

      {/* Luxury Double-Halo Recessed Architectural Ceiling Light above Hero Product */}
      <group position={[0, 5.06, -4.6]}>
        {/* Outer Champagne-Gold Architectural Bezel */}
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <ringGeometry args={[1.05, 1.18, 64]} />
          <meshStandardMaterial color="#d4af37" metalness={0.92} roughness={0.18} />
        </mesh>
        {/* Warm Recessed Cove Halo */}
        <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, -0.004, 0]}>
          <ringGeometry args={[0.72, 1.05, 64]} />
          <meshStandardMaterial
            color="#fffbeb"
            emissive="#fde68a"
            emissiveIntensity={1.6}
          />
        </mesh>
        {/* Inner Gold Trim Ring */}
        <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, -0.006, 0]}>
          <ringGeometry args={[0.58, 0.72, 64]} />
          <meshStandardMaterial color="#d4af37" metalness={0.92} roughness={0.18} />
        </mesh>
        {/* Center Warm Alabaster Spotlight Lens */}
        <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, -0.008, 0]}>
          <circleGeometry args={[0.58, 64]} />
          <meshStandardMaterial
            color="#fffef7"
            emissive="#fef3c7"
            emissiveIntensity={2.4}
          />
        </mesh>
      </group>

      {/* Promotional LED Display Screens (Left & Right Walls) */}
      {[
        { pos: [-6.92, 2.75, -6.5] as [number, number, number], rotY: Math.PI / 2, title: "UP TO 2× STRONGER TEETH", sub: "Calcium + Minerals Formula" },
        { pos: [6.92, 2.75, -6.5] as [number, number, number], rotY: -Math.PI / 2, title: "100% VEGETARIAN", sub: "50g • 100g • 200g Packs" },
      ].map((screen, idx) => (
        <group key={idx} position={screen.pos} rotation={[0, screen.rotY, 0]}>
          <mesh>
            <boxGeometry args={[3.2, 1.8, 0.08]} />
            <meshStandardMaterial color="#0f172a" roughness={0.2} metalness={0.8} />
          </mesh>
          <mesh position={[0, 0, 0.05]}>
            <planeGeometry args={[3.0, 1.6]} />
            <meshStandardMaterial
              color="#0284c7"
              emissive="#0369a1"
              emissiveIntensity={0.65}
              roughness={0.15}
            />
          </mesh>
          <Text
            position={[0, 0.2, 0.07]}
            fontSize={0.2}
            color="#ffffff"
            anchorX="center"
            anchorY="middle"
            fontWeight={800}
          >
            {screen.title}
          </Text>
          <Text
            position={[0, -0.22, 0.07]}
            fontSize={0.13}
            color="#bae6fd"
            anchorX="center"
            anchorY="middle"
          >
            {screen.sub}
          </Text>
        </group>
      ))}

      {/* Left Illuminated Product Shelves */}
      <group position={[-6.4, 0, -2.5]}>
        {/* Shelf backing */}
        <mesh position={[-0.35, 2.1, 0]} receiveShadow>
          <boxGeometry args={[0.12, 4.0, 4.8]} />
          <meshStandardMaterial color="#d9141b" roughness={0.28} />
        </mesh>
        {[0.85, 1.65, 2.45].map((sy, rowIdx) => (
          <group key={rowIdx}>
            <mesh position={[0, sy, 0]} castShadow receiveShadow>
              <boxGeometry args={[0.75, 0.07, 4.6]} />
              <meshStandardMaterial color="#ffffff" roughness={0.18} />
            </mesh>
            {/* Under-shelf LED strip */}
            <mesh position={[0.25, sy - 0.04, 0]}>
              <boxGeometry args={[0.04, 0.02, 4.4]} />
              <meshStandardMaterial
                color="#e0f2fe"
                emissive="#7dd3fc"
                emissiveIntensity={1.4}
              />
            </mesh>
            {[-1.5, -0.5, 0.5, 1.5].map((sz, colIdx) => (
              <ShelfCanister
                key={colIdx}
                position={[0.05, sy + 0.04, sz]}
                scale={rowIdx === 0 ? 0.44 : rowIdx === 1 ? 0.36 : 0.3}
                rotationY={Math.PI / 2}
                label={
                  rowIdx === 0
                    ? "Super Rakshak 200g • ₹140"
                    : rowIdx === 1
                    ? "Super Rakshak 100g • ₹72"
                    : "Super Rakshak 50g • ₹45"
                }
                canisterScene={baseCanister}
              />
            ))}
          </group>
        ))}
      </group>

      {/* Right Illuminated Product Shelves */}
      <group position={[6.4, 0, -2.5]}>
        <mesh position={[0.35, 2.1, 0]} receiveShadow>
          <boxGeometry args={[0.12, 4.0, 4.8]} />
          <meshStandardMaterial color="#d9141b" roughness={0.28} />
        </mesh>
        {[0.85, 1.65, 2.45].map((sy, rowIdx) => (
          <group key={rowIdx}>
            <mesh position={[0, sy, 0]} castShadow receiveShadow>
              <boxGeometry args={[0.75, 0.07, 4.6]} />
              <meshStandardMaterial color="#ffffff" roughness={0.18} />
            </mesh>
            <mesh position={[-0.25, sy - 0.04, 0]}>
              <boxGeometry args={[0.04, 0.02, 4.4]} />
              <meshStandardMaterial
                color="#e0f2fe"
                emissive="#7dd3fc"
                emissiveIntensity={1.4}
              />
            </mesh>
            {[-1.5, -0.5, 0.5, 1.5].map((sz, colIdx) => (
              <ShelfCanister
                key={colIdx}
                position={[-0.05, sy + 0.04, sz]}
                scale={rowIdx === 0 ? 0.44 : rowIdx === 1 ? 0.36 : 0.3}
                rotationY={-Math.PI / 2}
                label={
                  rowIdx === 0
                    ? "Super Rakshak 200g • ₹140"
                    : rowIdx === 1
                    ? "Super Rakshak 100g • ₹72"
                    : "Super Rakshak 50g • ₹45"
                }
                canisterScene={baseCanister}
              />
            ))}
          </group>
        ))}
      </group>

      {/* Modern Checkout Counter (Right-Center at x=3.1, z=-1.7) */}
      <group
        position={[3.1, 0, -1.7]}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHoveredProductLabel("Checkout Counter • Talk to our Smile Specialist");
        }}
        onPointerOut={() => setHoveredProductLabel(null)}
      >
        {/* Counter body */}
        <mesh position={[0, 0.52, 0]} castShadow receiveShadow>
          <boxGeometry args={[2.9, 1.04, 0.85]} />
          <meshStandardMaterial color="#ffffff" roughness={0.18} />
        </mesh>
        {/* Colgate Red Front Fascia Panel */}
        <mesh position={[0, 0.48, 0.44]}>
          <boxGeometry args={[2.6, 0.72, 0.04]} />
          <meshStandardMaterial color="#d9141b" roughness={0.25} />
        </mesh>
        <Text
          position={[0, 0.5, 0.47]}
          fontSize={0.18}
          color="#ffffff"
          anchorX="center"
          anchorY="middle"
          fontWeight={800}
        >
          Colgate CHECKOUT
        </Text>
        {/* Marble Countertop */}
        <mesh position={[0, 1.07, 0]} castShadow receiveShadow>
          <boxGeometry args={[3.05, 0.07, 0.96]} />
          <meshPhysicalMaterial color="#f8fafc" roughness={0.1} clearcoat={0.7} />
        </mesh>
        {/* Sleek POS Terminal */}
        <group position={[-0.75, 1.11, 0.05]} rotation={[0, -0.25, 0]}>
          <mesh position={[0, 0.1, 0]}>
            <boxGeometry args={[0.08, 0.2, 0.08]} />
            <meshStandardMaterial color="#1e293b" metalness={0.6} roughness={0.3} />
          </mesh>
          <mesh position={[0, 0.26, 0.04]} rotation={[-0.35, 0, 0]}>
            <boxGeometry args={[0.36, 0.24, 0.03]} />
            <meshStandardMaterial color="#0f172a" roughness={0.2} />
          </mesh>
          <mesh position={[0, 0.26, 0.058]} rotation={[-0.35, 0, 0]}>
            <planeGeometry args={[0.32, 0.2]} />
            <meshStandardMaterial
              color="#38bdf8"
              emissive="#0284c7"
              emissiveIntensity={0.6}
            />
          </mesh>
        </group>
      </group>

      {/* Luxury Corner Indoor Plants */}
      <IndoorPlant position={[-5.9, 0, -8.3]} scale={1.1} />
      <IndoorPlant position={[5.9, 0, -8.3]} scale={1.1} rotationY={0.9} />
      <IndoorPlant position={[-5.8, 0, 1.35]} scale={0.95} rotationY={0.4} />
      <IndoorPlant position={[5.8, 0, 1.35]} scale={0.95} rotationY={1.4} />
    </group>
  );
}

function IndoorPlant({
  position,
  scale = 1,
  rotationY = 0,
}: {
  position: [number, number, number];
  scale?: number;
  rotationY?: number;
}) {
  const leafAngles = [0, 0.9, 1.85, 2.75, 3.65, 4.6, 5.45];

  return (
    <group position={position} scale={scale} rotation={[0, rotationY, 0]}>
      {/* Matte Ceramic Planter Pot */}
      <mesh position={[0, 0.34, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.34, 0.25, 0.68, 32]} />
        <meshStandardMaterial color="#faf8f4" roughness={0.25} />
      </mesh>
      {/* Champagne Gold Rim */}
      <mesh position={[0, 0.67, 0]}>
        <cylinderGeometry args={[0.35, 0.35, 0.035, 32]} />
        <meshStandardMaterial color="#d4af37" metalness={0.9} roughness={0.2} />
      </mesh>
      {/* Dark Potting Soil */}
      <mesh position={[0, 0.65, 0]}>
        <cylinderGeometry args={[0.31, 0.31, 0.02, 24]} />
        <meshStandardMaterial color="#292018" roughness={0.95} />
      </mesh>

      {/* Main Botanical Stems */}
      <mesh position={[0, 1.05, 0]} castShadow>
        <cylinderGeometry args={[0.024, 0.036, 0.92, 12]} />
        <meshStandardMaterial color="#3f6212" roughness={0.75} />
      </mesh>
      <mesh position={[0.06, 0.95, 0.04]} rotation={[0.15, 0, -0.18]} castShadow>
        <cylinderGeometry args={[0.018, 0.028, 0.72, 10]} />
        <meshStandardMaterial color="#3f6212" roughness={0.75} />
      </mesh>
      <mesh position={[-0.05, 0.92, -0.04]} rotation={[-0.14, 0, 0.16]} castShadow>
        <cylinderGeometry args={[0.018, 0.026, 0.68, 10]} />
        <meshStandardMaterial color="#3f6212" roughness={0.75} />
      </mesh>

      {/* Layered Tropical Indoor Leaves */}
      {leafAngles.map((angle, i) => {
        const height = 1.02 + (i % 3) * 0.22;
        const tilt = 0.55 + (i % 2) * 0.22;
        const leafScale = 0.85 + (i % 3) * 0.14;
        const leafColor = i % 2 === 0 ? "#15803d" : "#166534";

        return (
          <group
            key={i}
            position={[0, height, 0]}
            rotation={[0, angle, 0]}
          >
            <mesh
              position={[0.22, 0.08, 0]}
              rotation={[0, 0, -tilt]}
              scale={[1.45 * leafScale, 0.12, 0.75 * leafScale]}
              castShadow
            >
              <sphereGeometry args={[0.22, 16, 12]} />
              <meshStandardMaterial
                color={leafColor}
                roughness={0.38}
                metalness={0.04}
              />
            </mesh>
          </group>
        );
      })}
    </group>
  );
}
