import type { Metadata } from "next";
import { ogBase, OG_HERO } from "@/lib/og";
import SubpageNav from "@/components/subpage-nav";
import Footer from "@/components/footer";
import PageHero from "@/components/ui/page-hero";
import SectionHead from "@/components/ui/section-head";
import Steps from "@/components/ui/steps";
import QaList from "@/components/ui/qa-list";
import Photo from "@/components/ui/photo";
import Icon, { type IconName } from "@/components/ui/icon";
import CtaBand from "@/components/ui/cta-band";

export const metadata: Metadata = {
  title: "Corporate Team Building Las Vegas",
  description:
    "Corporate team building in Las Vegas: mahjong puts colleagues at one table to learn, talk and compete together. For teams, departments and offsites.",
  alternates: { canonical: "https://www.lasvegasmahj.com/corporate-team-building-las-vegas" },
  openGraph: {
    ...ogBase,
    title: "Corporate Team Building Las Vegas",
    description: "Mahjong team building in Las Vegas: colleagues learn a new game side by side, then read the table and compete. For teams, departments and offsites.",
    url: "https://www.lasvegasmahj.com/corporate-team-building-las-vegas",
    images: [OG_HERO],
  },
  twitter: {
    card: "summary_large_image",
    title: "Corporate Team Building Las Vegas",
    description: "Mahjong team building in Las Vegas: colleagues learn a new game side by side, then read the table and compete. For teams, departments and offsites.",
    images: [OG_HERO],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": "https://www.lasvegasmahj.com/corporate-team-building-las-vegas#service",
  url: "https://www.lasvegasmahj.com/corporate-team-building-las-vegas",
  name: "Corporate Team Building Las Vegas",
  serviceType: "Corporate team building",
  description: "Mahjong-based corporate team building in Las Vegas. A strategic, social, and genuinely different activity for teams, departments, and offsites. We bring the mahjong equipment and facilitation to your office, hotel, or venue.",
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
  audience: { "@type": "BusinessAudience", name: "Corporate teams, departments, and offsites in Las Vegas" },
  offers: { "@type": "Offer", availability: "https://schema.org/InStock", url: "https://www.lasvegasmahj.com/corporate-team-building-las-vegas" },
};

const breadcrumb = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://www.lasvegasmahj.com" },
    { "@type": "ListItem", position: 2, name: "Corporate Events", item: "https://www.lasvegasmahj.com/mahjong-corporate-las-vegas" },
    { "@type": "ListItem", position: 3, name: "Corporate Team Building", item: "https://www.lasvegasmahj.com/corporate-team-building-las-vegas" },
  ],
};

const faqs = [
  { q: "What makes mahjong a good corporate team building activity?", a: "Mahjong rewards strategy, reading the table, and quick communication, the same skills that make a strong team. It also levels the playing field: leaders and new hires learn together from zero, which breaks down hierarchy in a way a standard happy hour cannot." },
  { q: "How many people can you accommodate for a team building event?", a: "We run sessions for small departments and larger offsites, adding facilitators to match the headcount so every table gets proper instruction. Tell us your numbers and we will plan the setup." },
  { q: "Do you come to our office, hotel, or event venue?", a: "Yes. We come to your office, a hotel meeting room, a private restaurant room, or a corporate venue, and we bring the mahjong equipment (tiles, racks and other game materials) and full facilitation. NMJL card arrangements are confirmed in your quote. We confirm the venue, tables, chairs and setup arrangements when planning your event. Your venue provides any food or drink." },
  { q: "Can mahjong be part of a corporate offsite in Las Vegas?", a: "Yes. A 2-3 hour mahjong session fits into an offsite agenda, whether it opens the day, breaks up a long afternoon of meetings, or closes the evening. We come to your offsite venue, hotel or office and bring the game. Contact us for a quote." },
  { q: "How much does a corporate team building event cost?", a: "Pricing depends on group size and length, so we put together a custom plan for each event. Contact us and we will follow up with a quote." },
  { q: "Does anyone need to know how to play mahjong beforehand?", a: "No experience required. We start from zero, and most groups are playing real hands within the first session. Beginners are our specialty, so mixed-experience teams are welcome." },
  { q: "How long does a typical team building event run?", a: "Most events run 2-3 hours, and we tailor the length to your agenda. Tell us your schedule and we will fit the experience to it. Contact us for a quote." },
];

const reasons: { icon: IconName; title: string; desc: string }[] = [
  { icon: "tile", title: "Strategy Sharpens Thinking", desc: "Mahjong demands planning, reading the table, and adapting fast. The instincts that make a strong player are the same ones that make a strong teammate." },
  { icon: "users", title: "Levels the Hierarchy", desc: "The VP and the new hire start as beginners together. That shared learning moment dissolves rank in a way no icebreaker can manufacture." },
  { icon: "chat", title: "Builds Real Communication", desc: "Side-by-side, low-pressure, and genuinely engaging. The table sparks the kind of conversation a presentation or workshop never will." },
  { icon: "heart", title: "Genuinely Memorable", desc: "Teams leave saying \"we should do that again,\" not \"that was a nice dinner.\" That is the difference between a team event and a team experience." },
];

const steps = [
  { title: "First Tiles, Together", desc: "We teach the whole group at once, so the opening minutes are a shared puzzle rather than a presentation." },
  { title: "Learning Side by Side", desc: "The tiles, the card and how a hand comes together. Tablemates ask questions out loud and help each other through the first hands." },
  { title: "Reading the Table", desc: "Once play gets going, everyone watches discards, plans a hand and changes course when the tiles do not cooperate, with mistakes that cost nothing." },
  { title: "Play, Connect, and Compete", desc: "The room comes alive once people are playing, whether your team likes a little competition or keeps it relaxed and social." },
];

const related = [
  { href: "/conference-activities-las-vegas", title: "Conference Activities in Las Vegas", desc: "A standout break-out or evening session for conference attendees. We slot mahjong into your agenda and bring the game to the room." },
  { href: "/convention-activities-las-vegas", title: "Convention Activities in Las Vegas", desc: "A memorable activity for out-of-town convention groups. Perfect for hospitality suites, booth draws, and after-hours gatherings." },
  { href: "/las-vegas-meeting-planner-activities", title: "Meeting Planner Activities in Las Vegas", desc: "An icebreaker, a breakout between sessions or an evening social, fitted to the slot in your meeting agenda." },
  { href: "/corporate-event-activities-las-vegas", title: "Corporate Event Activities in Las Vegas", desc: "Employee appreciation, client nights, sales meetings and holiday parties, with the format that suits each." },
];

export default function CorporateTeamBuildingLasVegas() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb).replace(/</g, "\\u003c") }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map(f => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }).replace(/</g, "\\u003c") }} />
      <SubpageNav />

      <main id="main-content" className="page corp">
        <PageHero
          label={<>Team Building &middot; Offsites &middot; Departments</>}
          title={<>Corporate Team Building in <span className="accent-green">Las Vegas</span></>}
          lead="Your team has done the happy hours and the escape rooms. Give them something genuinely different: a strategic, social mahjong experience that builds communication and real connection. Everyone learns together, from the very first tile."
        >
          <a href="/contact?source=team-building" className="btn-primary">Request a Quote</a>
          <a href="/mahjong-corporate-las-vegas" className="btn-outline">See Corporate Details</a>
        </PageHero>

        {/* WHY MAHJONG */}
        <section className="section section--mid">
          <div className="container">
            <SectionHead
              label="Why Mahjong"
              title={<>A Team Building Activity That <span className="accent-pink">Actually Works</span></>}
              lead="Most team building lands somewhere between forgettable and forced. Mahjong is different because the game itself does the work: four people at a table, focused on the same goal, learning to read each other and adapt in real time."
            />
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

        {/* THE TEAM EXPERIENCE */}
        <section className="section section--deep">
          <div className="container split">
            <div>
              <SectionHead
                label="The Team Experience"
                title={<>What Happens at <span className="accent-green">the Table</span></>}
                lead="Here is how a session unfolds for a team, from the first tile to the final hand."
              />
              <Steps steps={steps} />
            </div>
            <Photo
              src="/lvm-cheers-toast.jpg"
              alt="A group of smiling women clinking wine glasses together above a mahjong table mid-game"
              width={1800}
              height={1201}
              sizes="(max-width: 599px) calc(100vw - 40px), (max-width: 860px) 100vw, 480px"
            />
          </div>
        </section>

        {/* FAQ */}
        <section className="section section--mid">
          <div className="container container--prose">
            <SectionHead label="Questions?" title={<>FAQ: <span className="accent-green">Team Building</span></>} />
            <QaList items={faqs} />
          </div>
        </section>

        {/* RELATED */}
        <section className="section section--deep">
          <div className="container">
            <SectionHead
              label="Related Corporate Experiences"
              title={<>More Ways to <span className="accent-pink">Bring Mahjong to Work</span></>}
              lead="Team building is one part of what we do for organizations in Las Vegas. If you are planning around a larger program, these formats fit naturally into a busy week."
            />
            <div className="related">
              {related.map(item => (
                <a key={item.href} href={item.href} className="card">
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </a>
              ))}
            </div>
            <div className="prose corp-crossnote">
              <p>
                Want the full rundown on how we run events for companies? See our <a href="/mahjong-corporate-las-vegas">corporate mahjong events page</a> for formats, logistics, and what is included.
              </p>
            </div>
          </div>
        </section>

        <CtaBand
          title={<>Build Something <span className="accent-green">Your Team Remembers</span></>}
          lead="Tell us your group size, date, and what you are looking for, and we will follow up with a custom quote."
        >
          <a href="/contact?source=team-building" className="btn-primary">Request a Quote</a>
        </CtaBand>
      </main>

      <Footer />
    </>
  );
}
