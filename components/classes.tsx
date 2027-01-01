import SectionHead from "@/components/ui/section-head";

export default function Classes() {
  return (
    <section className="classes section section--deep" id="classes">
      <div className="container">
        <div className="classes-top">
          <div>
            <SectionHead
              label="Learn Mahjong in Las Vegas"
              title={
                <>
                  Mahjong <span className="accent-green">Lessons</span>
                </>
              }
            />

            <div className="class-tiers">
              <div className="tier">
                <div className="tier-num">MAHJ101</div>
                <div>
                  <h3>Absolute Beginners</h3>
                  <p>
                    Never touched a tile? No problem. We start from scratch:
                    sorting the tiles, understanding the card, and playing your
                    first hand.
                  </p>
                </div>
              </div>
              <div className="tier">
                <div className="tier-num">MAHJ102</div>
                <div>
                  <h3>Beyond the Basics</h3>
                  <p>
                    We&rsquo;ll start with a quick recap of everything covered in
                    MAHJ101, then jump straight into the tiles: more hands,
                    more practice, and more confidence at the table.
                  </p>
                </div>
              </div>
              <div className="tier">
                <div className="tier-num">Teams &amp; Tiles</div>
                <div>
                  <h3>Large Groups, Corporate &amp; Charity Events</h3>
                  <p>
                    From birthday parties to corporate team building, charity
                    events, and more; private events for groups large and
                    small, fully customized and endlessly fun.
                  </p>
                </div>
              </div>
            </div>
          </div>

        </div>

        <div className="classes-cta">
          <div className="classes-cta-intro">
            <h3>
              Book a <span className="accent-green">Lesson</span>
            </h3>
            <p>
              Group and private{" "}
              <a href="/mahjong-lessons-las-vegas" className="text-link">
                mahjong lessons in Las Vegas
              </a>{" "}
              at our studio inside Lucky Hare, 8687 W. Sahara Ave. Suite 200.
              All levels welcome, from absolute beginners to experienced
              players.
            </p>
          </div>
          <div className="classes-cta-prices">
            <div className="price-row">
              <span>Group Lesson (4-8 people)</span>
              <span className="price">$60 / person</span>
            </div>
            <div className="price-row">
              <span>Private, Groups &amp; Corporate</span>
              <span className="price">Reach out for pricing</span>
            </div>
            <a className="btn-primary" href="/schedule">
              Book Now
            </a>
          </div>
          <p className="classes-cta-note note">
            Want a private lesson at a time that is not on the schedule? See
            how{" "}
            <a href="/private-mahjong-lessons-las-vegas">
              private lessons
            </a>{" "}
            work, or email{" "}
            <a href="mailto:hello@lasvegasmahj.com">
              hello@lasvegasmahj.com
            </a>
            .
          </p>
        </div>
      </div>
    </section>
  );
}
