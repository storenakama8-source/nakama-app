import type { Metadata } from "next";
import { Cinzel, Cormorant_Garamond, Inter, Rakkas, Yuji_Syuku } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { CartProvider } from "@/components/providers/CartProvider";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Toaster } from "sonner";

const cinzel = Cinzel({
  subsets: ["latin"],
  variable: "--font-cinzel",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const rakkas = Rakkas({
  subsets: ["arabic", "latin"],
  variable: "--font-arabic-calligraphy",
  display: "swap",
  weight: ["400"],
});

// Mixed-case italic serif for subtitles (Cinzel has no lowercase).
const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-serif-italic",
  display: "swap",
  weight: ["500", "600"],
  style: ["italic"],
});

// Brush-style Japanese face for the red 仲間 kanji. Only "latin" is listed for
// preloading; the Japanese unicode-range chunk is fetched on demand.
const yuji = Yuji_Syuku({
  subsets: ["latin"],
  variable: "--font-brush-jp",
  display: "swap",
  weight: ["400"],
  preload: false,
});

export const metadata: Metadata = {
  title: "Nakama Store Morocco — Premium Anime Katanas",
  description:
    "Morocco's main destination for premium katanas inspired by the greatest anime universes — One Piece, Demon Slayer, Naruto, Bleach. Free shipping across Morocco, cash on delivery.",
  keywords: ["katana", "anime katana", "Morocco", "One Piece", "Demon Slayer", "Naruto", "Bleach", "Nakama Store"],
};

// Inline script — runs before React hydrates.
// The Blood Moon redesign is dark-only, so we always pin the dark theme
// (overriding any "white-dragon" choice saved in localStorage by the old toggle).
const themeScript = `
(function(){
  document.documentElement.setAttribute('data-theme','black-dragon');
  try{ localStorage.setItem('nakama-theme','black-dragon'); }catch(e){}
})();
`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      data-theme="black-dragon"
      suppressHydrationWarning
      className={`${cinzel.variable} ${inter.variable} ${rakkas.variable} ${yuji.variable} ${cormorant.variable}`}
    >
      <head>
        {/* Anti-flicker: set theme before first paint */}
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="antialiased min-h-screen nk-canvas">
        <ThemeProvider>
          <CartProvider>
            <Navbar />
            <main>{children}</main>
            <Footer />
            <Toaster
              theme="dark"
              position="bottom-center"
              toastOptions={{ style: { background: "#0A0909", border: "1px solid rgba(184,149,90,0.55)", color: "#F4F1EA" } }}
            />
          </CartProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
