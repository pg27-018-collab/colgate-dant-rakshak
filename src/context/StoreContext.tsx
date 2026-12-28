"use client";

import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { PRODUCT_VARIANTS, ProductVariant } from "@/data/product";
import { storeAudio } from "@/lib/audio";

export interface CartItem {
  variant: ProductVariant;
  quantity: number;
}

interface StoreContextValue {
  cart: CartItem[];
  cartCount: number;
  cartSubtotal: number;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  addToCart: (variant: ProductVariant, quantity?: number) => void;
  updateQuantity: (variantId: string, quantity: number) => void;
  removeFromCart: (variantId: string) => void;
  clearCart: () => void;

  selectedVariant: ProductVariant;
  setSelectedVariant: (variant: ProductVariant) => void;

  isMuted: boolean;
  toggleMute: () => void;

  reducedMotion: boolean;
  toggleReducedMotion: () => void;

  scrollProgress: number;
  setScrollProgress: (p: number) => void;
  activeSectionIndex: number;
  setActiveSectionIndex: (idx: number) => void;

  hasEnteredStore: boolean;
  setHasEnteredStore: (entered: boolean) => void;
  doorsOpen: boolean;
  setDoorsOpen: (open: boolean) => void;

  hoveredProductLabel: string | null;
  setHoveredProductLabel: (label: string | null) => void;

  scrollToTarget: (elementId: string) => void;
  registerLenisScrollTo: (fn: (target: string | number) => void) => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([
    { variant: PRODUCT_VARIANTS[1], quantity: 1 }, // Default 100g Super Rakshak in cart preview
  ]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedVariant, setSelectedVariant] = useState<ProductVariant>(PRODUCT_VARIANTS[1]);
  const [isMuted, setIsMuted] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSectionIndex, setActiveSectionIndex] = useState(0);
  const [hasEnteredStore, setHasEnteredStore] = useState(false);
  const [doorsOpen, setDoorsOpen] = useState(false);
  const [hoveredProductLabel, setHoveredProductLabel] = useState<string | null>(null);

  const lenisScrollRef = useRef<((target: string | number) => void) | null>(null);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
      if (mq.matches) setReducedMotion(true);
    }
  }, []);

  const registerLenisScrollTo = useCallback((fn: (target: string | number) => void) => {
    lenisScrollRef.current = fn;
  }, []);

  const scrollToTarget = useCallback((elementId: string) => {
    if (lenisScrollRef.current) {
      lenisScrollRef.current(elementId);
    } else if (typeof document !== "undefined") {
      const el = document.querySelector(elementId);
      el?.scrollIntoView({ behavior: "smooth" });
    }
  }, []);

  const addToCart = useCallback((variant: ProductVariant, quantity = 1) => {
    storeAudio.playSoftClick();
    setCart((prev) => {
      const existing = prev.find((item) => item.variant.id === variant.id);
      if (existing) {
        return prev.map((item) =>
          item.variant.id === variant.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, { variant, quantity }];
    });
    setIsCartOpen(true);
  }, []);

  const updateQuantity = useCallback((variantId: string, quantity: number) => {
    if (quantity <= 0) {
      setCart((prev) => prev.filter((i) => i.variant.id !== variantId));
      return;
    }
    setCart((prev) =>
      prev.map((i) => (i.variant.id === variantId ? { ...i, quantity } : i))
    );
  }, []);

  const removeFromCart = useCallback((variantId: string) => {
    setCart((prev) => prev.filter((i) => i.variant.id !== variantId));
  }, []);

  const clearCart = useCallback(() => setCart([]), []);

  const toggleMute = useCallback(() => {
    setIsMuted((prev) => {
      const next = !prev;
      storeAudio.setMuted(next);
      if (!next) storeAudio.playWelcomeChime();
      return next;
    });
  }, []);

  const toggleReducedMotion = useCallback(() => {
    setReducedMotion((prev) => !prev);
  }, []);

  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);
  const cartSubtotal = cart.reduce(
    (acc, item) => acc + item.variant.priceInr * item.quantity,
    0
  );

  return (
    <StoreContext.Provider
      value={{
        cart,
        cartCount,
        cartSubtotal,
        isCartOpen,
        setIsCartOpen,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        selectedVariant,
        setSelectedVariant,
        isMuted,
        toggleMute,
        reducedMotion,
        toggleReducedMotion,
        scrollProgress,
        setScrollProgress,
        activeSectionIndex,
        setActiveSectionIndex,
        hasEnteredStore,
        setHasEnteredStore,
        doorsOpen,
        setDoorsOpen,
        hoveredProductLabel,
        setHoveredProductLabel,
        scrollToTarget,
        registerLenisScrollTo,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used inside StoreProvider");
  return ctx;
}
