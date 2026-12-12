"use client";

import { useState, type FormEvent } from "react";
import { useMailchimpSubscribe } from "@/lib/use-mailchimp";

export default function Footer() {
  const [email, setEmail] = useState("");
  const { status, message, subscribe, invalidEmail } = useMailchimpSubscribe();

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    void subscribe(email);
  }

  return (
    <footer className="tile-bg">
      <div className="footer-inner">
        <div className="footer-brand">
          <span className="logo">Las Vegas Mahjong</span>
          <p>
            Bringing people together, one tile at a time. Follow us for daily
            mahjong content, event updates, and community vibes.
          </p>
          <address className="footer-address">
            <strong>Our Studio</strong>
            <br />
            Inside Lucky Hare
            <br />
            8687 W. Sahara Ave., Suite 200
            <br />
            Las Vegas, NV 89117
          </address>
          <div className="social-links">
            <a
              href="https://instagram.com/lasvegasmahjong"
              className="social-link"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit our Instagram"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="18"
                height="18"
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
            </a>
            <a
              href="https://www.tiktok.com/@lasvegasmahjong"
              target="_blank"
              rel="noopener noreferrer"
              className="social-link"
              aria-label="Visit our TikTok"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.32 6.32 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.18 8.18 0 0 0 4.78 1.52V6.74a4.85 4.85 0 0 1-1.01-.05z" />
              </svg>
            </a>
            <a
              href="https://www.facebook.com/profile.php?id=61581027728474"
              target="_blank"
              rel="noopener noreferrer"
              className="social-link"
              aria-label="Visit our Facebook"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
              </svg>
            </a>
          </div>
        </div>

        <div className="footer-col">
          <h2>Events</h2>
          <ul>
            <li><a href="/play-mahjong-las-vegas">Visiting Las Vegas?</a></li>
            <li><a href="/mahjong-open-play-las-vegas">Open Play Events</a></li>
            <li><a href="/mahjong-parties-las-vegas">Private Parties</a></li>
            <li><a href="/mahjong-corporate-las-vegas">Corporate Events</a></li>
            {/* Hidden until the next live event: <li><a href="/events/cafe-lola-open-play-may-2026">Cafe Lola May 31</a></li> */}
          </ul>
        </div>

        <div className="footer-col">
          <h2>Lessons</h2>
          <ul>
            <li><a href="/mahjong-lessons-las-vegas">Las Vegas</a></li>
            <li><a href="/private-mahjong-lessons-las-vegas">Private Lessons</a></li>
            <li><a href="/mahjong-lessons-summerlin">Summerlin</a></li>
            <li><a href="/mahjong-lessons-henderson">Henderson</a></li>
            <li><a href="/learn-mahjong">How to Learn Mahjong</a></li>
            <li><a href="/mahjong-sets-guide">Best Mahjong Sets</a></li>
          </ul>
        </div>

        <div className="footer-col">
          <h2>More</h2>
          <ul>
            <li><a href="/studio">The Studio</a></li>
            <li><a href="/about">About Shauna</a></li>
            <li><a href="/contact">Contact</a></li>
            <li><a href="/privacy">Privacy</a></li>
          </ul>
        </div>

        <div className="footer-col">
          <h2>Stay in the Loop</h2>
          <p>
            Event announcements and open play reminders, straight to your inbox.
          </p>
          <form
            onSubmit={handleSubmit}
            noValidate
            className="footer-form"
          >
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="your@email.com"
              required
              aria-label="Email address"
              aria-invalid={invalidEmail || undefined}
              aria-describedby={status === "error" ? "footer-newsletter-message" : undefined}
              disabled={status === "loading"}
              className="footer-input"
            />
            <button type="submit" className="btn-primary" disabled={status === "loading"}>
              {status === "loading" ? "Subscribing..." : "Subscribe"}
            </button>
          </form>
          {/* Outside the form's flex gap so the empty region adds no space; it must exist before
              its text arrives to be announced. */}
          <div role="status" aria-live="polite">
            {message && (
              <p id="footer-newsletter-message" className="footer-message" data-status={status}>
                {message}
              </p>
            )}
          </div>
        </div>
      </div>

      <div className="footer-seo">
        <p>
          Las Vegas Mahjong offers open play events, leagues, and tournaments at
          our studio inside Lucky Hare on West Sahara Avenue, plus mahjong lessons
          and private events serving Las Vegas, Summerlin, Henderson, Green Valley,
          Anthem, and the entire Las Vegas Valley. Whether you&rsquo;re looking for beginner mahjong classes,
          corporate team building, birthday party activities, or just a fun
          girls&rsquo; night out in Las Vegas, we&rsquo;ve got a seat at the
          table for you. American Mahjong (NMJL) taught in a patient, fun, and
          beginner-friendly environment.
        </p>
      </div>

      <div className="footer-bottom">
        <span>&copy; 2026 Las Vegas Mahjong. All rights reserved.</span>
        <span>@lasvegasmahjong</span>
      </div>
    </footer>
  );
}
