/**
 * The contextual link system for the corporate and group pages. Each page picks the few
 * experiences that are the natural next step for its reader, so the cluster links to itself
 * without putting any of it in the primary nav.
 */

import SectionHead from "@/components/ui/section-head";

export type ExperienceHref =
  | "/mahjong-corporate-las-vegas"
  | "/corporate-event-activities-las-vegas"
  | "/corporate-team-building-las-vegas"
  | "/las-vegas-meeting-planner-activities"
  | "/conference-activities-las-vegas"
  | "/convention-activities-las-vegas"
  | "/trade-show-booth-activities-las-vegas"
  | "/incentive-group-activities-las-vegas"
  | "/play-mahjong-las-vegas";

const EXPERIENCES: Record<ExperienceHref, { title: string; blurb: string }> = {
  "/mahjong-corporate-las-vegas": {
    title: "Corporate Mahjong Events",
    blurb: "How we run events for companies: what we bring, what you provide, and how to get a quote.",
  },
  "/corporate-event-activities-las-vegas": {
    title: "Corporate Event Activities",
    blurb: "Pick the occasion, from employee appreciation to client nights and holiday parties, and find the format that suits it.",
  },
  "/corporate-team-building-las-vegas": {
    title: "Corporate Team Building",
    blurb: "A strategic, social session for teams, departments and offsites, taught from zero.",
  },
  "/las-vegas-meeting-planner-activities": {
    title: "Meeting Planner Activities",
    blurb: "Icebreakers, breakouts and evening socials, matched to the slot you need to fill in your agenda.",
  },
  "/conference-activities-las-vegas": {
    title: "Conference Activities",
    blurb: "Networking breaks, receptions and breakouts that run in your hotel meeting room.",
  },
  "/convention-activities-las-vegas": {
    title: "Convention Activities",
    blurb: "Attendee engagement sessions and group downtime for convention groups.",
  },
  "/trade-show-booth-activities-las-vegas": {
    title: "Trade Show Booth Activities",
    blurb: "A live game at your booth or in your hospitality suite, for exhibitors and sponsors.",
  },
  "/incentive-group-activities-las-vegas": {
    title: "Incentive Group Activities",
    blurb: "A hosted experience for reward trips and visiting groups, set up at the group's hotel.",
  },
  "/play-mahjong-las-vegas": {
    title: "Play While You Visit",
    blurb: "Already play American Mahjong? Book a seat at Social Open Play at our studio if a session falls during your trip.",
  },
};

interface RelatedExperiencesProps {
  label?: string;
  heading: string;
  accent: string;
  links: ExperienceHref[];
  surface?: "deep" | "mid";
}

export default function RelatedExperiences({ label = "Related Experiences", heading, accent, links, surface = "deep" }: RelatedExperiencesProps) {
  return (
    <section className={`section section--${surface}`}>
      <div className="container">
        <SectionHead label={label} title={<>{heading} <span className="accent-pink">{accent}</span></>} />
        <div className={`related${links.length % 3 === 0 ? " corp-related-3" : ""}`}>
          {links.map((href) => (
            <a key={href} href={href} className="card">
              <h3>{EXPERIENCES[href].title}</h3>
              <p>{EXPERIENCES[href].blurb}</p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
