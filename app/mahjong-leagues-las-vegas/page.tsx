import type { Metadata } from "next";
import { ogBase, studioOgImage } from "@/lib/og";
import SubpageNav from "@/components/subpage-nav";
import Footer from "@/components/footer";
import PageHero from "@/components/ui/page-hero";
import TrustStrip from "@/components/ui/trust-strip";
import SectionHead from "@/components/ui/section-head";
import Icon from "@/components/ui/icon";
import { getLeagues } from "@/lib/schedule";
import { TABLES_SET_FOR_PLAY } from "@/lib/studio-photos";

const PAGE_URL = "https://www.lasvegasmahj.com/mahjong-leagues-las-vegas";

// A rebuild reads Bookwhen within the read caps in lib/schedule.ts. A rebuild that hits the
// platform's time limit leaves the old page in place, so the limit is set above those caps.
export const maxDuration = 60;

export const metadata: Metadata = {
  title: "Mahjong Leagues in Las Vegas",
  description:
    "Join a mahjong league in Las Vegas. Play weekly games with the same group for a full season at our studio inside Lucky Hare. See open leagues and book.",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    ...ogBase,
    title: "Mahjong Leagues in Las Vegas | Las Vegas Mahjong",
    description:
      "Weekly league play for a full season with the same group. See the leagues open for sign-up and book your seat.",
    url: PAGE_URL,
    // A page-level openGraph object replaces the parent's, so without this the share card
    // had no image at all.
    images: [studioOgImage(TABLES_SET_FOR_PLAY)],
  },
};

const breadcrumb = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://www.lasvegasmahj.com" },
    { "@type": "ListItem", position: 2, name: "Mahjong Leagues in Las Vegas", item: PAGE_URL },
  ],
};

export default async function MahjongLeaguesLasVegas() {
  // Seasons a visitor can book come first; the sort is stable, so each group keeps its calendar order.
  const leagues = [...(await getLeagues())].sort(
    (a, b) => Number(Boolean(a.course?.salesClosed)) - Number(Boolean(b.course?.salesClosed)),
  );

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb).replace(/</g, "\\u003c") }} />
      <SubpageNav />

      <main id="main-content" className="page leagues">
        <PageHero
          label="Weekly Season Play"
          title={<>Mahjong <span className="accent-pink">Leagues</span> in Las Vegas</>}
          lead="Play a full season of weekly games with the same group of players. Pick the league that fits your week, book once, and we hold your seat for every session."
          photo={{
            src: TABLES_SET_FOR_PLAY.src,
            alt: TABLES_SET_FOR_PLAY.alt,
            width: TABLES_SET_FOR_PLAY.width,
            height: TABLES_SET_FOR_PLAY.height,
            ratio: "4 / 3",
          }}
        >
          <a href="#leagues" className="btn-primary">See the Leagues</a>
          <a href="/schedule" className="btn-outline">View the Full Schedule</a>
        </PageHero>

        <TrustStrip />

        <section id="leagues" className="section section--mid">
          <div className="container">
            <SectionHead label="This Season" title={<>Choose Your <span className="accent-green">League</span></>} />

            {leagues.length === 0 ? (
              <div className="callout leagues-empty">
                <p>
                  There are no leagues to show here right now. New seasons go on the schedule as soon as they open, and our booking page lists everything open for booking.
                </p>
                <div className="btn-row">
                  <a href="/schedule" className="btn-primary">See the Schedule</a>
                  <a href="https://bookwhen.com/lasvegasmahjong" target="_blank" rel="noopener" className="btn-outline">View Booking Page</a>
                </div>
              </div>
            ) : (
              <>
                <div className="leagues-grid">
                  {leagues.map((e) => {
                    const details = e.sessions?.[0]?.description ?? "";
                    return (
                      <article key={e.uid} className="card leagues-card">
                        <div className="leagues-card-head">
                          <h3>{e.title}</h3>
                          {e.course!.price && <p className="leagues-price">{e.course!.price}</p>}
                        </div>
                        <ul className="leagues-meta">
                          <li><Icon name="clock" />{e.course!.dayTime}</li>
                          <li><Icon name="calendar" />{e.course!.span}</li>
                        </ul>
                        {details && <p className="leagues-details">{details}</p>}
                        <div className="leagues-card-foot">
                          {e.course!.salesClosed ? (
                            <p className="leagues-closed">
                              {e.course!.started ? "Season in progress. Sign-ups for this season are closed." : "Sign-ups for this season are closed."}
                            </p>
                          ) : (
                            <a
                              href={e.url}
                              target="_blank"
                              rel="noopener"
                              className="btn-primary"
                              aria-label={`Book This League: ${e.title}, on Bookwhen (opens in a new tab)`}
                            >
                              Book This League
                            </a>
                          )}
                        </div>
                      </article>
                    );
                  })}
                </div>
                <p className="note">
                  Times shown in Pacific. One booking covers every session in the season.
                </p>
              </>
            )}
          </div>
        </section>

        <section className="section section--deep">
          <div className="container">
            <div>
              <SectionHead title={<>Still <span className="accent-pink">Learning?</span></>} />
              <p className="lead">
                Lessons get you ready for a full game, and open play is the easiest way to practice before a season starts.
              </p>
              <div className="btn-row">
                <a href="/mahjong-lessons-las-vegas" className="btn-primary">Take a Lesson</a>
                <a href="/mahjong-open-play-las-vegas" className="btn-outline">Try Open Play</a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
