export interface ProductVariant {
  id: string;
  size: string;
  weightGrams: number;
  priceInr: number;
  mrpNote: string;
  sku: string;
  badge?: string;
  dimensions: string;
}

export const PRODUCT_VARIANTS: ProductVariant[] = [
  {
    id: "rakshak-50g",
    size: "50g",
    weightGrams: 50,
    priceInr: 45,
    mrpNote: "Indicative Indian MRP (~₹42–₹45)",
    sku: "COL-SR-50G",
    badge: "Travel Friendly",
    dimensions: "6.2 × 6.2 × 8.5 cm",
  },
  {
    id: "rakshak-100g",
    size: "100g",
    weightGrams: 100,
    priceInr: 72,
    mrpNote: "Indicative Indian MRP (~₹65–₹78)",
    sku: "COL-SR-100G",
    badge: "Most Popular",
    dimensions: "7.6 × 7.6 × 10.6 cm",
  },
  {
    id: "rakshak-200g",
    size: "200g",
    weightGrams: 200,
    priceInr: 140,
    mrpNote: "Indicative Indian MRP (~₹130–₹150)",
    sku: "COL-SR-200G",
    badge: "Family Value",
    dimensions: "9.2 × 9.2 × 13.2 cm",
  },
];

export const VERIFIED_FEATURES = [
  {
    title: "Up to 2× Stronger Teeth",
    description:
      "Formulated with Calcium + Minerals to help strengthen tooth enamel compared to regular brushing without specialized mineral support.",
    accent: "red" as const,
  },
  {
    title: "Calcium & Active Minerals",
    description:
      "Enriched with Calcium Carbonate and mineral actives that support daily enamel care and robust dental protection.",
    accent: "blue" as const,
  },
  {
    title: "Plaque & Stain Removal",
    description:
      "Fine-milled toothpowder action helps remove surface stains and daily plaque buildup for a cleaner, brighter smile.",
    accent: "red" as const,
  },
  {
    title: "Healthy Gums & Fresh Breath",
    description:
      "Supports healthy gums and all-around oral hygiene while leaving a crisp, refreshed mouthfeel after every brush.",
    accent: "green" as const,
  },
  {
    title: "100% Vegetarian Formula",
    description:
      "Certified 100% vegetarian formulation, crafted for everyday family use across India.",
    accent: "green" as const,
  },
  {
    title: "Hygienic Flip-Top Canister",
    description:
      "Precision flip-top red cap keeps the mineral powder dry, fresh, and easy to dispense without mess.",
    accent: "blue" as const,
  },
];

export const HOW_TO_USE_STEPS = [
  {
    step: "01",
    title: "Dispense",
    detail: "Wet your toothbrush bristles and tap a small amount of Colgate Super Rakshak powder onto the brush.",
  },
  {
    step: "02",
    title: "Brush Gently",
    detail: "Brush thoroughly for 2 minutes using gentle circular strokes along teeth and gumlines.",
  },
  {
    step: "03",
    title: "Rinse & Protect",
    detail: "Rinse thoroughly with clean water. Use twice daily — morning and night — for everyday dental defence.",
  },
];

export const PRODUCT_FAQS = [
  {
    q: "What is Colgate Super Rakshak / Dant Rakshak?",
    a: "Colgate Super Rakshak is an authentic Colgate-Palmolive India calcium-and-mineral toothpowder designed for daily enamel strengthening, plaque removal, and fresh breath.",
  },
  {
    q: "Is Colgate Super Rakshak 100% vegetarian?",
    a: "Yes. As marked on the official packaging with the green vegetarian symbol, it is a 100% vegetarian formulation.",
  },
  {
    q: "What pack sizes are available?",
    a: "It is commonly available in 50g, 100g, and 200g canisters across pharmacies and authorized Indian retailers.",
  },
  {
    q: "Are the prices shown final checkout prices?",
    a: "This immersive 3D retail experience is an interactive brand demonstration. Indicative Indian MRPs are shown for reference, and Buy Now links connect to authorized Indian retailers.",
  },
];

export const BACK_LABEL_SPECS = [
  "Calcium Carbonate",
  "Sodium Monofluorophosphate (1000 ppm max. fluoride)",
  "24 Months Shelf Life",
  "Made in India • Colgate-Palmolive (India) Ltd.",
  "Consumer Care: 1800-225599",
];

export const AUTHORIZED_RETAILERS = [
  {
    name: "Colgate India Official",
    url: "https://www.colgate.com/en-in",
  },
  {
    name: "Apollo Pharmacy",
    url: "https://www.apollopharmacy.in/search-medicines/colgate%20super%20rakshak",
  },
  {
    name: "Blinkit",
    url: "https://blinkit.com/s/?q=colgate%20super%20rakshak",
  },
  {
    name: "Amazon India",
    url: "https://www.amazon.in/s?k=colgate+super+rakshak+toothpowder",
  },
];

export const STORY_SECTIONS = [
  { id: "hero", label: "Mall Entrance", shortLabel: "Entrance" },
  { id: "counter", label: "Checkout & Greeting", shortLabel: "Welcome" },
  { id: "showcase", label: "Hero Product", shortLabel: "Defender" },
  { id: "rotate", label: "360° Inspection", shortLabel: "360° View" },
  { id: "packaging", label: "Packaging & Formula", shortLabel: "Formula" },
  { id: "clean-care", label: "Oral Care Lab", shortLabel: "Care" },
  { id: "store-final", label: "Store & Variants", shortLabel: "Shop" },
] as const;
