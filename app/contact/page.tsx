import type { Metadata } from "next";
import { ogBase, OG_SHAUNA } from "@/lib/og";
import SubpageNav from "@/components/subpage-nav";
import Footer from "@/components/footer";
import ContactForm from "@/components/contact-form";
import SectionHead from "@/components/ui/section-head";
import Photo from "@/components/ui/photo";
import Icon, { type IconName } from "@/components/ui/icon";
import CtaBand from "@/components/ui/cta-band";

export const metadata: Metadata = {
  title: { absolute: "Contact Las Vegas Mahjong | Lessons, Parties, Events" },
  description:
    "Contact Las Vegas Mahjong about lessons, private parties, and corporate events. Send a message or email us. Our studio is inside Lucky Hare on West Sahara Ave.",
  alternates: { canonical: "https://www.lasvegasmahj.com/contact" },
  openGraph: {
    ...ogBase,
    title: "Contact Las Vegas Mahjong",
    description:
      "Questions about mahjong lessons, a private party, or a corporate event in Las Vegas? Send a message and we will get back to you.",
    url: "https://www.lasvegasmahj.com/contact",
    images: [OG_SHAUNA],
  },
};

const breadcrumb = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://www.lasvegasmahj.com" },
    { "@type": "ListItem", position: 2, name: "Contact", item: "https://www.lasvegasmahj.com/contact" },
  ],
};

const contactPage = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  name: "Contact Las Vegas Mahjong",
  url: "https://www.lasvegasmahj.com/contact",
  mainEntity: { "@id": "https://www.lasvegasmahj.com/#business" },
};

const routes: { icon: IconName; title: string; body: string; links: { href: string; label: string }[] }[] = [
  {
    icon: "chat",
    title: "Rules question?",
    body: "Ask it and get an answer straight away, or read the full guide.",
    links: [
      { href: "/ask", label: "Ask a Rule" },
      { href: "/rules", label: "Rules Guide" },
    ],
  },
  {
    icon: "calendar",
    title: "Ready to book?",
    body: "Classes and open play on the calendar are bookable right now.",
    links: [{ href: "/schedule", label: "See the Calendar" }],
  },
  {
    icon: "gift",
    title: "Planning an event?",
    body: "See what we host, then send us the details and we will build it around your group.",
    links: [
      { href: "/mahjong-parties-las-vegas", label: "Private Parties" },
      { href: "/mahjong-corporate-las-vegas", label: "Corporate Events" },
    ],
  },
];

export default function Contact() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb).replace(/</g, "\\u003c") }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(contactPage).replace(/</g, "\\u003c") }} />
      <SubpageNav />

      <main id="main-content" className="page">
        {/* HERO AND FORM: one block, so the form sits right under the page heading. */}
        <section className="page-hero page-hero--center contact-top">
          <div className="container container--mid">
            <p className="section-label">Lessons &middot; Private Parties &middot; Corporate Events</p>
            <h1>
              Contact <span className="accent-pink">Las Vegas Mahjong</span>
            </h1>
            <p className="lead">
              Have a question about a lesson, a private party, or a corporate event? Send a message and we will get back to you.
            </p>

            <div className="contact-panel">
              <SectionHead label="Send a Message" title={<>Tell Us What You Are <span className="accent-green">Planning</span></>} />
              <div className="prose">
                <p>
                  Tell us what you are planning, how many people you have, and the dates that work, and we will take it from there. Prefer email? Write to{" "}
                  <a href="mailto:hello@lasvegasmahj.com">hello@lasvegasmahj.com</a>.
                </p>
              </div>
              <ContactForm />
            </div>
          </div>
        </section>

        {/* STUDIO AND EMAIL */}
        <section className="section section--mid">
          <div className="container split">
            <div>
              <SectionHead label="Where to Find Us" title={<>Our <span className="accent-pink">Studio</span></>} />
              <dl className="facts contact-facts">
                <div className="fact">
                  <dt>Studio</dt>
                  <dd>
                    <address>
                      Inside Lucky Hare
                      <br />
                      8687 W. Sahara Ave., Suite 200
                      <br />
                      Las Vegas, NV 89117
                    </address>
                    <p className="note">
                      Group lessons, private lessons, and open play all happen here.{" "}
                      <a href="/studio">See the studio</a>.
                    </p>
                  </dd>
                </div>
                <div className="fact">
                  <dt>Email</dt>
                  <dd>
                    <a href="mailto:hello@lasvegasmahj.com" className="text-link">hello@lasvegasmahj.com</a>
                    <p className="note">We read every message and follow up.</p>
                  </dd>
                </div>
              </dl>
              <div className="prose">
                <p>
                  We serve Las Vegas, Summerlin, Henderson, Green Valley, Anthem, and the wider Las Vegas Valley. Private lessons, parties, and corporate events are customized to your group, so contact us for pricing. Group lesson pricing is listed on the{" "}
                  <a href="/mahjong-lessons-las-vegas">mahjong lessons page</a>.
                </p>
              </div>
            </div>
            <Photo
              src="/lvm-neon-sign-lets-mahjong.jpg"
              alt="A pink and blue neon sign that reads Let's Mahjong on a wall of mahjong tile wallpaper."
              width={2000}
              height={1350}
              ratio="5 / 4"
              sizes="(max-width: 860px) 100vw, 480px"
            />
          </div>
        </section>

        {/* FASTER ANSWERS */}
        <section className="section section--deep">
          <div className="container">
            <SectionHead label="Faster Answers" title={<>You Might Not Need <span className="accent-green">Us</span></>} />
            <div className="grid-3 contact-routes">
              {routes.map(r => (
                <div key={r.title} className="card">
                  <Icon name={r.icon} chip="green" />
                  <h3>{r.title}</h3>
                  <p>{r.body}</p>
                  <div className="contact-links">
                    {r.links.map(l => (
                      <a key={l.href} href={l.href} className="btn-text">
                        {l.label}
                      </a>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <CtaBand
          title={<>See You at the <span className="accent-pink">Table</span></>}
          lead="Book a lesson, join an open play, or bring us to your event."
        >
          <a href="/schedule" className="btn-primary">See the Calendar</a>
          <a href="/mahjong-lessons-las-vegas" className="btn-outline">View Lessons</a>
        </CtaBand>
      </main>

      <Footer />
    </>
  );
}
