import type { Metadata } from "next";
import { ogBase, OG_HERO } from "@/lib/og";
import SubpageNav from "@/components/subpage-nav";
import Footer from "@/components/footer";
import PageHero from "@/components/ui/page-hero";
import TrustStrip from "@/components/ui/trust-strip";
import SectionHead from "@/components/ui/section-head";
import Photo from "@/components/ui/photo";
import Icon, { type IconName } from "@/components/ui/icon";
import Steps from "@/components/ui/steps";
import QaList from "@/components/ui/qa-list";
import ReviewCard from "@/components/ui/review-card";
import CtaBand from "@/components/ui/cta-band";

export const metadata: Metadata = {
  title: "Mahjong Parties Las Vegas",
  description:
    "Host a mahjong party in Las Vegas for birthdays, girls nights, bridal showers and holiday gatherings. Fully hosted, mahjong equipment and instruction provided.",
  alternates: { canonical: "https://www.lasvegasmahj.com/mahjong-parties-las-vegas" },
  openGraph: {
    ...ogBase,
    title: "Mahjong Party Las Vegas | Birthdays, Showers & Celebrations",
    description: "Skip the same old party. Book a private mahjong experience in Las Vegas for birthdays, girls nights and group celebrations. Fully hosted, custom quote for your group.",
    url: "https://www.lasvegasmahj.com/mahjong-parties-las-vegas",
    images: [OG_HERO],
  },
  twitter: {
    card: "summary_large_image",
    title: "Mahjong Party Las Vegas | Birthdays, Showers & Celebrations",
    description: "Book a private mahjong experience in Las Vegas. Birthday parties, girls nights, showers and group celebrations. Fully hosted, custom quote for your group.",
    images: [OG_HERO],
  },
};



const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": "https://www.lasvegasmahj.com/mahjong-parties-las-vegas#service",
  url: "https://www.lasvegasmahj.com/mahjong-parties-las-vegas",
  name: "Private Mahjong Events Las Vegas",
  description: "Fully hosted private mahjong parties and events in Las Vegas for birthdays, corporate team building, girls nights, charity events, and more.",
  provider: { "@type": "LocalBusiness", "@id": "https://www.lasvegasmahj.com/#business", name: "Las Vegas Mahjong", url: "https://www.lasvegasmahj.com" },
  areaServed: [{ "@type": "City", name: "Las Vegas" }, { "@type": "City", name: "Henderson" }, { "@type": "Place", name: "Summerlin" }],
  offers: { "@type": "Offer", availability: "https://schema.org/InStock", url: "https://www.lasvegasmahj.com/mahjong-parties-las-vegas" },
};

const eventTypes: { icon: IconName; title: string; desc: string }[] = [
  { icon: "briefcase", title: "Corporate Team Building", desc: "Break the ice and build real connections. Mahjong requires communication, strategy, and teamwork." },
  { icon: "gift", title: "Birthday Celebrations", desc: "Special birthday mats, a personalized experience, and a celebration the birthday girl will actually remember. Skip the dinner reservation." },
  { icon: "heart", title: "Charity & Fundraisers", desc: "Host a mahjong tournament or social to raise funds and bring your community together for a great cause." },
  { icon: "users", title: "Girls' Night Out", desc: "The ultimate girls' night: tiles, laughter, drinks, and zero screen time. We bring the mahjong equipment. You bring the crew." },
  { icon: "map", title: "Vegas Visitor Experiences", desc: "Visiting Las Vegas? Try something you can't do anywhere else. A hands-on mahjong experience you'll take home with you." },
  { icon: "smile", title: "Bridal Showers", desc: "An elegant, interactive activity for the bride-to-be and her closest friends. Something different, something memorable." },
  { icon: "book", title: "School & Community Groups", desc: "Community organizations, neighborhood associations, book clubs: we bring mahjong to you wherever you are." },
];

const steps = [
  { num: "01", title: "Reach Out", desc: "Tell us about your event: date, group size, location, and what kind of experience you're looking for. We'll follow up with ideas and a quote." },
  { num: "02", title: "We Plan Together", desc: "We customize everything to your group: timing, format, venue recommendations, and any special touches you want. We confirm the venue, tables, chairs and setup arrangements when planning your event." },
  { num: "03", title: "We Show Up", desc: "We arrive with the mahjong equipment. NMJL card arrangements are confirmed in your quote." },
  { num: "04", title: "Everyone Plays", desc: "We teach your group from scratch in a fun, low-pressure way. Everyone leaves knowing how to play, and wanting to play again." },
];

const faqs = [
  { q: "How much does a private mahjong event cost in Las Vegas?", a: "Every event is custom. Pricing depends on what you need: group size, what we're bringing, and what we're doing. Reach out and we'll put together a quote that works for you." },
  { q: "How big can the group be?", a: "Group sizes vary widely, from intimate gatherings of 4 to large corporate events. Tell us your headcount and we'll bring additional support to match." },
  { q: "Do guests need to know how to play?", a: "Not at all. We teach everyone from scratch. Most groups are complete beginners, and that's half the fun." },
  { q: "Where do you host private events?", a: "We can come to your home, a rented venue, a restaurant, a hotel suite, or your office. We bring the mahjong equipment and teach the game. NMJL card arrangements are confirmed in your quote." },
  { q: "How far in advance should I book?", a: "We recommend booking at least 2 weeks in advance, especially for weekends. Popular dates fill up fast, so reach out early and we'll make it work." },
];

export default function MahjongPartiesLasVegas() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: "https://www.lasvegasmahj.com" }, { "@type": "ListItem", position: 2, name: "Mahjong Parties Las Vegas", item: "https://www.lasvegasmahj.com/mahjong-parties-las-vegas" }] }).replace(/</g, "\\u003c") }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map(f => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }).replace(/</g, "\\u003c") }} />
      <SubpageNav />

      <main id="main-content" className="page">
        <PageHero
          label="Birthday · Corporate · Holiday · Special Events"
          title={<>Mahjong <span className="accent-pink">Parties</span> in Las Vegas</>}
          lead="Skip the same old party idea. We bring the tiles, the teaching, and the energy; you bring the crew. Every event is fully hosted and customized for your group."
        >
          <a href="/contact?source=parties" className="btn-primary">Plan Your Event</a>
          <a href="/private-mahjong-lessons-las-vegas" className="btn-outline">View Private Lessons</a>
        </PageHero>

        <TrustStrip items={["reviews", "press"]} />

        {/* EVENT TYPES */}
        <section className="section section--mid">
          <div className="container">
            <SectionHead label="What We Host" title={<>Every Kind of <span className="accent-green">Celebration</span></>} />
            <div className="parties-types">
              {eventTypes.map((e, i) => (
                <div key={e.title} className="card">
                  <Icon name={e.icon} chip={i % 2 ? "pink" : "green"} />
                  <h3>{e.title}</h3>
                  <p>{e.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* BIRTHDAY SPOTLIGHT */}
        <section className="section section--deep">
          <div className="container split">
            <div>
              <SectionHead label="Birthday Parties" title={<>Make Her Feel Like the <span className="accent-pink">Queen of the Table</span></>} />
              <div className="prose">
                <p>
                  Birthday mahjong parties come with special birthday mats and a personalized experience designed to make the birthday girl feel celebrated from the first tile to the last. It&rsquo;s not just a game night; it&rsquo;s a moment she&rsquo;ll actually remember.
                </p>
                <p>
                  We come to your home, a restaurant private room, or any venue you choose. You handle the cake. We bring the mahjong equipment and teach the game.
                </p>
              </div>
              <div className="btn-row">
                <a href="/contact?source=parties" className="btn-primary">Plan a Birthday Party</a>
              </div>
            </div>
            <Photo
              src="/lvm-social-toast.jpg"
              alt="Players toasting with wine over a Happy Birthday mahjong mat at a Las Vegas Mahjong party"
              width={1800}
              height={1350}
              sizes="(max-width: 599px) calc(100vw - 40px), (max-width: 860px) 100vw, 480px"
            />
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section className="section section--mid">
          <div className="container">
            <SectionHead label="The Process" title={<>How It <span className="accent-pink">Works</span></>} />
            <Steps steps={steps} cols />
          </div>
        </section>

        {/* TESTIMONIAL */}
        <section className="section section--evidence">
          <div className="container split split--even">
            <div className="parties-review">
              <div className="section-head">
                <p className="section-label">What Guests Say</p>
              </div>
              <ReviewCard name="Amy G.">
                <p>
                  &ldquo;Shauna came to my house for a birthday Mahj session. She came fully prepared with a birthday-themed mat and her beautiful set. She was an excellent teacher and truly passionate about teaching mahjong. We are having her come again today, it was such a blast!&rdquo;
                </p>
              </ReviewCard>
            </div>
            <Photo
              src="/lvm-just-won-mahjong.jpg"
              alt="A smiling woman holding a sign that reads I just won Mahjong, with the Las Vegas Mahjong logo, while other guests keep playing behind her"
              width={1800}
              height={1440}
              sizes="(max-width: 599px) calc(100vw - 40px), (max-width: 860px) 100vw, 520px"
            />
          </div>
        </section>

        {/* PRICING */}
        <section className="section section--mid section--center">
          <div className="callout parties-quote">
            <p className="section-label">Pricing</p>
            <h2 className="section-title">Custom <span className="accent-green">Quote</span></h2>
            <p>
              Every event is different. Pricing depends on your group size, what we&rsquo;re bringing, and what you need. Reach out and we&rsquo;ll put together something that works for you.
            </p>
            {/* Non-breaking spaces: the line wraps only after a dot, never leaving one word on its own line. */}
            <p className="parties-includes">Mahjong equipment and instruction provided&nbsp;· We&nbsp;come&nbsp;to&nbsp;you&nbsp;· No&nbsp;experience&nbsp;needed</p>
            <div className="btn-row">
              <a href="/contact?source=parties" className="btn-primary">Get a Quote</a>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="section section--deep">
          <div className="container container--prose">
            <SectionHead label="Questions?" title={<>FAQ: <span className="accent-pink">Private Events</span></>} />
            <QaList items={faqs} />
          </div>
        </section>

        <CtaBand
          title={<>Let&rsquo;s Plan <span className="accent-pink">Your Event</span></>}
          lead={<>Tell us what you&rsquo;re planning and we&rsquo;ll make it happen. Reach out today. Popular dates fill up fast.</>}
        >
          <a href="/contact?source=parties" className="btn-primary">Plan Your Event</a>
        </CtaBand>
      </main>

      <Footer />
    </>
  );
}
