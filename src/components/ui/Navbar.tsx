"use client";

import React from "react";
import { ShoppingBag, Volume2, VolumeX, Sparkles, Eye } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { storeAudio } from "@/lib/audio";

export function Navbar() {
  const {
    cartCount,
    setIsCartOpen,
    isMuted,
    toggleMute,
    reducedMotion,
    toggleReducedMotion,
    scrollToTarget,
  } = useStore();

  return (
    <header className="fixed top-4 left-1/2 z-40 w-[94%] max-w-6xl -translate-x-1/2">
      <nav className="flex items-center justify-between rounded-full border border-white/50 bg-white/80 px-4 py-2.5 shadow-lg shadow-slate-900/5 backdrop-blur-xl md:px-6">
        {/* Brand */}
        <button
          onClick={() => {
            storeAudio.playSoftClick();
            scrollToTarget("#hero");
          }}
          className="flex items-center gap-2.5 text-left"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#d9141b] text-xs font-black italic text-white shadow-sm">
            C
          </span>
          <div className="leading-tight">
            <span className="block text-sm font-extrabold tracking-tight text-slate-900">
              Colgate{" "}
              <span className="text-[#d9141b]">Dant Rakshak</span>
            </span>
            <span className="hidden text-[10px] font-semibold uppercase tracking-widest text-slate-500 sm:block">
              3D Flagship Store
            </span>
          </div>
        </button>

        {/* Quick Nav Links */}
        <div className="hidden items-center gap-6 text-xs font-semibold text-slate-700 md:flex">
          <button
            onClick={() => scrollToTarget("#showcase")}
            className="transition hover:text-[#d9141b]"
          >
            Hero Product
          </button>
          <button
            onClick={() => scrollToTarget("#product-info")}
            className="transition hover:text-[#d9141b]"
          >
            Benefits &amp; FAQ
          </button>
          <button
            onClick={() => scrollToTarget("#shop-section")}
            className="transition hover:text-[#d9141b]"
          >
            Shop Variants
          </button>
        </div>

        {/* Controls */}
        <div className="flex items-center gap-2">
          <button
            onClick={toggleReducedMotion}
            title={reducedMotion ? "Reduced Motion: ON" : "Reduced Motion: OFF"}
            aria-label="Toggle reduced motion"
            className={`flex h-9 items-center gap-1.5 rounded-full border px-3 text-xs font-semibold transition ${
              reducedMotion
                ? "border-sky-500 bg-sky-50 text-sky-700"
                : "border-slate-200 bg-white/70 text-slate-600 hover:bg-slate-100"
            }`}
          >
            {reducedMotion ? <Eye className="h-3.5 w-3.5" /> : <Sparkles className="h-3.5 w-3.5" />}
            <span className="hidden sm:inline">{reducedMotion ? "Calm" : "Motion"}</span>
          </button>

          <button
            onClick={toggleMute}
            title={isMuted ? "Unmute Store Audio" : "Mute Store Audio"}
            aria-label="Toggle audio"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white/70 text-slate-700 transition hover:bg-slate-100"
          >
            {isMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4 text-[#d9141b]" />}
          </button>

          <button
            onClick={() => {
              storeAudio.playSoftClick();
              setIsCartOpen(true);
            }}
            aria-label="Open shopping cart"
            className="relative flex h-9 items-center gap-2 rounded-full bg-[#d9141b] px-4 text-xs font-bold text-white shadow-md shadow-red-600/20 transition hover:bg-red-700"
          >
            <ShoppingBag className="h-4 w-4" />
            <span className="hidden sm:inline">Cart</span>
            {cartCount > 0 && (
              <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-white px-1.5 text-[11px] font-extrabold text-[#d9141b]">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </nav>
    </header>
  );
}
