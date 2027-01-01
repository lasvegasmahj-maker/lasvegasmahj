import type { Metadata } from "next";
import { ogBase, OG_HERO } from "@/lib/og";
import Link from "next/link";
import SubpageNav from "@/components/subpage-nav";
import Footer from "@/components/footer";
import { JOKERS } from "@/content/rules/jokers";

export const metadata: Metadata = {
  title: { absolute: "Joker Rules in American Mahjong | Las Vegas Mahjong" },
  description:
    "Everything you need to know about jokers in American Mahjong: what they substitute for, when they can be swapped, calling a joker, and joker-free hands.",
  alternates: { canonical: "https://www.lasvegasmahj.com/rules/jokers" },
  openGraph: {
    ...ogBase,
    title: "Joker Rules in American Mahjong | Las Vegas Mahjong",
    description: "Can jokers be used in pairs? Can you swap a joker? What is joker-free? All your joker questions answered.",
    url: "https://www.lasvegasmahj.com/rules/jokers",
    images: [OG_HERO],
  },
};

const QA = JOKERS.qa;

const schema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: QA.map(({ q, a }) => ({
    "@type": "Question",
    name: q,
    acceptedAnswer: { "@type": "Answer", text: a },
  })),
};

export default function JokersPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: "https://www.lasvegasmahj.com" }, { "@type": "ListItem", position: 2, name: "American Mahjong Rules", item: "https://www.lasvegasmahj.com/rules" }, { "@type": "ListItem", position: 3, name: "Jokers", item: "https://www.lasvegasmahj.com/rules/jokers" }] }).replace(/</g, "\\u003c") }} />
      <SubpageNav />
      <main id="main-content" className="page">
        <section className="page-hero page-hero--center rule-hero">
          <div className="container container--mid">
            <Link href="/rules" className="rule-back">All Rules Topics</Link>
            <p className="section-label">American Mahjong Rules</p>
            <h1>
              Joker <span className="accent-pink">Rules</span>
            </h1>
            <p className="lead">
              The most argued topic at the mahjong table. Here is exactly how jokers work.
            </p>
          </div>
        </section>

        <section className="section section--mid">
          <div className="container container--prose">
            <div className="qa-list rule-qa">
              {QA.map(({ q, a }, i) => (
                <div key={i} className="qa">
                  <h2>{q}</h2>
                  <p>{a}</p>
                </div>
              ))}
            </div>

            <div className="callout rule-callout">
              <p>
                Still unsure? Rules make a lot more sense at a real table. Las Vegas players can book a lesson and we&rsquo;ll work through the rules with live tiles.
              </p>
              <div className="btn-row">
                <Link href="/mahjong-lessons-las-vegas" className="btn-primary">Book a Lesson</Link>
              </div>
            </div>
          </div>
        </section>

        <section className="section section--deep section--tight">
          <div className="container container--prose">
            <p className="rule-more-label">Other rules topics:</p>
            <div className="rule-more">
              {["charleston", "calling-tiles", "the-card", "winning", "scoring", "dead-hands", "etiquette"].map((slug) => (
                <Link key={slug} href={`/rules/${slug}`}>
                  {slug.replace("-", " ")}
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
