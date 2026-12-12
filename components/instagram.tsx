import SectionHead from "@/components/ui/section-head";

export default function Instagram() {
  return (
    <section className="instagram-section section section--deep">
      <div className="container container--mid">
        <SectionHead
          center
          label="Follow Along"
          title={
            <>
              Join the <span className="accent-green">Community</span>
            </>
          }
          lead={
            <>
              See what we&rsquo;re up to: event recaps, behind-the-scenes,
              tips, and tile talk. Come hang out!
            </>
          }
        />

        <div className="instagram-grid">
          <a
            href="https://instagram.com/lasvegasmahjong"
            target="_blank"
            rel="noopener noreferrer"
            className="instagram-card"
            aria-label="Follow us on Instagram"
          >
            <div className="instagram-icon">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
              </svg>
            </div>
            <div>
              <h3>@lasvegasmahjong</h3>
              <p>Follow us on Instagram</p>
            </div>
          </a>

          <a
            href="https://www.facebook.com/profile.php?id=61581027728474"
            target="_blank"
            rel="noopener noreferrer"
            className="instagram-card"
            aria-label="Follow us on Facebook"
          >
            <div className="instagram-icon">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
              </svg>
            </div>
            <div>
              <h3>Las Vegas Mahjong</h3>
              <p>Join us on Facebook</p>
            </div>
          </a>

          <a
            href="https://www.tiktok.com/@lasvegasmahjong"
            target="_blank"
            rel="noopener noreferrer"
            className="instagram-card"
            aria-label="Follow us on TikTok"
          >
            <div className="instagram-icon">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.11V9a6.27 6.27 0 00-.79-.05A6.34 6.34 0 003.15 15.3a6.34 6.34 0 0010.86 4.43V13a8.16 8.16 0 005.58 2.18V11.7a4.85 4.85 0 01-3.77-1.24V6.69z" />
              </svg>
            </div>
            <div>
              <h3>@lasvegasmahjong</h3>
              <p>Watch us on TikTok</p>
            </div>
          </a>
        </div>
      </div>
    </section>
  );
}
