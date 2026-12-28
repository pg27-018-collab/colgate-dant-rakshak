"use client";

import React, { useState } from "react";
import { ArrowUp, ExternalLink } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { AUTHORIZED_RETAILERS } from "@/data/product";
import { storeAudio } from "@/lib/audio";

export function Footer() {
  const { scrollToTarget } = useStore();
  const [legalNotice, setLegalNotice] = useState<string | null>(null);

  const handleBackToTop = () => {
    storeAudio.playSoftClick();
    scrollToTarget("#hero");
  };

  return (
    <footer className="relative z-10 bg-[#d9141b] text-white">
      <div className="mx-auto max-w-6xl px-6 py-16 md:px-16">
        <div className="grid gap-10 md:grid-cols-4">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-base font-black italic text-[#d9141b]">
                C
              </span>
              <div>
                <p className="text-xl font-black tracking-tight">
                  Colgate Dant Rakshak
                </p>
                <p className="text-xs font-semibold uppercase tracking-widest text-red-100">
                  Everyday Care For Your Smile
                </p>
              </div>
            </div>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-red-100">
              An interactive 3D retail destination showcasing Colgate Super Rakshak (Dant Rakshak)
              Toothpowder with Calcium + Minerals.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <p className="text-xs font-extrabold uppercase tracking-widest text-red-200">
              Store Guide
            </p>
            <ul className="mt-4 space-y-2.5 text-sm font-medium text-white/90">
              <li>
                <button onClick={() => scrollToTarget("#hero")} className="hover:underline">
                  Mall Entrance
                </button>
              </li>
              <li>
                <button onClick={() => scrollToTarget("#showcase")} className="hover:underline">
                  Hero Product
                </button>
              </li>
              <li>
                <button onClick={() => scrollToTarget("#product-info")} className="hover:underline">
                  Product Information
                </button>
              </li>
              <li>
                <button onClick={() => scrollToTarget("#shop-section")} className="hover:underline">
                  Verified Pack Sizes
                </button>
              </li>
            </ul>
          </div>

          {/* Support & Official Links */}
          <div>
            <p className="text-xs font-extrabold uppercase tracking-widest text-red-200">
              Official &amp; Support
            </p>
            <ul className="mt-4 space-y-2.5 text-sm font-medium text-white/90">
              <li>
                <a
                  href={AUTHORIZED_RETAILERS[0].url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:underline"
                >
                  <span>Colgate India</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              </li>
              <li>
                <button
                  onClick={() =>
                    setLegalNotice(
                      "Privacy Policy: This interactive 3D storefront demo stores cart state locally in your browser session and collects no personal data."
                    )
                  }
                  className="hover:underline"
                >
                  Privacy Policy
                </button>
              </li>
              <li>
                <button
                  onClick={() =>
                    setLegalNotice(
                      "Terms & Conditions: Product prices shown are indicative Indian MRPs for demonstration. Purchases occur exclusively on authorized retailer websites."
                    )
                  }
                  className="hover:underline"
                >
                  Terms &amp; Conditions
                </button>
              </li>
            </ul>
          </div>
        </div>

        {legalNotice && (
          <div className="mt-8 rounded-2xl border border-white/25 bg-white/10 px-5 py-3 text-xs text-white backdrop-blur">
            {legalNotice}
          </div>
        )}

        <div className="mt-12 flex flex-col items-center justify-between gap-6 border-t border-white/20 pt-8 sm:flex-row">
          <p className="text-xs text-red-100">
            © 2026 Colgate Dant Rakshak • Interactive 3D Retail Experience
          </p>

          {/* Back-to-Top 3D Animated Button */}
          <button
            onClick={handleBackToTop}
            className="group inline-flex items-center gap-2.5 rounded-full bg-white px-5 py-2.5 text-xs font-extrabold uppercase tracking-wider text-[#d9141b] shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl"
          >
            <span>Back to Mall Entrance</span>
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#d9141b] text-white transition-transform duration-300 group-hover:-translate-y-0.5">
              <ArrowUp className="h-3.5 w-3.5" />
            </span>
          </button>
        </div>
      </div>

      {/* Crisp White Bottom Strip with Centered Colgate Red Wordmark */}
      <div className="border-t-2 border-white bg-white py-4 text-center">
        <span className="text-xl font-black italic tracking-tight text-[#d9141b]">
          Colgate
        </span>
        <span className="ml-2 text-xs font-extrabold uppercase tracking-[0.22em] text-[#d9141b]/80">
          Dant Rakshak
        </span>
      </div>
    </footer>
  );
}
