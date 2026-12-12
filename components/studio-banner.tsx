import Photo from "@/components/ui/photo";
import SectionHead from "@/components/ui/section-head";
import { WISHBONE_ROOM } from "@/lib/studio-photos";

export default function StudioBanner() {
  return (
    <section className="studio-banner section section--deep" id="studio">
      <div className="container">
        <div className="split">
          <div className="studio-banner-text">
            <span className="studio-open-badge">Now Open</span>
            <SectionHead
              label={<>Inside Lucky Hare &middot; West Sahara</>}
              title={
                <>
                  A Mahjong <span className="accent-green">Studio</span> of Our Own
                </>
              }
              lead={
                <>
                  We opened a studio inside Lucky Hare at 8687 W. Sahara Ave., Suite
                  200. It has two rooms, and both of them are for you.
                </>
              }
            />

            <div className="studio-room-cards">
              {/* The whole card is the link, so there is nothing nested inside it to click. */}
              <a
                className="studio-room-card studio-room-card-teach"
                href="/mahjong-lessons-las-vegas"
              >
                <h3>Lucky Wishbone</h3>
                <p>The teaching room. Classes, leagues, and special events.</p>
                <span className="studio-room-cue">
                  Explore Lessons<span aria-hidden="true"> &rarr;</span>
                </span>
              </a>
              <a
                className="studio-room-card studio-room-card-play"
                href="/mahjong-open-play-las-vegas"
              >
                <h3>Lucky Sevens</h3>
                <p>
                  The playing room. Social open play for players who already
                  know the game.
                </p>
                <span className="studio-room-cue">
                  Book Open Play<span aria-hidden="true"> &rarr;</span>
                </span>
              </a>
            </div>

            <div className="studio-banner-btns btn-row">
              <a href="/studio" className="btn-primary">
                See the Studio
              </a>
              <a href="/schedule" className="btn-outline">
                See the Calendar
              </a>
            </div>
          </div>

          <Photo
            className="studio-banner-photo"
            src={WISHBONE_ROOM.src}
            alt={WISHBONE_ROOM.alt}
            width={WISHBONE_ROOM.width}
            height={WISHBONE_ROOM.height}
            ratio="4 / 3"
            sizes="(max-width: 599px) calc(100vw - 40px), (max-width: 860px) 100vw, 480px"
          />
        </div>
      </div>
    </section>
  );
}
