"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { ArrowDown, ArrowRight, CheckCircle2, Shield, Sparkles } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { STORY_SECTIONS } from "@/data/product";
import { storeAudio } from "@/lib/audio";

gsap.registerPlugin(ScrollTrigger);

export function ScrollStorySections() {
  const {
    setScrollProgress,
    activeSectionIndex,
    setActiveSectionIndex,
    setDoorsOpen,
    setHasEnteredStore,
    scrollToTarget,
    registerLenisScrollTo,
    reducedMotion,
    toggleMute,
  } = useStore();

  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const lenis = new Lenis({
      duration: reducedMotion ? 0.1 : 1.25,
      smoothWheel: !reducedMotion,
    });

    registerLenisScrollTo((target) => {
      lenis.scrollTo(target, { duration: reducedMotion ? 0.2 : 1.4 });
    });

    lenis.on("scroll", ScrollTrigger.update);

    const ticker = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(ticker);
    gsap.ticker.lagSmoothing(0);

    const ctx = gsap.context(() => {
      if (!trackRef.current) return;

      ScrollTrigger.create({
        trigger: trackRef.current,
        start: "top top",
        end: "bottom bottom",
        scrub: true,
        onUpdate: (self) => {
          setScrollProgress(self.progress);
          const idx = Math.min(
            STORY_SECTIONS.length - 1,
            Math.floor(self.progress * STORY_SECTIONS.length)
          );
          setActiveSectionIndex(idx);
          if (self.progress > 0.05) {
            setDoorsOpen(true);
            setHasEnteredStore(true);
          }
        },
      });
    }, trackRef);

    return () => {
      ctx.revert();
      gsap.ticker.remove(ticker);
      lenis.destroy();
    };
  }, [
    reducedMotion,
    registerLenisScrollTo,
    setActiveSectionIndex,
    setDoorsOpen,
    setHasEnteredStore,
    setScrollProgress,
  ]);

  const handleEnterStore = () => {
    setDoorsOpen(true);
    setHasEnteredStore(true);
    if (storeAudio.isMuted()) {
      toggleMute();
    } else {
      storeAudio.playWelcomeChime();
    }
    setTimeout(() => {
      scrollToTarget("#counter");
    }, 280);
  };

  return (
    <div ref={trackRef} className="relative">
      {/* Right-side Minimal Story Progress Indicator */}
      <div className="fixed top-1/2 right-5 z-30 hidden -translate-y-1/2 flex-col gap-3 lg:flex">
        {STORY_SECTIONS.map((sec, i) => {
          const active = activeSectionIndex === i;
          return (
            <button
              key={sec.id}
              onClick={() => scrollToTarget(`#${sec.id}`)}
              className="group flex items-center justify-end gap-2.5"
              aria-label={`Jump to ${sec.label}`}
            >
              <span
                className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider transition ${
                  active
                    ? "bg-[#d9141b] text-white opacity-100 shadow-sm"
                    : "bg-white/80 text-slate-700 opacity-0 backdrop-blur group-hover:opacity-100"
                }`}
              >
                {sec.shortLabel}
              </span>
              <span
                className={`block rounded-full transition-all ${
                  active
                    ? "h-3 w-3 bg-[#d9141b] ring-4 ring-red-500/20"
                    : "h-2 w-2 bg-slate-400/70 group-hover:bg-[#d9141b]"
                }`}
              />
            </button>
          );
        })}
      </div>

      {/* HERO: MALL ENTRANCE */}
      <section
        id="hero"
        className="relative flex min-h-screen items-end justify-center px-6 pb-16 pt-28 md:items-center md:justify-start md:px-16 lg:px-24"
      >
        <div className="max-w-xl rounded-3xl border border-amber-200/25 bg-[#380307]/80 p-8 text-white shadow-2xl shadow-black/40 backdrop-blur-xl md:p-10">
          <div className="inline-flex items-center gap-2 rounded-full border border-amber-300/40 bg-amber-300/10 px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-widest text-amber-200">
            <span>Colgate Flagship Boutique</span>
          </div>
          <h1 className="mt-4 text-4xl font-black tracking-tight text-white sm:text-5xl">
            ENTER THE WORLD OF{" "}
            <span className="text-amber-300">STRONGER SMILES</span>
          </h1>
          <p className="mt-4 text-base font-medium leading-relaxed text-red-100/90 sm:text-lg">
            Your everyday guardian for a healthier smile.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-4">
            <button
              onClick={handleEnterStore}
              className="group inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#d9141b] to-[#b91018] px-7 py-3.5 text-sm font-extrabold tracking-wide text-white ring-1 ring-amber-200/40 shadow-lg shadow-black/30 transition hover:scale-[1.02] hover:from-red-600 hover:to-red-700"
            >
              <span>ENTER STORE</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>
            <span className="flex items-center gap-1.5 text-xs font-semibold text-amber-200/80">
              <ArrowDown className="h-3.5 w-3.5 animate-bounce text-amber-300" />
              Or scroll to walk inside
            </span>
          </div>
        </div>
      </section>

      {/* SECTION 1: INSIDE STORE — CHECKOUT COUNTER & SHOPKEEPER */}
      <section
        id="counter"
        className="relative flex min-h-screen items-end justify-start px-6 pb-20 md:items-center md:px-16 lg:px-24"
      >
        <div className="max-w-md rounded-3xl border border-white/60 bg-white/80 p-7 shadow-xl backdrop-blur-xl">
          <p className="text-[11px] font-extrabold uppercase tracking-widest text-sky-700">
            01 • Inside The Flagship Store
          </p>
          <h2 className="mt-2 text-2xl font-black text-slate-900 sm:text-3xl">
            A Warm Welcome at the Counter
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-700">
            Step through the automatic glass doors into a sunlit, red-and-white Colgate oral-care
            sanctuary. Our in-store Smile Specialist Aarav is ready to guide you to daily enamel
            protection.
          </p>
        </div>
      </section>

      {/* SECTION 2: HERO PRODUCT SHOWCASE */}
      <section
        id="showcase"
        className="relative flex min-h-screen items-end justify-end px-6 pb-20 md:items-center md:px-16 lg:px-24"
      >
        <div className="max-w-lg rounded-3xl border border-white/60 bg-white/80 p-8 shadow-2xl backdrop-blur-xl">
          <p className="text-[11px] font-extrabold uppercase tracking-widest text-[#d9141b]">
            02 • The Centerpiece
          </p>
          <h2 className="mt-2 text-3xl font-black tracking-tight text-slate-900 sm:text-4xl">
            MEET YOUR DAILY DENTAL DEFENDER
          </h2>
          <p className="mt-3 text-base font-medium text-slate-700">
            Colgate Dant Rakshak – Everyday care for your smile.
          </p>
          <div className="mt-6">
            <button
              onClick={() => scrollToTarget("#product-info")}
              className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-6 py-3 text-xs font-extrabold uppercase tracking-wider text-white transition hover:bg-[#d9141b]"
            >
              <span>DISCOVER THE PRODUCT</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>

      {/* SECTION 3: 360 DEGREE ROTATION */}
      <section
        id="rotate"
        className="relative flex min-h-screen items-end justify-start px-6 pb-20 md:items-center md:px-16 lg:px-24"
      >
        <div className="max-w-md rounded-3xl border border-white/60 bg-white/80 p-7 shadow-xl backdrop-blur-xl">
          <p className="text-[11px] font-extrabold uppercase tracking-widest text-sky-700">
            03 • 360° Precision Craft
          </p>
          <h2 className="mt-2 text-2xl font-black text-slate-900 sm:text-3xl">
            Authentic Canister Architecture
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-700">
            Scroll to rotate the 3D canister a full 360°. Engineered with a hygienic flip-top red
            cap and moisture-shielded body to keep fine-milled Calcium + Minerals fresh.
          </p>
        </div>
      </section>

      {/* SECTION 4: PACKAGING CLOSE-UP */}
      <section
        id="packaging"
        className="relative flex min-h-screen items-end justify-end px-6 pb-20 md:items-center md:px-16 lg:px-24"
      >
        <div className="max-w-md rounded-3xl border border-white/60 bg-white/82 p-7 shadow-xl backdrop-blur-xl">
          <p className="text-[11px] font-extrabold uppercase tracking-widest text-[#d9141b]">
            04 • Verified Packaging Details
          </p>
          <h2 className="mt-2 text-2xl font-black text-slate-900 sm:text-3xl">
            Calcium + Minerals &amp; 100% Vegetarian
          </h2>
          <ul className="mt-4 space-y-2.5 text-sm font-medium text-slate-700">
            <li className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-sky-600" />
              <span>Makes teeth up to 2× stronger with Calcium + Minerals</span>
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-emerald-600" />
              <span>Always 100% Vegetarian certified formulation</span>
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-[#d9141b]" />
              <span>Helps remove plaque &amp; surface stains for fresher breath</span>
            </li>
          </ul>
        </div>
      </section>

      {/* SECTION 5: CLEAN ORAL-CARE ENVIRONMENT */}
      <section
        id="clean-care"
        className="relative flex min-h-screen items-end justify-start px-6 pb-20 md:items-center md:px-16 lg:px-24"
      >
        <div className="max-w-md rounded-3xl border border-sky-200/70 bg-white/85 p-7 shadow-xl backdrop-blur-xl">
          <div className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-widest text-sky-700">
            <Shield className="h-3.5 w-3.5" />
            <span>05 • Enamel Defence Zone</span>
          </div>
          <h2 className="mt-2 text-2xl font-black text-slate-900 sm:text-3xl">
            Pure Mineral Oral Care
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-700">
            Surrounded by active Calcium and Mineral ions, Colgate Super Rakshak supports healthy
            gums and strong enamel for the whole family, morning and night.
          </p>
        </div>
      </section>

      {/* SECTION 6: RETURN TO STORE & VARIANTS */}
      <section
        id="store-final"
        className="relative flex min-h-[85vh] items-end justify-center px-6 pb-20 md:items-center"
      >
        <div className="max-w-xl rounded-3xl border border-white/60 bg-white/85 p-8 text-center shadow-2xl backdrop-blur-xl">
          <p className="text-[11px] font-extrabold uppercase tracking-widest text-[#d9141b]">
            06 • Explore All Pack Sizes
          </p>
          <h2 className="mt-2 text-3xl font-black text-slate-900 sm:text-4xl">
            Choose Your Everyday Pack
          </h2>
          <p className="mt-3 text-sm text-slate-700 sm:text-base">
            Available in verified 50g travel, 100g popular, and 200g family canisters. Hover over
            the 3D shelves or scroll down to explore specifications and shop.
          </p>
          <div className="mt-6 flex justify-center gap-3">
            <button
              onClick={() => scrollToTarget("#shop-section")}
              className="inline-flex items-center gap-2 rounded-full bg-[#d9141b] px-7 py-3.5 text-xs font-extrabold uppercase tracking-wider text-white shadow-lg transition hover:bg-red-700"
            >
              <span>Go to Storefront Shop</span>
              <ArrowDown className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
