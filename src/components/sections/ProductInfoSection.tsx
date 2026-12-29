"use client";

import React, { useState } from "react";
import { ChevronDown, ShieldCheck, Sparkles, Leaf } from "lucide-react";
import { BACK_LABEL_SPECS, PRODUCT_FAQS, VERIFIED_FEATURES } from "@/data/product";

export function ProductInfoSection() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <section
      id="product-info"
      className="relative z-10 bg-gradient-to-b from-[#f5f1ea] via-[#faf8f4] to-[#faf8f4] px-6 pt-32 pb-20 md:px-16"
    >
      <div className="mx-auto max-w-5xl">
        {/* Clean Minimal Header */}
        <div className="text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-red-50 px-3.5 py-1 text-xs font-extrabold uppercase tracking-widest text-[#d9141b]">
            <ShieldCheck className="h-3.5 w-3.5" />
            <span>Verified Benefits</span>
          </span>
          <h2 className="mt-4 text-3xl font-black tracking-tight text-slate-900 sm:text-4xl">
            Everyday Enamel Care, Crafted by Colgate
          </h2>
        </div>

        {/* Floating Button-Style Heading Pills (Headings Only) */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          {VERIFIED_FEATURES.map((feat) => {
            const dotColor =
              feat.accent === "red"
                ? "bg-[#d9141b]"
                : feat.accent === "green"
                ? "bg-emerald-600"
                : "bg-sky-600";

            return (
              <div
                key={feat.title}
                className="inline-flex items-center gap-3 rounded-full border border-slate-200/90 bg-white px-6 py-3.5 shadow-md shadow-slate-900/5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#d9141b]/40 hover:shadow-lg"
              >
                <span className={`h-2.5 w-2.5 rounded-full ${dotColor}`} />
                <span className="text-sm font-extrabold tracking-tight text-slate-900">
                  {feat.title}
                </span>
              </div>
            );
          })}

          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-5 py-3.5 text-sm font-extrabold text-emerald-800 shadow-sm">
            <Leaf className="h-4 w-4 text-emerald-600" />
            <span>100% Vegetarian</span>
          </div>

          <div className="inline-flex items-center gap-2 rounded-full border border-amber-200 bg-amber-50 px-5 py-3.5 text-sm font-extrabold text-amber-900 shadow-sm">
            <Sparkles className="h-4 w-4 text-amber-600" />
            <span>Brush Twice Daily</span>
          </div>
        </div>

        {/* Verified Back-Label Ingredients & Origin Pills */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5">
          {BACK_LABEL_SPECS.map((spec) => (
            <span
              key={spec}
              className="rounded-full border border-[#e2d9cb] bg-white/80 px-4 py-1.5 text-xs font-semibold text-slate-700"
            >
              {spec}
            </span>
          ))}
        </div>

        {/* Compact FAQ Accordion */}
        <div className="mt-14 rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm sm:p-8">
          <h3 className="text-lg font-black text-slate-900">Quick Questions</h3>
          <div className="mt-4 divide-y divide-slate-100">
            {PRODUCT_FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={faq.q} className="py-3.5">
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between text-left"
                  >
                    <span className="text-sm font-bold text-slate-900">{faq.q}</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-slate-500 transition-transform ${
                        isOpen ? "rotate-180 text-[#d9141b]" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <p className="mt-2 text-xs leading-relaxed text-slate-600 sm:text-sm">
                      {faq.a}
                    </p>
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
