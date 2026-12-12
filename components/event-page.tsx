/**
 * EventPage: reusable server component for individual event SEO pages.
 *
 * Usage (in app/events/[slug]/page.tsx):
 *   import EventPage from "@/components/event-page";
 *   export default function CafeLolaPage() {
 *     return <EventPage {...cafeLolaEvent} />;
 *   }
 *
 * The component is intentionally a Server Component (no "use client").
 * Interactive bits are handled by SubpageNav.
 */

import type { Metadata } from "next";
import SubpageNav from "@/components/subpage-nav";
import Footer from "@/components/footer";
import { buildEventSchema } from "@/lib/schema";
import SectionHead from "@/components/ui/section-head";
import ReviewCard from "@/components/ui/review-card";

/* ── PROP TYPES ── */

export interface EventPageProps {
  /** Full event name, e.g. "Cafe Lola Open Play Mahjong Party" */
  name: string;
  /** ISO 8601 with timezone offset, e.g. "2026-05-31T18:00:00-07:00" */
  startDate: string;
  /** ISO 8601 with timezone offset */
  endDate: string;
  /** Venue display name, e.g. "Cafe Lola" */
  venueName: string;
  /** Street address, if known */
  venueAddress?: string;
  /** City, defaults to "Las Vegas" */
  venueCity?: string;
  /** State, defaults to "NV" */
  venueState?: string;
  /** Short paragraph description (1-3 sentences), used in meta and hero */
  description: string;
  /** Full richtext body paragraphs, shown under the hero */
  body?: string[];
  /** Ticket or RSVP URL */
  ticketUrl?: string;
  /** Display price string, e.g. "$25" or "Free" */
  price?: string;
  /** Numeric price for JSON-LD Offer, e.g. 25 */
  priceAmount?: number;
  /** Hero/OG image URL */
  imageUrl?: string;
  /** Canonical URL for this event page on lasvegasmahj.com */
  canonicalUrl: string;
  /** Event tag for display badge */
  tag?: "open-play" | "tournament" | "lessons" | "charity" | "special";
  /** What to bring / what's included bullets */
  whatToKnow?: string[];
  /** Past event recap content, shown after the event date has passed */
  recapBody?: string[];
  /** Testimonials collected after the event */
  testimonials?: { quote: string; name: string }[];
  /** Related upcoming event slugs to link to */
  relatedEventSlugs?: { slug: string; name: string; date: string }[];
  /** Override the schema.org eventStatus URL (defaults to EventScheduled) */
  eventStatus?: string;
}

/* ── HELPERS ── */

function formatDisplayDate(iso: string): string {
  const d = new Date(iso);
  return d.toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "America/Los_Angeles",
  });
}

function formatDisplayTime(iso: string): string {
  const d = new Date(iso);
  return d.toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    timeZone: "America/Los_Angeles",
    timeZoneName: "short",
  });
}

function isPastEvent(startDate: string): boolean {
  return new Date(startDate) < new Date();
}

/* ── COMPONENT ── */

export default function EventPage(props: EventPageProps) {
  const {
    name,
    startDate,
    endDate,
    venueName,
    venueAddress,
    venueCity = "Las Vegas",
    venueState = "NV",
    description,
    body = [],
    ticketUrl,
    price,
    priceAmount,
    imageUrl,
    canonicalUrl,
    tag,
    whatToKnow = [],
    recapBody = [],
    testimonials = [],
    relatedEventSlugs = [],
    eventStatus,
  } = props;

  const past = isPastEvent(startDate);
  const displayDate = formatDisplayDate(startDate);
  const startTime = formatDisplayTime(startDate);
  const endTime = formatDisplayTime(endDate);
  const tagLabel = tag ? tag.replace("-", " ") : null;

  const jsonLd = buildEventSchema({
    name,
    description,
    startDate,
    endDate,
    venueName,
    venueAddress: venueAddress ?? "",
    venueCity,
    venueState,
    ticketUrl,
    price: priceAmount,
    imageUrl: imageUrl ?? "https://www.lasvegasmahj.com/hero-bg.jpg",
    eventUrl: canonicalUrl,
    eventStatus,
  });

  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://www.lasvegasmahj.com" },
      { "@type": "ListItem", position: 2, name: "Events", item: "https://www.lasvegasmahj.com/schedule" },
      { "@type": "ListItem", position: 3, name, item: canonicalUrl },
    ],
  };

  return (
    <>
      {/* Structured data: omit Event markup once the event has passed so it
          doesn't tell search engines a finished event is still scheduled and bookable. */}
      {!past && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
      )}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd).replace(/</g, "\\u003c") }}
      />

      <SubpageNav />

      <main id="main-content" className="page event">

        {/* ── HERO ── */}
        <section className="page-hero page-hero--center">
          <div className="container container--mid">
            {/* A div with the navigation role: a nav element would pick up the site menu's fixed bar styles. */}
            <div role="navigation" aria-label="Breadcrumb" className="event-crumbs">
              <ol>
                <li><a href="/">Home</a></li>
                <li aria-hidden>›</li>
                <li><a href="/schedule">Events</a></li>
                <li aria-hidden>›</li>
                <li aria-current="page">{name}</li>
              </ol>
            </div>

            {past && <p className="event-status"><span className="pill pill--outline">This event has passed.</span></p>}

            {tagLabel && <p className="section-label">{tagLabel}</p>}

            <h1>{name}</h1>

            <p className="lead">{description}</p>

            <dl className="facts event-facts">
              {[
                { label: "Date", value: displayDate },
                { label: "Time", value: `${startTime} to ${endTime}` },
                { label: "Venue", value: venueAddress ? `${venueName}, ${venueAddress}` : `${venueName}, ${venueCity}, ${venueState}` },
                ...(price ? [{ label: "Tickets", value: price }] : []),
              ].map(({ label, value }) => (
                <div key={label} className="fact">
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>

            {/* CTA */}
            {!past && ticketUrl && (
              <div className="btn-row">
                <a
                  href={ticketUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                >
                  Reserve Your Spot
                </a>
              </div>
            )}
            {past && (
              <p className="note event-past">
                See upcoming events below.
              </p>
            )}
          </div>
        </section>

        {/* ── ABOUT THIS EVENT ── */}
        {body.length > 0 && (
          <section className="section section--mid">
            <div className="container split split--aside split--top">
              <SectionHead label="About This Event" title={<>What to <span className="accent-pink">Expect</span></>} />
              <div className="prose">
                {body.map((paragraph, i) => (
                  <p key={i}>{paragraph}</p>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* ── WHAT TO KNOW, THE VENUE AND THE RECAP, SIDE BY SIDE ── */}
        <section className="section section--deep">
          <div className="container event-cols">
            {whatToKnow.length > 0 && (
              <div>
                <SectionHead label="Good to Know" title={<>What to <span className="accent-green">Bring</span></>} />
                <ul className="checklist">
                  {whatToKnow.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>

                {!past && ticketUrl && (
                  <div className="btn-row">
                    <a
                      href={ticketUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary"
                    >
                      Get Your Ticket
                    </a>
                  </div>
                )}
              </div>
            )}

            {/* ── VENUE ── */}
            <div>
              <SectionHead label="Where We Are" title={<span className="accent-pink">Venue</span>} />
              <address className="place">
                <strong>{venueName}</strong>
                <br />
                {venueAddress ? `${venueAddress}, ${venueCity}, ${venueState}` : `${venueCity}, ${venueState}`}
              </address>
            </div>

            {/* ── PAST EVENT RECAP (post-event SEO value) ── */}
            {past && recapBody.length > 0 && (
              <div>
                <SectionHead label="Looking Back" title={<>Event <span className="accent-green">Recap</span></>} />
                <div className="prose">
                  {recapBody.map((paragraph, i) => (
                    <p key={i}>{paragraph}</p>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>

        {/* ── TESTIMONIALS ── */}
        {testimonials.length > 0 && (
          <section className="section section--evidence">
            <div className="container">
              <SectionHead label="From the Table" title={<>What People <span className="accent-pink">Said</span></>} />
              <div className="reviews">
                {testimonials.map((t, i) => (
                  <ReviewCard key={i} name={t.name}>{t.quote}</ReviewCard>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* ── BOTTOM CTA / RELATED EVENTS ── */}
        <section className="cta-band">
          <div className="container container--mid">
            <p className="section-label">Las Vegas Mahjong</p>
            {past ? (
              <>
                <h2 className="section-title">
                  Ready for the <span className="accent-pink">Next One?</span>
                </h2>
                <p className="lead">
                  We host open play events, themed parties, leagues, and tournaments across Las Vegas all year. Check out what is coming up next.
                </p>
                <div className="btn-row">
                  <a href="/schedule" className="btn-primary">See All Upcoming Events</a>
                </div>
              </>
            ) : (
              <>
                <h2 className="section-title">
                  Grab Your <span className="accent-pink">Spot</span>
                </h2>
                <p className="lead">
                  Spots are limited. Reserve yours now and come join the Valley&rsquo;s most fun mahjong community.
                </p>
                <div className="btn-row">
                  {ticketUrl && (
                    <a
                      href={ticketUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary"
                    >
                      Reserve a Spot
                    </a>
                  )}
                  <a href="/schedule" className="btn-text">View all upcoming events</a>
                </div>
              </>
            )}

            {relatedEventSlugs.length > 0 && (
              <div className="event-more">
                <p className="section-label">More Events</p>
                <div className="related">
                  {relatedEventSlugs.map(({ slug, name: relName, date }) => (
                    <a key={slug} href={`/events/${slug}`} className="card">
                      <h3>{relName}</h3>
                      <p>{date}</p>
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

/* ── METADATA HELPER ── */

/**
 * Call this in your event page's generateMetadata to produce consistent SEO metadata.
 *
 * Example:
 *   export const metadata: Metadata = buildEventMetadata({
 *     name: "Cafe Lola Open Play Mahjong Party",
 *     description: "...",
 *     canonicalUrl: "https://www.lasvegasmahj.com/events/cafe-lola-open-play-may-2026",
 *     startDate: "2026-05-31T18:00:00-07:00",
 *     imageUrl: "https://www.lasvegasmahj.com/events/cafe-lola-may-2026.jpg",
 *   });
 */
export function buildEventMetadata({
  name,
  description,
  canonicalUrl,
  startDate,
  imageUrl,
}: {
  name: string;
  description: string;
  canonicalUrl: string;
  startDate: string;
  imageUrl?: string;
}): Metadata {
  const date = new Date(startDate).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "America/Los_Angeles",
  });

  return {
    title: `${name}, ${date}`,
    description,
    alternates: { canonical: canonicalUrl },
    openGraph: {
      title: `${name} | Las Vegas Mahjong`,
      description,
      url: canonicalUrl,
      type: "website",
      images: imageUrl ? [imageUrl] : ["https://www.lasvegasmahj.com/hero-bg.jpg"],
    },
    twitter: {
      card: "summary_large_image",
      title: `${name} | Las Vegas Mahjong`,
      description,
      images: imageUrl ? [imageUrl] : ["https://www.lasvegasmahj.com/hero-bg.jpg"],
    },
  };
}
