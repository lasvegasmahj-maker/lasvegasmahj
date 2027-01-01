import type { Metadata } from "next";
import { ogBase, OG_HERO } from "@/lib/og";
import Link from "next/link";
import SubpageNav from "@/components/subpage-nav";
import Footer from "@/components/footer";

export const metadata: Metadata = {
  title: { absolute: "American Mahjong Rules Guide | Las Vegas Mahjong" },
  description:
    "Complete American Mahjong rules guide: jokers, the charleston, calling tiles, scoring, dead hands, and more, answered plainly.",
  alternates: { canonical: "https://www.lasvegasmahj.com/rules" },
  openGraph: {
    ...ogBase,
    title: "American Mahjong Rules Guide | Las Vegas Mahjong",
    description: "Every common American Mahjong rules question, answered plainly. Jokers, charleston, scoring, dead hands, and more.",
    url: "https://www.lasvegasmahj.com/rules",
    images: [OG_HERO],
  },
};

const schema = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: "American Mahjong Rules Guide",
  description: "Complete American Mahjong rules guide by Shauna of Las Vegas Mahjong.",
  url: "https://www.lasvegasmahj.com/rules",
  author: { "@type": "Person", "@id": "https://www.lasvegasmahj.com/about#shauna", name: "Shauna", url: "https://www.lasvegasmahj.com/about" },
  publisher: { "@type": "Organization", "@id": "https://www.lasvegasmahj.com/#business", name: "Las Vegas Mahjong", url: "https://www.lasvegasmahj.com" },
};

const CATEGORIES = [
  {
    slug: "jokers",
    title: "Jokers",
    desc: "The most-debated topic at any mahjong table. When can jokers be used, swapped, and claimed?",
    count: 8,
    highlight: true,
  },
  {
    slug: "charleston",
    title: "The Charleston",
    desc: "How many passes, blind passes, courtesy passes, and what happens when you pass wrong.",
    count: 7,
    highlight: false,
  },
  {
    slug: "calling-tiles",
    title: "Calling Tiles",
    desc: "Pungs, kongs, priority, and what happens when two players call the same discard.",
    count: 7,
    highlight: false,
  },
  {
    slug: "the-card",
    title: "Reading the Card",
    desc: "How to read the NMJL card, what the symbols mean, and how to choose your hand.",
    count: 6,
    highlight: false,
  },
  {
    slug: "winning",
    title: "Winning",
    desc: "What makes a valid mahjong, self-drawn wins, false mahjong, and wall games.",
    count: 8,
    highlight: false,
  },
  {
    slug: "scoring",
    title: "Scoring and Payment",
    desc: "Who pays, how much, doubles, joker-free bonuses, and wall game settlements.",
    count: 6,
    highlight: false,
  },
  {
    slug: "dead-hands",
    title: "Dead Hands",
    desc: "What kills a hand, when it can be saved, and whether a dead hand player still pays.",
    count: 5,
    highlight: false,
  },
  {
    slug: "etiquette",
    title: "Etiquette and Disputes",
    desc: "Table talk, taking back discards, resolving disputes, and house rules vs. NMJL rules.",
    count: 6,
    highlight: false,
  },
];

const breadcrumb = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://www.lasvegasmahj.com" },
    { "@type": "ListItem", position: 2, name: "American Mahjong Rules", item: "https://www.lasvegasmahj.com/rules" },
  ],
};

const collectionSchema = {
  ...schema,
  mainEntity: {
    "@type": "ItemList",
    itemListElement: CATEGORIES.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.title,
      url: `https://www.lasvegasmahj.com/rules/${c.slug}`,
    })),
  },
};

export default function RulesIndexPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionSchema).replace(/</g, "\\u003c") }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb).replace(/</g, "\\u003c") }} />
      <SubpageNav />

      <main id="main-content" className="page">
        <section className="page-hero page-hero--center">
          <div className="container container--mid">
            <p className="section-label">Every Common Question, Answered</p>
            <h1>
              American Mahjong <span className="accent-pink">Rules Guide</span>
            </h1>
            <p className="lead">
              Real answers to the questions that come up mid-game. Written the way I&rsquo;d answer them at the table: no ambiguity, no legalese.
            </p>
            <p className="note rules-hero-note">
              Based on American Mahjong played with the NMJL card. Rules are updated annually when the new card releases.
            </p>
          </div>
        </section>

        <section className="section section--mid">
          <div className="container">
            <div className="rules-grid">
              {CATEGORIES.map((cat) => (
                <Link key={cat.slug} href={`/rules/${cat.slug}`} className={`card rules-card${cat.highlight ? " card--accent" : ""}`}>
                  <h2 className="card-title">{cat.title}</h2>
                  <p>{cat.desc}</p>
                  <span className="card-cue">{cat.count} questions</span>
                </Link>
              ))}
            </div>

            <div className="ask-callout">
              <p>
                <strong>Mid-game and cannot find it?</strong>
                Ask a rules question in plain English and get a direct answer, with follow-ups.
              </p>
              <Link href="/ask" className="btn-outline">Ask a Mahjong Rule</Link>
            </div>
          </div>
        </section>

        <section className="cta-band">
          <div className="container container--mid">
            <p className="section-label">Still confused?</p>
            <h2 className="section-title">
              Learn It Right the <span className="accent-green">First Time</span>
            </h2>
            <p className="lead">
              Most rule confusion disappears after one lesson. Las Vegas players can book a beginner or intermediate session; online answers only go so far.
            </p>
            <div className="btn-row">
              <Link href="/mahjong-lessons-las-vegas" className="btn-primary">Book a Lesson</Link>
              <a href="https://findmymahjgame.com/states" target="_blank" rel="noopener noreferrer" className="btn-outline">
                Find Players Near You
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
