import type { Metadata } from "next";
import { ogBase, OG_SHAUNA } from "@/lib/og";
import SubpageNav from "@/components/subpage-nav";
import Footer from "@/components/footer";
import PageHero from "@/components/ui/page-hero";
import TrustStrip from "@/components/ui/trust-strip";
import SectionHead from "@/components/ui/section-head";
import QaList from "@/components/ui/qa-list";
import Icon from "@/components/ui/icon";
import CtaBand from "@/components/ui/cta-band";

export const metadata: Metadata = {
  title: "Mahjong Lessons in Summerlin, NV",
  description:
    "Mahjong lessons in Summerlin, NV. Group and private lessons at our Las Vegas studio, or by request at your home or venue in Summerlin.",
  alternates: { canonical: "https://www.lasvegasmahj.com/mahjong-lessons-summerlin" },
  openGraph: {
    ...ogBase,
    title: "Mahjong Lessons in Summerlin | Las Vegas Mahjong",
    description: "Mahjong lessons for Summerlin, NV. Group and private lessons at our Las Vegas studio, or by request at your home or venue in Summerlin.",
    url: "https://www.lasvegasmahj.com/mahjong-lessons-summerlin",
    images: [OG_SHAUNA],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": "https://www.lasvegasmahj.com/mahjong-lessons-summerlin#service",
  url: "https://www.lasvegasmahj.com/mahjong-lessons-summerlin",
  name: "Mahjong Lessons Summerlin Las Vegas",
  description: "American Mahjong lessons. Group and private lessons are held at the Las Vegas Mahjong studio inside Lucky Hare, and lessons at your home or venue in Summerlin are available by request.",
  provider: {
    "@type": "LocalBusiness",
    name: "Las Vegas Mahjong",
    url: "https://www.lasvegasmahj.com",
    "@id": "https://www.lasvegasmahj.com/#business",
  },
  areaServed: { "@type": "Place", name: "Summerlin, Las Vegas, NV" },
};

const breadcrumb = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://www.lasvegasmahj.com" },
    { "@type": "ListItem", position: 2, name: "Mahjong Lessons Las Vegas", item: "https://www.lasvegasmahj.com/mahjong-lessons-las-vegas" },
    { "@type": "ListItem", position: 3, name: "Summerlin", item: "https://www.lasvegasmahj.com/mahjong-lessons-summerlin" },
  ],
};

const faqs = [
  { q: "Do you teach mahjong in Summerlin?", a: "Yes. Lessons at your home or venue in Summerlin are available by request. Group lessons and open play are held at our studio inside Lucky Hare at 8687 W. Sahara Ave., Suite 200, Las Vegas, which is our one location." },
  { q: "Do I need any experience to take a Summerlin mahjong lesson?", a: "None at all. We start from zero and have you playing your first real hand within the first session." },
  { q: "What version of mahjong do you teach?", a: "We teach American Mahjong using the National Mah Jongg League (NMJL) card, the most popular version across the US." },
];

export default function MahjongLessonsSummerlin() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb).replace(/</g, "\\u003c") }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map(f => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }).replace(/</g, "\\u003c") }} />
      <SubpageNav />

      <main id="main-content" className="page local-lessons">
        <PageHero
          label="Summerlin, Las Vegas, NV"
          title={<>Mahjong Lessons in <span className="accent-pink">Summerlin</span></>}
          lead="We teach group and private lessons at our studio inside Lucky Hare on West Sahara. By request, we also teach at your home or venue in Summerlin. Our founder, Shauna, has played American Mahjong for nearly 18 years. Beginners are our specialty."
        >
          <a href="/#classes" className="btn-primary">Book a Lesson</a>
          <a href="/mahjong-lessons-las-vegas" className="btn-outline">All Lesson Info</a>
        </PageHero>

        <TrustStrip />

        <section className="section section--mid">
          <div className="container">
            <div className="split split--aside split--top">
              <SectionHead label="For Summerlin Residents" title={<>Choose Where You <span className="accent-green">Learn</span></>} />
              <div className="prose">
                <p>
                  Las Vegas Mahjong has one location:{" "}
                  <a href="/studio">our studio inside Lucky Hare</a> at 8687 W. Sahara Ave., Suite 200, Las Vegas. Group lessons, private lessons, and open play all happen there. We do not have a separate studio in Summerlin. Here is how to choose and book.
                </p>
              </div>
            </div>
            <div className="grid-3 local-ways">
              <div className="card card--accent">
                <Icon name="users" chip="green" />
                <h3>Group class at the studio</h3>
                <p>
                  New to the game? Start with Mahj 101, the class for absolute beginners. Find upcoming dates on the{" "}
                  <a href="/schedule" className="text-link">class schedule</a> and book your seat online.
                </p>
              </div>
              <div className="card">
                <Icon name="user" chip="green" />
                <h3>Private lesson at the studio</h3>
                <p>
                  For one person, a couple, or a few friends who want to learn at their own pace. See{" "}
                  <a href="/private-mahjong-lessons-las-vegas" className="text-link">private mahjong lessons at the studio</a>.
                </p>
              </div>
              <div className="card">
                <Icon name="home" chip="pink" />
                <h3>Lesson at your home or venue in Summerlin</h3>
                <p>
                  Available by request. Gathering friends at home, or hosting at your HOA clubhouse?{" "}
                  <a href="/contact?source=summerlin" className="text-link">Send us an inquiry</a> with where you are, how many people are learning, and a date you have in mind. Contact for pricing.
                </p>
              </div>
            </div>
            <div className="local-kit">
              <p className="local-provided">
                <Icon name="tile" chip="green" />
                We provide the tiles, racks, and NMJL cards for your lesson.
              </p>
            </div>
          </div>
        </section>

        <section className="section section--deep">
          <div className="container split split--aside split--top">
            <SectionHead label="Questions?" title={<>FAQ: <span className="accent-green">Summerlin</span></>} />
            <QaList items={faqs} />
          </div>
        </section>

        <CtaBand
          title={<>Book Your <span className="accent-pink">Summerlin Lesson</span></>}
          lead={
            <>
              Ready to learn mahjong in Summerlin? Book a class at the studio, or{" "}
              <a href="/contact?source=summerlin" className="text-link">send us an inquiry</a> about a lesson at your home or venue. We will get back to you.
            </>
          }
        >
          <a href="/#classes" className="btn-primary">Book Now</a>
        </CtaBand>
      </main>

      <Footer />
    </>
  );
}
