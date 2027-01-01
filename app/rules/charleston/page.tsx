import type { Metadata } from "next";
import { ogBase, OG_HERO } from "@/lib/og";
import Link from "next/link";
import SubpageNav from "@/components/subpage-nav";
import Footer from "@/components/footer";
import { CHARLESTON } from "@/content/rules/charleston";

export const metadata: Metadata = {
  title: { absolute: "The Charleston Rules in American Mahjong | Las Vegas Mahjong" },
  description:
    "How the charleston works in American Mahjong: passes, blind passes, courtesy passes, stopping early, and what to do when tiles are passed incorrectly.",
  alternates: { canonical: "https://www.lasvegasmahj.com/rules/charleston" },
  openGraph: {
    ...ogBase,
    title: "The Charleston Rules in American Mahjong | Las Vegas Mahjong",
    description: "How many passes? Can I stop early? What is a blind pass? All your charleston questions, answered.",
    url: "https://www.lasvegasmahj.com/rules/charleston",
    images: [OG_HERO],
  },
};

const QA = CHARLESTON.qa;

const schema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: QA.map(({ q, a }) => ({
    "@type": "Question",
    name: q,
    acceptedAnswer: { "@type": "Answer", text: a },
  })),
};

export default function CharlestonPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: "https://www.lasvegasmahj.com" }, { "@type": "ListItem", position: 2, name: "American Mahjong Rules", item: "https://www.lasvegasmahj.com/rules" }, { "@type": "ListItem", position: 3, name: "The Charleston", item: "https://www.lasvegasmahj.com/rules/charleston" }] }).replace(/</g, "\\u003c") }} />
      <SubpageNav />
      <main id="main-content" className="page">
        <section className="page-hero page-hero--center rule-hero">
          <div className="container container--mid">
            <Link href="/rules" className="rule-back">All Rules Topics</Link>
            <p className="section-label">American Mahjong Rules</p>
            <h1>
              The <span className="accent-pink">Charleston</span>
            </h1>
            <p className="lead">
              Passes, blind passes, stopping early: every charleston question answered.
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
                The charleston is much easier to understand when you practice it with real tiles. Book a lesson and we&rsquo;ll run through it until it clicks.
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
              {["jokers", "calling-tiles", "the-card", "winning", "scoring", "dead-hands", "etiquette"].map((slug) => (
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
