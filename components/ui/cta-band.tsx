import type { ReactNode } from "react";

interface CtaBandProps {
  /** The H2 text, with its accent spans. */
  title: ReactNode;
  lead?: ReactNode;
  /** The buttons: one pink, at most one green outline. */
  children: ReactNode;
}

export default function CtaBand({ title, lead, children }: CtaBandProps) {
  return (
    <section className="cta-band">
      <div className="container container--mid">
        <h2 className="section-title">{title}</h2>
        {lead ? <p className="lead">{lead}</p> : null}
        <div className="btn-row">{children}</div>
      </div>
    </section>
  );
}
