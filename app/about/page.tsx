import type { Metadata } from "next";
import { SHAUNA_AT_TABLE, SHAUNA_NEON } from "@/lib/studio-photos";
import { ogBase, OG_SHAUNA } from "@/lib/og";
import SubpageNav from "@/components/subpage-nav";
import Footer from "@/components/footer";
import PageHero from "@/components/ui/page-hero";
import TrustStrip from "@/components/ui/trust-strip";
import SectionHead from "@/components/ui/section-head";
import Photo from "@/components/ui/photo";
import Icon, { type IconName } from "@/components/ui/icon";
import ReviewCard from "@/components/ui/review-card";
import CtaBand from "@/components/ui/cta-band";

export const metadata: Metadata = {
  title: "About Shauna",
  description:
    "Meet Shauna, who has played American Mahjong for nearly 18 years. Her teaching style, her story, and why she started Las Vegas Mahjong.",
  alternates: { canonical: "https://www.lasvegasmahj.com/about" },
  openGraph: {
    ...ogBase,
    title: "About Shauna | Las Vegas Mahjong",
    description: "18 years at the mahjong table, a passion for teaching, and a community built one tile at a time.",
    url: "https://www.lasvegasmahj.com/about",
    images: [OG_SHAUNA],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": "https://www.lasvegasmahj.com/about#shauna",
  name: "Shauna",
  jobTitle: "Founder and Mahjong Instructor",
  description: "Founder of Las Vegas Mahjong, with 18 years of American Mahjong playing experience.",
  url: "https://www.lasvegasmahj.com/about",
  image: "https://www.lasvegasmahj.com/studio-shauna-neon-sign.jpg",
  worksFor: {
    "@type": "LocalBusiness",
    "@id": "https://www.lasvegasmahj.com/#business",
    name: "Las Vegas Mahjong",
    url: "https://www.lasvegasmahj.com",
    // The owner confirmed both are the business's accounts, not personal ones, so they
    // are declared on the business and never as the Person's own sameAs.
    sameAs: [
      "https://www.instagram.com/lasvegasmahjong",
      "https://www.tiktok.com/@lasvegasmahjong",
    ],
  },
  knowsAbout: "American Mahjong, NMJL card, mahjong instruction, mahjong events",
};

const breadcrumb = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://www.lasvegasmahj.com" },
    { "@type": "ListItem", position: 2, name: "About Shauna", item: "https://www.lasvegasmahj.com/about" },
  ],
};

const CREDENTIALS: { icon: IconName; title: string; desc: string; href?: string }[] = [
  { icon: "tile", title: "18 Years Playing", desc: "Nearly two decades at the mahjong table means I've seen every type of hand, every learning style, and every common mistake. I know exactly where players get stuck at any level and how to get them moving again." },
  { icon: "book", title: "Beginner to Advanced", desc: "I start complete beginners from zero, then build real strategy through MAHJ102 and MAHJ103 until you know all the rules and can play confidently on your own." },
  { icon: "pin", title: "A Home for the Game", href: "/studio", desc: "My studio inside Lucky Hare in Las Vegas is home base for group lessons and open play. Prefer a private lesson at your home or venue? That is available by request across Summerlin, Henderson, and the greater Valley." },
  { icon: "users", title: "Hundreds Taught", desc: "I've taught hundreds of people to play across the Las Vegas Valley, from one-on-one beginners and group classes to birthday parties and corporate team-building events." },
  { icon: "gift", title: "Open Play & Events", desc: "Once you can play on your own, my open plays and events are where you keep the game going: meet new people, have fun, and play for prizes. Come to one, or hire me to host an event for your group." },
];

export default function About() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb).replace(/</g, "\\u003c") }} />
      <SubpageNav />

      <main id="main-content" className="page about">
        <PageHero
          label="Mahjong Teacher · Hundreds of Students Taught"
          title={<>Meet <span className="accent-pink">Shauna</span></>}
          lead={<>Founder of Las Vegas Mahjong. <span className="about-keep">18 years at the table, and counting.</span></>}
          photo={{
            src: SHAUNA_NEON.src,
            alt: SHAUNA_NEON.alt,
            width: SHAUNA_NEON.width,
            height: SHAUNA_NEON.height,
            ratio: "4 / 5",
            sizes: "(max-width: 860px) 100vw, 520px",
          }}
        >
          <a href="/mahjong-lessons-las-vegas" className="btn-primary">Book a Lesson</a>
          <a href="/mahjong-parties-las-vegas" className="btn-outline">Private Events</a>
        </PageHero>

        {/* The one press mention on this page: the strip links to the coverage on /studio. */}
        <TrustStrip />

        {/* STORY */}
        <section className="section section--mid">
          <div className="container split split--reverse split--top about-story">
            <div>
              <SectionHead label="The Story" title={<>18 Years, One <span className="accent-green">Tile</span> at a Time</>} />
              <div className="prose">
                <p>
                  I first learned American Mahjong nearly 18 years ago, and I haven&rsquo;t stopped playing since. What started as a game with friends turned into a lifelong obsession with tiles, strategy, and the community that forms around every table.
                </p>
                <p>
                  For years I taught friends and family the game informally. I loved watching the moment it clicked for someone new, that switch from confusion to confidence that happens somewhere in the first hour of a good lesson. Eventually I made it official: I became a certified Oh My Mahjong instructor, and <strong>Las Vegas Mahjong was born</strong>.
                </p>
                <p>
                  My goal is to make this game as accessible as possible. Mahjong has a reputation for being complicated, and I&rsquo;ve spent years proving that wrong, one beginner at a time.
                </p>
              </div>
            </div>
            <Photo
              src={SHAUNA_AT_TABLE.src}
              alt={SHAUNA_AT_TABLE.alt}
              width={SHAUNA_AT_TABLE.width}
              height={SHAUNA_AT_TABLE.height}
              sizes="(max-width: 599px) calc(100vw - 40px), (max-width: 768px) 100vw, 380px"
              className="about-portrait"
            />
          </div>
        </section>

        {/* CREDENTIALS */}
        <section className="section section--deep">
          <div className="container">
            <SectionHead label="Experience" title={<>Why Work <span className="accent-pink">With Me</span></>} />
            <div className="about-experience">
              {CREDENTIALS.map(item => (
                <div key={item.title} className="card">
                  <Icon name={item.icon} chip="green" />
                  <h3>{item.title}</h3>
                  <p>
                    {item.desc}
                    {item.href && (
                      <>
                        {" "}
                        <a href={item.href} className="text-link">See the studio</a>.
                      </>
                    )}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* PHILOSOPHY */}
        <section className="section section--mid">
          <div className="container">
            <div>
              <SectionHead label="Teaching Style" title={<>Patient. Clear. <span className="accent-green">Fun.</span></>} />
              <div className="prose">
                <p>
                  I keep groups small on purpose. For group lessons, I work with 4 to 8 students max, which means everyone gets hands-on time, real feedback, and the chance to actually play rather than just watch.
                </p>
                <p>
                  My approach is simple: no overwhelming rule dumps, no assuming you&rsquo;ve done any research beforehand, and no making anyone feel silly for asking the same question twice. Mahjong is a game. Games are supposed to be fun. My job is to make sure it feels that way from the first tile.
                </p>
                <p>
                  Most students are playing their first game in the first lesson. That&rsquo;s the goal, every time.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* TESTIMONIALS */}
        <section className="section section--evidence">
          <div className="container">
            <SectionHead label="Students Say" title={<>Real <span className="accent-pink">Words</span></>} />
            <div className="reviews">
              {[
                { name: "Tamar", text: "I was on the verge of giving up on learning to play Mahjong. Then Shauna taught me. I got it straight away, after having tried for months. If it wasn't for Shauna, I wouldn't be playing Mahjong today and LOVING it!" },
                { name: "Sabrina", text: "I had such a great time learning Mahjong with Shauna! She's an amazing teacher, super patient, clear in her explanations, and she makes the whole experience really fun. Highly recommend!" },
                { name: "Molly", text: "If you need a mahjong lesson (or 5) @lasvegasmahjong is your woman. Amazing teacher." },
              ].map(t => (
                <ReviewCard key={t.name} name={t.name}>&ldquo;{t.text}&rdquo;</ReviewCard>
              ))}
            </div>
            <div className="about-winners-grid">
              {[
                { src: "/lvm-just-won-mahjong-2.jpg", width: 1800, height: 1440, alt: "A smiling woman holding a sign that reads I just won Mahjong, with the Las Vegas Mahjong logo, seated at a table with her tiles and a drink" },
                { src: "/lvm-winner-portrait.jpg", width: 1391, height: 1800, focus: "center 25%", alt: "A smiling woman holding a sign that reads I just won Mahjong, with the Las Vegas Mahjong logo, seated at a table with her mahjong card and tiles" },
                { src: "/lvm-winner-group-room.jpg", width: 1800, height: 1391, alt: "A smiling woman holding a sign that reads I just won Mahjong, with the Las Vegas Mahjong logo, while other guests play mahjong at nearby tables" },
                { src: "/lvm-winner-sign-raised.jpg", width: 1800, height: 1391, alt: "A smiling woman holding a sign overhead that reads I just won Mahjong, with the Las Vegas Mahjong logo, in a room full of other players" },
              ].map((photo: { src: string; width: number; height: number; alt: string; focus?: string }) => (
                <Photo
                  key={photo.src}
                  src={photo.src}
                  alt={photo.alt}
                  width={photo.width}
                  height={photo.height}
                  ratio="1 / 1"
                  focus={photo.focus}
                  sizes="(max-width: 768px) 50vw, 260px"
                />
              ))}
            </div>
          </div>
        </section>

        <CtaBand
          title={<>Ready to <span className="accent-pink">Learn?</span></>}
          lead="Book a group lesson, private session, or private event. Las Vegas, Summerlin, Henderson, and beyond."
        >
          <a href="/mahjong-lessons-las-vegas" className="btn-primary">Book a Lesson</a>
          <a href="/mahjong-parties-las-vegas" className="btn-outline">Private Events</a>
        </CtaBand>
      </main>

      <Footer />
    </>
  );
}
