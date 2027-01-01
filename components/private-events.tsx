"use client";

import Icon, { type IconName } from "@/components/ui/icon";
import SectionHead from "@/components/ui/section-head";

interface PrivateEventsProps {
  onInquiryOpen: () => void;
}

const eventTypes: { icon: IconName; title: string; desc: string; href: string }[] = [
  {
    icon: "briefcase",
    title: "Corporate Team Building",
    desc: "Break the ice and build connections. Mahjong is the perfect mix of strategy and teamwork.",
    href: "/mahjong-corporate-las-vegas",
  },
  {
    icon: "gift",
    title: "Birthday Celebrations",
    desc: "Skip the same old dinner party. Give your guest of honor a birthday they’ll actually remember.",
    href: "/mahjong-parties-las-vegas",
  },
  {
    icon: "heart",
    title: "Charity & Fundraisers",
    desc: "Host a mahjong tournament or social to raise funds and bring your community together for a great cause.",
    href: "/mahjong-parties-las-vegas",
  },
  {
    icon: "smile",
    title: "Girls’ Night Out",
    desc: "Grab your crew for an evening of tiles, laughter, drinks, and zero screen time. The ultimate girls’ night.",
    href: "/mahjong-parties-las-vegas",
  },
  {
    icon: "map",
    title: "Vegas Visitor Experiences",
    desc: "Visiting Las Vegas? Try something off the Strip: a hands-on mahjong experience you won’t find anywhere else.",
    href: "/play-mahjong-las-vegas",
  },
];

export default function PrivateEvents({ onInquiryOpen }: PrivateEventsProps) {
  return (
    <section className="private-events section section--mid" id="private-events">
      <div className="container">
        <div className="private-events-layout">
          <div className="private-events-intro">
            <SectionHead
              label="Bring the Fun"
              title={
                <>
                  Private <span className="accent-pink">Events</span>
                </>
              }
              lead="Private parties such as birthday, corporate, holiday, or special events. We bring the tiles, the teaching, and the energy. You bring the crew. Every event is fully customized to your group."
            />
          </div>

          <div className="private-events-grid">
            {eventTypes.map((item) => (
              <a href={item.href} className="card private-event-card" key={item.title}>
                <Icon name={item.icon} chip="pink" />
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </div>
              </a>
            ))}
          </div>
        </div>

        <div className="private-events-cta">
          <p>
            Custom quote for your group size &middot; Venues across the Valley or your location
          </p>
          <button
            className="btn-primary"
            onClick={(e) => {
              // Safari does not focus a button on click, and the dialog returns focus to
              // whatever had it when it opened.
              e.currentTarget.focus();
              onInquiryOpen();
            }}
          >
            Plan Your Event
          </button>
        </div>
      </div>
    </section>
  );
}
