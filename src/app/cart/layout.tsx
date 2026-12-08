import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Your Cart — Nakama Store Morocco",
  robots: { index: false },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
