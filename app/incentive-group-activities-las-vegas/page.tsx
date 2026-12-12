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

const PAGE_URL = "https://www.lasvegasmahj.com/incentive-group-activities-las-vegas";

/**
 * For incentive planners and DMCs building a reward trip. The buyer, the purpose (a reward,
 * not a work session) and the setting (the group's own hotel) differ from every other
 * corporate page. It names no DMC, hotel or past program, and no capacity or lead time,
 * because none has been supplied; the venues listed are the ones the owner confirmed.
 */

export const metadata: Metadata = {
  title: "Incentive Group Activities in Las Vegas",
  description:
    "Incentive group activities in Las Vegas: a hosted American Mahjong experience for reward trips, DMC programs and VIP groups, set up at your group's hotel.",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    ...ogBase,
    title: "Incentive Group Activities in Las Vegas | Las Vegas Mahjong",
    description:
      "A hosted, facilitated American Mahjong experience for incentive trips and DMC programs, brought to the resort, ballroom or suite your group has booked.",
    url: PAGE_URL,
    images: [OG_HERO],
  },
};

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": `${PAGE_URL}#service`,
  name: "Incentive Group Activities Las Vegas",
  serviceType: "Incentive group activity",
  description:
    "Hosted, facilitated American Mahjong experiences for incentive trips, DMC programs and VIP groups in Las Vegas, set up at the group's hotel, ballroom, hospitality suite or private room.",
  url: PAGE_URL,
  provider: { "@id": "https://www.lasvegasmahj.com/#business" },
  areaServed: { "@type": "City", name: "Las Vegas", containedInPlace: { "@type": "State", name: "Nevada" } },
  audience: { "@type": "BusinessAudience", name: "Incentive travel planners, destination management companies and incentive groups visiting Las Vegas" },
};

const breadcrumbSchema = buildBreadcrumbSchema([
  { name: "Corporate Events", url: "https://www.lasvegasmahj.com/mahjong-corporate-las-vegas" },
  { name: "Incentive Group Activities", url: PAGE_URL },
]);

const reasons: { icon: IconName; title: string; desc: string }[] = [
  { icon: "gift", title: "It feels like a reward", desc: "A hosted, social experience with nothing to prepare. The group is on the trip to be thanked, and this reads as a treat, not another session." },
  { icon: "users", title: "It mixes the group", desc: "Winners from different teams, offices or regions sit four to a table and get to know each other over a shared game." },
  { icon: "pin", title: "It comes to the group", desc: "We bring the game to the hotel, ballroom, hospitality suite or private room your program has booked, so guests do not need to leave the property." },
  { icon: "smile", title: "Everyone can take part", desc: "No one needs to have played before. We teach from the first tile, and guests who already play sit alongside first-timers." },
];

const slots = [
  { title: "Welcome reception", desc: "A hosted session during the arrival reception gives guests something to do together on the first night besides small talk." },
  { title: "A hosted afternoon", desc: "A relaxed session between free time and the evening program, offered as one of the group's activity choices or to everyone." },
  { title: "A private VIP table", desc: "A private hosted session planned for top performers or another small group within the program." },
  { title: "Closing night", desc: "A hosted mahjong evening as part of the farewell event." },
];

const faqs = [
  {
    q: "Can you run a mahjong activity at our group's resort or hotel?",
    a: "Yes. We bring a hosted, facilitated American Mahjong experience to the hotel, ballroom, conference room, hospitality suite or private room your program has booked. We provide the mahjong equipment, game materials and facilitation. We confirm the venue, tables, chairs and setup arrangements when planning your event.",
  },
  {
    q: "Can a DMC or incentive planner request this for a client program?",
    a: "Yes. Send us the program dates, the hotel, the headcount and the time slot you have in mind, and we will put together a quote for that event. Partner and referral arrangements are available for DMCs and event professionals. Contact us to discuss your program.",
  },
  {
    q: "Do incentive guests need to know how to play?",
    a: "No. First-timers learn at the table, and guests who already play can sit right alongside them.",
  },
  {
    q: "Can you host a smaller VIP group on its own?",
    a: "Yes. A private hosted session can be planned for a small group within the program, such as top performers. Tell us the headcount and we will quote it.",
  },
  {
    q: "Can mahjong be part of a welcome reception or farewell event?",
    a: "Yes. We can host a session during a reception so guests drop in, learn and play, or the evening can be built around a hosted game.",
  },
  {
    q: "How is an incentive group activity priced?",
    a: "Each event is quoted individually, based on group size, format and length. Contact us with the program details.",
  },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

export default function IncentiveGroupActivitiesLasVegas() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema).replace(/</g, "\\u003c") }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema).replace(/</g, "\\u003c") }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema).replace(/</g, "\\u003c") }} />
      <SubpageNav />

      <main id="main-content" className="page corp">
        <PageHero
          label={<>Incentive Travel &middot; DMC Programs &middot; VIP Groups</>}
          title={<>Incentive Group Activities in <span className="accent-green">{"Las\u00a0Vegas"}</span></>}
          lead="An incentive trip is a reward, so the activities should feel like one. Las Vegas Mahjong brings a hosted, facilitated American Mahjong experience to the resort, ballroom, hospitality suite or private room your program has booked. No one needs to have played before, and everyone learns together."
        >
          <a href="/contact?source=incentive" className="btn-primary">Request a Quote</a>
          <a href="/corporate-event-activities-las-vegas" className="btn-outline">Event Ideas</a>
        </PageHero>

        {/* WHY IT WORKS */}
        <section className="section section--mid">
          <div className="container">
            <SectionHead label="Why It Works" title={<>Built for a <span className="accent-pink">Reward Trip</span></>} />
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

        {/* IN THE PROGRAM */}
        <section className="section section--deep">
          <div className="container">
            <div>
              <SectionHead label="In the Program" title={<>Where It Fits in <span className="accent-green">the Trip</span></>} />
              <Steps steps={slots} />
            </div>
          </div>
        </section>

        {/* FOR DMCS AND INCENTIVE PLANNERS */}
        <section className="section section--mid">
          <div className="container split split--aside split--top">
            <SectionHead label="For DMCs and Incentive Planners" title={<>Building a <span className="accent-pink">Client Program?</span></>} />
            <div className="prose">
              <p>
                If you are a destination management company (DMC) or incentive planner putting together a Las Vegas program for a client, send us the program dates, the hotel, the headcount and the time slot.
              </p>
              <p>
                We quote each event individually and bring the 152-tile American Mahjong sets, racks and other game materials, plus the facilitators. NMJL card arrangements are confirmed in your quote. We confirm the venue, tables, chairs and setup arrangements when planning your event. The hotel or venue provides any food or drink.
              </p>
              <p>
                Partner and referral arrangements are available for DMCs and event professionals. Contact us to discuss your program.
              </p>
              <p>
                Planning a meeting inside the trip as well? See{" "}
                <a href="/las-vegas-meeting-planner-activities">meeting planner activities</a>{" "}
                for icebreakers and breakouts, and{" "}
                <a href="/mahjong-corporate-las-vegas">corporate mahjong events</a>{" "}
                for how we run events for companies.
              </p>
            </div>
          </div>
        </section>

        {/* ONE EXPERIENCE, SEVERAL JOBS */}
        <section className="section section--deep">
          <div className="container split split--aside split--top">
            <SectionHead label="One Experience, Several Jobs" title={<>What It Can Do for <span className="accent-green">Your Group</span></>} />
            <div className="prose">
              <p>
                On a reward trip, one hosted session does several jobs. It is light team building for colleagues who rarely work together, networking between top performers from different offices, and guest engagement, because everyone learns by playing.
              </p>
              <p>
                It fits the schedule as a breakout block in one room, becomes client entertainment when clients travel with the group, and runs as a hosted social from the first tile to the last: a group activity, with facilitators planned around your headcount.
              </p>
            </div>
          </div>
        </section>

        {/* GUESTS WHO ALREADY PLAY */}
        <section className="section section--mid">
          <div className="container split split--aside split--top">
            <SectionHead label="Guests Who Already Play" title={<>A Game on a <span className="accent-pink">Free Day</span></>} />
            <div className="prose">
              <p>
                Some of your guests may already play American Mahjong. If a Social Open Play session falls on a free day, they can book a seat at our studio inside Lucky Hare while seats remain, on their own or with friends from the trip. Registration is required, spots are limited, and dates are on the schedule. Here is how to{" "}
                <a href="/play-mahjong-las-vegas">play mahjong while visiting Las Vegas</a>.
              </p>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="section section--deep">
          <div className="container container--prose">
            <SectionHead label="Questions?" title={<>FAQ: <span className="accent-pink">Incentive Groups</span></>} />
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
          heading="Round Out"
          accent="the Program"
          links={[
            "/corporate-event-activities-las-vegas",
            "/las-vegas-meeting-planner-activities",
            "/convention-activities-las-vegas",
            "/play-mahjong-las-vegas",
          ]}
        />

        <CtaBand
          title={<>Send Us the <span className="accent-green">Program Details</span></>}
          lead="Dates, hotel, headcount and the slot you want to fill. We will build the experience around the program and send a quote."
        >
          <a href="/contact?source=incentive" className="btn-primary">Request a Quote</a>
        </CtaBand>
      </main>

      <Footer />
    </>
  );
}
