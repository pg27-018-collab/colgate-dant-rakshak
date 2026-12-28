"use client";

import React, { useState } from "react";
import { Check, ExternalLink, Minus, Plus, ShoppingBag, Sparkles } from "lucide-react";
import { AUTHORIZED_RETAILERS, PRODUCT_VARIANTS } from "@/data/product";
import { useStore } from "@/context/StoreContext";
import { storeAudio } from "@/lib/audio";

const GALLERY_IMAGES = [
  {
    src: "/images/colgate-super-rakshak.png",
    alt: "Colgate Super Rakshak Toothpowder 100g Front View",
    caption: "Authentic 100g Canister",
  },
  {
    src: "/images/colgate-super-rakshak.png",
    alt: "Colgate Super Rakshak Calcium + Minerals Badge",
    caption: "Calcium + Minerals Formula",
  },
];

export function ShoppingSection() {
  const { selectedVariant, setSelectedVariant, addToCart } = useStore();
  const [quantity, setQuantity] = useState(1);
  const [activeImg, setActiveImg] = useState(0);

  return (
    <section
      id="shop-section"
      className="relative z-10 border-t border-slate-100 bg-white px-6 py-24 md:px-16"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2">
        {/* Authentic Product Gallery */}
        <div>
          <div className="relative flex aspect-square items-center justify-center overflow-hidden rounded-3xl border border-slate-200 bg-gradient-to-br from-slate-50 via-white to-red-50/40 p-10 shadow-inner">
            <img
              src={GALLERY_IMAGES[activeImg].src}
              alt={GALLERY_IMAGES[activeImg].alt}
              className={`max-h-full w-auto object-contain drop-shadow-2xl transition-transform duration-500 ${
                activeImg === 1 ? "scale-125" : "scale-100"
              }`}
            />
            <span className="absolute top-5 left-5 rounded-full bg-white/90 px-3.5 py-1 text-xs font-bold text-slate-800 shadow-sm backdrop-blur">
              {GALLERY_IMAGES[activeImg].caption}
            </span>
            <span className="absolute right-5 bottom-5 rounded-full bg-emerald-50 px-3 py-1 text-[11px] font-bold text-emerald-700">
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
                    ? "border-[#d9141b] bg-red-50/50"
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
          <div className="inline-flex items-center gap-1.5 rounded-full bg-sky-50 px-3.5 py-1 text-xs font-extrabold uppercase tracking-widest text-sky-700">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Interactive Storefront Demo</span>
          </div>

          <h2 className="mt-4 text-3xl font-black tracking-tight text-slate-900 sm:text-4xl">
            Colgate Super Rakshak Toothpowder
          </h2>
          <p className="mt-2 text-sm font-medium text-slate-600">
            Calcium + Minerals • Stronger Healthier Teeth • SKU: {selectedVariant.sku}
          </p>

          {/* Price */}
          <div className="mt-6 flex items-baseline gap-3">
            <span className="text-4xl font-black text-slate-900">
              ₹{selectedVariant.priceInr}
            </span>
            <span className="text-xs font-semibold text-slate-500">
              {selectedVariant.mrpNote}
            </span>
          </div>

          {/* Verified Size Selector */}
          <div className="mt-7">
            <p className="text-xs font-extrabold uppercase tracking-wider text-slate-700">
              Select Verified Pack Size
            </p>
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
                        ? "border-[#d9141b] bg-red-50/50 ring-2 ring-red-500/20"
                        : "border-slate-200 bg-white hover:border-slate-300"
                    }`}
                  >
                    {selected && (
                      <Check className="absolute top-3 right-3 h-4 w-4 text-[#d9141b]" />
                    )}
                    <p className="text-base font-black text-slate-900">{variant.size}</p>
                    <p className="mt-0.5 text-xs font-bold text-[#d9141b]">
                      ₹{variant.priceInr}
                    </p>
                    <p className="mt-1 text-[10px] font-medium text-slate-500">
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
              className="flex flex-1 items-center justify-center gap-2 rounded-full bg-[#d9141b] px-7 py-3.5 text-sm font-extrabold text-white shadow-lg shadow-red-600/25 transition hover:bg-red-700"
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
