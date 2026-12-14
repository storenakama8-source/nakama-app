import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { CartProvider } from "@/components/providers/CartProvider";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Toaster } from "sonner";

// Fonts are self-hosted (src/app/fonts, from Google Fonts, OFL) so the build never
// has to download them: Hostinger's build server can't reach fonts.gstatic.com.
const cinzel = localFont({
  src: "./fonts/cinzel-latin.woff2",
  variable: "--font-cinzel",
  display: "swap",
  weight: "400 700",
});

const inter = localFont({
  src: "./fonts/inter-latin.woff2",
  variable: "--font-inter",
  display: "swap",
  weight: "100 900",
});

// Arabic calligraphy (Rakkas), Arabic glyphs only: used by .arabic-kicker.
const rakkas = localFont({
  src: "./fonts/rakkas-arabic.woff2",
  variable: "--font-arabic-calligraphy",
  display: "swap",
  weight: "400",
  preload: false,
});

// Mixed-case italic serif for subtitles (Cinzel has no lowercase).
const cormorant = localFont({
  src: "./fonts/cormorant-italic-latin.woff2",
  variable: "--font-serif-italic",
  display: "swap",
  weight: "500 600",
  style: "italic",
});

// Brush-style Japanese face (Yuji Syuku), subset to the kanji/kana the site shows:
// 刀 仲間 連絡 守 感謝 匠 カート 注文. Add new characters by regenerating this file.
const yuji = localFont({
  src: "./fonts/yuji-syuku-kanji.woff2",
  variable: "--font-brush-jp",
  display: "swap",
  weight: "400",
  preload: false,
});

// Japanese-style Latin brush caps (Shojumaru) for the "Choose your blade" line.
const shojumaru = localFont({
  src: "./fonts/shojumaru-latin.woff2",
  variable: "--font-blade",
  display: "swap",
  weight: "400",
  preload: false,
});

export const metadata: Metadata = {
  title: "Nakama Store Morocco — Premium Anime Katanas",
  description:
    "Morocco's main destination for premium katanas inspired by the greatest anime universes — One Piece, Demon Slayer, Naruto, Bleach. Delivery across Morocco in 24–48h.",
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
      className={`${cinzel.variable} ${inter.variable} ${rakkas.variable} ${yuji.variable} ${cormorant.variable} ${shojumaru.variable}`}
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
