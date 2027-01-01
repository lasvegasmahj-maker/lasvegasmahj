import type { Metadata } from "next";
import { ogBase, OG_HERO } from "@/lib/og";
import SubpageNav from "@/components/subpage-nav";
import Footer from "@/components/footer";
import RelatedExperiences from "@/components/related-experiences";
import PageHero from "@/components/ui/page-hero";
import SectionHead from "@/components/ui/section-head";
import Steps from "@/components/ui/steps";
import QaList from "@/components/ui/qa-list";
import Photo from "@/components/ui/photo";
import CtaBand from "@/components/ui/cta-band";

export const metadata: Metadata = {
  title: "Corporate Mahjong Events in Las Vegas",
  description:
    "Corporate mahjong events in Las Vegas for company events, meetings and conventions, hosted at your office, hotel or venue. Get a quote.",
  alternates: { canonical: "https://www.lasvegasmahj.com/mahjong-corporate-las-vegas" },
  openGraph: {
    ...ogBase,
    title: "Corporate Mahjong Events in Las Vegas | Las Vegas Mahjong",
    description: "Corporate mahjong events in Las Vegas for company events, meetings and conventions, hosted and facilitated at your office, hotel or venue. Contact for a custom quote.",
    url: "https://www.lasvegasmahj.com/mahjong-corporate-las-vegas",
    images: [OG_HERO],
  },
  twitter: {
    card: "summary_large_image",
    title: "Corporate Mahjong Events in Las Vegas | Las Vegas Mahjong",
    description: "Corporate mahjong events in Las Vegas for company events, meetings and conventions, hosted and facilitated at your office, hotel or venue. Contact for a quote.",
    images: [OG_HERO],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": "https://www.lasvegasmahj.com/mahjong-corporate-las-vegas#service",
  url: "https://www.lasvegasmahj.com/mahjong-corporate-las-vegas",
  name: "Corporate Mahjong Events Las Vegas",
  serviceType: "Corporate mahjong event hosting",
  description: "Corporate mahjong events in Las Vegas for company events, employee events, client entertainment and meeting or convention groups, hosted and facilitated at the client's office, hotel or venue, with mahjong equipment and instruction provided. NMJL card arrangements are confirmed in your quote.",
  provider: {
    "@type": "LocalBusiness",
    name: "Las Vegas Mahjong",
    url: "https://www.lasvegasmahj.com",
    "@id": "https://www.lasvegasmahj.com/#business",
  },
  areaServed: { "@type": "City", name: "Las Vegas" },
  audience: { "@type": "BusinessAudience", name: "Companies planning corporate events, employee events, client entertainment, meeting and convention groups, and incentive trips in Las Vegas" },
  offers: { "@type": "Offer", availability: "https://schema.org/InStock", url: "https://www.lasvegasmahj.com/mahjong-corporate-las-vegas" },
};

const breadcrumb = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://www.lasvegasmahj.com" },
    { "@type": "ListItem", position: 2, name: "Corporate Events", item: "https://www.lasvegasmahj.com/mahjong-corporate-las-vegas" },
  ],
};

const faqs = [
  { q: "How large of a corporate group can you accommodate?", a: "Send your expected headcount with your inquiry, and we will staff the event with enough facilitators for every table." },
  { q: "What's included in a corporate mahjong event?", a: "We provide the mahjong equipment (152-tile American Mahjong sets, racks and other game materials), full instruction, and facilitation from start to finish, and we set up and clear the game. NMJL card arrangements are confirmed in your quote. Your venue provides the event space and any food or drink you would like. We confirm the venue, tables, chairs and setup arrangements when planning your event." },
  { q: "How long does a corporate mahjong event run?", a: "Typical events run 2-3 hours. We can customize the duration based on your schedule and what fits your team's energy." },
  { q: "Can you host at our office or hotel meeting room?", a: "Yes. We come to wherever your team is: your office, a hotel conference space, a restaurant private room, or a corporate venue. We bring the mahjong equipment and teach the game." },
  { q: "Can you plan a mahjong experience for an incentive trip or a visiting company group?", a: "Yes. Send us your dates, headcount and where your group is staying, and we will build a mahjong experience around your program. We come to your hotel meeting space or venue and bring the mahjong equipment. Partner and referral arrangements are available for DMCs and event professionals. Contact us to discuss your program." },
  { q: "Do you do charity mahjong events?", a: "We do. Charity mahjong events and cause-based gatherings can be built around your organization's goals. Contact us to discuss your needs." },
  { q: "How do we book a corporate mahjong event?", a: "Send us your date, venue, headcount and the time slot through the contact form. We will suggest a format that fits and follow up with a custom quote." },
];

const glance = [
  {
    title: "What It Involves",
    items: [
      "We teach the game from the first tile, so no one needs experience.",
      "Guests play four to a table while facilitators matched to your headcount keep every table going.",
      "Typical events run 2-3 hours. Networking sessions and breakouts usually run 60 to 90 minutes. We tailor the length to your agenda.",
    ],
  },
  {
    title: "Who It Suits",
    items: [
      "Company teams, departments and offsites",
      "Client entertainment and employee appreciation",
      "Meeting, conference and convention groups",
      "Incentive trips and visiting company groups",
      "Holiday parties and charity fundraisers",
      "Mixed rooms of first-timers and experienced players",
    ],
  },
  {
    title: "What We Provide",
    accent: true,
    items: [
      "152-tile American Mahjong sets, racks and other game materials for every table",
      "Instruction from the very first tile",
      "Facilitators matched to your headcount",
      "Setting up and clearing the game",
    ],
    note: "NMJL card arrangements are confirmed in your quote.",
  },
  {
    title: "What Your Venue Provides",
    items: [
      "The event space, such as your office, a hotel meeting room, a ballroom or a hospitality suite",
      "Any food or drink you would like",
    ],
    note: "We confirm the venue, tables, chairs and setup arrangements when planning your event.",
  },
];

const steps = [
  { title: "Tell us about the program", desc: "Share the date, venue, headcount and time slot, and what you want the session to do: connect a team, entertain clients or fill a breakout." },
  { title: "We shape the format", desc: "We suggest the length and format that fit your agenda and follow up with a custom quote." },
  { title: "We confirm the setup", desc: "We confirm the venue, tables, chairs and setup arrangements when planning your event, then arrive with the sets, racks and game materials and set up the game." },
  { title: "We teach and facilitate", desc: "We teach from the first tile, facilitate every table until the last hand, and clear the game when you are done." },
];

const eventTypes = [
  { title: "Corporate Team Building", desc: "Full event facilitation for company teams. Strategy-based, social, and fun. Works for any department, any industry.", links: [{ href: "/corporate-team-building-las-vegas", text: "corporate team building" }] },
  { title: "Client Entertainment", desc: "Impress clients with an experience they haven't done before. A private mahjong session is a conversation starter that lasts.", links: [] },
  { title: "Conference and Convention Groups", desc: "An evening or afternoon session for groups in town for a conference or convention, in a meeting room, ballroom or hospitality suite.", links: [{ href: "/conference-activities-las-vegas", text: "conference activities" }, { href: "/convention-activities-las-vegas", text: "convention activities" }] },
  { title: "Holiday and Quarterly Parties", desc: "Skip the standard holiday dinner. Give your team an event they'll associate with your company in the best possible way.", links: [] },
  { title: "Charity and Fundraiser Events", desc: "We partner with nonprofits to produce mahjong fundraisers and awareness events. Custom format for your organization's goals.", links: [] },
  { title: "Incentive and Visiting Groups", desc: "Hosted sessions for reward trips and company groups visiting Las Vegas, set up at the group's hotel.", links: [{ href: "/incentive-group-activities-las-vegas", text: "incentive group activities" }] },
];

export default function MahjongCorporateLasVegas() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb).replace(/</g, "\\u003c") }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map(f => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }).replace(/</g, "\\u003c") }} />
      <SubpageNav />

      <main id="main-content" className="page corp">
        <PageHero
          label={<>Corporate Events &middot; Planners &middot; Group Programs</>}
          title={<>Corporate Mahjong Events in <span className="accent-green">Las Vegas</span></>}
          lead={
            <>
              From corporate events and employee events to meeting and convention groups, Las Vegas Mahjong brings a facilitated, portable American Mahjong experience to hotels, conference rooms, ballrooms, corporate venues, hospitality suites, private rooms and offsite events across Las Vegas.
              <span className="corp-lead-line">We provide the mahjong equipment, game materials and instruction.</span>
            </>
          }
          photo={{
            src: "/lvm-corporate-tables-set-private-room.jpg",
            alt: "Mahjong tables set with tiles, racks and small lamps in a private room, ready for a company group, with the host standing among them",
            width: 1800,
            height: 1350,
            ratio: "4 / 3",
          }}
        >
          <a href="/contact?source=corporate" className="btn-primary">Request a Quote</a>
        </PageHero>

        {/* AT A GLANCE */}
        <section className="section section--mid">
          <div className="container">
            <SectionHead label="For Planners" title={<>Corporate Mahjong <span className="accent-pink">at a Glance</span></>} />
            <div className="grid-2">
              {glance.map(card => (
                <div key={card.title} className={card.accent ? "card card--accent" : "card"}>
                  <h3>{card.title}</h3>
                  <ul className="checklist">
                    {card.items.map(item => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                  {card.note && <p className="note">{card.note}</p>}
                </div>
              ))}
            </div>
            <div className="card corp-quotebar">
              <div>
                <h3>How to Request a Quote</h3>
                <p>
                  Send your date, venue, headcount and time slot through the contact form. We suggest a format and follow up with a custom quote.
                </p>
                <p>
                  Pricing depends on group size, format and length.
                </p>
              </div>
              <a href="/contact?source=corporate" className="btn-primary">Request a Quote</a>
            </div>
          </div>
        </section>

        <RelatedExperiences
          surface="deep"
          label="Corporate and Group Experiences"
          heading="Find the Right"
          accent="Format"
          links={[
            "/corporate-event-activities-las-vegas",
            "/corporate-team-building-las-vegas",
            "/las-vegas-meeting-planner-activities",
            "/conference-activities-las-vegas",
            "/convention-activities-las-vegas",
            "/incentive-group-activities-las-vegas",
          ]}
        />

        {/* HOW IT WORKS */}
        <section className="section section--mid">
          <div className="container split">
            <div>
              <SectionHead label="How It Works" title={<>How a Corporate Mahjong Event <span className="accent-green">Comes Together</span></>} />
              <Steps steps={steps} />
            </div>
            <Photo
              src="/lvm-shauna-facilitating.jpg"
              alt="Shauna standing beside a table of guests, explaining the game mid-session while everyone focuses on the tiles and racks in front of them"
              width={1800}
              height={1391}
              sizes="(max-width: 599px) calc(100vw - 40px), (max-width: 860px) 100vw, 480px"
            />
          </div>
        </section>

        {/* EVENT TYPES */}
        <section className="section section--deep">
          <div className="container">
            <SectionHead
              label="Event Types"
              title={<>What We Do for <span className="accent-green">Organizations</span></>}
              lead="These are the corporate group activities and company events we run most often for organizations in Las Vegas."
            />
            <div className="grid-3">
              {eventTypes.map(item => (
                <div key={item.title} className="card">
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                  {item.links.length > 0 && (
                    <div className="corp-card-links">
                      {item.links.map(l => (
                        <a key={l.href} href={l.href} className="card-cue">{l.text}</a>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
            <div className="prose corp-crossnote">
              <p>
                Looking for ideas by occasion, from client nights to employee appreciation and holiday parties? See{" "}
                <a href="/corporate-event-activities-las-vegas">corporate event activities in Las Vegas</a>.
              </p>
              <p>
                Filling a single meeting or agenda slot instead of planning a full event? See{" "}
                <a href="/las-vegas-meeting-planner-activities">Las Vegas meeting planner activities</a>{" "}
                for icebreakers, breakouts and evening socials by time slot.
              </p>
            </div>
          </div>
        </section>

        {/* CLIENT QUOTE */}
        <section className="section section--evidence section--tight">
          <div className="container split">
            <div>
            <div className="section-head">
              <p className="section-label">Corporate Testimonial</p>
            </div>
            <figure className="review-card corp-review">
              <blockquote>
                <p>
                  &ldquo;We worked with Shauna for a mahjong-oriented corporate event in early 2026. Shauna was easy to work with and her team was engaging with all of our guests. We got some of the best guest feedback we&rsquo;ve ever received from this event, and we hope to work with Shauna again on a future mahjong social!&rdquo;
                </p>
              </blockquote>
            </figure>
            <div className="btn-row">
              <a href="/contact?source=corporate" className="btn-primary">Request a Quote</a>
            </div>
            </div>
            <Photo
              src="/lvm-shauna-hosting-table.jpg"
              alt="Shauna standing beside a table, hand on hip, talking with three seated guests as they play mahjong with drinks set out beside the tiles"
              width={1800}
              height={1391}
            />
          </div>
        </section>

        {/* FAQ */}
        <section className="section section--mid">
          <div className="container container--prose">
            <SectionHead label="Questions?" title={<>FAQ: <span className="accent-pink">Corporate Events</span></>} />
            <QaList items={faqs} />
          </div>
        </section>

        <CtaBand
          title={<>Tell Us About <span className="accent-green">Your Program</span></>}
          lead={<>Send your date, venue, headcount and time slot, and we&rsquo;ll follow up with a custom quote.</>}
        >
          <a href="/contact?source=corporate" className="btn-primary">Request a Corporate Quote</a>
        </CtaBand>
      </main>

      <Footer />
    </>
  );
}
