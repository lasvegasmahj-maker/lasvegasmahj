import type { Metadata } from "next";
import { ogBase, OG_HERO } from "@/lib/og";
import Link from "next/link";
import SubpageNav from "@/components/subpage-nav";
import Footer from "@/components/footer";
import { ETIQUETTE } from "@/content/rules/etiquette";

export const metadata: Metadata = {
  title: { absolute: "Mahjong Table Etiquette and Disputes | Las Vegas Mahjong" },
  description:
    "Mahjong table rules and etiquette: table talk, taking back discards, resolving disputes, and the difference between house rules and NMJL rules.",
  alternates: { canonical: "https://www.lasvegasmahj.com/rules/etiquette" },
  openGraph: {
    ...ogBase,
    title: "Mahjong Table Etiquette and Disputes | Las Vegas Mahjong",
    description: "Can I take back a discard? What counts as table talk? How are disputes resolved? Etiquette rules for American Mahjong.",
    url: "https://www.lasvegasmahj.com/rules/etiquette",
    images: [OG_HERO],
  },
};

const QA = ETIQUETTE.qa;

const schema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: QA.map(({ q, a }) => ({
    "@type": "Question",
    name: q,
    acceptedAnswer: { "@type": "Answer", text: a },
  })),
};

export default function EtiquettePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: "https://www.lasvegasmahj.com" }, { "@type": "ListItem", position: 2, name: "American Mahjong Rules", item: "https://www.lasvegasmahj.com/rules" }, { "@type": "ListItem", position: 3, name: "Etiquette and Disputes", item: "https://www.lasvegasmahj.com/rules/etiquette" }] }).replace(/</g, "\\u003c") }} />
      <SubpageNav />
      <main id="main-content" className="page">
        <section className="page-hero page-hero--center rule-hero">
          <div className="container container--mid">
            <Link href="/rules" className="rule-back">All Rules Topics</Link>
            <p className="section-label">American Mahjong Rules</p>
            <h1>
              Etiquette and <span className="accent-pink">Disputes</span>
            </h1>
            <p className="lead">
              Table manners, dispute resolution, and the difference between house rules and official rules.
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
                Good etiquette comes naturally once you have played a few real games. Join an open play session and we&rsquo;ll model the whole thing.
              </p>
              <div className="btn-row">
                <Link href="/mahjong-open-play-las-vegas" className="btn-primary">Find Open Play</Link>
              </div>
            </div>
          </div>
        </section>

        <section className="section section--deep section--tight">
          <div className="container container--prose">
            <p className="rule-more-label">Other rules topics:</p>
            <div className="rule-more">
              {["jokers", "charleston", "calling-tiles", "the-card", "winning", "scoring", "dead-hands"].map((slug) => (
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
