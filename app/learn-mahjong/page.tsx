import type { Metadata } from "next";
import type { ReactNode } from "react";
import { ogBase, OG_HERO } from "@/lib/og";
import SubpageNav from "@/components/subpage-nav";
import Footer from "@/components/footer";
import PageHero from "@/components/ui/page-hero";
import CtaBand from "@/components/ui/cta-band";

export const metadata: Metadata = {
  title: "How to Learn American Mahjong",
  description:
    "New to mahjong? This beginner's guide covers the tiles, the NMJL card, how to play your first hand, and where to take lessons in Las Vegas.",
  alternates: { canonical: "https://www.lasvegasmahj.com/learn-mahjong" },
  openGraph: {
    ...ogBase,
    type: "article",
    title: "How to Learn American Mahjong | Complete Beginner's Guide",
    description: "Everything you need to start playing American Mahjong: the tiles, the card, your first hand, and where to find lessons near you.",
    url: "https://www.lasvegasmahj.com/learn-mahjong",
    images: [OG_HERO],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "How to Learn American Mahjong: A Complete Beginner's Guide",
  description: "The complete beginner's guide to learning American Mahjong: tiles, the NMJL card, how to play, and how to find lessons near you.",
  author: { "@type": "Person", "@id": "https://www.lasvegasmahj.com/about#shauna", name: "Shauna", url: "https://www.lasvegasmahj.com/about" },
  publisher: { "@type": "Organization", "@id": "https://www.lasvegasmahj.com/#business", name: "Las Vegas Mahjong", url: "https://www.lasvegasmahj.com" },
  mainEntityOfPage: "https://www.lasvegasmahj.com/learn-mahjong",
};

const affiliates = [
  { name: "Oh My Mahjong", url: "https://ohmymahjong.com?sca_ref=9661578.Ks3olHSQzr", desc: "My favorite source for mahjong sets, accessories, and gifts. Huge selection, beautiful quality.", discount: "10% off with code LASVEGASMAHJ" },
  { name: "Bespoke Mahjong", url: "https://www.bespokemahjong.com?sca_ref=10595326.4agm2llL78", desc: "Custom, personalized mahjong sets, perfect if you want something truly unique.", discount: "10% off with code LASVEGASMAHJ" },
  { name: "Mahjongg Maven", url: "https://mahjonggmaven.com/?ref=Lasvegasmahj", desc: "Everything a new player needs: sets, bags, tile holders, and accessories.", discount: "10% off with code LASVEGASMAHJ" },
  { name: "My Fair Mahjong", url: "https://myfairmahjong.com/LASVEGASMAHJ", desc: "Gorgeous sets and accessories with a beautiful, elegant aesthetic.", discount: "Discount with code LASVEGASMAHJ" },
  { name: "Peace Love Mahjong", url: "https://peacelovemahjong.com/?ref=LASVEGASMAHJ", desc: "Modern, fashionable sets and accessories for players who want their gear to match their style.", discount: "10% off with code LASVEGASMAHJ" },
  { name: "Bird Bam Boutique", url: "https://www.bambirdboutique.com/lasvegasmahj", desc: "Mahjong-themed apparel, accessories, and lifestyle products. Fun gifts beyond tiles.", discount: "10% off with code LASVEGASMAHJ" },
];

const startSteps: { title: string; desc: ReactNode }[] = [
  {
    title: "Take a Lesson",
    desc: (
      <>
        Taking lessons is the best and fastest way to learn. Most students go from zero to playing without an instructor in 2-3 lessons. Trying to learn from videos or books takes weeks. If you&rsquo;re in Las Vegas,{" "}
        <a href="/mahjong-lessons-las-vegas" className="text-link">that&rsquo;s us</a>.
      </>
    ),
  },
  { title: "Get a Set", desc: "You don't need your own set to learn; instructors and groups provide them. But once you're hooked, you'll want your own. See our recommended sets below." },
  { title: "Buy the NMJL Card", desc: "The card costs about $14/year and can be ordered from the National Mah Jongg League website. A new card releases every spring." },
  { title: "Join a Group or Open Play", desc: "Playing with others is how you actually get good. Find players and local groups near you at findmymahjgame.com, and once you know the basics, join Social Open Play at our Las Vegas studio." },
];

export default function LearnMahjong() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: "https://www.lasvegasmahj.com" }, { "@type": "ListItem", position: 2, name: "Learn Mahjong", item: "https://www.lasvegasmahj.com/learn-mahjong" }] }).replace(/</g, "\\u003c") }} />
      <SubpageNav />

      <main id="main-content" className="page learn-guide">
        <PageHero
          label="Start Here"
          title={<>How to Learn <span className="accent-green">American Mahjong</span></>}
          lead={<>A complete beginner&rsquo;s guide: from &ldquo;what even is mahjong?&rdquo; to playing your first winning hand.</>}
        >
          <a href="/mahjong-lessons-las-vegas" className="btn-primary">Book a Lesson in Las Vegas</a>
        </PageHero>

        {/* THE GAME AND THE TILES */}
        <section className="section section--mid">
          <div className="container learn-chapters">
            <div className="split split--aside split--top">
              <div className="section-head">
                <h2 className="section-title">What Is <span className="accent-green">American Mahjong?</span></h2>
              </div>
              <div className="prose">
                <p>
                  American Mahjong is a tile-based game played by four players, each building a hand of 14 tiles toward a winning combination. It&rsquo;s a game of strategy, memory, and a little luck, and it&rsquo;s one of the fastest-growing social games in the United States.
                </p>
                <p>
                  Unlike the Chinese or Hong Kong versions you might have seen, American Mahjong is played using the <strong>National Mah Jongg League (NMJL) card</strong>, a card that changes every year and contains all the winning hands for that year&rsquo;s play. This is the version taught and played at most mahjong groups, clubs, and events across the US.
                </p>
              </div>
            </div>

            <div>
              <div>
                <div className="section-head">
                  <h2 className="section-title">The <span className="accent-pink">Tiles</span></h2>
                </div>
                <div className="prose">
                  <p>A standard American Mahjong set has 152 tiles, divided into several categories:</p>
                  <ul className="learn-tiles">
                    <li><strong>Bams (Bamboo):</strong> numbered 1-9, shown with bamboo stalks</li>
                    <li><strong>Craks (Characters):</strong> numbered 1-9, shown with Chinese characters</li>
                    <li><strong>Dots:</strong> numbered 1-9, shown with circles</li>
                    <li><strong>Winds:</strong> North, South, East, West</li>
                    <li><strong>Dragons:</strong> Red (Crak), Green (Bam), White (Soap)</li>
                    <li><strong>Flowers:</strong> a flower is a flower is a flower; all are interchangeable</li>
                    <li><strong>Jokers:</strong> wild tiles, unique to American Mahjong</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* THE CARD AND THE GAME */}
        <section className="section section--deep">
          <div className="container learn-chapters">
            <div className="split split--aside split--top">
              <div className="section-head">
                <h2 className="section-title">The <span className="accent-green">NMJL Card</span></h2>
              </div>
              <div className="prose">
                <p>
                  The NMJL card is updated every year and lists all the valid winning hands for that year. Learning to read the card, and choosing which hands to build toward, is the core skill of American Mahjong.
                </p>
                <p>
                  The card is organized into categories (Like Numbers, Quints, Consecutive Run, etc.) and shows each hand as a row of tiles; the card&rsquo;s key defines a Pair as 2 like tiles, a Pung as 3, a Kong as 4, a Quint as 5, and a Sextet as 6. It looks intimidating at first, but it gets easier with practice.
                </p>
              </div>
            </div>

            <div>
              <div>
                <div className="section-head">
                  <h2 className="section-title">How a Game <span className="accent-pink">Works</span></h2>
                </div>
                <div className="prose">
                  <p>
                    Each player starts with 13 tiles (except East, the dealer, who starts with 14). You take turns drawing and discarding tiles, trying to build one of the hands on the NMJL card. When you complete a hand, you call &ldquo;Mahjong!&rdquo; and win the hand.
                  </p>
                </div>
                <div className="ask-callout">
                  <p>
                    <strong>Stuck on a rule at the table?</strong>
                    Ask a question like &ldquo;can I use a joker in a pair?&rdquo; and get a direct answer.
                  </p>
                  <a href="/ask" className="btn-outline">Ask a Mahjong Rule</a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* HOW TO GET STARTED */}
        <section className="section section--mid">
          <div className="container">
            <div className="section-head">
              <h2 className="section-title">How to Get <span className="accent-green">Started</span></h2>
            </div>
            {/* Written out (not the Steps component) because step 01 holds a link. */}
            <ol className="steps steps--cols">
              {startSteps.map((step, i) => (
                <li className="step" key={step.title}>
                  <span className="step-num" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <h3>{step.title}</h3>
                    <p>{step.desc}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* AFFILIATE SECTION */}
        <section className="section section--deep">
          <div className="container">
            <div className="section-head">
              <h2 className="section-title">Recommended Mahjong <span className="accent-pink">Sets & Accessories</span></h2>
              <p className="note">As an affiliate partner, I earn a small commission on purchases at no extra cost to you.</p>
            </div>
            <div className="grid-3">
              {affiliates.map(a => (
                <a key={a.name} href={a.url} target="_blank" rel="sponsored noopener noreferrer" className="card learn-partner">
                  <h3>{a.name}</h3>
                  <p>{a.desc}</p>
                  <span className="card-cue">{a.discount}</span>
                </a>
              ))}
            </div>
            <div className="learn-code">
              <p>
                Use code <strong>LASVEGASMAHJ</strong> at checkout for discounts at most of our affiliate partners.
              </p>
              <a href="/mahjong-sets-guide" className="btn-text">Read the Full Sets Guide</a>
            </div>
          </div>
        </section>

        <CtaBand
          title={<>Learn Mahjong in <span className="accent-pink">Las Vegas</span></>}
          lead={
            <>
              If you&rsquo;re in the Las Vegas Valley, I&rsquo;d love to be your instructor. I offer beginner lessons (MAHJ101), intermediate lessons (MAHJ102), advanced lessons (MAHJ103), private lessons, and Social Open Play at our studio in Las Vegas. Start with MAHJ101 and build your skills through practice and our follow-on classes.
            </>
          }
        >
          <a href="/mahjong-lessons-las-vegas" className="btn-primary">Book a Lesson in Las Vegas</a>
          <a href="/schedule" className="btn-outline">See Upcoming Events</a>
        </CtaBand>
      </main>

      <Footer />
    </>
  );
}
