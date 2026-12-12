import type { Metadata } from "next";
import { ogBase, OG_HERO } from "@/lib/og";
import SubpageNav from "@/components/subpage-nav";
import Footer from "@/components/footer";
import PageHero from "@/components/ui/page-hero";
import SectionHead from "@/components/ui/section-head";
import QaList from "@/components/ui/qa-list";
import Photo from "@/components/ui/photo";
import CtaBand from "@/components/ui/cta-band";

export const metadata: Metadata = {
  title: "Best Mahjong Sets 2026 | Buying Guide",
  description:
    "An honest guide to the best American mahjong sets, with exclusive discount codes for every budget. Updated for 2026.",
  alternates: { canonical: "https://www.lasvegasmahj.com/mahjong-sets-guide" },
  openGraph: {
    ...ogBase,
    type: "article",
    title: "Best Mahjong Sets 2026 | An Honest Buying Guide",
    description: "An honest guide to the best American mahjong sets and accessories, with exclusive discount codes. All budgets covered.",
    url: "https://www.lasvegasmahj.com/mahjong-sets-guide",
    images: [OG_HERO],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Best American Mahjong Sets 2026: An Honest Buying Guide",
  description: "An honest guide to the best American mahjong sets and accessories, with exclusive discount codes.",
  author: { "@type": "Person", "@id": "https://www.lasvegasmahj.com/about#shauna", name: "Shauna", url: "https://www.lasvegasmahj.com/about" },
  publisher: { "@type": "Organization", "@id": "https://www.lasvegasmahj.com/#business", name: "Las Vegas Mahjong", url: "https://www.lasvegasmahj.com" },
  mainEntityOfPage: "https://www.lasvegasmahj.com/mahjong-sets-guide",
};

const sets = [
  {
    name: "Oh My Mahjong",
    logo: "/logos/ohmymahjong.svg",
    url: "https://ohmymahjong.com?sca_ref=9661578.Ks3olHSQzr",
    site: "ohmymahjong.com",
    badge: "My #1 Pick",
    best: "Best overall selection",
    desc: "Oh My Mahjong is my go-to recommendation for almost every student. They offer a wide range of sets from beginner-friendly to luxury, all with beautiful tile quality. Their customer service is excellent and their designs are consistently stunning.",
    pros: ["Widest selection of styles and price points", "Excellent tile quality", "Fast shipping", "Great for gifts", "Accessories galore"],
    code: "LASVEGASMAHJ",
    discount: "10% off your order",
  },
  {
    name: "Bespoke Mahjong",
    logo: "/logos/bespoke.webp",
    url: "https://www.bespokemahjong.com?sca_ref=10595326.4agm2llL78",
    site: "bespokemahjong.com",
    badge: "Best for Beginners",
    best: "Best beautiful first set to invest in",
    desc: "If you'd rather buy one gorgeous set you'll love for years than start with something basic, Bespoke is where I send new players. Their ready-made sets are beautifully designed and built to last, with nothing to assemble or design. It's a premium first set, not a budget one, but it may be the only one you ever need.",
    pros: ["Beautiful ready-made designer sets", "Premium, durable tiles", "Nothing to assemble or customize", "A first set you won't outgrow"],
    code: "LASVEGASMAHJ",
    discount: "10% off",
  },
  {
    name: "Mini Mahjer",
    logo: "/logos/minimahjer.webp",
    url: "https://minimahjer.com?sca_ref=11310244.mc7Mmov3WzzM",
    site: "minimahjer.com",
    badge: "Best for Kids",
    best: "Best for kids and brand-new beginners",
    desc: "Mini Mahjer is the set I point parents and grandparents to when they want to bring the kids to the table. It is the first game built to teach children American Mahjong, with kid-friendly tiles and simplified Beginner, Intermediate, and Advanced cards that grow with the player. Designed for ages 6 and up, it is also a gentle on-ramp for adult beginners who want to learn the basics before moving up to a full set.",
    pros: ["Built to teach kids American Mahjong", "Kid-friendly tiles and racks", "Simplified Beginner, Intermediate, and Advanced cards", "Great for ages 6+ and adult beginners"],
    code: "",
    discount: "",
  },
  {
    name: "Mahjongg Maven",
    logo: "/logos/maven.jpg",
    url: "https://mahjonggmaven.com/?ref=Lasvegasmahj",
    site: "mahjonggmaven.com",
    badge: "Most Customizable",
    best: "Best for custom, made-to-order sets",
    desc: "Mahjongg Maven is where I send players who want to make a set their own. You can design your own set, choose your tiles, racks, and case, and even add customized jokers. They've been at this for nearly 30 years, and the personalization options and quality are hard to beat.",
    pros: ["Design-your-own custom sets", "Customized jokers", "Choose your tiles, racks, and case", "Nearly 30 years in the craft"],
    code: "LASVEGASMAHJ",
    discount: "10% off",
  },
  {
    name: "Peace Love Mahjong",
    logo: "/logos/peacelovemahjong.avif",
    url: "https://peacelovemahjong.com/?ref=LASVEGASMAHJ",
    site: "peacelovemahjong.com",
    badge: "Best for Travel",
    best: "Best travel and portable sets",
    desc: "Peace Love Mahjong is my pick for players on the go. Their travel sets and crossbody travel bags make it easy to bring your game anywhere, and the modern, fresh designs are a bonus. Great for snowbirds, trips, and game nights out.",
    pros: ["Dedicated travel sets and bags", "Crossbody travel cases", "Modern, fresh designs", "Easy to pack and play anywhere"],
    code: "LASVEGASMAHJ",
    discount: "10% off",
  },
  {
    name: "My Fair Mahjong",
    logo: "/logos/myfairmahjong.webp",
    url: "https://myfairmahjong.com/LASVEGASMAHJ",
    site: "myfairmahjong.com",
    badge: "Best for Gifts",
    best: "Best for an elegant gift",
    desc: "My Fair Mahjong has a refined, elegant look that feels luxurious without the highest price tag, and it arrives beautifully packaged. When a student asks what to give the mahjong lover who has everything, this is my answer: lovely on the table and a treat to unwrap.",
    pros: ["Elegant, classic designs", "Beautiful gift packaging", "Great mid-range pricing", "A standout present"],
    code: "LASVEGASMAHJ",
    discount: "Discount applied at link",
  },
  {
    name: "Bird Bam Boutique",
    logo: "/logos/birdbam.svg",
    url: "https://www.bambirdboutique.com/lasvegasmahj",
    site: "bambirdboutique.com",
    badge: "Best Accessories",
    best: "Best mats, bags, and game-night accessories",
    desc: "Bird Bam Boutique is my go-to for the extras that make game night better: mats, bags, racks and pushers, and the little essentials, plus tile sets and fun gift pieces. Once you have your tiles, this is where you round out your setup.",
    pros: ["Mats, bags, racks, and pushers", "Tile sets and bundles", "Game-night essentials", "Great gift accessories"],
    code: "LASVEGASMAHJ",
    discount: "10% off",
  },
];

const quickPicks = [
  { label: "Best Overall", pick: "Oh My Mahjong", url: "https://ohmymahjong.com?sca_ref=9661578.Ks3olHSQzr" },
  { label: "Best for Beginners", pick: "Bespoke Mahjong", url: "https://www.bespokemahjong.com?sca_ref=10595326.4agm2llL78" },
  { label: "Best for Kids", pick: "Mini Mahjer", url: "https://minimahjer.com?sca_ref=11310244.mc7Mmov3WzzM" },
  { label: "Best Custom Set", pick: "Mahjongg Maven", url: "https://mahjonggmaven.com/?ref=Lasvegasmahj" },
  { label: "Best Travel Set", pick: "Peace Love Mahjong", url: "https://peacelovemahjong.com/?ref=LASVEGASMAHJ" },
  { label: "Best Gift", pick: "My Fair Mahjong", url: "https://myfairmahjong.com/LASVEGASMAHJ" },
  { label: "Best Accessories", pick: "Bird Bam Boutique", url: "https://www.bambirdboutique.com/lasvegasmahj" },
];

const buyerQuestions = [
  { q: "How many tiles does an American Mahjong set have?", a: "American Mahjong sets have 152 tiles. Make sure any set you buy is specifically for American Mahjong, not Chinese or other versions." },
  { q: "What's the difference between $50 and $300 sets?", a: "Mostly materials and aesthetics. Budget sets use plastic tiles with printed designs. Premium sets use heavier tiles with embossed or inlaid designs that feel great in hand. Both play identically." },
  { q: "Do I need a case?", a: "Yes. A case keeps your tiles organized and protected. Most sets come with one. Look for a case with dividers and a soft interior." },
  { q: "Do I need to buy the NMJL card separately?", a: "Yes, always. The NMJL card is sold separately at nmjl.org for about $14. It changes every year and must be purchased fresh each spring." },
];

export default function MahjongSetsGuide() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: "https://www.lasvegasmahj.com" }, { "@type": "ListItem", position: 2, name: "Best Mahjong Sets", item: "https://www.lasvegasmahj.com/mahjong-sets-guide" }] }).replace(/</g, "\\u003c") }} />
      <SubpageNav />

      <main id="main-content" className="page sets-guide">
        <PageHero
          title={<>Best Mahjong Sets <span className="accent-pink">2026</span></>}
          lead={
            <>
              An honest guide from an instructor who has used them all. No fluff, just the sets I actually recommend to my students, with exclusive discount codes.
              <span className="sets-disclosure">Some links are affiliate links. I earn a small commission at no extra cost to you.</span>
            </>
          }
          photo={{
            src: "/lvm-tiles-face-up-on-mat.jpg",
            alt: "American Mahjong tiles face up on a mat, including Bams, Craks, Dots, wind tiles, a flower and a joker.",
            width: 1800,
            height: 1350,
            ratio: "4 / 3",
          }}
        />

        {/* QUICK PICKS */}
        <section className="section section--deep section--tight">
          <div className="container split split--aside split--top">
            <div className="section-head">
              <h2 className="section-title">Quick <span className="accent-green">Picks</span></h2>
              <p className="sets-code-line">
                Use code <span className="sets-code">LASVEGASMAHJ</span> for 10% off at checkout.
              </p>
            </div>
            <ul className="sets-picks">
              {quickPicks.map(item => (
                <li key={item.label}>
                  <span>{item.label}</span>
                  <a href={item.url} target="_blank" rel="sponsored noopener noreferrer" className="sets-ext">{item.pick}</a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* FULL REVIEWS */}
        <section className="section section--mid">
          <div className="container container--mid">
            <SectionHead label="Full Reviews" title={<>The <span className="accent-green">Full Breakdown</span></>} />
            <div className="stack">
              {sets.map((set, i) => (
                <div key={set.name} className={i === 0 ? "card card--accent sets-review" : "card sets-review"}>
                  <div className="sets-review-main">
                    <div className="sets-review-head">
                      {/* The partner's own logo, the same file the homepage shop shows. The name beside it carries the meaning. */}
                      <img className="sets-review-logo" src={set.logo} alt="" width={300} height={120} loading="lazy" decoding="async" />
                      <h3>{set.name}</h3>
                      <span className={i === 0 ? "pill" : "pill pill--outline"}>{set.badge}</span>
                    </div>
                    <p className="sets-review-best">{set.best}</p>
                    <p>{set.desc}</p>
                  </div>
                  <ul className="checklist">
                    {set.pros.map(pro => (
                      <li key={pro}>{pro}</li>
                    ))}
                  </ul>
                  <div className="sets-review-foot">
                    <a href={set.url} target="_blank" rel="sponsored noopener noreferrer" className={i === 0 ? "btn-primary btn-sm sets-ext" : "btn-outline btn-sm sets-ext"}>Shop {set.name}</a>
                    {set.code ? (
                      <span className="sets-review-code">Code: <strong>{set.code}</strong> · {set.discount}</span>
                    ) : null}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* WHAT TO LOOK FOR */}
        <section className="section section--deep">
          <div className="container split split--top">
            <div>
              <SectionHead label={<>Buyer&rsquo;s Guide</>} title={<>What to Look <span className="accent-pink">For</span></>} />
              <QaList items={buyerQuestions} />
            </div>
            <Photo
              src="/lvm-joker-tile-in-hand.jpg"
              alt="A hand holds a joker tile above a spread of mahjong tiles."
              width={2000}
              height={1350}
              ratio="4 / 5"
              focus="38% center"
              className="sets-look-photo"
              sizes="(max-width: 608px) calc(100vw - 40px), (max-width: 860px) 560px, (max-width: 1200px) 74vw, 884px"
            />
          </div>
        </section>

        <CtaBand
          title={<>Ready to <span className="accent-green">Play?</span></>}
          lead={<>Got your set? Now learn to use it! Book a beginner lesson in Las Vegas and you&rsquo;ll play a game in your first lesson.</>}
        >
          <a href="/mahjong-lessons-las-vegas" className="btn-primary">Book a Lesson in Las Vegas</a>
          <a href="/learn-mahjong" className="btn-outline">Read the Beginner Guide</a>
        </CtaBand>
      </main>

      <Footer />
    </>
  );
}
