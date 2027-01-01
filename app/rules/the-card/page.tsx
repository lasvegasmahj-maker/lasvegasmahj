import type { Metadata } from "next";
import { ogBase, OG_HERO } from "@/lib/og";
import Link from "next/link";
import SubpageNav from "@/components/subpage-nav";
import Footer from "@/components/footer";
import { THE_CARD } from "@/content/rules/the-card";

export const metadata: Metadata = {
  title: { absolute: "Reading the NMJL Mahjong Card | Las Vegas Mahjong" },
  description:
    "How to read the NMJL mahjong card: what the symbols mean, when the new card releases, consecutive numbers, any like number, open vs. closed hands, and more.",
  alternates: { canonical: "https://www.lasvegasmahj.com/rules/the-card" },
  openGraph: {
    ...ogBase,
    title: "Reading the NMJL Mahjong Card | Las Vegas Mahjong",
    description: "How to read the NMJL mahjong card: set sizes, any like number, consecutive numbers, open vs. closed hands.",
    url: "https://www.lasvegasmahj.com/rules/the-card",
    images: [OG_HERO],
  },
};

const QA = THE_CARD.qa;

const schema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: QA.map(({ q, a }) => ({
    "@type": "Question",
    name: q,
    acceptedAnswer: { "@type": "Answer", text: a },
  })),
};

export default function TheCardPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: "https://www.lasvegasmahj.com" }, { "@type": "ListItem", position: 2, name: "American Mahjong Rules", item: "https://www.lasvegasmahj.com/rules" }, { "@type": "ListItem", position: 3, name: "Reading the Card", item: "https://www.lasvegasmahj.com/rules/the-card" }] }).replace(/</g, "\\u003c") }} />
      <SubpageNav />
      <main id="main-content" className="page">
        <section className="page-hero page-hero--center rule-hero">
          <div className="container container--mid">
            <Link href="/rules" className="rule-back">All Rules Topics</Link>
            <p className="section-label">American Mahjong Rules</p>
            <h1>
              Reading the <span className="accent-pink">Card</span>
            </h1>
            <p className="lead">
              The NMJL card is the foundation of American Mahjong. Here is how to read it.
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
                Reading the card clicks fastest with a real card in hand. Book a lesson and we&rsquo;ll work through it together.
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
              {["jokers", "charleston", "calling-tiles", "winning", "scoring", "dead-hands", "etiquette"].map((slug) => (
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
