import SectionHead from "@/components/ui/section-head";
import { GOOGLE_REVIEWS } from "@/lib/reviews";

const testimonials = [
  {
    name: "Tamar S.",
    text: "Thanks to Shauna I learned how to play Mahjong. I nearly gave up after having tried for months... Her precise, logical and fun way of explaining the rules and concepts of the game allowed me to not only understand the game but also to really enjoy it.",
  },
  {
    name: "Nicole P.",
    text: "Whether you're brand new to Mahjong or looking to improve your game, Shauna is a patient, knowledgeable, and engaging teacher. She makes learning the rules and strategies easy to understand while creating a fun and welcoming atmosphere.",
  },
  {
    name: "Carole B.",
    text: "The people are friendly and Shauna always makes 2 hours go by lightning fast... and she has party favors AND prizes! Just come and meet other mahjong like minded folk who are searching for the right tiles, just like you.",
  },
  {
    name: "Kelly S.",
    text: "Shauna made learning easy and fun! She came to my home and taught myself and 3 friends. I definitely recommend her if you're looking to learn American Mahjong.",
  },
  {
    name: "Abby G.",
    text: "I never played before, didn't even own a card, and walked away with my own card and a solid working knowledge of the game. Shauna is patient and makes the process fun.",
  },
];

export default function Testimonials() {
  return (
    <section className="community section section--evidence" id="community">
      <div className="container">
        <SectionHead
          label="Testimonials"
          title={
            <>
              What Players <span className="accent-pink">Are Saying</span>
            </>
          }
        />
        <a
          className="community-rating"
          href={GOOGLE_REVIEWS.url}
          target="_blank"
          rel="noopener noreferrer"
        >
          <span className="community-rating-stars">★★★★★</span>{" "}
          <span className="community-rating-score">{GOOGLE_REVIEWS.score}</span>
          {` · ${GOOGLE_REVIEWS.count}`}
        </a>

        <div className="community-inner">
          <div className="testimonials-grid" role="region" aria-label="Reviews from players" tabIndex={0}>
            {testimonials.map((t) => (
              <figure className="review-card testimonial" key={t.name}>
                <blockquote>
                  <p>&ldquo;{t.text}&rdquo;</p>
                </blockquote>
                <figcaption className="testimonial-author">{t.name}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
