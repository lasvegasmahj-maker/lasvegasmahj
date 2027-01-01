import type { Metadata } from "next";
import { ogBase, OG_HERO } from "@/lib/og";
import SubpageNav from "@/components/subpage-nav";
import Footer from "@/components/footer";
import RelatedExperiences from "@/components/related-experiences";
import PageHero from "@/components/ui/page-hero";
import SectionHead from "@/components/ui/section-head";
import Steps from "@/components/ui/steps";
import Icon, { type IconName } from "@/components/ui/icon";
import CtaBand from "@/components/ui/cta-band";
import { buildBreadcrumbSchema } from "@/lib/schema";

const PAGE_URL = "https://www.lasvegasmahj.com/trade-show-booth-activities-las-vegas";

/**
 * The exhibitor's and sponsor's page. /convention-activities-las-vegas is written for the
 * people running a convention and its attendee groups; this one is for the company paying for
 * a booth, a suite or a sponsored space and wanting people to stop. It makes no traffic,
 * dwell-time or lead claims: the only effects stated are the ones the convention page
 * already made in plain words.
 */

export const metadata: Metadata = {
  title: "Trade Show Booth Activities in Las Vegas",
  description:
    "Trade show booth activities in Las Vegas: a live, hosted mahjong table that gives attendees a reason to stop at your booth or hospitality suite.",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    ...ogBase,
    title: "Trade Show Booth Activities in Las Vegas | Las Vegas Mahjong",
    description:
      "A live American Mahjong table for exhibitors and sponsors: short sessions at the booth, hosted play in your hospitality suite, or hosted play in a sponsored lounge.",
    url: PAGE_URL,
    images: [OG_HERO],
  },
};

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": `${PAGE_URL}#service`,
  name: "Trade Show Booth Activities Las Vegas",
  serviceType: "Trade show booth engagement activity",
  description:
    "Live, hosted American Mahjong for exhibitors and sponsors at Las Vegas trade shows and conventions: short rotating sessions at the booth, hosted tables in a hospitality suite or sponsored lounge, and after-hours client events.",
  url: PAGE_URL,
  provider: { "@id": "https://www.lasvegasmahj.com/#business" },
  areaServed: { "@type": "City", name: "Las Vegas", containedInPlace: { "@type": "State", name: "Nevada" } },
  audience: { "@type": "BusinessAudience", name: "Exhibitors, sponsors and marketing teams at Las Vegas trade shows and conventions" },
};

const breadcrumbSchema = buildBreadcrumbSchema([
  { name: "Corporate Events", url: "https://www.lasvegasmahj.com/mahjong-corporate-las-vegas" },
  { name: "Convention Activities", url: "https://www.lasvegasmahj.com/convention-activities-las-vegas" },
  { name: "Trade Show Booth Activities", url: PAGE_URL },
]);

const reasons: { icon: IconName; title: string; desc: string }[] = [
  { icon: "tile", title: "Something to watch", desc: "A live game with real tiles gives people in the aisle something to watch, and a seat if they want to play." },
  { icon: "chat", title: "Your team gets an opening", desc: "A demo table gives your staff a natural reason to start a conversation with the person who just sat down." },
  { icon: "clock", title: "It gets people off their feet", desc: "Show days are long and most activities keep attendees standing. A seat at a table is a reason to stay a while." },
  { icon: "heart", title: "Something to remember", desc: "Visitors who sit down leave having played a game at your booth, not only having picked up a brochure." },
];

const formats = [
  { title: "Booth demo table", desc: "Short, rotating sessions at your booth that teach the basics on the spot and keep the seats turning over through the day." },
  { title: "Hospitality suite tables", desc: "Hosted play in your suite for the clients and prospects you invite, with time for longer games and real conversation." },
  { title: "Sponsored lounge", desc: "Hosted play in a lounge or meeting room that attendees can drop into between sessions, in the space you sponsor." },
  { title: "After-hours client event", desc: "A hosted mahjong evening for the clients you are entertaining while you are in town for the show." },
];

const faqs = [
  {
    q: "Can a mahjong table fit in a trade show booth?",
    a: "Yes, if your booth has room for a table and seating. We confirm the booth, tables, chairs and setup arrangements when planning your event. Tell us your booth size and layout, and check your show's exhibitor rules for booth activities, and we will suggest the format that fits.",
  },
  {
    q: "How does a booth session work if visitors have never played?",
    a: "Booth sessions are short and rotating, and we teach the basics on the spot, so a visitor can sit down without having played before.",
  },
  {
    q: "Can you set up in our hospitality suite?",
    a: "Yes. Hospitality suites suit longer, hosted play for the clients and prospects you invite. We bring the game and run it. We confirm the suite, tables, chairs and setup arrangements when planning your event.",
  },
  {
    q: "Can mahjong be part of a sponsorship or experiential marketing activation?",
    a: "Yes. As a hosted, hands-on activity in a booth, a sponsored lounge or at a client event, it gives attendees an experience in your space rather than a handout. Tell us what the activation needs to do and we will shape the format around it.",
  },
  {
    q: "What do you bring to the show?",
    a: "The 152-tile American Mahjong sets, racks and other game materials, and facilitators matched to the sessions you are running. NMJL card arrangements are confirmed in your quote. We confirm the venue, tables, chairs and setup arrangements when planning your event.",
  },
  {
    q: "How is a trade show activity priced?",
    a: "It depends on the format, the schedule and the size of the setup, so we quote each show individually. Send us the show, dates and the space you have.",
  },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

export default function TradeShowBoothActivitiesLasVegas() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema).replace(/</g, "\\u003c") }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema).replace(/</g, "\\u003c") }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema).replace(/</g, "\\u003c") }} />
      <SubpageNav />

      <main id="main-content" className="page corp">
        <PageHero
          label={<>Exhibitors &middot; Sponsors &middot; Hospitality Suites</>}
          title={<>Trade Show Booth Activities in <span className="accent-green">{"Las\u00a0Vegas"}</span></>}
          lead="Give attendees a reason to stop. Las Vegas Mahjong runs short, hosted American Mahjong sessions at your booth, longer play in your hospitality suite, and hosted play in a lounge you sponsor, so people have a reason to sit down, play and talk with your team."
        >
          <a href="/contact?source=trade-show" className="btn-primary">Request a Quote</a>
          <a href="/convention-activities-las-vegas" className="btn-outline">Convention Activities</a>
        </PageHero>

        {/* ON THE SHOW FLOOR */}
        <section className="section section--mid">
          <div className="container">
            <SectionHead label="On the Show Floor" title={<>Why a Live Table <span className="accent-pink">Works</span></>} />
            <div className="grid-2">
              {reasons.map((item) => (
                <div key={item.title} className="card">
                  <Icon name={item.icon} chip="green" />
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FORMATS */}
        <section className="section section--deep">
          <div className="container">
            <SectionHead label="Formats" title={<>For Exhibitors and <span className="accent-green">Sponsors</span></>} />
            <Steps steps={formats} cols />
            <p className="note">
              Organizing the convention itself, or bringing an attendee group? See{" "}
              <a href="/convention-activities-las-vegas">convention activities in Las Vegas</a>{" "}
              for attendee engagement sessions and group downtime.
            </p>
          </div>
        </section>

        {/* BEFORE YOU BOOK */}
        <section className="section section--mid">
          <div className="container split split--aside split--top">
            <SectionHead label="Before You Book" title={<>Planning the <span className="accent-pink">Space</span></>} />
            <ul className="checklist">
              <li>Check your show&rsquo;s exhibitor rules for booth activities and seating.</li>
              <li>Send us your booth size and layout, the show dates, and the hours you want covered.</li>
              <li>Plan space for a table and seating in your booth, suite or lounge; we bring the game materials.</li>
              <li>Short sessions suit the booth itself; longer, relaxed play suits a suite or lounge.</li>
              <li>Tell us who you want at the table: walk-up attendees, invited clients, or both.</li>
            </ul>
          </div>
        </section>

        {/* ONE TABLE, SEVERAL JOBS */}
        <section className="section section--deep">
          <div className="container split split--aside split--top">
            <SectionHead label="One Table, Several Jobs" title={<>What It Can Do at <span className="accent-green">the Show</span></>} />
            <div className="prose">
              <p>
                At the booth, a live table is booth engagement and attendee engagement in one, and a natural way into networking conversations for your staff. In a suite or lounge it becomes a breakout from the show floor, client entertainment for the accounts you invite, or a hosted social that we run from start to finish.
              </p>
              <p>
                As an experiential marketing activation, it gives attendees something to do in your space rather than something to carry away. And once the show closes, the same game works as a group activity, or light team building, for your own booth team.
              </p>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="section section--mid">
          <div className="container container--prose">
            <SectionHead label="Questions?" title={<>FAQ: <span className="accent-pink">Booths and Activations</span></>} />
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

        <RelatedExperiences
          surface="deep"
          heading="More for"
          accent="Your Show Week"
          links={[
            "/convention-activities-las-vegas",
            "/conference-activities-las-vegas",
            "/corporate-event-activities-las-vegas",
            "/incentive-group-activities-las-vegas",
          ]}
        />

        <CtaBand
          title={<>Tell Us About <span className="accent-green">Your Show</span></>}
          lead="Send the show, the dates and the space you have, whether that is a booth, a suite or a lounge, and we will suggest a format and quote it."
        >
          <a href="/contact?source=trade-show" className="btn-primary">Request a Quote</a>
        </CtaBand>
      </main>

      <Footer />
    </>
  );
}
