import type { Metadata } from "next";
import { ogBase, OG_HERO } from "@/lib/og";
import Link from "next/link";
import SubpageNav from "@/components/subpage-nav";
import Footer from "@/components/footer";
import { SCORING } from "@/content/rules/scoring";

export const metadata: Metadata = {
  title: { absolute: "American Mahjong Scoring Rules | Las Vegas Mahjong" },
  description:
    "How scoring works in American Mahjong: who pays, how much, joker-free doubles, self-drawn wins, and wall game payments.",
  alternates: { canonical: "https://www.lasvegasmahj.com/rules/scoring" },
  openGraph: {
    ...ogBase,
    title: "Scoring and Payment Rules in American Mahjong | Las Vegas Mahjong",
    description: "Who pays when someone wins? What is joker-free double? How does a wall game settle? Scoring rules explained.",
    url: "https://www.lasvegasmahj.com/rules/scoring",
    images: [OG_HERO],
  },
};

const QA = SCORING.qa;

const schema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: QA.map(({ q, a }) => ({
    "@type": "Question",
    name: q,
    acceptedAnswer: { "@type": "Answer", text: a },
  })),
};

export default function ScoringPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: "https://www.lasvegasmahj.com" }, { "@type": "ListItem", position: 2, name: "American Mahjong Rules", item: "https://www.lasvegasmahj.com/rules" }, { "@type": "ListItem", position: 3, name: "Scoring and Payment", item: "https://www.lasvegasmahj.com/rules/scoring" }] }).replace(/</g, "\\u003c") }} />
      <SubpageNav />
      <main id="main-content" className="page">
        <section className="page-hero page-hero--center rule-hero">
          <div className="container container--mid">
            <Link href="/rules" className="rule-back">All Rules Topics</Link>
            <p className="section-label">American Mahjong Rules</p>
            <h1>
              Scoring and <span className="accent-pink">Payment</span>
            </h1>
            <p className="lead">
              Who pays, how much, and when: the rules around collecting your win.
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
                Payment rules are clearest when you practice them in real game situations. Book a lesson and we&rsquo;ll run hands until it is second nature.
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
              {["jokers", "charleston", "calling-tiles", "the-card", "winning", "dead-hands", "etiquette"].map((slug) => (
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
