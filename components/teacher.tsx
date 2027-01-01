import Photo from "@/components/ui/photo";
import SectionHead from "@/components/ui/section-head";
import { SHAUNA_NEON } from "@/lib/studio-photos";

export default function Teacher() {
  return (
    <section className="about-section section section--deep">
      <div className="container">
        <div className="teacher-grid split split--reverse split--photo-first">
          <div className="about-text">
            <SectionHead
              label="Meet Your Mahjong Teacher"
              title={
                <>
                  Hi, I&rsquo;m <span className="accent-pink">Shauna!</span>
                </>
              }
            />
            <div className="prose">
              <p>
                A Chicago suburbs girl turned Las Vegas local, wife, mom to two
                boys and three doodles, and proud Indiana Hoosier!
              </p>
              <p>
                Almost 18 years ago, my grandma sat me down and taught me the game
                she loved and played most days of the week. I was hooked and
                started playing weekly with friends. She later gave me my very own
                set, and I&rsquo;ve been playing ever since.
              </p>
              <p>
                Over the years I started teaching friends, and in 2025 I turned
                that passion into Las Vegas Mahjong. My goal is simple: to share this beautiful,
                brain-stimulating, friendship-building game with as many people
                across the Las Vegas Valley as possible. I&rsquo;d love to be your
                mahjong teacher.
              </p>
            </div>
            <div className="btn-row">
              <a href="#classes" className="btn-primary">
                Learn With Me
              </a>
            </div>
          </div>

          <Photo
            className="teacher-photo-wrapper"
            src={SHAUNA_NEON.src}
            alt={SHAUNA_NEON.alt}
            width={SHAUNA_NEON.width}
            height={SHAUNA_NEON.height}
            ratio="4 / 5"
            focus="center 40%"
            sizes="(max-width: 599px) calc(100vw - 40px), (max-width: 860px) 100vw, 480px"
          />
        </div>
      </div>
    </section>
  );
}
