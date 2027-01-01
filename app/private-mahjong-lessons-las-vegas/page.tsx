import type { Metadata } from "next";
import { ogBase, OG_SHAUNA } from "@/lib/og";
import SubpageNav from "@/components/subpage-nav";
import Footer from "@/components/footer";
import PageHero from "@/components/ui/page-hero";
import TrustStrip from "@/components/ui/trust-strip";
import SectionHead from "@/components/ui/section-head";
import Steps from "@/components/ui/steps";
import QaList from "@/components/ui/qa-list";
import Photo from "@/components/ui/photo";
import Icon from "@/components/ui/icon";
import CtaBand from "@/components/ui/cta-band";

export const metadata: Metadata = {
  title: "Private Mahjong Lessons in Las Vegas",
  description:
    "Private mahjong lessons at our Las Vegas studio inside Lucky Hare. Individual or private-group instruction at your own pace and schedule. Contact for pricing.",
  alternates: { canonical: "https://www.lasvegasmahj.com/private-mahjong-lessons-las-vegas" },
  openGraph: {
    ...ogBase,
    title: "Private Mahjong Lessons at Our Las Vegas Studio | Las Vegas Mahjong",
    description:
      "Individual or private-group mahjong instruction at the Las Vegas Mahjong studio inside Lucky Hare. Learn at your own pace, in a quiet room. Contact for pricing.",
    url: "https://www.lasvegasmahj.com/private-mahjong-lessons-las-vegas",
    images: [OG_SHAUNA],
  },
};

const faqs = [
  { q: "Can I book a private lesson for me and a few friends?", a: "Yes. A private lesson can be one person, or a small closed group you bring yourself. Either way the session is yours and the pace is set by the people at the table." },
  { q: "Do I need to bring anything?", a: "No. Tiles, racks, and NMJL cards are set up and waiting when you arrive. Bring your own card if you already have one." },
  { q: "How much does a private lesson cost?", a: "Contact for pricing. Tell me what you are looking for and I will send you the details." },
  { q: "Is a private lesson the same as a mahjong party?", a: "No. A private lesson teaches you the game. A mahjong party is a hosted celebration for a larger group. If you are planning a birthday, a holiday party, or a team outing, start on the mahjong parties page instead." },
  { q: "Can you teach at my home or venue instead?", a: "Yes, by request. Send us an inquiry with where you are, how many people are learning, and a date you have in mind. The studio inside Lucky Hare is where most private lessons happen, and it is set up for teaching." },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": "https://www.lasvegasmahj.com/private-mahjong-lessons-las-vegas#service",
  url: "https://www.lasvegasmahj.com/private-mahjong-lessons-las-vegas",
  name: "Private Mahjong Lessons Las Vegas",
  description:
    "One on one and small closed group American Mahjong instruction at the Las Vegas Mahjong studio inside Lucky Hare, with in home sessions available by request. Contact for pricing.",
  serviceType: "Private mahjong instruction",
  provider: {
    "@type": "LocalBusiness",
    "@id": "https://www.lasvegasmahj.com/#business",
    name: "Las Vegas Mahjong",
    url: "https://www.lasvegasmahj.com",
  },
  areaServed: { "@type": "City", name: "Las Vegas" },
};

const breadcrumb = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://www.lasvegasmahj.com" },
    { "@type": "ListItem", position: 2, name: "Mahjong Lessons Las Vegas", item: "https://www.lasvegasmahj.com/mahjong-lessons-las-vegas" },
    { "@type": "ListItem", position: 3, name: "Private Lessons", item: "https://www.lasvegasmahj.com/private-mahjong-lessons-las-vegas" },
  ],
};

const whoFor = [
  { icon: "clock", title: "You want to set the speed", desc: "Go as slowly as you like on the parts that are hard, and skip ahead on the parts that click. Nothing moves until you are ready." },
  { icon: "calendar", title: "The class calendar does not fit", desc: "We find a time that works for you instead of the other way around." },
  { icon: "user", title: "You would rather not learn in a group", desc: "Plenty of people want to make their mistakes quietly first. That is a completely normal way to start." },
  { icon: "tile", title: "You already play and want to fix something", desc: "Bring the specific thing that trips you up and we will work on that, and only that, for as long as it takes." },
  { icon: "users", title: "You are learning with your own people", desc: "A couple, a few friends, a mother and daughter. Bring your own table and we teach the group you already have." },
  { icon: "play", title: "You want a refresher before open play", desc: "One session to shake off the rust so you can walk into a room of players and sit down without hesitating." },
] as const;

const steps = [
  { num: "01", title: "Tell Me Where You Are Starting", desc: "Complete beginner, lapsed player, or somewhere in between. I ask a few questions before we book so the first session starts in the right place." },
  { num: "02", title: "We Set the Plan Together", desc: "You tell me what you want out of it. Learn the whole game, get ready for a specific game night, or fix the one thing that keeps going wrong." },
  { num: "03", title: "We Sit Down and Play", desc: "The table is already set when you walk in. We talk while we play, because that is how the game actually goes in." },
  { num: "04", title: "You Leave Able to Play", desc: "You will play a real hand in your first session. From there we keep going for as long as you want, and we stop when you feel ready." },
];

export default function PrivateMahjongLessons() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb).replace(/</g, "\\u003c") }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map(f => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }).replace(/</g, "\\u003c") }} />
      <SubpageNav />

      <main id="main-content" className="page private-lessons">
        <PageHero
          label={<>Las Vegas, NV &middot; Inside Lucky Hare</>}
          title={<>Private <span className="accent-pink">Mahjong Lessons</span> at Our Studio</>}
          lead="Just you at the table, or you and the people you choose. We teach at your pace, in a quiet room, with no class to keep up with and no one watching."
          photo={{
            src: "/lvm-four-players-neon-wall.jpg",
            alt: "Four smiling players stand together in front of the studio's tile wallpaper and Let's Mahjong neon sign.",
            width: 2000,
            height: 1500,
            ratio: "6 / 5",
            focus: "center 60%",
          }}
        >
          <a href="/contact?source=private-lessons" className="btn-primary">Ask About a Private Lesson</a>
          <a href="/mahjong-lessons-las-vegas" className="btn-outline">See Group Classes</a>
        </PageHero>

        <TrustStrip />

        {/* WHO IT IS FOR */}
        <section className="section section--mid">
          <div className="container">
            <SectionHead label="Who It Is For" title={<>When a <span className="accent-green">Private Lesson</span> Makes Sense</>} />
            <div className="grid-3">
              {whoFor.map(item => (
                <div key={item.title} className="card">
                  <div className="private-lessons-who">
                    <Icon name={item.icon} chip="green" />
                    <h3>{item.title}</h3>
                  </div>
                  <p>{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* HOW IT RUNS */}
        <section className="section section--deep">
          <div className="container">
            <SectionHead label="The Session" title={<>How a Private Lesson <span className="accent-pink">Runs</span></>} />
            <Steps steps={steps} cols />
          </div>
        </section>

        {/* THE DIFFERENCE */}
        <section className="section section--mid">
          <div className="container split split--aside split--top">
            <SectionHead label="The Difference" title={<>What Changes When the Table Is <span className="accent-green">Yours</span></>} />
            <div className="prose">
              <p>
                In a class, the pace belongs to the room. Someone always has the question you were about to ask, and someone always wants to move on before you are done. That is a good way to learn and most people love it.
              </p>
              <p>
                A private lesson is a different thing. We stay on the Charleston for forty minutes if the Charleston is what is bothering you. We deal the same kind of hand over and over until you see the pattern without looking. You ask the question you did not want to ask in front of anyone, and we answer it properly.
              </p>
              <p>
                Neither one is better. They are for different people, and sometimes for the same person at different times. If you would rather learn alongside other beginners, our{" "}
                <a href="/mahjong-lessons-las-vegas">group classes</a> are a very good place to start.
              </p>
            </div>
          </div>
        </section>

        {/* WHERE WE MEET */}
        <section className="section section--deep">
          <div className="container split">
            <div>
              <SectionHead label="The Studio" title={<><span className="accent-pink">Where</span> We Meet</>} />
              <div className="prose">
                <p>
                  Private lessons are taught at our studio inside Lucky Hare on West Sahara. It is a real table in a quiet room, set up for teaching and nothing else. The tiles are out, the racks are placed, and the cards are on the table before you arrive, so the session starts the moment you sit down.
                </p>
                <p>
                  It is also where group classes and open play happen, which matters more than it sounds. When you are ready to play with other people, you will already know the table, the room, and the way a session runs. In home sessions are available by request.
                </p>
                <address className="place">
                  <strong>Las Vegas Mahjong Studio</strong>
                  <br />Inside Lucky Hare
                  <br />8687 W. Sahara Ave., Suite 200
                  <br />Las Vegas, NV 89117
                </address>
              </div>
            </div>
            <Photo
              src="/lvm-tile-wall-neon-sign.jpg"
              alt="A wall of mahjong tile wallpaper with a neon sign that reads Let's Mahjong."
              width={1472}
              height={1658}
              className="private-lessons-place"
              ratio="3 / 2"
              focus="center 13%"
              sizes="(max-width: 599px) calc(100vw - 40px), 380px"
            />
          </div>
        </section>

        {/* PRICING */}
        <section className="section section--mid section--center">
          <div className="callout">
            <p className="section-label">Pricing</p>
            <h2 className="section-title">Contact for <span className="accent-green">Pricing</span></h2>
            <p>
              Private lessons are priced per session, and what you need shapes what it costs. Tell me what you are hoping to get out of it and I will send you the details.
            </p>
            <div className="btn-row">
              <a href="/contact?source=private-lessons" className="btn-primary">Ask About a Private Lesson</a>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="section section--deep">
          <div className="container container--prose">
            <SectionHead label="Questions?" title={<>FAQ: <span className="accent-pink">Private Lessons</span></>} />
            <QaList items={faqs} />
            <p className="note">
              Planning a celebration rather than a lesson? See{" "}
              <a href="/mahjong-parties-las-vegas">mahjong parties</a>.
            </p>
          </div>
        </section>

        <CtaBand
          title={<>Ready When <span className="accent-pink">You Are</span></>}
          lead="Send a note with what you are looking for and roughly when you are free. No experience needed, and no wrong place to start."
        >
          <a href="/contact?source=private-lessons" className="btn-primary">Ask About a Private Lesson</a>
          <a href="/schedule" className="btn-outline">See the Class Schedule</a>
        </CtaBand>
      </main>

      <Footer />
    </>
  );
}
