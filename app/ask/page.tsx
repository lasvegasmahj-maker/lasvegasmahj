import type { Metadata } from "next";
import Link from "next/link";
import { ogBase, OG_HERO } from "@/lib/og";
import SubpageNav from "@/components/subpage-nav";
import Footer from "@/components/footer";
import AskClient from "./ask-client";

export const metadata: Metadata = {
  title: "Ask a Mahjong Rule",
  description:
    "Ask an American Mahjong rules question and get a clear answer based on National Mah Jongg League rules: jokers, the Charleston, calling tiles, dead hands.",
  alternates: { canonical: "https://www.lasvegasmahj.com/ask" },
  openGraph: {
    ...ogBase,
    title: "Ask a Mahjong Rule | Las Vegas Mahjong",
    description:
      "Have an American Mahjong rules question? Ask Las Vegas Mahjong and get a clear, direct answer based on National Mah Jongg League rules.",
    url: "https://www.lasvegasmahj.com/ask",
    images: [OG_HERO],
  },
};

const webPageSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: "Ask a Mahjong Rule",
  description:
    "A conversational American Mahjong rules helper from Las Vegas Mahjong, based on National Mah Jongg League rules.",
  url: "https://www.lasvegasmahj.com/ask",
  isPartOf: { "@id": "https://www.lasvegasmahj.com/#website" },
  publisher: { "@id": "https://www.lasvegasmahj.com/#business" },
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://www.lasvegasmahj.com" },
    { "@type": "ListItem", position: 2, name: "Ask a Mahjong Rule", item: "https://www.lasvegasmahj.com/ask" },
  ],
};

export default function AskPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema).replace(/</g, "\\u003c") }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema).replace(/</g, "\\u003c") }} />
      <SubpageNav />

      <main id="main-content" className="page">
        <section className="page-hero page-hero--center ask-hero">
          <div className="container container--mid">
            <p className="section-label">Ask a Mahjong Rule</p>
            <h1 className="section-title ask-title">
              Ask <span className="accent-pink">Las Vegas</span> Mahjong
            </h1>
            <p className="ask-lede">Have an American Mahjong rules question? Ask away.</p>
          </div>
        </section>

        {process.env.ASK_DISABLED === "1" ? (
          <section className="ask-shell">
            <div className="container ask-container">
              <p className="ask-lede ask-off">
                The rules helper is switched off for the moment. The written <Link href="/rules">rules guide</Link> has every topic, and it will be back soon.
              </p>
            </div>
          </section>
        ) : (
          <AskClient />
        )}

        <section className="section section--deep ask-about">
          <div className="container container--prose">
            <h2 className="section-title">How this <span className="accent-pink">works</span></h2>
            <p>
              Answers are based on National Mah Jongg League rules, checked against the rules printed on the card and our certified instructor&rsquo;s written guide, in plain language. Ask about jokers, the Charleston, calling tiles, dead hands, scoring, or the card, then keep going with a follow-up like &ldquo;what about a kong?&rdquo; When something varies by house rule, we say so. When we cannot verify a rule, we tell you instead of guessing. Some answers carry a Pending instructor review label while she checks the wording.
            </p>
            <p>
              Prefer to read? Browse the full <Link href="/rules">American Mahjong rules guide</Link>. Want to learn at a real table? See our <Link href="/mahjong-lessons-las-vegas">mahjong lessons</Link> or join <Link href="/mahjong-open-play-las-vegas">open play</Link>.
            </p>
            <p className="ask-disclaimer">
              Las Vegas Mahjong is not affiliated with or endorsed by the National Mah Jongg League. The annual card is the League&rsquo;s copyrighted work and this tool never reproduces its hands. Your conversation lives only in this browser tab. It is never saved to an account or written to our logs. If our AI helper is switched on, some questions and the last few turns of this conversation go to our AI provider to help pick the right written answer.
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
