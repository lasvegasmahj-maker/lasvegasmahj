import type { Metadata } from "next";
import { ogBase, studioOgImage } from "@/lib/og";
import {
  WISHBONE_ROOM,
  SEVENS_OPEN_PLAY,
  SHAUNA_AT_TABLE,
  OPEN_PLAY_SNACKS,
  LUCKY_HARE_DOOR,
} from "@/lib/studio-photos";
import SubpageNav from "@/components/subpage-nav";
import Footer from "@/components/footer";
import { buildBreadcrumbSchema, STUDIO_PLACE } from "@/lib/schema";
import { STUDIO_MEDIA } from "@/lib/studio-media";
import PressCards from "@/components/press-cards";
import PageHero from "@/components/ui/page-hero";
import TrustStrip from "@/components/ui/trust-strip";
import SectionHead from "@/components/ui/section-head";
import Photo from "@/components/ui/photo";
import CtaBand from "@/components/ui/cta-band";

const MAP_URL = "https://maps.app.goo.gl/dGeHMfMDjuXjDFPs5";

/**
 * Every photograph on this page comes from lib/studio-photos.ts, where the owner's
 * identification of each one is recorded. Nothing is described as a room unless she said
 * that is the room. The open play photographs that predate the studio are not used here.
 */

export const metadata: Metadata = {
  title: "Mahjong Studio in Las Vegas",
  description:
    "Our mahjong studio is now open inside Lucky Hare at 8687 W. Sahara Ave. Two rooms: Lucky Wishbone for classes and events, Lucky Sevens for open play.",
  alternates: { canonical: "https://www.lasvegasmahj.com/studio" },
  openGraph: {
    ...ogBase,
    title: "Our Mahjong Studio in Las Vegas | Las Vegas Mahjong",
    description:
      "Two rooms inside Lucky Hare on West Sahara. Lucky Wishbone for classes, leagues and special events, Lucky Sevens for open play. Come sit with us.",
    url: "https://www.lasvegasmahj.com/studio",
    // A page-level openGraph object replaces the parent's rather than merging, so this has
    // to be stated or the share card has no image at all.
    images: [studioOgImage(WISHBONE_ROOM)],
  },
};

/**
 * One entity, not a new one. The Place keeps the @id the schedule already emits, so the
 * studio described here and the studio attached to every booked session are the same node,
 * and the LocalBusiness stub carries only the relation: no name, address or hours are
 * restated, so nothing on this page can contradict the sitewide business entity in
 * app/layout.tsx. No number to call and no hours property, because neither is established.
 */
const studioSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      ...STUDIO_PLACE,
      url: "https://www.lasvegasmahj.com/studio",
      hasMap: MAP_URL,
      photo: [
        `https://www.lasvegasmahj.com${WISHBONE_ROOM.src}`,
        `https://www.lasvegasmahj.com${SEVENS_OPEN_PLAY.src}`,
      ],
      containsPlace: [
        {
          "@type": "Place",
          "@id": "https://www.lasvegasmahj.com/studio#lucky-wishbone",
          name: "Lucky Wishbone",
          description:
            "The teaching room at the Las Vegas Mahjong studio, where classes, leagues and special events meet.",
        },
        {
          "@type": "Place",
          "@id": "https://www.lasvegasmahj.com/studio#lucky-sevens",
          name: "Lucky Sevens",
          description:
            "The open play room at the Las Vegas Mahjong studio, for social American Mahjong among players who already know the game.",
        },
      ],
    },
    {
      "@type": "LocalBusiness",
      "@id": "https://www.lasvegasmahj.com/#business",
      name: "Las Vegas Mahjong",
      url: "https://www.lasvegasmahj.com",
      location: { "@id": "https://www.lasvegasmahj.com/#studio" },
    },
  ],
};

const breadcrumbSchema = buildBreadcrumbSchema([
  { name: "Studio", url: "https://www.lasvegasmahj.com/studio" },
]);

const experience = [
  {
    title: "Every level is welcome",
    body: "Absolute beginners, players coming back after years away, and people who already know all the hands. There is something on the calendar for each of you, and none of it assumes you did homework first.",
  },
  {
    title: "The calendar is the way in",
    body: "We run on classes and events rather than drop-in hours, so the schedule is the place to look. Every session lists the date and the time, most of them name the room, and you book your seat online.",
  },
];

/** The photo's own shape, stated so the page holds its space before the file loads. Nothing is cropped. */
const whole = (photo: { width: number; height: number }) => `${photo.width} / ${photo.height}`;

export default function Studio() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(studioSchema).replace(/</g, "\\u003c"),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbSchema).replace(/</g, "\\u003c"),
        }}
      />
      <SubpageNav />

      <main id="main-content" className="page studio">
        <PageHero
          label={<><span className="pill">Now Open</span>Inside Lucky Hare &middot; West Sahara</>}
          title={<>Our Mahjong <span className="accent-green">Studio</span> in Las Vegas</>}
          lead="Las Vegas Mahjong has a studio of its own, inside Lucky Hare at 8687 W. Sahara Ave., Suite 200. Two rooms, one community, and a seat at the table for you whether you have played a thousand games or never touched a tile."
          photo={{
            src: SHAUNA_AT_TABLE.src,
            alt: SHAUNA_AT_TABLE.alt,
            width: SHAUNA_AT_TABLE.width,
            height: SHAUNA_AT_TABLE.height,
          }}
        >
          <a href="/schedule" className="btn-primary">View the Schedule</a>
          <a href="#visit" className="btn-outline">How to Visit</a>
        </PageHero>

        <TrustStrip items={["reviews", "press"]} />

        {/* WHAT HAPPENS HERE */}
        <section className="section section--mid">
          <div className="container split split--aside split--top">
            <SectionHead label="What Happens Here" title={<>Two Rooms, One <span className="accent-pink">Community</span></>} />
            <div className="prose">
              <p>
                There are two rooms here, and each one has its own personality. One
                is where you learn and where the group gathers. The other is where
                you sit down and play. You are welcome in both.
              </p>
              <p>
                Classes, open play, leagues and special events all run here, and
                everything that is currently scheduled, at the studio and out
                around town, sits on one calendar.
              </p>
              <p>
                Private lessons are held here too, with in-home available by
                request. For a private party or a corporate group, tell me what
                you have in mind and we will build it around your people.
              </p>
            </div>
          </div>
        </section>

        {/* THE TWO ROOMS */}
        <section className="section section--deep">
          <div className="container">
            <SectionHead label="The Rooms" title={<>The <span className="accent-pink">Teaching Room</span> &amp; the <span className="accent-green">Playing Room</span></>} />

            <div className="grid-2">
              <div className="card studio-space">
                <Photo
                  src={WISHBONE_ROOM.src}
                  alt={WISHBONE_ROOM.alt}
                  width={WISHBONE_ROOM.width}
                  height={WISHBONE_ROOM.height}
                  ratio={whole(WISHBONE_ROOM)}
                  sizes="(max-width: 599px) calc(100vw - 40px), (max-width: 768px) 100vw, 500px"
                />
                <h3 className="section-title">
                  <span className="accent-pink">Lucky Wishbone</span>
                </h3>
                <p>
                  Lucky Wishbone is the teaching room. Classes meet here, from
                  people who have never touched a tile to players who already know
                  the card and want to get sharper. <a href="/mahjong-leagues-las-vegas" className="text-link">Leagues</a> run here, and so do
                  special events, so this is the room where the community comes
                  together.
                </p>
                <p>
                  If it is the classes that brought you here, everything about our{" "}
                  <a href="/mahjong-lessons-las-vegas" className="text-link">
                    mahjong lessons in Las Vegas
                  </a>{" "}
                  lives on its own page.
                </p>
              </div>

              <div className="card studio-space">
                <Photo
                  src={SEVENS_OPEN_PLAY.src}
                  alt={SEVENS_OPEN_PLAY.alt}
                  width={SEVENS_OPEN_PLAY.width}
                  height={SEVENS_OPEN_PLAY.height}
                  ratio={whole(SEVENS_OPEN_PLAY)}
                  sizes="(max-width: 599px) calc(100vw - 40px), (max-width: 768px) 100vw, 500px"
                />
                <h3 className="section-title">
                  <span className="accent-green">Lucky Sevens</span>
                </h3>
                <p>
                  Lucky Sevens is the playing room. This is where Social Open Play
                  happens: book a seat, sit down, and play. It is for players who
                  already know American Mahjong and are comfortable playing independently.
                </p>
                <p>
                  Come on your own or bring a friend, and
                  expect to leave knowing a few more names than when you walked in.
                </p>
                <p>
                  Want the details? Here is how{" "}
                  <a href="/mahjong-open-play-las-vegas" className="text-link">
                    open play
                  </a>{" "}
                  works. Visiting from out of town? See how to{" "}
                  <a href="/play-mahjong-las-vegas" className="text-link">
                    play mahjong while you are in Las Vegas
                  </a>.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* STUDIO EXPERIENCE */}
        <section className="section section--mid">
          <div className="container split split--reverse">
            <div>
              <SectionHead label="Before You Come" title={<>Friendship, Community, <span className="accent-pink">Fun</span></>} />
              <div className="stack">
                {experience.map((item) => (
                  <div key={item.title} className="card">
                    <h3>{item.title}</h3>
                    <p>{item.body}</p>
                  </div>
                ))}
              </div>
            </div>
            <Photo
              src={OPEN_PLAY_SNACKS.src}
              alt={OPEN_PLAY_SNACKS.alt}
              width={OPEN_PLAY_SNACKS.width}
              height={OPEN_PLAY_SNACKS.height}
              ratio={whole(OPEN_PLAY_SNACKS)}
              sizes="(max-width: 599px) calc(100vw - 40px), (max-width: 860px) 100vw, 580px"
            />
          </div>
        </section>

        {/* AS SEEN ON. Linked cards, never a re-hosted clip: see lib/studio-media.ts. */}
        {STUDIO_MEDIA.length > 0 && (
          <section id="press" className="section section--evidence">
            <div className="container">
              <SectionHead
                center
                label="In the Local Press"
                title={<>As Seen on <span className="accent-green">FOX5 Las Vegas</span></>}
                lead="FOX5 came to the studio for our Grand Opening, filmed both rooms, and asked what American Mahjong actually is."
              />
              <PressCards size="full" />
            </div>
          </section>
        )}

        {/* VISIT THE STUDIO */}
        <section id="visit" className="section section--deep">
          <div className="container split studio-visit">
            <div>
              <SectionHead label="Visit the Studio" title={<>Where to <span className="accent-green">Find Us</span></>} />
              <div className="prose">
                <address className="place">
                  <strong>Our Studio</strong>
                  <br />
                  Inside Lucky Hare
                  <br />
                  8687 W. Sahara Ave., Suite 200
                  <br />
                  Las Vegas, NV 89117
                </address>
                <p>
                  We run on classes and events rather than drop-in hours, so pick a
                  session on the calendar and book it before you come. If you are not
                  sure which one is right for you, email{" "}
                  <a href="mailto:hello@lasvegasmahj.com">
                    hello@lasvegasmahj.com
                  </a>{" "}
                  and I will help you choose.
                </p>
              </div>
              <div className="btn-row">
                <a href={MAP_URL} target="_blank" rel="noopener noreferrer" className="btn-outline">Get Directions</a>
                <a href="/schedule" className="btn-text">View the Schedule</a>
              </div>
            </div>
            <Photo
              src={LUCKY_HARE_DOOR.src}
              alt={LUCKY_HARE_DOOR.alt}
              width={LUCKY_HARE_DOOR.width}
              height={LUCKY_HARE_DOOR.height}
              ratio={whole(LUCKY_HARE_DOOR)}
              sizes="(max-width: 620px) 70vw, 320px"
              className="studio-door"
            />
          </div>
        </section>

        <CtaBand
          title={<>Come Sit <span className="accent-pink">With Us</span></>}
          lead="Book a class, join open play, or bring your own group. Whatever gets you through the door first, there is a seat at the table for you."
        >
          <a href="/schedule" className="btn-primary">See What Is On</a>
          <a href="/contact?source=studio" className="btn-outline">Plan Something Private</a>
        </CtaBand>
      </main>

      <Footer />
    </>
  );
}
