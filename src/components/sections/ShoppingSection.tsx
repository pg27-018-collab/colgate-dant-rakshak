"use client";

import React, { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { ContactShadows, Environment, Lightformer, OrbitControls, useGLTF } from "@react-three/drei";
import * as THREE from "three";
import { Check, ExternalLink, Minus, Plus, Ruler, ShoppingBag } from "lucide-react";
import { AUTHORIZED_RETAILERS, PRODUCT_VARIANTS } from "@/data/product";
import { useStore } from "@/context/StoreContext";
import { storeAudio } from "@/lib/audio";
import { createCanisterLabelTexture } from "@/components/three/CanisterTexture";

function InteractiveBottleModel({ weightGrams }: { weightGrams: number }) {
  const groupRef = useRef<THREE.Group>(null);
  const gltf = useGLTF("/models/colgate-canister.glb");
  const weightLabel = `${weightGrams}g`;
  const labelTexture = useMemo(() => createCanisterLabelTexture(weightLabel), [weightLabel]);

  const canisterScene = useMemo(() => {
    const cloned = gltf.scene.clone(true);
    cloned.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        const mesh = child as THREE.Mesh;
        mesh.castShadow = true;
        if (mesh.name === "CanisterBody") {
          mesh.material = new THREE.MeshPhysicalMaterial({
            map: labelTexture,
            roughness: 0.22,
            metalness: 0.04,
            clearcoat: 0.45,
          });
        } else if (mesh.name === "BottomRim") {
          mesh.material = new THREE.MeshStandardMaterial({
            color: "#e2e8f0",
            metalness: 0.9,
            roughness: 0.16,
          });
        } else {
          mesh.material = new THREE.MeshPhysicalMaterial({
            color: "#d9141b",
            roughness: 0.18,
            clearcoat: 0.65,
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

  // Distinct physical bottle proportions for 50g, 100g, and 200g
  const targetScale: [number, number, number] =
    weightGrams === 50
      ? [0.78, 0.76, 0.78]
      : weightGrams === 200
      ? [1.22, 1.28, 1.22]
      : [1.0, 1.0, 1.0];

  useFrame((_, delta) => {
    if (!groupRef.current) return;
    groupRef.current.scale.x = THREE.MathUtils.lerp(
      groupRef.current.scale.x,
      targetScale[0],
      Math.min(1, delta * 7)
    );
    groupRef.current.scale.y = THREE.MathUtils.lerp(
      groupRef.current.scale.y,
      targetScale[1],
      Math.min(1, delta * 7)
    );
    groupRef.current.scale.z = THREE.MathUtils.lerp(
      groupRef.current.scale.z,
      targetScale[2],
      Math.min(1, delta * 7)
    );
    groupRef.current.rotation.y += delta * 0.45;
  });

  return (
    <group ref={groupRef} position={[0, -0.68, 0]}>
      <primitive object={canisterScene} />
    </group>
  );
}

export function ShoppingSection() {
  const { selectedVariant, setSelectedVariant, addToCart } = useStore();
  const [quantity, setQuantity] = useState(1);

  return (
    <section
      id="shop-section"
      className="relative z-10 border-t border-amber-200/15 bg-gradient-to-b from-white via-slate-50 to-white px-6 py-24 md:px-16"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2">
        {/* Live 3D Interactive Bottle Size Showcase (No zoom hack — real 3D model proportions!) */}
        <div>
          <div className="relative aspect-square overflow-hidden rounded-3xl border border-amber-200/40 bg-gradient-to-b from-[#3b0307] via-[#4a0409] to-[#240104] shadow-2xl">
            <Canvas shadows camera={{ position: [0, 0.45, 2.8], fov: 38 }}>
              <ambientLight intensity={0.65} />
              <spotLight position={[0, 4, 2]} intensity={3.5} angle={0.45} penumbra={0.6} castShadow />
              <Environment resolution={128}>
                <Lightformer form="rect" intensity={2} position={[0, 3, 2]} scale={[5, 2, 1]} color="#ffffff" />
              </Environment>
              <Suspense fallback={null}>
                <InteractiveBottleModel weightGrams={selectedVariant.weightGrams} />
                <ContactShadows position={[0, -0.7, 0]} opacity={0.45} scale={4} blur={2} />
              </Suspense>
              <OrbitControls enableZoom={false} enablePan={false} minPolarAngle={Math.PI / 3} maxPolarAngle={Math.PI / 1.85} />
            </Canvas>

            {/* Top-left Pack Label */}
            <span className="pointer-events-none absolute top-5 left-5 rounded-full border border-amber-200/30 bg-black/40 px-3.5 py-1 text-xs font-bold text-amber-100 backdrop-blur-md">
              3D Canister • {selectedVariant.size}
            </span>

            {/* Bottom-left Live Dimensions Readout */}
            <div className="pointer-events-none absolute bottom-5 left-5 flex items-center gap-2 rounded-full border border-white/15 bg-black/45 px-3.5 py-1.5 text-xs font-semibold text-white backdrop-blur-md">
              <Ruler className="h-3.5 w-3.5 text-amber-300" />
              <span>
                <strong className="text-amber-300">{selectedVariant.size}</strong> ({selectedVariant.dimensions})
              </span>
            </div>

            <span className="pointer-events-none absolute right-5 bottom-5 rounded-full bg-emerald-500/20 px-3 py-1 text-[11px] font-bold text-emerald-200 ring-1 ring-emerald-400/30 backdrop-blur-md">
              Drag to rotate
            </span>
          </div>
        </div>

        {/* Product Selection & Actions */}
        <div>
          <div className="inline-flex items-center gap-1.5 rounded-full border border-amber-300/60 bg-amber-50 px-3.5 py-1 text-xs font-extrabold uppercase tracking-widest text-[#990d14]">
            <span>Colgate Flagship Boutique</span>
          </div>

          <h2 className="mt-4 text-3xl font-black tracking-tight text-slate-900 sm:text-4xl">
            Colgate Super Rakshak Toothpowder
          </h2>
          <p className="mt-2 text-sm font-medium text-slate-600">
            Calcium + Minerals • Stronger Healthier Teeth • SKU: {selectedVariant.sku}
          </p>

          {/* Price */}
          <div className="mt-6 flex items-baseline gap-3">
            <span className="text-4xl font-black text-[#3b0307]">
              ₹{selectedVariant.priceInr}
            </span>
            <span className="text-xs font-semibold text-slate-500">
              {selectedVariant.mrpNote}
            </span>
          </div>

          {/* Verified Size Selector */}
          <div className="mt-7">
            <div className="flex items-center justify-between">
              <p className="text-xs font-extrabold uppercase tracking-wider text-slate-700">
                Select Pack Size
              </p>
              <span className="text-[11px] font-semibold text-[#b91018]">
                Bottle size updates live in 3D
              </span>
            </div>
            <div className="mt-3 grid grid-cols-3 gap-3">
              {PRODUCT_VARIANTS.map((variant) => {
                const selected = variant.id === selectedVariant.id;
                return (
                  <button
                    key={variant.id}
                    onClick={() => {
                      storeAudio.playSoftClick();
                      setSelectedVariant(variant);
                    }}
                    className={`relative rounded-2xl border p-4 text-left transition ${
                      selected
                        ? "border-[#b91018] bg-[#3b0307] text-white shadow-lg shadow-red-950/20 ring-2 ring-amber-300/60"
                        : "border-slate-200 bg-white text-slate-900 hover:border-slate-300"
                    }`}
                  >
                    {selected && (
                      <Check className="absolute top-3 right-3 h-4 w-4 text-amber-300" />
                    )}
                    <p className="text-base font-black">{variant.size}</p>
                    <p
                      className={`mt-0.5 text-xs font-bold ${
                        selected ? "text-amber-300" : "text-[#d9141b]"
                      }`}
                    >
                      ₹{variant.priceInr}
                    </p>
                    <p
                      className={`mt-1 text-[10px] font-medium ${
                        selected ? "text-red-100/80" : "text-slate-500"
                      }`}
                    >
                      {variant.badge}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Quantity & Cart Buttons */}
          <div className="mt-7 flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-3 rounded-full border border-slate-200 bg-slate-50 px-4 py-2.5">
              <button
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
                className="text-slate-600 hover:text-slate-900"
              >
                <Minus className="h-4 w-4" />
              </button>
              <span className="min-w-6 text-center text-sm font-extrabold text-slate-900">
                {quantity}
              </span>
              <button
                onClick={() => setQuantity((q) => q + 1)}
                aria-label="Increase quantity"
                className="text-slate-600 hover:text-slate-900"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>

            <button
              onClick={() => addToCart(selectedVariant, quantity)}
              className="flex flex-1 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#d9141b] to-[#990d14] px-7 py-3.5 text-sm font-extrabold text-white shadow-lg shadow-red-900/25 transition hover:from-red-600 hover:to-red-800"
            >
              <ShoppingBag className="h-4 w-4" />
              <span>Add to Cart</span>
            </button>

            <a
              href={AUTHORIZED_RETAILERS[1].url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 rounded-full border border-slate-900 bg-slate-900 px-6 py-3.5 text-sm font-extrabold text-white transition hover:bg-slate-800"
            >
              <span>Buy Now</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>

          <p className="mt-4 text-xs text-slate-500">
            Note: Checkout is disabled in this brand demonstration. &ldquo;Buy Now&rdquo; links
            directly to verified Indian retail partners.
          </p>
        </div>
      </div>
    </section>
  );
}
