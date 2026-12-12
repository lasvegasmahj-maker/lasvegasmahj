import type { Metadata } from "next";
import { ogBase, studioOgImage } from "@/lib/og";
import SubpageNav from "@/components/subpage-nav";
import Footer from "@/components/footer";
import ScheduleFilter from "@/components/schedule-filter";
import { APPLY_CHOICE_ON_ARRIVAL, type ScheduleKind } from "@/lib/schedule-kinds";
import { getScheduleEvents } from "@/lib/schedule";
import { buildBreadcrumbSchema, buildScheduleEventSchema } from "@/lib/schema";
import { SEVENS_OPEN_PLAY } from "@/lib/studio-photos";
import SectionHead from "@/components/ui/section-head";
import Icon, { type IconName } from "@/components/ui/icon";

// A rebuild reads Bookwhen within the read caps in lib/schedule.ts. A rebuild that hits the
// platform's time limit leaves the old page in place, so the limit is set above those caps.
export const maxDuration = 60;

export const metadata: Metadata = {
  title: "Mahjong Class & Open Play Schedule",
  description:
    "Upcoming American Mahjong classes, Social Open Play and special events at our Las Vegas studio inside Lucky Hare. See the dates and book your seat online.",
  alternates: { canonical: "https://www.lasvegasmahj.com/schedule" },
  openGraph: {
    ...ogBase,
    title: "Mahjong Class & Open Play Schedule | Las Vegas Mahjong",
    description:
      "Upcoming classes, open play, and special events at the Las Vegas Mahjong studio. Reserve your seat online.",
    url: "https://www.lasvegasmahj.com/schedule",
    // A page-level openGraph object replaces the parent's, so without this the share card
    // had no image at all.
    images: [studioOgImage(SEVENS_OPEN_PLAY)],
  },
};

interface BookOption {
  title: string;
  icon: IconName;
  chip: "green" | "pink";
  body: string;
  href: string;
  cta: string;
  link?: { lead: string; text: string; href: string };
}

const bookOptions: BookOption[] = [
  {
    title: "Classes",
    icon: "book",
    chip: "pink",
    body: "Small-group lessons that build from your very first tiles to confident play. Start with MAHJ101 for absolute beginners, then move through MAHJ102 and MAHJ103 as you grow.",
    href: "/mahjong-lessons-las-vegas",
    cta: "About the Lessons",
  },
  {
    title: "Open Play",
    icon: "tile",
    chip: "green",
    body: "Come play in a friendly, no-pressure room. Social Open Play is for players who already know American Mahjong and are comfortable playing independently. Two hours at the table with help when you want it.",
    link: { lead: "Visiting Las Vegas?", text: "Play mahjong while you are in town", href: "/play-mahjong-las-vegas" },
    href: "/mahjong-open-play-las-vegas",
    cta: "About Open Play",
  },
  {
    title: "Leagues",
    icon: "award",
    chip: "green",
    body: "Play a full season of weekly games with the same group. One booking holds your seat for every session of the season.",
    href: "/mahjong-leagues-las-vegas",
    cta: "See the Leagues",
  },
  {
    title: "Private & Parties",
    icon: "gift",
    chip: "pink",
    body: "Private lessons, birthday celebrations, and group parties, hosted for your people. Available upon request, contact for pricing and we will build the event around your group.",
    href: "/contact?source=schedule",
    cta: "Plan Something Private",
  },
];

const breadcrumbSchema = buildBreadcrumbSchema([
  { name: "Schedule", url: "https://www.lasvegasmahj.com/schedule" },
]);

const roomClass = (tone: string) => `sched-room sched-room--${tone === "green" ? "green" : tone === "gold" ? "gold" : "pink"}`;

const kindOf = (title: string): ScheduleKind => {
  const level = /mahj\s*(10[123])/i.exec(title);
  if (level) return `mahj-${level[1]}` as ScheduleKind;
  return /open\s*play/i.test(title) ? "open-play" : "more";
};

export default async function Schedule() {
  const events = await getScheduleEvents();
  const kindCounts: Partial<Record<ScheduleKind, number>> = {};
  for (const e of events) {
    const kind = kindOf(e.title);
    kindCounts[kind] = (kindCounts[kind] ?? 0) + 1;
  }
  const months = events.reduce<Record<string, typeof events>>((acc, e) => {
    (acc[e.monthLabel] ||= []).push(e);
    return acc;
  }, {});
  // A course card stands for several dated sessions; the schema keeps describing each session,
  // in date order as before.
  const eventSchema = buildScheduleEventSchema(
    events.flatMap((e) => e.sessions ?? [e]).sort((a, b) => a.sortKey - b.sortKey),
  );

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbSchema).replace(/</g, "\\u003c"),
        }}
      />
      {eventSchema.length > 0 && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(eventSchema).replace(/</g, "\\u003c"),
          }}
        />
      )}
      <SubpageNav />

      <main id="main-content" className="page">
        {/* HERO */}
        <section className="page-hero schedule-hero">
          <div className="container">
            <div className="hero-copy">
              <p className="section-label">Book with Las Vegas Mahjong</p>
              <h1>
                Class &amp; Open Play <span className="accent-pink">Schedule</span>
              </h1>
              <p className="lead">
                See everything coming up in one place, at{" "}
                <a href="/studio" className="text-link">the studio</a>{" "}
                and out around town. Classes, open play, leagues, special events, and partner nights at local spots, all here.
              </p>
            </div>
          </div>
        </section>

        {/* CALENDAR */}
        <section id="calendar" className="section section--mid section--tight schedule-calendar">
          <div className="container schedule-layout">
            <div className="schedule-aside">
              <SectionHead label="The Calendar" title={<>What&rsquo;s <span className="accent-green">Coming Up</span></>} />
              {events.length > 0 && <ScheduleFilter targetId="schedule-list" counts={kindCounts} total={events.length} />}
              <noscript><style>{".sched-filter{display:none}"}</style></noscript>
              <p className="note schedule-note">
                Times shown in Pacific. Secure your seat with card payment when you book online. Spots are limited, with an automatic waitlist when a session fills. We accept card, cash, Venmo and Zelle; online checkout takes card only.
              </p>
            </div>

            {events.length === 0 ? (
              <div className="callout schedule-empty">
                <p>
                  New sessions are being added right now. Check back soon, or visit our booking page to see the latest openings.
                </p>
                <div className="btn-row">
                  <a href="https://bookwhen.com/lasvegasmahjong" target="_blank" rel="noopener" className="btn-primary">View Booking Page</a>
                </div>
              </div>
            ) : (
              <div id="schedule-list" className="sched-list" suppressHydrationWarning>
                <script dangerouslySetInnerHTML={{ __html: APPLY_CHOICE_ON_ARRIVAL }} />
                {Object.entries(months).map(([month, list]) => (
                  <div key={month} className="sched-month">
                    <h3>{month}</h3>
                    <div className="sched-cards">
                      {list.map((e) => {
                        // A screen reader's list of links read twenty identical "Book" links, so each
                        // one also names the session it books, as the leagues page already does.
                        const when = e.course
                          ? `${e.course.dayTime}, ${e.course.span}`
                          : `${e.day.charAt(0)}${e.day.slice(1).toLowerCase()}, ${e.monthLabel.split(" ")[0]} ${e.num}, ${e.time}`;
                        return (
                          <div key={e.uid} className="sched-card" data-kind={kindOf(e.title)}>
                            <div className="sched-date">
                              <div className="sched-day">{e.day}</div>
                              <div className="sched-num">{e.num}</div>
                            </div>
                            {e.course ? (
                            <div className="sched-body">
                              <div className="sched-title">{e.title}</div>
                              <div className="sched-when">
                                <span>{e.course.dayTime}</span>
                                <span className={roomClass(e.tone)}>{e.room}</span>
                              </div>
                              <div className="sched-span">{e.course.span}</div>
                              {e.course.price && (
                                <div className="sched-price">{e.course.price}</div>
                              )}
                            </div>
                            ) : (
                            <div className="sched-body">
                              <div className="sched-title">{e.title}</div>
                              <div className="sched-when">
                                <span>{e.time}</span>
                                <span className={roomClass(e.tone)}>{e.room}</span>
                              </div>
                              {e.description && (
                                <details className="sched-details">
                                  <summary>Details<span className="sched-sr"> for {e.title}, {when}</span></summary>
                                  <p>{e.description}</p>
                                </details>
                              )}
                            </div>
                            )}
                            <div className="sched-book">
                              <a href={e.url} target="_blank" rel="noopener" className="btn-primary btn-sm" aria-label={`${e.bookLabel}: ${e.title}, ${when} (opens in a new tab)`}>{e.bookLabel}</a>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* WHAT YOU CAN BOOK */}
        <section className="section section--deep">
          <div className="container">
            <SectionHead label="What You Can Book" title={<>Ways to <span className="accent-pink">Play</span></>} />
            <div className="grid-2 schedule-ways">
              {bookOptions.map(opt => (
                <div key={opt.title} className="card">
                  <Icon name={opt.icon} chip={opt.chip} />
                  <h3>{opt.title}</h3>
                  <p>
                    {opt.body}
                    {opt.link && (
                      <>
                        {" "}{opt.link.lead}{" "}
                        <a href={opt.link.href} className="text-link">{opt.link.text}</a>.
                      </>
                    )}
                  </p>
                  <a href={opt.href} className="btn-text">{opt.cta}</a>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
