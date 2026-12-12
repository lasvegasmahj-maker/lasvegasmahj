import Icon from "@/components/ui/icon";
import SectionHead from "@/components/ui/section-head";

export default function WhySection() {
  return (
    <section className="why section section--mid" id="about">
      <div className="container">
        <div>
          <div className="why-copy">
            <SectionHead
              label="Our Why"
              title={
                <>
                  More Than a <span className="accent-green">Game</span>
                </>
              }
            />
            <div className="prose">
              <p>
                When I moved to Las Vegas almost 14 years ago, I was searching for
                the same thing so many of us are:{" "}
                <strong>community, connection, and real friendships</strong>. I
                found all of that at the mahjong table.
              </p>
              <p>
                Mahjong is a game of friendship, fun, strategy, and a little luck,
                brain-stimulating enough to keep you sharp, social enough
                to make you stay. Whether you&rsquo;re a total beginner or a
                seasoned player, there&rsquo;s a seat at the table for you.
              </p>
            </div>
            <div className="btn-row">
              <a href="/schedule" className="btn-primary">
                Find Your Table
              </a>
            </div>
          </div>

        </div>

        <div className="why-pillars">
          <div className="pillar">
            {/* The shared icon set has no icon for a sharp mind, so this one is drawn here in the same line style. */}
            <span className="icon-chip">
              <svg
                className="icon"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                focusable="false"
              >
                <path d="M9 18h6" />
                <path d="M10 22h4" />
                <path d="M12 2a7 7 0 0 0-4 12.74V15h8v-.26A7 7 0 0 0 12 2z" />
              </svg>
            </span>
            <div>
              <h3>Brain Health</h3>
              <p>Keep your mind sharp with every hand played.</p>
            </div>
          </div>
          <div className="pillar">
            <Icon name="heart" chip="green" />
            <div>
              <h3>Friendship</h3>
              <p>Meet your new favorite people across the table.</p>
            </div>
          </div>
          <div className="pillar">
            <Icon name="tile" chip="green" />
            <div>
              <h3>Pure Fun</h3>
              <p>Every game is different. Every session a good time.</p>
            </div>
          </div>
          <div className="pillar">
            <Icon name="users" chip="green" />
            <div>
              <h3>Vegas Community</h3>
              <p>Built for locals, transplants, visitors and newcomers alike.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
