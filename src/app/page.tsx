"use client";

import dynamic from "next/dynamic";
import { Navbar } from "@/components/ui/Navbar";
import { CartDrawer } from "@/components/ui/CartDrawer";
import { ScrollStorySections } from "@/components/sections/ScrollStorySections";
import { ProductInfoSection } from "@/components/sections/ProductInfoSection";
import { ShoppingSection } from "@/components/sections/ShoppingSection";
import { Footer } from "@/components/sections/Footer";

const ExperienceCanvas = dynamic(
  () => import("@/components/three/ExperienceCanvas").then((m) => m.ExperienceCanvas),
  {
    ssr: false,
    loading: () => (
      <div className="fixed inset-0 -z-10 flex items-center justify-center bg-[#f3efe8]">
        <div className="text-center">
          <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-[#d9141b] border-t-transparent" />
          <p className="mt-3 text-xs font-bold uppercase tracking-widest text-slate-600">
            Entering Colgate Flagship Mall...
          </p>
        </div>
      </div>
    ),
  }
);

export default function HomePage() {
  return (
    <main className="relative min-h-screen">
      <ExperienceCanvas />
      <Navbar />
      <CartDrawer />
      <ScrollStorySections />
      <ProductInfoSection />
      <ShoppingSection />
      <Footer />
    </main>
  );
}
