import type { Metadata } from "next";
import { ogBase, OG_HERO } from "@/lib/og";
import SubpageNav from "@/components/subpage-nav";
import Footer from "@/components/footer";
import RelatedExperiences from "@/components/related-experiences";
import PageHero from "@/components/ui/page-hero";
import SectionHead from "@/components/ui/section-head";
import Steps from "@/components/ui/steps";
import Photo from "@/components/ui/photo";
import CtaBand from "@/components/ui/cta-band";
import { buildBreadcrumbSchema } from "@/lib/schema";

const PAGE_URL = "https://www.lasvegasmahj.com/las-vegas-meeting-planner-activities";

/**
 * Organized by agenda slot, because that is the question a meeting planner arrives with:
 * "I have a room and a gap, what fits?". /conference-activities-las-vegas stays the page for
 * conference formats; this one is for the planner of any meeting. Durations, what we bring
 * and what the venue provides are restated from the existing corporate pages, not new claims.
 */

export const metadata: Metadata = {
  title: "Las Vegas Meeting Planner Activities",
  description:
    "Meeting activities for Las Vegas planners: a facilitated mahjong icebreaker, breakout or evening social, set up in your hotel meeting room or ballroom.",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    ...ogBase,
    title: "Las Vegas Meeting Planner Activities | Las Vegas Mahjong",
    description:
      "An icebreaker, a breakout between sessions or a hosted evening social, fitted to the slot you need to fill. We bring the mahjong equipment and facilitation to your meeting room.",
    url: PAGE_URL,
    images: [OG_HERO],
  },
};

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": `${PAGE_URL}#service`,
  name: "Las Vegas Meeting Planner Activities",
  serviceType: "Facilitated meeting activity",
  description:
    "Facilitated American Mahjong sessions for meetings in Las Vegas: opening icebreakers, breakouts between sessions, team breakouts and evening socials, set up in the meeting room, ballroom or breakout space the planner has booked.",
  url: PAGE_URL,
  provider: { "@id": "https://www.lasvegasmahj.com/#business" },
  areaServed: { "@type": "City", name: "Las Vegas", containedInPlace: { "@type": "State", name: "Nevada" } },
  audience: { "@type": "BusinessAudience", name: "Meeting planners and corporate meeting organizers in Las Vegas" },
};

const breadcrumbSchema = buildBreadcrumbSchema([
  { name: "Corporate Events", url: "https://www.lasvegasmahj.com/mahjong-corporate-las-vegas" },
  { name: "Meeting Planner Activities", url: PAGE_URL },
]);

const slots = [
  {
    title: "Opening icebreaker",
    desc: "Seat people who have not met four to a table on the first morning. Learning the same new game together gives them something to talk about from the first tile.",
  },
  {
    title: "Breakout between sessions",
    desc: "Between working sessions, a breakout of 60 to 90 minutes gives attendees a real break from the agenda while keeping them together.",
  },
  {
    title: "Team or department breakout",
    desc: "When one team inside a larger meeting needs its own time, a longer session works as team building.",
  },
  {
    title: "Evening hosted social",
    desc: "A session during a reception or after dinner. Guests drop in, learn and play at their own pace, a relaxed change from another cocktail hour.",
  },
  {
    title: "Client or VIP table",
    desc: "A private hosted session for the clients or guests your meeting is looking after.",
  },
];

const roles = [
  { title: "Team building", body: "Colleagues plan a hand, read the table and adapt, side by side, which is the same thinking good teamwork asks for." },
  { title: "Networking", body: "Four people at a small table have a shared reason to talk, which is easier than walking up to a stranger at a reception." },
  { title: "Attendee engagement", body: "Every attendee gets hands-on instruction, so people play rather than watch from the back of the room." },
  { title: "A breakout activity", body: "It fits one room and one time slot, and we shorten or extend it to match your agenda." },
  { title: "Client entertainment", body: "A hosted table gives your team relaxed time with the clients attending your meeting." },
  { title: "A hosted social", body: "We run the game from start to finish, so your staff can join the tables instead of running them." },
  { title: "A group activity", body: "Mixed rooms work: first-timers and experienced players, leaders and new hires, at the same tables." },
];

const faqs = [
  {
    q: "What kinds of meetings is a mahjong activity a good fit for?",
    a: "Corporate meetings, sales meetings, department meetings and conferences held in Las Vegas hotels and venues. It works best when you want the people in the room talking to each other, not only listening.",
  },
  {
    q: "How much time do we need to set aside in the agenda?",
    a: "A networking session or breakout usually runs 60 to 90 minutes, and a team building session 2-3 hours. We can shorten or extend either one to fit the slot you have.",
  },
  {
    q: "Can mahjong work as an icebreaker at the start of a meeting?",
    a: "Yes. Seating people who have not met at the same table and teaching them a new game together gives the group a shared first experience before the working sessions begin.",
  },
  {
    q: "What do you need from the hotel or venue?",
    a: "The event space and the time slot. We confirm the venue, tables, chairs and setup arrangements when planning your event. We provide the sets, racks and other game materials, plus the facilitators, and we set up and clear the game. NMJL card arrangements are confirmed in your quote. Any food or drink is yours to arrange.",
  },
  {
    q: "Do our attendees need to know how to play?",
    a: "No. We teach from the first tile, and jokers are wild, which keeps early hands forgiving. Rooms that mix beginners with people who already play work well.",
  },
  {
    q: "How do we get a quote for a meeting activity?",
    a: "Send us your dates, venue, headcount and the time slot you want to fill through the contact form. Every meeting gets its own quote, based on group size, format and length.",
  },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

export default function LasVegasMeetingPlannerActivities() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema).replace(/</g, "\\u003c") }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema).replace(/</g, "\\u003c") }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema).replace(/</g, "\\u003c") }} />
      <SubpageNav />

      <main id="main-content" className="page corp">
        <PageHero
          label={<>Meeting Planners &middot; Breakouts &middot; Icebreakers</>}
          title={<>Meeting Activities for <span className="accent-green">{"Las\u00a0Vegas Planners"}</span></>}
          lead="You have the room, the headcount and a gap in the agenda. Las Vegas Mahjong brings a facilitated American Mahjong session to your hotel meeting room, ballroom or breakout space and fits it to the time you have: an icebreaker to open the meeting, a breakout between sessions, or a hosted social to close the day."
        >
          <a href="/contact?source=meeting-planners" className="btn-primary">Request a Quote</a>
          <a href="/conference-activities-las-vegas" className="btn-outline">Conference Formats</a>
        </PageHero>

        {/* BY AGENDA SLOT */}
        <section className="section section--mid">
          <div className="container split">
            <div>
              <SectionHead label="By Agenda Slot" title={<>Where It Fits in <span className="accent-pink">Your Agenda</span></>} />
              <Steps steps={slots} />
              <p className="note">
                Running a full conference rather than a single meeting? Our{" "}
                <a href="/conference-activities-las-vegas">conference activities in Las Vegas</a>{" "}
                page covers networking breaks, receptions and general sessions.
              </p>
            </div>
            <Photo
              src="/lvm-hands-on-tiles.jpg"
              alt="Four women playing mahjong around a table, with their tiles, racks and a colorful patterned mat laid out in front of them"
              width={1800}
              height={1440}
              sizes="(max-width: 860px) 100vw, 480px"
            />
          </div>
        </section>

        {/* ONE SESSION, SEVERAL JOBS */}
        <section className="section section--deep">
          <div className="container">
            <SectionHead label="One Session, Several Jobs" title={<>What Mahjong Can Do for <span className="accent-green">Your Meeting</span></>} />
            <dl className="corp-roles">
              {roles.map((item) => (
                <div key={item.title} className="corp-role">
                  <dt>{item.title}</dt>
                  <dd>{item.body}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* LOGISTICS */}
        <section className="section section--mid">
          <div className="container">
            <SectionHead label="Logistics" title={<>What We Bring, <span className="accent-pink">What You Provide</span></>} />
            <div className="grid-2">
              <div className="card card--accent">
                <h3>We bring</h3>
                <ul className="checklist">
                  <li>152-tile American Mahjong sets, racks and other game materials</li>
                  <li>Instruction from the very first tile</li>
                  <li>Facilitators matched to your headcount</li>
                  <li>Setting up and clearing the game at every table</li>
                </ul>
                <p className="note">NMJL card arrangements are confirmed in your quote.</p>
              </div>
              <div className="card">
                <h3>You provide</h3>
                <ul className="checklist">
                  <li>The room: a hotel meeting room, ballroom, breakout space, hospitality suite or private room</li>
                  <li>The time slot in your agenda</li>
                  <li>Any food or drink you would like</li>
                </ul>
                <p className="note">We confirm the venue, tables, chairs and setup arrangements when planning your event.</p>
              </div>
            </div>
            <div className="prose corp-crossnote">
              <p>
                To get started, send us your dates, venue, headcount and time slot. Partner and referral arrangements are available for DMCs and event professionals. Contact us to discuss your program.
              </p>
              <p>
                For a whole company event rather than a meeting, see{" "}
                <a href="/corporate-event-activities-las-vegas">corporate event activities</a>, and for how we run events for companies, see{" "}
                <a href="/mahjong-corporate-las-vegas">corporate mahjong events</a>.
              </p>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="section section--deep">
          <div className="container container--prose">
            <SectionHead label="Questions?" title={<>FAQ: <span className="accent-pink">Meeting Planners</span></>} />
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
          surface="mid"
          heading="More Formats for"
          accent="Your Program"
          links={[
            "/conference-activities-las-vegas",
            "/corporate-team-building-las-vegas",
            "/convention-activities-las-vegas",
            "/incentive-group-activities-las-vegas",
          ]}
        />

        <CtaBand
          title={<>Tell Us About the <span className="accent-green">Slot You Need to Fill</span></>}
          lead="Share your dates, venue, headcount and agenda, and we will build a format that fits the time and the room."
        >
          <a href="/contact?source=meeting-planners" className="btn-primary">Request a Quote</a>
        </CtaBand>
      </main>

      <Footer />
    </>
  );
}
