"use client";

import React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, Plus, Minus, Trash2, ExternalLink, ShieldCheck } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { AUTHORIZED_RETAILERS } from "@/data/product";

export function CartDrawer() {
  const {
    cart,
    cartSubtotal,
    isCartOpen,
    setIsCartOpen,
    updateQuantity,
    removeFromCart,
    clearCart,
  } = useStore();

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsCartOpen(false)}
            className="fixed inset-0 z-50 bg-slate-950/45 backdrop-blur-sm"
          />

          {/* Drawer */}
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 28, stiffness: 280 }}
            className="fixed top-0 right-0 z-50 flex h-full w-full max-w-md flex-col bg-white shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-slate-100 px-6 py-5">
              <div>
                <h2 className="text-lg font-extrabold text-slate-900">Your Store Bag</h2>
                <p className="text-xs font-medium text-slate-500">
                  Interactive Storefront Demo • Indicative Indian MRP
                </p>
              </div>
              <button
                onClick={() => setIsCartOpen(false)}
                aria-label="Close cart"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-slate-600 transition hover:bg-slate-200"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto px-6 py-4">
              {cart.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <p className="text-sm font-semibold text-slate-700">Your bag is empty</p>
                  <p className="mt-1 text-xs text-slate-500">
                    Add a Colgate Super Rakshak pack from the store to preview.
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {cart.map(({ variant, quantity }) => (
                    <div
                      key={variant.id}
                      className="flex items-center gap-4 rounded-2xl border border-slate-100 bg-slate-50/70 p-4"
                    >
                      <img
                        src="/images/colgate-super-rakshak.png"
                        alt={`Colgate Super Rakshak ${variant.size}`}
                        className="h-16 w-16 rounded-xl bg-white object-contain p-1 shadow-sm"
                      />
                      <div className="flex-1">
                        <div className="flex items-start justify-between">
                          <div>
                            <p className="text-sm font-bold text-slate-900">
                              Colgate Super Rakshak
                            </p>
                            <p className="text-xs font-semibold text-[#d9141b]">
                              {variant.size} Canister
                            </p>
                          </div>
                          <button
                            onClick={() => removeFromCart(variant.id)}
                            aria-label="Remove item"
                            className="text-slate-400 transition hover:text-red-600"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>

                        <div className="mt-3 flex items-center justify-between">
                          <div className="flex items-center gap-2 rounded-full border border-slate-200 bg-white px-2 py-1">
                            <button
                              onClick={() => updateQuantity(variant.id, quantity - 1)}
                              className="p-0.5 text-slate-600 hover:text-slate-900"
                            >
                              <Minus className="h-3.5 w-3.5" />
                            </button>
                            <span className="min-w-5 text-center text-xs font-bold">
                              {quantity}
                            </span>
                            <button
                              onClick={() => updateQuantity(variant.id, quantity + 1)}
                              className="p-0.5 text-slate-600 hover:text-slate-900"
                            >
                              <Plus className="h-3.5 w-3.5" />
                            </button>
                          </div>
                          <p className="text-sm font-extrabold text-slate-900">
                            ₹{variant.priceInr * quantity}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Footer / Authorized Retailers */}
            <div className="border-t border-slate-100 bg-slate-50 px-6 py-5">
              <div className="flex items-center justify-between text-sm">
                <span className="font-semibold text-slate-600">Estimated Total (MRP)</span>
                <span className="text-xl font-black text-slate-900">₹{cartSubtotal}</span>
              </div>

              <div className="mt-3 flex items-start gap-2 rounded-xl bg-sky-50 p-3 text-xs text-sky-900">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-sky-600" />
                <p>
                  This 3D experience is a brand demonstration. Purchase authentic Colgate Super
                  Rakshak directly from authorized Indian retailers below:
                </p>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-2">
                {AUTHORIZED_RETAILERS.map((retailer) => (
                  <a
                    key={retailer.name}
                    href={retailer.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-xs font-bold text-slate-800 shadow-sm transition hover:border-[#d9141b] hover:text-[#d9141b]"
                  >
                    <span>{retailer.name}</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                ))}
              </div>

              {cart.length > 0 && (
                <button
                  onClick={clearCart}
                  className="mt-3 w-full text-center text-xs font-semibold text-slate-500 hover:text-slate-800"
                >
                  Clear Demo Bag
                </button>
              )}
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
