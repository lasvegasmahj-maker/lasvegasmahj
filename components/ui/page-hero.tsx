import type { ReactNode } from "react";
import Photo from "@/components/ui/photo";

interface PageHeroProps {
  label?: ReactNode;
  /** The H1 text, with its accent spans. */
  title: ReactNode;
  lead?: ReactNode;
  /** The buttons. */
  children?: ReactNode;
  /**
   * With a photo the hero splits in two on a computer; without one it centers.
   * sizes: only when the photo is shown larger than its column, as on /about.
   */
  photo?: { src: string; alt: string; width: number; height: number; ratio?: string; focus?: string; caption?: ReactNode; sizes?: string };
}

export default function PageHero({ label, title, lead, children, photo }: PageHeroProps) {
  const copy = (
    <>
      {label ? <p className="section-label">{label}</p> : null}
      <h1>{title}</h1>
      {lead ? <p className="lead">{lead}</p> : null}
      {children ? <div className="btn-row">{children}</div> : null}
    </>
  );
  if (!photo) {
    return (
      <section className="page-hero page-hero--center">
        <div className="container container--mid">{copy}</div>
      </section>
    );
  }
  return (
    <section className="page-hero">
      <div className="container hero-split">
        <div className="hero-copy">{copy}</div>
        <Photo {...photo} className="page-hero-photo" sizes={photo.sizes ?? "(max-width: 860px) 100vw, 540px"} priority />
      </div>
    </section>
  );
}
