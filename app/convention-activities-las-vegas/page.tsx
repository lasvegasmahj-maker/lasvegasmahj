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
import Icon, { type IconName } from "@/components/ui/icon";
import CtaBand from "@/components/ui/cta-band";

export const metadata: Metadata = {
  title: "Convention Activities Las Vegas",
  description:
    "Convention activities in Las Vegas: mahjong attendee engagement sessions, receptions and group downtime for convention organizers and attendee groups.",
  alternates: { canonical: "https://www.lasvegasmahj.com/convention-activities-las-vegas" },
  openGraph: {
    ...ogBase,
    title: "Convention Activities Las Vegas | Las Vegas Mahjong",
    description: "A social mahjong activity for convention groups in Las Vegas: attendee engagement sessions and group downtime at your venue or hotel. Contact for a quote.",
    url: "https://www.lasvegasmahj.com/convention-activities-las-vegas",
    images: [OG_HERO],
  },
  twitter: {
    card: "summary_large_image",
    title: "Convention Activities Las Vegas | Las Vegas Mahjong",
    description: "A social mahjong activity for convention groups in Las Vegas: attendee engagement sessions and group downtime. Contact for a quote.",
    images: [OG_HERO],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": "https://www.lasvegasmahj.com/convention-activities-las-vegas#service",
  url: "https://www.lasvegasmahj.com/convention-activities-las-vegas",
  name: "Convention Activities Las Vegas",
  serviceType: "Convention attendee engagement activity",
  description: "Mahjong convention activities and attendee experiences in Las Vegas. A social, hands-on activity for convention organizers and attendee groups.",
  provider: {
    "@type": "LocalBusiness",
    name: "Las Vegas Mahjong",
    url: "https://www.lasvegasmahj.com",
    "@id": "https://www.lasvegasmahj.com/#business",
  },
  areaServed: [
    { "@type": "City", name: "Las Vegas" },
    { "@type": "City", name: "Henderson" },
    { "@type": "Place", name: "Summerlin" },
    { "@type": "Place", name: "Green Valley" },
    { "@type": "Place", name: "Anthem" },
  ],
  audience: { "@type": "BusinessAudience", name: "Convention organizers and attendee groups in Las Vegas" },
  offers: { "@type": "Offer", availability: "https://schema.org/InStock", url: "https://www.lasvegasmahj.com/convention-activities-las-vegas" },
};

const breadcrumb = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://www.lasvegasmahj.com" },
    { "@type": "ListItem", position: 2, name: "Corporate Events", item: "https://www.lasvegasmahj.com/mahjong-corporate-las-vegas" },
    { "@type": "ListItem", position: 3, name: "Convention Activities", item: "https://www.lasvegasmahj.com/convention-activities-las-vegas" },
  ],
};

const faqs = [
  { q: "Can you handle large convention groups?", a: "Yes. We accommodate large attendee groups and scale the number of facilitators to the headcount so every table gets proper instruction. Tell us your expected numbers and we will plan the right setup. Contact us for a quote." },
  { q: "Where can a convention mahjong activity be hosted?", a: "We come to you. We host at the convention venue, your hotel meeting space, an exhibitor suite, or a nearby room you have booked. We work with the space and schedule you already have. Contact us for a quote." },
  { q: "How does mahjong work as a booth draw or attendee engagement activity?", a: "We can run rotating short sessions to keep traffic moving at your booth, or host longer games for group downtime between sessions. It gives attendees a reason to stop, sit down, and connect. Contact us for a quote." },
  { q: "What is included in a convention mahjong activity?", a: "We bring the mahjong equipment (152-tile American Mahjong sets, racks and other game materials) and provide full instruction and facilitation start to finish. NMJL card arrangements are confirmed in your quote. We confirm the venue, tables, chairs and setup arrangements when planning your event. You or your venue provide any food or drink you would like." },
  { q: "How much does a convention activity cost?", a: "Convention and group pricing depends on your headcount, format, and schedule, so we build a custom quote for each event. Tell us your dates and expected numbers and we will send pricing. Contact us for a quote." },
  { q: "Do attendees need any mahjong experience?", a: "None at all. Mahjong is approachable for complete beginners, and jokers are wild, which makes early hands forgiving and fun. We start from zero and have groups playing quickly." },
];

const reasons: { icon: IconName; title: string; desc: string }[] = [
  { icon: "clock", title: "It Gets People to Sit Down", desc: "Conventions are exhausting and most activities keep attendees on their feet. A hosted mahjong table gives people a reason to stop, settle in, and engage for more than a passing glance." },
  { icon: "tile", title: "A Real Booth Draw", desc: "A live, social game pulls foot traffic to an exhibitor booth in a way a screen or a giveaway bowl cannot. People stop to watch, then stay to play." },
  { icon: "chat", title: "Built for Connection", desc: "Four people at a small table, focused on the same game. It sparks the kind of relaxed conversation that turns strangers at a convention into actual connections." },
  { icon: "users", title: "Scales to the Crowd", desc: "From a single booth table to a large hosted room, we add facilitators to match your headcount." },
];

const formats = [
  { title: "Booth Draw Tables", desc: "Short, rotating sessions right at your exhibitor booth. A live game pulls attendees in and keeps your booth busy and memorable on the show floor." },
  { title: "Attendee Engagement Sessions", desc: "Hosted tables in a meeting room or lounge so attendees can drop in, learn, and play between sessions. A welcoming way to keep your group connected." },
  { title: "Group Downtime and Receptions", desc: "An evening or afternoon mahjong experience for out-of-town groups. A relaxed alternative to another dinner or another cocktail hour." },
  { title: "Hosted at Your Venue", desc: "We come to the convention center, your hotel meeting space, an exhibitor suite, or a nearby room you have booked. We work with the space and schedule you have." },
  { title: "Large-Group Capacity", desc: "We scale facilitators to your headcount so every table gets proper instruction. Tell us your expected numbers and we will plan the right setup." },
];

export default function ConventionActivitiesLasVegas() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb).replace(/</g, "\\u003c") }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map(f => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }).replace(/</g, "\\u003c") }} />
      <SubpageNav />

      <main id="main-content" className="page corp">
        <PageHero
          label={<>Conventions &middot; Attendee Engagement &middot; Group Downtime</>}
          title={<>Convention Activities in <span className="accent-green">Las Vegas</span></>}
          lead="Convention attendees in Las Vegas have plenty of standard activities to choose from. Give them something different: a social, hands-on mahjong experience that gets people sitting down, talking, and remembering your event."
        >
          <a href="/contact?source=convention" className="btn-primary">Request a Quote</a>
          <a href="/corporate-team-building-las-vegas" className="btn-outline">Corporate Team Building</a>
        </PageHero>

        <section className="section section--tight">
          <div className="container container--mid">
            <Photo
              src="/lvm-tables-ready.jpg"
              alt="An empty room set with several mahjong tables, each with a decorative mat, a small lamp and tiles arranged and ready for play"
              width={1800}
              height={1308}
              sizes="(max-width: 860px) 100vw, 900px"
              priority
            />
          </div>
        </section>

        {/* WHY MAHJONG */}
        <section className="section section--mid">
          <div className="container">
            <SectionHead label="Why Mahjong" title={<>A Convention Activity People <span className="accent-pink">Actually Remember</span></>} />
            <div className="grid-2">
              {reasons.map(item => (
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
            <SectionHead label="Formats" title={<>Ways We Run It at Your <span className="accent-green">Convention</span></>} />
            <Steps steps={formats} />
          </div>
          <div className="container corp-after-split">
            <div className="prose corp-crossnote">
              <p>
                Planning a company-wide event around your convention? See our full <a href="/corporate-team-building-las-vegas">corporate team building</a> options, or explore <a href="/mahjong-corporate-las-vegas">corporate mahjong events</a> for teams, conferences, and incentive trips.
              </p>
              <p>
                Fitting a networking session or breakout into a conference agenda? See{" "}
                <a href="/conference-activities-las-vegas">conference activities in Las Vegas</a>. Exhibiting rather than organizing? Booth, suite and lounge formats are on our{" "}
                <a href="/trade-show-booth-activities-las-vegas">trade show booth activities</a> page.
              </p>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="section section--mid">
          <div className="container container--prose">
            <SectionHead label="Questions?" title={<>FAQ: <span className="accent-pink">Convention Activities</span></>} />
            <QaList items={faqs} />
          </div>
        </section>

        <RelatedExperiences
          surface="deep"
          heading="More for"
          accent="Your Convention Week"
          links={[
            "/trade-show-booth-activities-las-vegas",
            "/conference-activities-las-vegas",
            "/incentive-group-activities-las-vegas",
            "/corporate-event-activities-las-vegas",
          ]}
        />

        <CtaBand
          title={<>Make Your Convention <span className="accent-green">Stand Out</span></>}
          lead="Tell us your dates, expected headcount, and what you have in mind, whether it is a booth draw, an attendee session, or group downtime. We will follow up with a custom quote."
        >
          <a href="/contact?source=convention" className="btn-primary">Request a Convention Quote</a>
        </CtaBand>
      </main>

      <Footer />
    </>
  );
}
