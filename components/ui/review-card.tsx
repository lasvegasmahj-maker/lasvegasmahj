import type { ReactNode } from "react";

/** One published review. The name shows exactly as the site already prints it. */
export default function ReviewCard({ name, children }: { name: string; children: ReactNode }) {
  return (
    <figure className="review-card">
      <blockquote>{children}</blockquote>
      <figcaption>{name}</figcaption>
    </figure>
  );
}
