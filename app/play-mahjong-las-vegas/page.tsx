import type { Metadata } from "next";
import { ogBase, studioOgImage } from "@/lib/og";
import SubpageNav from "@/components/subpage-nav";
import Footer from "@/components/footer";
import PageHero from "@/components/ui/page-hero";
import TrustStrip from "@/components/ui/trust-strip";
import SectionHead from "@/components/ui/section-head";
import Steps from "@/components/ui/steps";
import Photo from "@/components/ui/photo";
import Icon from "@/components/ui/icon";
import CtaBand from "@/components/ui/cta-band";
import { SEVENS_OPEN_PLAY, OPEN_PLAY_PLAYERS } from "@/lib/studio-photos";
import { getScheduleEvents, type ScheduleEvent } from "@/lib/schedule";
import { buildBreadcrumbSchema } from "@/lib/schema";
import { OPEN_PLAY_PRICE_LINE } from "@/lib/pricing";

const PAGE_URL = "https://www.lasvegasmahj.com/play-mahjong-las-vegas";
const MAP_URL = "https://maps.app.goo.gl/dGeHMfMDjuXjDFPs5";

/**
 * For the visitor who already plays American Mahjong and wants a game while in town.
 * /mahjong-open-play-las-vegas explains what open play is for locals; this page answers
 * "can I play while I'm visiting, and how". Every operational claim here comes from the
 * Bookwhen Open Play listing, /schedule, /studio or the homepage FAQ. Nothing about hours,
 * parking, prices, distances or travel times, because none of those is established.
 */

export const metadata: Metadata = {
  // Absolute, because the template's brand suffix would push this past what a results
  // page shows and put a second pipe in it.
  title: { absolute: "Play Mahjong in Las Vegas | Open Play for Visitors" },
  description:
    "Visiting Las Vegas and already play American Mahjong? Book a seat at Social Open Play during your trip. Come solo or with friends; no table of four needed.",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    ...ogBase,
    title: "Play Mahjong in Las Vegas | Open Play for Visitors",
    description:
      "Already play American Mahjong? Book a seat at Social Open Play at the Las Vegas Mahjong studio inside Lucky Hare. Come on your own or bring friends.",
    url: PAGE_URL,
    images: [studioOgImage(SEVENS_OPEN_PLAY)],
  },
};

const faqs = [
  {
    q: "Can visitors play mahjong in Las Vegas?",
    a: "Yes. Visitors are welcome at Social Open Play, held at the Las Vegas Mahjong studio inside Lucky Hare on West Sahara Avenue. Reserve a seat for a session on our schedule, then come and play American Mahjong with players from our local community.",
  },
  {
    q: "Where can I play American Mahjong in Las Vegas?",
    a: "At the Las Vegas Mahjong studio, inside Lucky Hare at 8687 W. Sahara Ave., Suite 200, Las Vegas, NV 89117. Social Open Play meets in the Lucky Sevens room, and every Open Play date is listed on our schedule with a Book button.",
  },
  {
    q: "Can I come to Open Play alone?",
    a: "Yes. You can sign up on your own and meet other mahjong players at the session, or come with friends and book your seats together.",
  },
  {
    q: "Do I need to bring three other players?",
    a: "No. You do not need to find a table of four before you register. Book a seat for yourself, or one for each person you are traveling with. Open Play welcomes players who come on their own as well as groups.",
  },
  {
    q: "What type of mahjong do you play?",
    a: "American Mahjong, also written American Mah Jongg, played with the current National Mah Jongg League (NMJL) card. It is not Riichi (Japanese) mahjong, and it is not Chinese or Hong Kong style mahjong. American Mahjong uses a 152-tile set that includes jokers, opens every hand with the Charleston, and requires a winning hand to match one of the hands on the current year's card.",
  },
  {
    q: "Do I need an NMJL card?",
    a: "Yes. Open Play uses the current year's National Mah Jongg League card, so please bring your own. You do not need to pack tiles: at Open Play you pick a mat, racks and a set of tiles from the studio's collection.",
  },
  {
    q: "How much experience do I need for Open Play?",
    a: "Open Play is for playing, not a class, and it is for players who already know American Mahjong and are comfortable playing independently. If you have never played, start with Mahj 101: it teaches the tiles, how to read the NMJL card and how a hand comes together.",
  },
  {
    q: "Do I need to reserve in advance?",
    a: "Yes. Advance registration is required. The studio runs on scheduled classes and events rather than drop-in hours, so book your Open Play seat online before you come. Spots are limited, and a session that fills has an automatic waitlist.",
  },
  {
    q: "Where is the Las Vegas Mahjong Studio?",
    a: "Inside Lucky Hare at 8687 W. Sahara Ave., Suite 200, Las Vegas, NV 89117. The studio has two rooms: Lucky Wishbone for classes and events, and Lucky Sevens for Open Play.",
  },
  {
    q: "What if I am visiting with a group?",
    a: "Friends traveling together can book seats at the same Open Play session while seats remain. If your group would rather have something of its own, such as a private lesson, a mahjong party or an activity for a business, conference or convention group, send us your dates and group size through the contact form and we will plan it with you. Private and corporate events are priced on request.",
  },
  {
    q: "Where can I see upcoming Open Play sessions?",
    a: "On our schedule at lasvegasmahj.com/schedule. It lists every upcoming class, Open Play session and special event with the date and time, and each listing has a Book button. Times are shown in Pacific.",
  },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

const breadcrumbSchema = buildBreadcrumbSchema([
  { name: "Play Mahjong in Las Vegas", url: PAGE_URL },
]);

const quickFacts = [
  {
    icon: "pin",
    title: "Where you play",
    body: "Our own mahjong studio, inside Lucky Hare at 8687 W. Sahara Ave., Suite 200. Social Open Play meets in the Lucky Sevens room.",
  },
  {
    icon: "tile",
    title: "What we play",
    body: "American Mahjong with the current National Mah Jongg League card. Not Riichi, and not Chinese or Hong Kong style.",
  },
  {
    icon: "users",
    title: "Who can come",
    body: "Players who already know American Mahjong and are comfortable playing independently, visitors and locals alike. Come on your own or bring friends; you do not need a table of four.",
  },
  {
    icon: "calendar",
    title: "How to get a seat",
    body: `Advance registration is required. Book a seat for an Open Play session on the schedule before you come: ${OPEN_PLAY_PRICE_LINE}.`,
  },
] as const;

const steps = [
  {
    title: "Check the dates against your trip",
    desc: "Open Play runs on a calendar, not drop-in hours, so start with the schedule and look for Social Open Play sessions that fall while you are in town.",
  },
  {
    title: "Reserve your seat online",
    desc: "Book the session you want and secure your seat with card payment. Spots are limited, and a full session has an automatic waitlist.",
  },
  {
    title: "Come to the studio",
    desc: "Head to Lucky Hare at 8687 W. Sahara Ave., Suite 200. Open Play is in Lucky Sevens, the studio's playing room.",
  },
  {
    title: "Sit down and play",
    desc: "Pick a mat, racks and a set of tiles from the studio's collection, and play for two hours with the rest of the room.",
  },
];

// Regular Social Open Play only: specials (a holiday night in both rooms, a priced promo)
// would contradict the two-hours-in-Lucky-Sevens copy beside the list. The feed only drops
// past days, so a session that ended earlier today is dropped here by its end time.
function nextSocialOpenPlay(events: ScheduleEvent[]) {
  const now = Date.now();
  return events
    .filter((e) => e.venueKind === "studio" && /^social open play\b/i.test(e.title) && !/\$\s?\d/.test(e.title))
    .filter((e) => {
      const end = e.endIso ?? e.startIso;
      return !end || Date.parse(end) > now;
    })
    .slice(0, 4);
}

export default async function PlayMahjongLasVegas() {
  const openPlay = nextSocialOpenPlay(await getScheduleEvents());

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema).replace(/</g, "\\u003c") }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema).replace(/</g, "\\u003c") }}
      />
      <SubpageNav />

      <main id="main-content" className="page visitors">
        <PageHero
          label={<>Visiting Las Vegas &middot; American Mahjong &middot; Open Play</>}
          title={<>Looking for a Mahjong Game While Visiting <span className="accent-green">Las Vegas?</span></>}
          lead="If you already play American Mahjong, book a seat at Social Open Play during your trip. We run it at our own mahjong studio, inside Lucky Hare on West Sahara Avenue. Come on your own or with friends, and reserve your seat online before you come."
          photo={{
            src: SEVENS_OPEN_PLAY.src,
            alt: SEVENS_OPEN_PLAY.alt,
            width: SEVENS_OPEN_PLAY.width,
            height: SEVENS_OPEN_PLAY.height,
            ratio: "4 / 3",
          }}
        >
          <a href="/schedule?show=open-play#calendar" className="btn-primary">See Open Play Dates</a>
          <a href="/studio" className="btn-outline">Visit the Studio</a>
        </PageHero>

        <TrustStrip />

        {/* QUICK FACTS */}
        <section className="section section--mid">
          <div className="container">
            <SectionHead label="The Short Version" title={<>Open Play for <span className="accent-pink">Visiting Players</span></>} />
            <div className="grid-2">
              {quickFacts.map((item) => (
                <div key={item.title} className="card">
                  <div className="visitors-fact-head">
                    <Icon name={item.icon} chip="green" />
                    <h3>{item.title}</h3>
                  </div>
                  <p>{item.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section className="section section--deep">
          <div className="container">
            <SectionHead label="How It Works" title={<>How to Get <span className="accent-green">a Seat</span></>} />
            <Steps steps={steps} cols />
            <p className="note">
              Curious what the sessions are like for our regulars? Here is how{" "}
              <a href="/mahjong-open-play-las-vegas">mahjong open play in Las Vegas</a>{" "}
              works week to week.
            </p>
          </div>
        </section>

        {/* NEXT SESSIONS */}
        <section id="dates" className="section section--mid">
          <div className="container visitors-aside">
            <SectionHead
              label="On the Calendar"
              title={<>Upcoming <span className="accent-green">Open Play</span></>}
              lead="The next Social Open Play sessions at the studio, straight from our booking calendar. Times are shown in Pacific. Special events are on the full schedule."
            />

            <div className="visitors-aside-main">
              {openPlay.length === 0 ? (
                <div className="card">
                  <p>
                    There are no Social Open Play sessions on the calendar right now. Check the schedule for the latest dates.
                  </p>
                </div>
              ) : (
                <div className="visitors-dates">
                  {openPlay.map((e) => (
                    <div key={e.uid} className="sched-card">
                      <div className="sched-date">
                        <div className="sched-day">{e.day}</div>
                        <div className="sched-num">{e.num}</div>
                      </div>
                      <div className="sched-body">
                        <div className="sched-title">{e.title}</div>
                        <div className="sched-when">
                          <span>{e.monthLabel}</span>
                          <span className="visitors-dot">&middot;</span>
                          <span>{e.time}</span>
                        </div>
                      </div>
                      <div className="sched-book">
                        <a href={e.url} target="_blank" rel="noopener" className="btn-primary btn-sm" aria-label={`${e.bookLabel}: ${e.title}, ${e.day.charAt(0)}${e.day.slice(1).toLowerCase()}, ${e.monthLabel.split(" ")[0]} ${e.num}, ${e.time} (opens in a new tab)`}>{e.bookLabel}</a>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="btn-row visitors-aside-foot">
              <a href="/schedule" className="btn-outline">See the Full Schedule</a>
            </div>
          </div>
        </section>

        {/* AMERICAN MAHJONG */}
        <section className="section section--deep">
          <div className="container split split--top">
            <div>
              <SectionHead label="Which Mahjong?" title={<>We Play <span className="accent-pink">American Mahjong</span></>} />
              <div className="prose">
                <p>
                  Mahjong means different games in different places, so it is worth
                  checking before you book. Open Play at our studio is American
                  Mahjong, also written American Mah Jongg, played with the current
                  National Mah Jongg League (NMJL) card.
                </p>
                <p>
                  If you play Riichi (Japanese) mahjong, or Chinese or Hong Kong style
                  mahjong, expect a different game at our tables. If American Mahjong
                  is new to you, our{" "}
                  <a href="/mahjong-lessons-las-vegas">mahjong lessons in Las Vegas</a>{" "}
                  start from the very first tile.
                </p>
              </div>
            </div>
            <div className="card card--accent visitors-apart">
              <h3>A few things set it apart</h3>
              <ul className="checklist">
                <li>It uses a 152-tile set that includes jokers.</li>
                <li>Every hand opens with the Charleston, when players pass tiles to one another.</li>
                <li>
                  A winning hand has to match one of the hands printed on the current
                  year&rsquo;s card, which the League releases every spring.
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* EXPERIENCE LEVEL */}
        <section className="section section--mid">
          <div className="container split split--aside split--top">
            <SectionHead label="Is It Right for You?" title={<>What Level Is <span className="accent-green">Open Play?</span></>} />
            <div className="prose">
              <p>
                Open Play is for playing. It is a relaxed, social two hours at the
                table, not a class, and help is there when you want it.
              </p>
              <p>
                It is for players who already know American Mahjong and are
                comfortable playing independently. If you play with the NMJL card
                at home, you are ready.
              </p>
              <p>
                If you have never played American Mahjong, start with Mahj 101. It
                teaches the tiles, how to read the NMJL card and how a hand comes
                together, and you play a full game in your first lesson. Class
                dates are on the same schedule as Open Play.
              </p>
            </div>
          </div>
        </section>

        {/* WHERE */}
        <section className="section section--deep">
          <div className="container split split--reverse">
            <div>
              <SectionHead label="Where to Play" title={<>The Las Vegas Mahjong <span className="accent-green">Studio</span></>} />
              <div className="prose">
                <address className="place">
                  <strong>Las Vegas Mahjong Studio</strong>
                  <br />
                  Inside Lucky Hare
                  <br />
                  8687 W. Sahara Ave., Suite 200
                  <br />
                  Las Vegas, NV 89117
                </address>
                <p>
                  The studio has two rooms. Lucky Wishbone holds classes, leagues and
                  special events, and Lucky Sevens is the playing room, where Social
                  Open Play happens. Most sessions on the schedule name their room.
                </p>
                <p>
                  Questions before you book? Email{" "}
                  <a href="mailto:hello@lasvegasmahj.com">hello@lasvegasmahj.com</a>.
                </p>
              </div>
              <div className="btn-row">
                <a href="/studio" className="btn-outline">See the Studio</a>
                <a href={MAP_URL} target="_blank" rel="noopener noreferrer" className="btn-text">Get Directions</a>
              </div>
            </div>
            <Photo
              src={OPEN_PLAY_PLAYERS.src}
              alt={OPEN_PLAY_PLAYERS.alt}
              width={OPEN_PLAY_PLAYERS.width}
              height={OPEN_PLAY_PLAYERS.height}
              ratio="1 / 1"
              focus="center 12%"
              sizes="(max-width: 860px) 100vw, 480px"
            />
          </div>
        </section>

        {/* GROUPS */}
        <section className="section section--mid">
          <div className="container">
            <SectionHead
              label="Traveling Together?"
              title={<>Visiting With a <span className="accent-pink">Group</span></>}
              lead="Friends traveling together can book seats at the same Open Play session while seats remain. If your group would rather have something of its own, we plan private experiences too:"
            />
            <div className="related">
              <a href="/private-mahjong-lessons-las-vegas" className="card">
                <h3>Private mahjong lessons</h3>
                <p>At the studio, for one player or a small group.</p>
                <span className="card-cue">See private lessons</span>
              </a>
              <a href="/mahjong-parties-las-vegas" className="card">
                <h3>Mahjong parties</h3>
                <p>For a celebration or a trip with friends.</p>
                <span className="card-cue">See mahjong parties</span>
              </a>
              <a href="/mahjong-corporate-las-vegas" className="card">
                <h3>Corporate mahjong events</h3>
                <p>For a business, conference or convention group.</p>
                <span className="card-cue">See corporate events</span>
              </a>
              <a href="/incentive-group-activities-las-vegas" className="card">
                <h3>Incentive group activities</h3>
                <p>For a company reward trip, set up at the group&rsquo;s hotel.</p>
                <span className="card-cue">See incentive activities</span>
              </a>
            </div>
            <div className="visitors-group-foot">
              <div className="prose">
                <p>
                  Tell us your dates and group size and we will plan it with you.
                  Private and corporate events are priced on request.
                </p>
              </div>
              <div className="btn-row">
                <a href="/contact?source=visitors" className="btn-outline">Plan Something Private</a>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="section section--deep visitors-faq">
          <div className="container">
            <SectionHead label="Questions?" title={<>FAQ: <span className="accent-pink">Playing While You Visit</span></>} />
            <div className="qa-list">
              {faqs.map((faq) => (
                <div key={faq.q} className="qa">
                  <h3>{faq.q}</h3>
                  <p>{faq.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <CtaBand
          title={<>Save Your Seat at the <span className="accent-green">Table</span></>}
          lead="Find an Open Play session that fits your trip, book your seat, and come play American Mahjong with us in Las Vegas."
        >
          <a href="/schedule?show=open-play#calendar" className="btn-primary">See Open Play Dates</a>
          <a href="/studio" className="btn-outline">Visit the Studio</a>
        </CtaBand>
      </main>

      <Footer />
    </>
  );
}
