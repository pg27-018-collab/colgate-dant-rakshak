import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { StoreProvider } from "@/context/StoreContext";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Colgate Dant Rakshak | Immersive 3D Retail Experience",
  description:
    "Enter the luxury 3D Colgate Dant Rakshak flagship store. Explore Colgate Super Rakshak Toothpowder with Calcium + Minerals in an interactive mall destination.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${jakarta.variable} antialiased`}>
      <body className="min-h-screen bg-[#3d0307] font-sans text-slate-900 selection:bg-amber-300 selection:text-slate-950">
        <StoreProvider>{children}</StoreProvider>
      </body>
    </html>
  );
}
