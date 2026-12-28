"use client";

import React, { useState } from "react";
import { ChevronDown, ShieldCheck, Sparkles, Leaf, Package } from "lucide-react";
import {
  HOW_TO_USE_STEPS,
  PRODUCT_FAQS,
  PRODUCT_VARIANTS,
  VERIFIED_FEATURES,
} from "@/data/product";
import { useStore } from "@/context/StoreContext";

function TiltCard({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const { reducedMotion } = useStore();
  const [transform, setTransform] = useState("perspective(900px) rotateX(0deg) rotateY(0deg)");

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTransform(
      `perspective(900px) rotateX(${(-y * 8).toFixed(2)}deg) rotateY(${(x * 8).toFixed(
        2
      )}deg) translateY(-2px)`
    );
  };

  const handleMouseLeave = () => {
    setTransform("perspective(900px) rotateX(0deg) rotateY(0deg) translateY(0px)");
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ transform, transition: "transform 200ms ease-out" }}
      className={className}
    >
      {children}
    </div>
  );
}

export function ProductInfoSection() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <section
      id="product-info"
      className="relative z-10 bg-gradient-to-b from-white/95 via-slate-50/98 to-white px-6 py-24 backdrop-blur-xl md:px-16"
    >
      <div className="mx-auto max-w-6xl">
        {/* Section Header */}
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-2 rounded-full bg-red-50 px-3.5 py-1 text-xs font-extrabold uppercase tracking-widest text-[#d9141b]">
            <ShieldCheck className="h-3.5 w-3.5" />
            <span>Verified Product Information</span>
          </span>
          <h2 className="mt-4 text-3xl font-black tracking-tight text-slate-900 sm:text-4xl">
            Everyday Enamel Care, Crafted by Colgate
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600">
            Colgate Super Rakshak (Dant Rakshak) combines fine-milled Calcium + Minerals in a 100%
            vegetarian toothpowder formula to help strengthen teeth and maintain daily oral hygiene.
          </p>
        </div>

        {/* Verified Feature Cards with 3D Tilt */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {VERIFIED_FEATURES.map((feat) => {
            const accentClass =
              feat.accent === "red"
                ? "border-t-[#d9141b] text-[#d9141b]"
                : feat.accent === "green"
                ? "border-t-emerald-600 text-emerald-600"
                : "border-t-sky-600 text-sky-600";

            return (
              <TiltCard
                key={feat.title}
                className={`rounded-3xl border border-slate-200/80 border-t-4 bg-white/80 p-7 shadow-lg shadow-slate-900/5 backdrop-blur-md ${accentClass}`}
              >
                <Sparkles className="h-5 w-5" />
                <h3 className="mt-4 text-lg font-extrabold text-slate-900">{feat.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {feat.description}
                </p>
              </TiltCard>
            );
          })}
        </div>

        {/* How To Use + Packaging Info */}
        <div className="mt-16 grid gap-8 lg:grid-cols-2">
          {/* How to Use */}
          <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
            <h3 className="text-xl font-black text-slate-900">How to Use</h3>
            <div className="mt-6 space-y-5">
              {HOW_TO_USE_STEPS.map((item) => (
                <div key={item.step} className="flex gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-red-50 text-xs font-black text-[#d9141b]">
                    {item.step}
                  </span>
                  <div>
                    <h4 className="text-sm font-extrabold text-slate-900">{item.title}</h4>
                    <p className="mt-1 text-sm text-slate-600">{item.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Packaging & Verified Sizes */}
          <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-black text-slate-900">Packaging &amp; Sizes</h3>
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700">
                <Leaf className="h-3.5 w-3.5" />
                100% Vegetarian
              </span>
            </div>
            <p className="mt-2 text-sm text-slate-600">
              Sealed in a moisture-resistant canister with a precision red flip-top cap.
            </p>
            <div className="mt-6 space-y-3">
              {PRODUCT_VARIANTS.map((v) => (
                <div
                  key={v.id}
                  className="flex items-center justify-between rounded-2xl border border-slate-100 bg-slate-50 px-4 py-3"
                >
                  <div className="flex items-center gap-3">
                    <Package className="h-4 w-4 text-[#d9141b]" />
                    <div>
                      <p className="text-sm font-extrabold text-slate-900">
                        {v.size} Canister
                      </p>
                      <p className="text-xs text-slate-500">Dimensions: {v.dimensions}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-black text-slate-900">₹{v.priceInr}</p>
                    <p className="text-[10px] font-medium text-slate-500">{v.badge}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* FAQ Accordion */}
        <div className="mt-16 rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
          <h3 className="text-xl font-black text-slate-900">Frequently Asked Questions</h3>
          <div className="mt-6 divide-y divide-slate-100">
            {PRODUCT_FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={faq.q} className="py-4">
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between text-left"
                  >
                    <span className="text-sm font-bold text-slate-900 sm:text-base">
                      {faq.q}
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-slate-500 transition-transform ${
                        isOpen ? "rotate-180 text-[#d9141b]" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-600">{faq.a}</p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
