import type { ReactNode } from "react";

interface SectionHeadProps {
  label?: ReactNode;
  /** The heading, with its accent spans. */
  title: ReactNode;
  lead?: ReactNode;
  as?: "h1" | "h2";
  center?: boolean;
  id?: string;
}

export default function SectionHead({ label, title, lead, as: Tag = "h2", center, id }: SectionHeadProps) {
  return (
    <div className={`section-head${center ? " section-head--center" : ""}`}>
      {label ? <p className="section-label">{label}</p> : null}
      <Tag className="section-title" id={id}>{title}</Tag>
      {lead ? <p className="lead">{lead}</p> : null}
    </div>
  );
}
