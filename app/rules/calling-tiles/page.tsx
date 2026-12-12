import type { Metadata } from "next";
import { ogBase, OG_HERO } from "@/lib/og";
import Link from "next/link";
import SubpageNav from "@/components/subpage-nav";
import Footer from "@/components/footer";
import { CALLING_TILES } from "@/content/rules/calling-tiles";

export const metadata: Metadata = {
  title: { absolute: "Calling Tiles Rules in American Mahjong | Las Vegas Mahjong" },
  description:
    "How calling tiles works in American Mahjong: pungs, kongs, priority, calling out of turn, and what happens when two players call the same discard.",
  alternates: { canonical: "https://www.lasvegasmahj.com/rules/calling-tiles" },
  openGraph: {
    ...ogBase,
    title: "Calling Tiles Rules in American Mahjong | Las Vegas Mahjong",
    description: "Who has priority when two players call? Can I call any discard? What is out of turn? Calling tile rules explained.",
    url: "https://www.lasvegasmahj.com/rules/calling-tiles",
    images: [OG_HERO],
  },
};

const QA = CALLING_TILES.qa;

const schema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: QA.map(({ q, a }) => ({
    "@type": "Question",
    name: q,
    acceptedAnswer: { "@type": "Answer", text: a },
  })),
};

export default function CallingTilesPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: "https://www.lasvegasmahj.com" }, { "@type": "ListItem", position: 2, name: "American Mahjong Rules", item: "https://www.lasvegasmahj.com/rules" }, { "@type": "ListItem", position: 3, name: "Calling Tiles", item: "https://www.lasvegasmahj.com/rules/calling-tiles" }] }).replace(/</g, "\\u003c") }} />
      <SubpageNav />
      <main id="main-content" className="page">
        <section className="page-hero page-hero--center rule-hero">
          <div className="container container--mid">
            <Link href="/rules" className="rule-back">All Rules Topics</Link>
            <p className="section-label">American Mahjong Rules</p>
            <h1>
              Calling <span className="accent-pink">Tiles</span>
            </h1>
            <p className="lead">
              Pungs, kongs, priority, and what happens when two players want the same tile.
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
                Learn with us and never second-guess a call again.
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
              {["jokers", "charleston", "the-card", "winning", "scoring", "dead-hands", "etiquette"].map((slug) => (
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
