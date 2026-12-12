import SectionHead from "@/components/ui/section-head";
import Steps from "@/components/ui/steps";

const steps = [
  {
    num: "01",
    title: "Arrive & Settle In",
    desc: "Grab a seat, meet your fellow players, and relax. We handle all the setup: tiles, racks, cards, everything.",
  },
  {
    num: "02",
    title: "Learn the Basics",
    desc: "We walk you through the tiles, the card, and how a hand works. No rush, no pressure, just clear, fun instruction.",
  },
  {
    num: "03",
    title: "Play Your First Hand",
    desc: "You’ll play a game in your first lesson. We’re right there guiding you through every pick, pass, and call.",
  },
  {
    num: "04",
    title: "Leave Hooked",
    desc: "By the end, you’ll know the game, have new friends, and already be thinking about your next session.",
  },
];

export default function WhatToExpect() {
  return (
    <section className="what-to-expect section section--mid">
      <div className="container">
        <SectionHead
          label="First Time?"
          title={
            <>
              What to <span className="accent-green">Expect</span>
            </>
          }
        />
        <Steps steps={steps} cols />
      </div>
    </section>
  );
}
