import type { Metadata } from "next";
import { LESSON_TABLE } from "@/lib/studio-photos";
import { ogBase, OG_SHAUNA } from "@/lib/og";
import SubpageNav from "@/components/subpage-nav";
import Footer from "@/components/footer";
import PageHero from "@/components/ui/page-hero";
import SectionHead from "@/components/ui/section-head";
import Photo from "@/components/ui/photo";
import ReviewCard from "@/components/ui/review-card";
import QaList from "@/components/ui/qa-list";
import CtaBand from "@/components/ui/cta-band";
import { OPEN_PLAY_PRICE_LINE } from "@/lib/pricing";

export const metadata: Metadata = {
  title: "Mahjong Lessons in Las Vegas",
  description:
    "Vegas mahjong lessons for beginners and experienced players. Learn American Mahjong at our Las Vegas studio with small classes and private lessons.",
  alternates: { canonical: "https://www.lasvegasmahj.com/mahjong-lessons-las-vegas" },
  openGraph: {
    ...ogBase,
    title: "Mahjong Lessons Las Vegas | Beginner-Friendly Classes",
    description:
      "Vegas mahjong lessons for beginners and experienced players. Learn American Mahjong at our Las Vegas studio with small classes and private lessons.",
    url: "https://www.lasvegasmahj.com/mahjong-lessons-las-vegas",
    images: [OG_SHAUNA],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Course",
  name: "Mahjong Lessons Las Vegas",
  description:
    "American Mahjong lessons in Las Vegas for all skill levels. MAHJ101 for complete beginners, MAHJ102 for intermediate players, and MAHJ103 for confident, independent play.",
  provider: {
    "@type": "LocalBusiness",
    "@id": "https://www.lasvegasmahj.com/#business",
    name: "Las Vegas Mahjong",
    url: "https://www.lasvegasmahj.com",
  },
  offers: [
    { "@type": "Offer", name: "Group Lesson", price: "60.00", priceCurrency: "USD" },
    { "@type": "Offer", name: "Private Lesson", description: "Contact for pricing" },
  ],
  courseMode: "onsite",
  hasCourseInstance: {
    "@type": "CourseInstance",
    courseMode: "onsite",
    location: { "@type": "Place", name: "Las Vegas, NV" },
  },
  audience: { "@type": "Audience", audienceType: "Beginners and intermediate mahjong players in Las Vegas" },
};

const faqs = [
  { q: "How much do mahjong lessons cost in Las Vegas?", a: "Group lessons are $60 per person. Private lessons and events are available upon request; contact us for pricing." },
  { q: "Do I need experience to take mahjong lessons?", a: "No experience needed at all. MAHJ101 starts completely from scratch: we cover everything from sorting the tiles to playing your first hand." },
  { q: "Where are mahjong lessons held in Las Vegas?", a: "Group lessons and open play are held at our studio inside Lucky Hare at 8687 W. Sahara Ave., Suite 200, Las Vegas. Private lessons are held at the studio, with in-home available by request." },
  { q: "What is the difference between MAHJ101, MAHJ102, and MAHJ103?", a: "MAHJ101 is for complete beginners; we start from zero. MAHJ102 builds on that foundation with more hands, strategy, and game time. MAHJ103 is for confident, independent play: the Charleston, defensive strategy, and knowing the rules cold. We recommend taking them in order, starting with 101." },
  { q: "What version of mahjong do you teach?", a: "We teach American Mahjong using the National Mah Jongg League (NMJL) card, the most popular version played across the US." },
];

// Text links, not btn- buttons: tests/seo-round2.spec.ts fails this page on any button-styled
// link to /contact, and the home or venue choice can only be asked about there.
const lessonChoices = [
  {
    title: "Group Classes",
    accent: "accent-pink",
    price: "$60 per person",
    bestFor: "Beginners, and anyone who would rather learn alongside others.",
    howItWorks: "Start with MAHJ101, then move on to MAHJ102 and MAHJ103. Small classes of 4-8 people at our studio inside Lucky Hare.",
    href: "/schedule#calendar",
    cta: "See Class Dates",
  },
  {
    title: "Private Lessons at the Studio",
    accent: "accent-pink",
    price: "Contact for pricing",
    bestFor: "Anyone who wants to set the pace, alone or with people they choose.",
    howItWorks: "One on one, or a small group you bring yourself, in a quiet room at the studio, at a time that works for you.",
    href: "/private-mahjong-lessons-las-vegas",
    cta: "View Private Lessons",
  },
  {
    title: "Lessons at Your Home or Venue",
    accent: "accent-pink",
    price: "Contact for pricing",
    bestFor: "Friends gathering at home, or a group hosting at its own venue.",
    howItWorks: "Available by request. Tell us where you are, how many people are learning, and a date you have in mind.",
    href: "/contact?source=lessons",
    cta: "Send Us an Inquiry",
  },
  {
    title: "Social Open Play",
    accent: "accent-green",
    price: OPEN_PLAY_PRICE_LINE,
    bestFor: "Players who already know American Mahjong and are comfortable playing independently.",
    howItWorks: "Two hours of social play at the studio, not a lesson. Book your seat in advance and bring your current National Mah Jongg League card.",
    href: "/schedule?show=open-play#calendar",
    cta: "See Open Play Dates",
  },
];

export default function MahjongLessonsLasVegas() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map(f => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }).replace(/</g, "\\u003c") }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: "https://www.lasvegasmahj.com" }, { "@type": "ListItem", position: 2, name: "Mahjong Lessons Las Vegas", item: "https://www.lasvegasmahj.com/mahjong-lessons-las-vegas" }] }).replace(/</g, "\\u003c") }} />
      <SubpageNav />

      <main id="main-content" className="page">
        {/* HERO */}
        <PageHero
          label="Las Vegas · Summerlin · Henderson"
          title={<>Mahjong <span className="accent-pink">Lessons</span> in Las Vegas</>}
          lead="Las Vegas Mahjong offers in-person American Mahjong lessons at our Las Vegas studio. Beginner-friendly, patient, and genuinely fun. Start with MAHJ101 and build your skills through practice and our follow-on classes."
          photo={{
            src: "/lvm-class-around-one-table.jpg",
            alt: "A group sits around one table with the tile walls built while several players read their cards.",
            width: 2000,
            height: 1350,
            ratio: "3 / 2",
            focus: "center",
          }}
        >
          <a href="/schedule?show=mahj-101#calendar" className="btn-primary">Book a Lesson</a>
          <a href="/schedule" className="btn-outline">See the Class Schedule</a>
        </PageHero>

        {/* WHAT YOU'LL LEARN */}
        <section className="section section--mid">
          <div className="container">
            <SectionHead label="The Curriculum" title={<>What You&rsquo;ll <span className="accent-green">Learn</span></>} />
            <div className="lessons-curriculum">
              {/* Each card is one link. The schedule has a single calendar and no address per
                  class, so the three group classes all lead to it. */}
              {[
                { num: "MAHJ101", title: "Absolute Beginners", price: "$60 per lesson", items: ["Sorting and identifying tiles", "Reading the NMJL card", "Understanding how a hand works", "Playing your first full game", "Tips for your first open play event"], href: "/schedule?show=mahj-101#calendar" },
                { num: "MAHJ102", title: "Beyond the Basics", price: "$60 per lesson", items: ["Quick MAHJ101 recap", "More complex hands and patterns", "Strategy and decision-making", "Speed and confidence at the table", "Preparing for open play and leagues"], href: "/schedule?show=mahj-102#calendar" },
                { num: "MAHJ103", title: "Confident Play", price: "$60 per lesson", items: ["The Charleston and smart passing", "Defensive play and reading the table", "Using jokers and exchanges wisely", "Knowing all the rules cold", "Playing confidently on your own"], href: "/schedule?show=mahj-103#calendar" },
                { num: "Private", title: "Private Lessons", price: "Contact for pricing", items: ["Fully customized to your pace", "At the studio, with in-home by request", "Any skill level welcome", "Great for busy schedules", "Zoom option available"], href: "/private-mahjong-lessons-las-vegas" },
              ].map(tier => (
                <a key={tier.num} href={tier.href} className="lesson-card">
                  <div className="lessons-card-num">{tier.num}</div>
                  <h3>{tier.title}</h3>
                  <div className="lessons-card-price">{tier.price}</div>
                  <ul className="checklist">
                    {tier.items.map(item => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section id="choose-your-lesson" className="section section--deep">
          <div className="container">
            <SectionHead
              label="Find Your Fit"
              title={<>Which One Is <span className="accent-pink">Right for You?</span></>}
              lead="Ways to learn or play with us. Pick the one that sounds like you."
            />
            <div className="grid-2">
              {lessonChoices.map(c => (
                <div key={c.title} className="card lessons-choice">
                  <h3>
                    <span className={c.accent}>{c.title}</span>
                  </h3>
                  <div className="lessons-card-price">{c.price}</div>
                  <p>
                    <strong>Best for:</strong> {c.bestFor}
                  </p>
                  <p>
                    <strong>How it works:</strong> {c.howItWorks}
                  </p>
                  {/* The color stays inline: tests/owner-approvals-2026-11-15.logic.spec.ts pins this exact opening. */}
                  <a href={c.href} style={{ color: "var(--green)" }} className="lessons-choice-link">{c.cta}</a>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ABOUT YOUR INSTRUCTOR */}
        <section className="section section--mid">
          <div className="container split split--reverse">
            <div>
              <SectionHead label="Your Instructor" title={<>Patient. <span className="accent-pink">Clear. Fun.</span></>} />
              <div className="prose">
                <p>
                  Hi, I&rsquo;m Shauna, the founder of Las Vegas Mahjong. I&rsquo;ve been playing American Mahjong for nearly 18 years, teaching friends and family long before I turned it into a business.
                </p>
                <p>
                  My teaching style is patient, clear, and beginner-obsessed. I break the game into simple, logical steps so you&rsquo;re not overwhelmed, and you&rsquo;ll play a game in your first lesson.
                </p>
                <p>
                  My <a href="/studio">studio inside <strong>Lucky Hare</strong></a> in Las Vegas is home base for group lessons and open play. If you would rather learn on your own or with a small group you bring yourself, at your own pace, I also teach <a href="/private-mahjong-lessons-las-vegas">private mahjong lessons at the studio</a>.
                </p>
              </div>
              <div className="btn-row">
                <a href="/schedule?show=mahj-101#calendar" className="btn-primary">Book Your Lesson</a>
              </div>
            </div>
            <div className="lessons-instructor-photos">
              <Photo
                src="/lvm-community-group.jpg"
                alt="Shauna teaching American Mahjong to a community group around the table in Las Vegas"
                width={1800}
                height={1241}
                sizes="(max-width: 599px) calc(100vw - 40px), (max-width: 860px) 100vw, 560px"
              />
              <Photo
                src={LESSON_TABLE.src}
                alt={LESSON_TABLE.alt}
                width={LESSON_TABLE.width}
                height={LESSON_TABLE.height}
                sizes="(max-width: 860px) 48vw, 270px"
              />
              <Photo
                src="/lvm-teaching-action.jpg"
                alt="Shauna teaching American Mahjong to a group at a private lesson in Las Vegas"
                width={1350}
                height={1800}
                sizes="(max-width: 860px) 48vw, 270px"
              />
            </div>
          </div>
        </section>

        {/* TESTIMONIALS */}
        <section className="section section--evidence">
          <div className="container lessons-results">
            <SectionHead label="Students Say" title={<>Real <span className="accent-green">Results</span></>} />
            <div className="reviews">
              {[
                { name: "Abby G.", text: "I never played before, didn't even own a card, and walked away with my own card and a solid working knowledge of the game. Shauna is patient and makes the process fun." },
                { name: "Tracy M.", text: "Took three lessons from Shauna... She breaks down the game into sections so that you truly understand all of the rules and strategies. Would highly recommend her if you would like to learn how to play American Mahjong." },
                { name: "Brenda C.", text: "Just looking at the tiles made me think it would be impossible to learn. Shauna made it easy! After the first lesson, my brain was hurting, but after the second lesson, it all made sense. Then it turned to fun!" },
                { name: "Sabrina F.", text: "Her mahjong lessons are fun, engaging, and so easy to follow. She has a wonderful way of teaching that makes even the most complicated parts of the game feel approachable. If you've ever wanted to learn mahjong, Shauna is the person to learn from." },
              ].map(t => (
                <ReviewCard key={t.name} name={t.name}>&ldquo;{t.text}&rdquo;</ReviewCard>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="section section--deep">
          <div className="container container--prose">
            <SectionHead label="Questions?" title={<>FAQ: <span className="accent-pink">Lessons</span></>} />
            <QaList items={faqs} />
            <div className="ask-callout lessons-ask">
              <p>
                <strong>Rules question between lessons?</strong>
                Ask about jokers, the Charleston, calling, or dead hands and get a direct answer any time.
              </p>
              <a href="/ask" className="btn-outline">Ask a Mahjong Rule</a>
            </div>
          </div>
        </section>

        {/* CTA */}
        <CtaBand
          title={<>Ready to <span className="accent-pink">Play?</span></>}
          lead="Join hundreds of Las Vegas players who learned to love mahjong at the table. Book your spot today. No experience needed."
        >
          <a href="/schedule?show=mahj-101#calendar" className="btn-primary">Book a Lesson</a>
          <a href="/schedule" className="btn-outline">See the Class Schedule</a>
        </CtaBand>
      </main>

      <Footer />
    </>
  );
}
