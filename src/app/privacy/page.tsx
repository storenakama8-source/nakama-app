import type { Metadata } from "next";
import PageHero from "@/components/shared/PageHero";

export const metadata: Metadata = {
  title: "Privacy Policy — Nakama Store Morocco",
  description: "How Nakama Store Morocco collects, uses and protects your personal data (Moroccan Law No. 09-08).",
};

const SECTIONS = [
  {
    title: "Information we collect",
    body: "When you place an order or send us a message, we collect your name, phone number (WhatsApp), city and delivery address. We do not collect payment information — all orders are paid in cash on delivery.",
  },
  {
    title: "How we use your information",
    body: "Your personal data is used only to process and confirm your order, coordinate delivery and answer your messages. We do not use your data for advertising and we never sell it to third parties.",
  },
  {
    title: "WhatsApp & phone communication",
    body: "We may contact you by phone or WhatsApp to confirm your order and arrange delivery. If you choose to message us on WhatsApp, your conversation is also subject to WhatsApp's own privacy policy.",
  },
  {
    title: "Data retention",
    body: "We keep your order information for as long as necessary to fulfil your purchase and meet our legal obligations. You may ask us to delete your data at any time.",
  },
  {
    title: "Cookies & local storage",
    body: "We do not use tracking or advertising cookies. Your browser stores your cart and wishlist locally on your device so they are still there when you come back; you can clear them at any time from your browser settings.",
  },
  {
    title: "Third-party services",
    body: "Orders are recorded in our store system and delivered by our courier partners, who receive only the details needed to deliver your package. We use WhatsApp for communication and Instagram for our community; these platforms have their own privacy policies.",
  },
  {
    title: "Your rights",
    body: "Under Moroccan Law No. 09-08 on the protection of individuals with regard to the processing of personal data, you have the right to access, correct or request deletion of your personal data. Contact us on WhatsApp to exercise these rights.",
  },
  {
    title: "Security",
    body: "We take reasonable measures to protect your personal information. However, no method of transmission over the internet is completely secure, and we cannot guarantee absolute security.",
  },
  {
    title: "Contact",
    body: "For any question about this policy or your personal data, contact us on WhatsApp or Instagram (@nakama_store_morocco).",
  },
];

export default function PrivacyPage() {
  return (
    <>
      <PageHero title="Privacy Policy" kanji="守" size="sm" kicker="Last updated · December 2026" />

      <article className="mx-auto max-w-3xl px-5 pb-20 md:px-8">
        <nav aria-label="Sections" className="nk-card mb-10 p-5">
          <p className="nk-kicker mb-3">Contents</p>
          <ol className="grid gap-x-6 gap-y-1.5 text-sm sm:grid-cols-2">
            {SECTIONS.map((s, i) => (
              <li key={s.title}>
                <a href={`#s${i + 1}`} className="text-white/60 transition hover:text-[var(--blood)]">
                  <span className="mr-2 text-[var(--blood)]">{String(i + 1).padStart(2, "0")}</span>
                  {s.title}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="space-y-10">
          {SECTIONS.map((s, i) => (
            <section key={s.title} id={`s${i + 1}`} className="scroll-mt-24">
              <h2 className="flex items-baseline gap-3 text-lg font-semibold text-[#F4F1EA] md:text-xl">
                <span className="nk-display text-[var(--blood)]">{String(i + 1).padStart(2, "0")}</span>
                {s.title}
              </h2>
              <div aria-hidden className="mt-2 h-px w-16 bg-gradient-to-r from-[var(--blood)] to-transparent" />
              <p className="mt-3 leading-relaxed text-white/65">{s.body}</p>
            </section>
          ))}
        </div>
      </article>
    </>
  );
}
