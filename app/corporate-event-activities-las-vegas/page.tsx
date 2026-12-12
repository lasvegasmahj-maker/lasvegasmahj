import type { Metadata } from "next";
import { ogBase, OG_HERO } from "@/lib/og";
import SubpageNav from "@/components/subpage-nav";
import Footer from "@/components/footer";
import RelatedExperiences from "@/components/related-experiences";
import PageHero from "@/components/ui/page-hero";
import SectionHead from "@/components/ui/section-head";
import CtaBand from "@/components/ui/cta-band";
import { buildBreadcrumbSchema } from "@/lib/schema";

const PAGE_URL = "https://www.lasvegasmahj.com/corporate-event-activities-las-vegas";

/**
 * Written for the person who has an occasion and no activity yet ("what do we do for client
 * night?"), which is a different search from /mahjong-corporate-las-vegas, where the reader
 * already wants mahjong and needs to know how we run it. Organized by occasion so that client
 * entertainment, employee appreciation, sales meetings, retreats and holiday parties each get
 * a real answer here instead of a thin page of their own.
 */

export const metadata: Metadata = {
  title: "Corporate Event Activities in Las Vegas",
  description:
    "Corporate event activities in Las Vegas for employee appreciation, client entertainment, sales meetings, retreats and holiday parties. Hosted mahjong.",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    ...ogBase,
    title: "Corporate Event Activities in Las Vegas | Las Vegas Mahjong",
    description:
      "Thanking employees, hosting clients, rewarding a sales team or celebrating the season: a hosted American Mahjong activity that fits the occasion.",
    url: PAGE_URL,
    images: [OG_HERO],
  },
};

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": `${PAGE_URL}#service`,
  name: "Corporate Event Activities Las Vegas",
  serviceType: "Corporate event activity",
  description:
    "Hosted, facilitated American Mahjong activities for company occasions in Las Vegas: employee appreciation, client entertainment, sales meetings, leadership retreats, holiday and quarterly parties, offsites and charity events.",
  url: PAGE_URL,
  provider: { "@id": "https://www.lasvegasmahj.com/#business" },
  areaServed: { "@type": "City", name: "Las Vegas", containedInPlace: { "@type": "State", name: "Nevada" } },
  audience: { "@type": "BusinessAudience", name: "Companies planning employee, client and leadership events in Las Vegas" },
};

const breadcrumbSchema = buildBreadcrumbSchema([
  { name: "Corporate Events", url: "https://www.lasvegasmahj.com/mahjong-corporate-las-vegas" },
  { name: "Corporate Event Activities", url: PAGE_URL },
]);

const occasions = [
  {
    title: "Employee appreciation",
    desc: "A hosted afternoon or evening that feels like a thank-you rather than another meeting. Everyone learns together, so no one needs a skill to enjoy it.",
  },
  {
    title: "Client entertainment",
    desc: "A private hosted table gives your team relaxed time with clients and something to talk about besides business. In town for a show? Booths and hospitality suites have their own formats.",
    link: { href: "/trade-show-booth-activities-las-vegas", text: "See trade show booth activities" },
  },
  {
    title: "Sales meetings",
    desc: "Break up a day of numbers with a game that rewards reading the table and adapting fast.",
    link: { href: "/las-vegas-meeting-planner-activities", text: "Fit it into a meeting agenda" },
  },
  {
    title: "Executive retreats",
    desc: "A small group and a game of strategy and judgment. It gives leaders unstructured time together, away from the slides.",
  },
  {
    title: "Holiday and quarterly parties",
    desc: "Skip the standard dinner. Tables of mixed players and first-timers give the whole team something to do together.",
  },
  {
    title: "Offsites",
    desc: "A longer team session that works as team building for a department or a whole company away from the office.",
    link: { href: "/corporate-team-building-las-vegas", text: "See corporate team building" },
  },
  {
    title: "Charity and fundraiser events",
    desc: "A mahjong fundraiser or awareness event built around your organization's goals.",
  },
  {
    title: "Visiting teams and reward trips",
    desc: "Bringing a group to Las Vegas as a reward? A hosted session set up at the group's hotel.",
    link: { href: "/incentive-group-activities-las-vegas", text: "See incentive group activities" },
  },
];

const roles = [
  { title: "Team building", body: "The skills that make a good player, planning, reading the table and adapting, are the ones that make a good teammate." },
  { title: "Networking", body: "Mixing departments, offices or companies at each table gets people talking who would not otherwise meet." },
  { title: "Guest engagement", body: "Guests play instead of watching, which is what separates an activity from entertainment on a stage." },
  { title: "A breakout", body: "It can be one segment of a longer event, such as a session after dinner, rather than the whole program." },
  { title: "Hosting clients", body: "Hosts and clients share a table and a game, not only a conversation about the account." },
  { title: "A hosted social", body: "We run the game start to finish, so the host team can relax too." },
  { title: "A group activity", body: "A bigger event still gets proper instruction at every table, because the facilitator team grows with the guest list." },
];

const faqs = [
  {
    q: "What company events is a mahjong activity a good fit for?",
    a: "Employee appreciation events, client entertainment, sales meetings, leadership retreats, holiday and quarterly parties, offsites and charity events. It suits occasions where you want people doing something together rather than sitting through a program.",
  },
  {
    q: "Can employees and clients attend the same event?",
    a: "Yes. Colleagues and guests, beginners and people who already play, can all sit at the same tables. We teach from zero and facilitate every table.",
  },
  {
    q: "Can the activity be competitive?",
    a: "It can. Some groups keep it relaxed and social; others like a little competition. Tell us which your group prefers and we will plan the session around it.",
  },
  {
    q: "Where can a corporate mahjong activity take place?",
    a: "We bring it to you: a hotel meeting room or ballroom, a conference room, your office, a corporate venue, a hospitality suite, a private room or an offsite location. We confirm the venue, tables, chairs and setup arrangements when planning your event.",
  },
  {
    q: "Can mahjong be one part of a larger event?",
    a: "Yes. It can be the main activity, or one segment of a bigger event, such as a session after dinner or during a reception.",
  },
  {
    q: "How is a corporate event activity priced?",
    a: "Each event is quoted on its own: group size and length set the price. Contact us with your date, headcount and venue.",
  },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

export default function CorporateEventActivitiesLasVegas() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema).replace(/</g, "\\u003c") }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema).replace(/</g, "\\u003c") }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema).replace(/</g, "\\u003c") }} />
      <SubpageNav />

      <main id="main-content" className="page corp">
        <PageHero
          label={<>Company Events &middot; Client Nights &middot; Appreciation</>}
          title={<>Corporate Event Activities in <span className="accent-green">{"Las\u00a0Vegas"}</span></>}
          lead="Looking for something your people will do together, not just attend? A hosted American Mahjong activity fits the occasions companies plan: thanking employees, hosting clients, rewarding a sales team, bringing leaders together, or celebrating the season. We bring it to your hotel, office, venue or private room."
        >
          <a href="/contact?source=corporate-activities" className="btn-primary">Request a Quote</a>
          <a href="/mahjong-corporate-las-vegas" className="btn-outline">How We Run Events</a>
        </PageHero>

        {/* BY OCCASION */}
        <section className="section section--mid">
          <div className="container">
            <SectionHead label="By Occasion" title={<>Pick the <span className="accent-pink">Occasion</span></>} />
            <div className="grid-2">
              {occasions.map((item) => (
                <div key={item.title} className="card">
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                  {item.link && (
                    <a href={item.link.href} className="card-cue">{item.link.text}</a>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ONE ACTIVITY, SEVERAL JOBS */}
        <section className="section section--deep">
          <div className="container">
            <SectionHead label="One Activity, Several Jobs" title={<>What It Can Be at <span className="accent-green">Your Event</span></>} />
            <dl className="corp-roles">
              {roles.map((item) => (
                <div key={item.title} className="corp-role">
                  <dt>{item.title}</dt>
                  <dd>{item.body}</dd>
                </div>
              ))}
            </dl>
            <div className="prose">
              <p>
                Every event includes the 152-tile American Mahjong sets, racks and other game materials, instruction from zero and facilitation from start to finish. NMJL card arrangements are confirmed in your quote. We confirm the venue, tables, chairs and setup arrangements when planning your event. Any food or drink comes from you or your venue.
              </p>
              <p>
                For timing and what is included, see how we run{" "}
                <a href="/mahjong-corporate-las-vegas">corporate mahjong events</a>.
              </p>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="section section--mid">
          <div className="container container--prose">
            <SectionHead label="Questions?" title={<>FAQ: <span className="accent-pink">Company Events</span></>} />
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
          heading="Plan Around"
          accent="Your Group"
          links={[
            "/corporate-team-building-las-vegas",
            "/las-vegas-meeting-planner-activities",
            "/incentive-group-activities-las-vegas",
            "/trade-show-booth-activities-las-vegas",
          ]}
        />

        <CtaBand
          title={<>Tell Us the <span className="accent-green">Occasion</span></>}
          lead="Share the occasion, date, headcount and venue, and we will suggest the format that fits and send a quote."
        >
          <a href="/contact?source=corporate-activities" className="btn-primary">Request a Quote</a>
        </CtaBand>
      </main>

      <Footer />
    </>
  );
}
