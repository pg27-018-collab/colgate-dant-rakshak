"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Check, ExternalLink, Minus, Plus, Ruler, ShoppingBag } from "lucide-react";
import { AUTHORIZED_RETAILERS, PRODUCT_VARIANTS } from "@/data/product";
import { useStore } from "@/context/StoreContext";
import { storeAudio } from "@/lib/audio";

const GALLERY_IMAGES = [
  {
    src: "/images/colgate-super-rakshak.png",
    alt: "Colgate Super Rakshak Toothpowder Front View",
    caption: "Authentic Canister",
  },
  {
    src: "/images/colgate-super-rakshak.png",
    alt: "Colgate Super Rakshak Calcium + Minerals Badge",
    caption: "Calcium + Minerals",
  },
];

export function ShoppingSection() {
  const { selectedVariant, setSelectedVariant, addToCart, reducedMotion } = useStore();
  const [quantity, setQuantity] = useState(1);
  const [activeImg, setActiveImg] = useState(0);

  // Physical bottle/canister scale proportional to selected pack weight
  const sizeScale =
    selectedVariant.weightGrams === 50
      ? 0.72
      : selectedVariant.weightGrams === 200
      ? 1.16
      : 0.94;

  const zoomMultiplier = activeImg === 1 ? 1.15 : 1.0;

  return (
    <section
      id="shop-section"
      className="relative z-10 border-t border-amber-200/15 bg-gradient-to-b from-white via-slate-50 to-white px-6 py-24 md:px-16"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2">
        {/* Luxury Interactive Size Stage */}
        <div>
          <div className="relative flex aspect-square flex-col items-center justify-center overflow-hidden rounded-3xl border border-amber-200/40 bg-gradient-to-b from-[#3b0307] via-[#4a0409] to-[#240104] p-10 shadow-2xl">
            {/* Soft luxury ceiling spotlight glow inside preview */}
            <div className="pointer-events-none absolute top-0 left-1/2 h-44 w-44 -translate-x-1/2 rounded-full bg-amber-200/20 blur-3xl" />

            <motion.div
              animate={{ scale: sizeScale * zoomMultiplier }}
              transition={
                reducedMotion
                  ? { duration: 0.05 }
                  : { type: "spring", stiffness: 220, damping: 20 }
              }
              className="relative z-10 flex items-center justify-center"
            >
              <img
                src={GALLERY_IMAGES[activeImg].src}
                alt={GALLERY_IMAGES[activeImg].alt}
                className="h-64 w-auto object-contain drop-shadow-[0_24px_35px_rgba(0,0,0,0.65)]"
              />
            </motion.div>

            {/* Luxury Pedestal Reflection Line */}
            <div className="mt-4 h-1 w-44 rounded-full bg-gradient-to-r from-transparent via-amber-300/60 to-transparent" />

            {/* Top-left Gallery Caption */}
            <span className="absolute top-5 left-5 rounded-full border border-amber-200/30 bg-black/35 px-3.5 py-1 text-xs font-bold text-amber-100 backdrop-blur-md">
              {GALLERY_IMAGES[activeImg].caption} • {selectedVariant.size}
            </span>

            {/* Bottom-left Live Bottle Size & Dimensions Readout */}
            <div className="absolute bottom-5 left-5 flex items-center gap-2 rounded-full border border-white/15 bg-black/40 px-3.5 py-1.5 text-xs font-semibold text-white backdrop-blur-md">
              <Ruler className="h-3.5 w-3.5 text-amber-300" />
              <span>
                Pack Size: <strong className="text-amber-300">{selectedVariant.size}</strong> (
                {selectedVariant.dimensions})
              </span>
            </div>

            <span className="absolute right-5 bottom-5 rounded-full bg-emerald-500/20 px-3 py-1 text-[11px] font-bold text-emerald-200 ring-1 ring-emerald-400/30 backdrop-blur-md">
              100% Vegetarian
            </span>
          </div>

          <div className="mt-4 flex gap-3">
            {GALLERY_IMAGES.map((img, i) => (
              <button
                key={img.caption}
                onClick={() => setActiveImg(i)}
                className={`flex items-center gap-3 rounded-2xl border px-4 py-2.5 text-left transition ${
                  activeImg === i
                    ? "border-[#b91018] bg-red-50/70"
                    : "border-slate-200 bg-white hover:border-slate-300"
                }`}
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  className="h-10 w-10 rounded-lg object-contain"
                />
                <span className="text-xs font-bold text-slate-800">{img.caption}</span>
              </button>
            ))}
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

          {/* Verified Size Selector (dynamically resizes the canister!) */}
          <div className="mt-7">
            <div className="flex items-center justify-between">
              <p className="text-xs font-extrabold uppercase tracking-wider text-slate-700">
                Select Pack Size (Live Bottle Preview)
              </p>
              <span className="text-[11px] font-semibold text-[#b91018]">
                Click a size to compare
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
