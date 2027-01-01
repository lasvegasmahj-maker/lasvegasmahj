"use client";

import { useState, type FormEvent } from "react";
import SectionHead from "@/components/ui/section-head";
import { useMailchimpSubscribe } from "@/lib/use-mailchimp";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const { status, message, subscribe, invalidEmail } = useMailchimpSubscribe();

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    void subscribe(email);
  }

  return (
    <section className="newsletter cta-band">
      <div className="container container--mid">
        <SectionHead
          center
          label="Stay in the Loop"
          title={
            <>
              Never Miss a <span className="accent-green">Game</span>
            </>
          }
          lead="Get event announcements, open play reminders, and tips straight to your inbox."
        />

        <form onSubmit={handleSubmit} noValidate>
          <div className="newsletter-form">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="your@email.com"
              required
              aria-label="Email address"
              aria-invalid={invalidEmail || undefined}
              aria-describedby={status === "error" ? "newsletter-message" : undefined}
              disabled={status === "loading"}
            />
            <button type="submit" className="btn-primary" disabled={status === "loading"}>
              {status === "loading" ? "Subscribing..." : "Subscribe"}
            </button>
          </div>
        </form>

        {/* A live region is only announced reliably if it exists before its text arrives. */}
        <div role="status" aria-live="polite">
          {message && (
            <p id="newsletter-message" className="newsletter-message" data-status={status}>
              {message}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
