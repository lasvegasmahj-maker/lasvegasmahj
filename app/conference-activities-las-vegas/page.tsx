import type { Metadata } from "next";
import { ogBase, OG_HERO } from "@/lib/og";
import SubpageNav from "@/components/subpage-nav";
import Footer from "@/components/footer";
import RelatedExperiences from "@/components/related-experiences";
import PageHero from "@/components/ui/page-hero";
import SectionHead from "@/components/ui/section-head";
import Steps from "@/components/ui/steps";
import QaList from "@/components/ui/qa-list";
import Icon, { type IconName } from "@/components/ui/icon";
import CtaBand from "@/components/ui/cta-band";

export const metadata: Metadata = {
  title: "Conference Activities Las Vegas",
  description:
    "Conference activities in Las Vegas: a mahjong networking break, reception or breakout for attendees, set up in your hotel meeting room or ballroom.",
  alternates: { canonical: "https://www.lasvegasmahj.com/conference-activities-las-vegas" },
  openGraph: {
    ...ogBase,
    title: "Conference Activities in Las Vegas | Mahjong Networking Break",
    description: "A mahjong break-out and networking activity for conference attendees in Las Vegas, set up in your hotel meeting room or ballroom. Contact for a quote.",
    url: "https://www.lasvegasmahj.com/conference-activities-las-vegas",
    images: [OG_HERO],
  },
  twitter: {
    card: "summary_large_image",
    title: "Conference Activities in Las Vegas | Mahjong Networking Break",
    description: "A mahjong break-out and networking activity for conference attendees in Las Vegas, set up in your hotel meeting room or ballroom. Contact for a quote.",
    images: [OG_HERO],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": "https://www.lasvegasmahj.com/conference-activities-las-vegas#service",
  url: "https://www.lasvegasmahj.com/conference-activities-las-vegas",
  name: "Conference Activities Las Vegas",
  serviceType: "Conference networking activity",
  description: "A mahjong networking and break-out activity for conferences and conference attendee groups in Las Vegas. Runs in a hotel meeting room, ballroom or on-site venue, no experience needed.",
  provider: {
    "@type": "LocalBusiness",
    "@id": "https://www.lasvegasmahj.com/#business",
    name: "Las Vegas Mahjong",
    url: "https://www.lasvegasmahj.com",
  },
  areaServed: [
    { "@type": "City", name: "Las Vegas" },
    { "@type": "City", name: "Henderson" },
    { "@type": "Place", name: "Summerlin" },
    { "@type": "Place", name: "Green Valley" },
    { "@type": "Place", name: "Anthem" },
  ],
  audience: { "@type": "BusinessAudience", name: "Conference organizers and out-of-town attendee groups in Las Vegas" },
  offers: { "@type": "Offer", availability: "https://schema.org/InStock", url: "https://www.lasvegasmahj.com/conference-activities-las-vegas" },
};

const breadcrumb = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://www.lasvegasmahj.com" },
    { "@type": "ListItem", position: 2, name: "Corporate Events", item: "https://www.lasvegasmahj.com/mahjong-corporate-las-vegas" },
    { "@type": "ListItem", position: 3, name: "Conference Activities", item: "https://www.lasvegasmahj.com/conference-activities-las-vegas" },
  ],
};

const faqs = [
  { q: "Can a mahjong activity work for a large conference group?", a: "Yes. We add facilitators to match your headcount so every table gets proper instruction and stays engaged. Contact us with your numbers for a quote." },
  { q: "Do our attendees need any mahjong experience?", a: "None at all. We teach the game from zero and have people playing real hands within the first session, so it works for a room of total beginners and mixed skill levels alike." },
  { q: "Can you run this in our hotel meeting room or on-site?", a: "Yes. We come to your hotel meeting room, ballroom, breakout space, or on-site venue. We confirm the venue, tables, chairs and setup arrangements when planning your event. We bring the tiles, racks and other game materials, set up the game, and facilitate the activity from start to finish. NMJL card arrangements are confirmed in your quote." },
  { q: "How long does a conference mahjong activity run?", a: "Most run 60 to 90 minutes as a break-out or networking session, and we can shorten or extend to fit your agenda. Tell us your time slot and we will tailor the format." },
  { q: "Why is mahjong a good conference networking activity?", a: "Four people at a small table, learning something new together, naturally start talking. It breaks the ice faster than a reception and gives out-of-town attendees a shared experience to remember." },
  { q: "How much does a conference mahjong activity cost?", a: "Pricing depends on group size, format, and length, so we put together a custom proposal. Contact us and we will follow up with a quote." },
];

const reasons: { icon: IconName; title: string; desc: string }[] = [
  { icon: "chat", title: "A Real Ice-Breaker", desc: "Four people at one small table, learning a new game together. Attendees who would never strike up a conversation at a reception end up laughing and trading tips within minutes." },
  { icon: "users", title: "Scales With Your Group", desc: "Run a single table or a ballroom session. We add facilitators to match your headcount so every group gets hands-on instruction." },
  { icon: "pin", title: "Runs in Your Meeting Room", desc: "No off-site logistics, no buses, no scheduling around a venue. We set up in your hotel meeting room or breakout space and have your group playing in minutes." },
  { icon: "heart", title: "Genuinely Memorable", desc: "Out-of-town attendees have seen plenty of receptions and panels. A mahjong session gives them something different to remember from the week." },
];

const formats = [
  { title: "Networking Break-Out", desc: "A 60 to 90 minute session that drops into your agenda between keynotes or sessions. Perfect for getting a room of strangers talking and energized." },
  { title: "Conference Reception Activity", desc: "Run a session during a welcome reception or evening social. Guests rotate through, learn the game, and connect over something more engaging than small talk." },
  { title: "Exhibit Booth Draw", desc: "A live demo table at your booth pulls attendees in and gives your team a natural reason to start conversations. A standout way to drive booth traffic." },
  { title: "Out-of-Town Group Activity", desc: "Hosting an incoming group in Las Vegas? A guided mahjong session gives visiting attendees a uniquely local, social experience without leaving the property." },
  { title: "Large Meeting or General Session", desc: "For big groups, we bring a team of facilitators so every attendee gets hands-on instruction at the same time." },
];

export default function ConferenceActivitiesLasVegas() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb).replace(/</g, "\\u003c") }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map(f => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }).replace(/</g, "\\u003c") }} />
      <SubpageNav />

      <main id="main-content" className="page corp">
        <PageHero
          label={<>Conferences &middot; Networking &middot; General Sessions</>}
          title={<>Conference Activities in <span className="accent-green">Las Vegas</span></>}
          lead="Give your attendees a break that they actually remember. A mahjong break-out is a networking activity that runs right in your hotel meeting room or ballroom and needs zero experience to enjoy."
        >
          <a href="/contact?source=conference" className="btn-primary">Request a Quote</a>
          <a href="/corporate-team-building-las-vegas" className="btn-outline">Corporate Team Building</a>
        </PageHero>

        {/* WHY MAHJONG */}
        <section className="section section--mid">
          <div className="container">
            <SectionHead label="Why Mahjong" title={<>The Networking Activity That <span className="accent-pink">Gets People Talking</span></>} />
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
            <SectionHead label="How It Works" title={<>Formats That Fit Your <span className="accent-green">Agenda</span></>} />
            <Steps steps={formats} cols />
            <div className="prose">
              <p>
                Every format includes the mahjong equipment (152-tile American sets, racks and other game materials), game setup, and full facilitation from start to finish. NMJL card arrangements are confirmed in your quote. We confirm the venue, tables, chairs and setup arrangements when planning your event. Your venue provides any food or drink you would like.
              </p>
              <p>
                Want a deeper look at how we run company events? See our{" "}
                <a href="/mahjong-corporate-las-vegas">corporate mahjong events</a> page. Exhibiting at the show and want a game at your booth? See{" "}
                <a href="/trade-show-booth-activities-las-vegas">trade show booth activities</a>.
              </p>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="section section--mid">
          <div className="container container--prose">
            <SectionHead label="Questions?" title={<>FAQ: <span className="accent-pink">Conference Activities</span></>} />
            <QaList items={faqs} />
          </div>
        </section>

        <RelatedExperiences
          surface="deep"
          heading="Planning More Than"
          accent="One Session?"
          links={[
            "/las-vegas-meeting-planner-activities",
            "/convention-activities-las-vegas",
            "/trade-show-booth-activities-las-vegas",
            "/incentive-group-activities-las-vegas",
          ]}
        />

        <CtaBand
          title={<>Make Your Agenda <span className="accent-green">Unforgettable</span></>}
          lead={
            <>
              Tell us your group size, dates, and the time slot you want to fill. We will follow up with a custom proposal. Planning a broader program? Start with{" "}
              <a href="/corporate-team-building-las-vegas" className="text-link">corporate team building</a>.
            </>
          }
        >
          <a href="/contact?source=conference" className="btn-primary">Request a Quote</a>
        </CtaBand>
      </main>

      <Footer />
    </>
  );
}
