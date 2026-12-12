import type { Metadata } from "next";
import { ogBase, studioOgImage } from "@/lib/og";
import SubpageNav from "@/components/subpage-nav";
import Footer from "@/components/footer";
import PageHero from "@/components/ui/page-hero";
import TrustStrip from "@/components/ui/trust-strip";
import SectionHead from "@/components/ui/section-head";
import QaList from "@/components/ui/qa-list";
import Photo from "@/components/ui/photo";
import CtaBand from "@/components/ui/cta-band";
import { OPEN_PLAY_PLAYERS, SEVENS_OPEN_PLAY } from "@/lib/studio-photos";
import { OPEN_PLAY_SERVICE } from "@/lib/schema";
import { OPEN_PLAY_PRICE_LINE } from "@/lib/pricing";

/**
 * The page for "mahjong open play Las Vegas": what Social Open Play is and how it runs, for
 * anyone who already plays. Visiting players have their own page, /play-mahjong-las-vegas,
 * which this one links to rather than repeats. Operating facts (room, level, registration,
 * card, prices) are the owner's, 2026-09-29; prices come from lib/pricing.ts only.
 */

export const metadata: Metadata = {
  // Absolute: with the brand suffix the title runs past what a results page shows.
  title: { absolute: "Mahjong Open Play Las Vegas | Social American Mahjong" },
  description:
    "Mahjong open play in Las Vegas: social American Mahjong in Lucky Sevens at our studio inside Lucky Hare, for players who know the game. Book online.",
  alternates: { canonical: "https://www.lasvegasmahj.com/mahjong-open-play-las-vegas" },
  openGraph: {
    ...ogBase,
    title: "Mahjong Open Play Las Vegas | Social American Mahjong",
    description: "Social American Mahjong in the Lucky Sevens room at the Las Vegas Mahjong Studio, for players who already know the game. Come solo or with friends.",
    url: "https://www.lasvegasmahj.com/mahjong-open-play-las-vegas",
    images: [studioOgImage(SEVENS_OPEN_PLAY)],
  },
};

// A Service of the one business, not an organization of its own: the old SportsOrganization
// node named a second entity with a city-only address, which competed with #business.
const jsonLd = {
  "@context": "https://schema.org",
  ...OPEN_PLAY_SERVICE,
  provider: { "@id": "https://www.lasvegasmahj.com/#business" },
  areaServed: { "@type": "City", name: "Las Vegas" },
};

const goodToKnow = [
  { title: "Price", body: OPEN_PLAY_PRICE_LINE },
  { title: "Registration", body: "Required in advance. Book your seat for a session on the schedule. Spots are limited, with a waitlist when a session fills." },
  { title: "What to bring", body: "Your current National Mah Jongg League card. Tiles, racks and mats are waiting at the studio." },
  { title: "Who can play", body: "Players who already know American Mahjong and are comfortable playing independently." },
  { title: "Come as you are", body: "On your own or with friends. You do not need to bring a full table." },
];

const [priceItem, ...knowItems] = goodToKnow;

const reasons = [
  { title: "Stay Sharp", desc: "American Mahjong is a genuinely brain-stimulating game. Strategy, memory, pattern recognition: every session works your mind." },
  { title: "Meet People", desc: "Las Vegas is a city of transplants and newcomers. Open Play is an easy way to meet other players and make friends in the Valley." },
  { title: "Your Tablescape", desc: "Pick a mat, racks and a set of tiles from the studio's collection and set up the table you want to play at." },
  { title: "Keep Playing", desc: "More hands with more players is how your game keeps growing." },
];

const faqs = [
  {
    q: "What is mahjong open play?",
    a: "Social American Mahjong: two hours of play with other players at our studio, using the current National Mah Jongg League card. It is a chance to play, not a lesson.",
  },
  {
    q: "Do I need to know how to play before I come?",
    a: "Yes. Open Play is for players who already know American Mahjong and are comfortable playing independently. New to the game? Start with Mahj 101.",
  },
  {
    q: "How much does Open Play cost?",
    a: `${OPEN_PLAY_PRICE_LINE}. You pay when you book your seat.`,
  },
  {
    q: "Do I need a group to join?",
    a: "No. Come on your own or with friends. You do not need to bring a full table.",
  },
  {
    q: "What should I bring to Open Play?",
    a: "Your current National Mah Jongg League card. The studio has tiles, racks and mats to choose from.",
  },
  {
    q: "Where is Open Play held?",
    a: "Primarily in Lucky Sevens, the playing room at the Las Vegas Mahjong Studio inside Lucky Hare, 8687 W. Sahara Avenue, Suite 200, Las Vegas, NV 89117.",
  },
  {
    q: "How do I sign up for Open Play?",
    a: "Advance registration is required. Choose a session on our schedule and book your seat online.",
  },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

export default function MahjongOpenPlayLasVegas() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: "https://www.lasvegasmahj.com" }, { "@type": "ListItem", position: 2, name: "Mahjong Open Play Las Vegas", item: "https://www.lasvegasmahj.com/mahjong-open-play-las-vegas" }] }).replace(/</g, "\\u003c") }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema).replace(/</g, "\\u003c") }} />
      <SubpageNav />

      <main id="main-content" className="page">
        <PageHero
          label={<>Lucky Sevens &middot; Inside Lucky Hare &middot; West Sahara</>}
          title={<>Mahjong <span className="accent-green openplay-keep">Open Play</span> <span className="openplay-keep">in Las Vegas</span></>}
          lead="Social American Mahjong at the Las Vegas Mahjong Studio. Book a seat, bring your current National Mah Jongg League card, and sit down to play in Lucky Sevens, our playing room. Come on your own or with friends; you do not need a full table."
          photo={{
            src: OPEN_PLAY_PLAYERS.src,
            alt: OPEN_PLAY_PLAYERS.alt,
            width: OPEN_PLAY_PLAYERS.width,
            height: OPEN_PLAY_PLAYERS.height,
            ratio: "1 / 1",
            focus: "center 45%",
          }}
        >
          <a href="/schedule?show=open-play#calendar" className="btn-primary">See Open Play Dates</a>
        </PageHero>

        <TrustStrip />

        {/* WHAT IS OPEN PLAY */}
        <section className="section section--deep">
          <div className="container split split--aside split--top">
            <SectionHead label="What to Expect" title={<>What Is <span className="accent-pink">Open Play?</span></>} />
            <div className="prose">
              <p>
                Open Play is social American Mahjong: a relaxed two hours at the table with other players, played with the current National Mah Jongg League card. It is not a lesson. You come to play, and help is there if you want it.
              </p>
              <p>
                Open Play happens primarily in Lucky Sevens, the playing room at{" "}
                <a href="/studio">our studio inside Lucky Hare</a>, 8687 W. Sahara Avenue, Suite 200. When you arrive, you pick a mat, racks and a set of tiles from the studio&rsquo;s collection.
              </p>
              <p>
                It is for players who already know American Mahjong and are comfortable playing independently. New to the game? Start with Mahj 101 in our{" "}
                <a href="/mahjong-lessons-las-vegas">mahjong lessons</a>.
              </p>
              <p>
                In town for a few days? Here is how to{" "}
                <a href="/play-mahjong-las-vegas">play mahjong while visiting Las Vegas</a>.
              </p>
            </div>
          </div>
        </section>

        {/* GOOD TO KNOW */}
        <section className="section section--mid">
          <div className="container split split--aside split--top openplay-good">
            <div>
              <SectionHead label="Before You Come" title={<>Good to <span className="accent-pink">Know</span></>} />
              <div className="card card--accent openplay-price">
                <h3>{priceItem.title}</h3>
                <p className="openplay-price-line">{priceItem.body}</p>
                <a href="/schedule?show=open-play#calendar" className="btn-primary">See Open Play Dates</a>
              </div>
            </div>
            <div className="grid-2 openplay-know">
              {knowItems.map((item) => (
                <div key={item.title} className="card">
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* COMMUNITY PHOTO */}
        <section className="section section--deep">
          <div className="container split">
            <SectionHead
              label="At the Studio"
              title={<>This Is What <span className="accent-green">Open Play</span> Looks Like</>}
              lead="Real players at real tables during Social Open Play at the studio."
            />
            <Photo
              src={SEVENS_OPEN_PLAY.src}
              alt={SEVENS_OPEN_PLAY.alt}
              width={SEVENS_OPEN_PLAY.width}
              height={SEVENS_OPEN_PLAY.height}
              sizes="(max-width: 599px) calc(100vw - 40px), (max-width: 860px) 100vw, 520px"
            />
          </div>
        </section>

        {/* WHY JOIN */}
        <section className="section section--mid">
          <div className="container container--mid">
            <SectionHead label="Why Come" title={<>More Than a <span className="accent-green">Game</span></>} />
            <div className="openplay-reasons">
              {reasons.map((item) => (
                <div key={item.title} className="qa">
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="section section--deep">
          <div className="container container--prose">
            <SectionHead label="Questions?" title={<>FAQ: <span className="accent-pink">Open Play</span></>} />
            <QaList items={faqs} />
          </div>
        </section>

        {/* UPCOMING SESSIONS CTA */}
        <CtaBand
          title={<>Find Your Next <span className="accent-pink">Game</span></>}
          lead="Open Play dates are on the schedule, alongside classes and special events at the studio."
        >
          <a href="/schedule?show=open-play#calendar" className="btn-primary">See Open Play Dates</a>
          <a href="/mahjong-lessons-las-vegas" className="btn-outline">Learn First</a>
        </CtaBand>
      </main>

      <Footer />
    </>
  );
}
