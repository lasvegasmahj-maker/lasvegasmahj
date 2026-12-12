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
  title: "Mahjong Lessons in Henderson, NV",
  description:
    "Mahjong lessons in Henderson, NV. At our Las Vegas studio, or by request at your home or venue in Henderson, including Green Valley and Anthem.",
  alternates: { canonical: "https://www.lasvegasmahj.com/mahjong-lessons-henderson" },
  openGraph: {
    ...ogBase,
    title: "Mahjong Lessons in Henderson, NV | Las Vegas Mahjong",
    description: "Mahjong lessons for Henderson, Nevada. Learn at our Las Vegas studio, or by request at your home or venue in Henderson, including Green Valley and Anthem.",
    url: "https://www.lasvegasmahj.com/mahjong-lessons-henderson",
    images: [OG_SHAUNA],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": "https://www.lasvegasmahj.com/mahjong-lessons-henderson#service",
  url: "https://www.lasvegasmahj.com/mahjong-lessons-henderson",
  name: "Mahjong Lessons Henderson Nevada",
  description: "American Mahjong lessons. Henderson players can learn at the Las Vegas Mahjong studio inside Lucky Hare, or ask for a lesson at their home or venue in Henderson, Nevada.",
  provider: {
    "@type": "LocalBusiness",
    name: "Las Vegas Mahjong",
    url: "https://www.lasvegasmahj.com",
    "@id": "https://www.lasvegasmahj.com/#business",
  },
  areaServed: { "@type": "City", name: "Henderson", containedInPlace: { "@type": "State", name: "Nevada" } },
};

const breadcrumb = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://www.lasvegasmahj.com" },
    { "@type": "ListItem", position: 2, name: "Mahjong Lessons Las Vegas", item: "https://www.lasvegasmahj.com/mahjong-lessons-las-vegas" },
    { "@type": "ListItem", position: 3, name: "Henderson", item: "https://www.lasvegasmahj.com/mahjong-lessons-henderson" },
  ],
};

const faqs = [
  { q: "Do you teach mahjong lessons in Henderson, Nevada?", a: "Yes, by request, at your home or venue in Henderson. We do not have a studio in Henderson. Our one location is the studio inside Lucky Hare at 8687 W. Sahara Ave., Suite 200, Las Vegas, where group lessons and open play are held." },
  { q: "Can I book a mahjong lesson at my Henderson home?", a: "Yes. In-home lessons are available by request. Send us an inquiry through the contact form and tell us where you are, how many people are learning, and a date you have in mind. Contact for pricing." },
  { q: "What type of mahjong do you teach in Henderson?", a: "We teach American Mahjong using the National Mah Jongg League (NMJL) card, the most widely played version in the United States." },
  { q: "Do I need my own mahjong set for a lesson?", a: "No. We provide the tiles, racks, and NMJL cards." },
];

export default function MahjongLessonsHenderson() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb).replace(/</g, "\\u003c") }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map(f => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }).replace(/</g, "\\u003c") }} />
      <SubpageNav />

      <main id="main-content" className="page local-lessons">
        <PageHero
          label="Henderson, Nevada"
          title={<>Mahjong Lessons in <span className="accent-pink">Henderson</span></>}
          lead="We teach at our studio inside Lucky Hare on West Sahara in Las Vegas, and by request at your home or venue in Henderson, including Green Valley and Anthem. Our founder, Shauna, has played American Mahjong for nearly 18 years. No experience required."
        >
          <a href="/#classes" className="btn-primary">Book a Lesson</a>
          <a href="/mahjong-lessons-las-vegas" className="btn-outline">All Lesson Info</a>
        </PageHero>

        <TrustStrip />

        <section className="section section--deep">
          <div className="container split split--aside split--top">
            <SectionHead label="Serving Henderson" title={<>Our Table or <span className="accent-green">Yours</span></>} />
            <div>
              <div className="prose">
                <p>
                  Our one location is{" "}
                  <a href="/studio">the studio inside Lucky Hare</a> at 8687 W. Sahara Ave., Suite 200, Las Vegas. There is no Henderson branch. You can learn at the studio in two ways, or ask for a lesson where you are.
                </p>
              </div>
              <div className="grid-2 local-ways">
                <div className="card">
                  <Icon name="users" chip="green" />
                  <h3>Learn with other beginners</h3>
                  <p>
                    We hold group lessons at the studio, and new players start with Mahj 101. The{" "}
                    <a href="/schedule" className="text-link">class schedule</a> lists the dates, and you book your seat online.
                  </p>
                </div>
                <div className="card">
                  <Icon name="user" chip="green" />
                  <h3>Learn at your own pace</h3>
                  <p>
                    A private lesson can be one person, or a small closed group you bring yourself. We teach{" "}
                    <a href="/private-mahjong-lessons-las-vegas" className="text-link">private lessons at the studio</a>.
                  </p>
                </div>
              </div>
              <div className="prose local-after">
                <p>
                  Henderson residents who already know American Mahjong and are comfortable playing independently can also join open play at our studio inside Lucky Hare.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="section section--mid">
          <div className="container split split--aside split--top">
            <div>
              <SectionHead label="Home and Venue Lessons" title={<>Where in <span className="accent-pink">Henderson</span>?</>} />
            </div>
            <div>
              <div className="prose">
                <p>
                  Lessons at your home or venue in Henderson are available by request. Whether it is just you, a book club, neighbors, or friends ready to learn together,{" "}
                  <a href="/contact?source=henderson">send us an inquiry</a> and tell us which part of the city you are in. Contact for pricing.
                </p>
              </div>
              <ul className="local-areas">
                {["Green Valley", "Anthem", "Seven Hills", "MacDonald Ranch", "Black Mountain", "Water Street District", "Whitney Ranch", "Inspirada", "Cadence"].map(n => (
                  <li key={n} className="pill pill--outline">{n}</li>
                ))}
              </ul>
              <p className="note">These are parts of Henderson, not studio locations.</p>
            </div>
          </div>
        </section>

        <section className="section section--deep">
          <div className="container split split--aside split--top">
            <SectionHead label="Questions?" title={<>FAQ: <span className="accent-green">Henderson</span></>} />
            <QaList items={faqs} />
          </div>
        </section>

        <CtaBand
          title={<>Book Your <span className="accent-pink">Henderson Lesson</span></>}
          lead={
            <>
              Ready to learn mahjong in Henderson? Start with a class at the studio, or{" "}
              <a href="/contact?source=henderson" className="text-link">tell us where you are</a> and ask about a lesson at your home or venue. We will get back to you.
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
