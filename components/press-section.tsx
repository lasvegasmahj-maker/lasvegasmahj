import PressCards from "@/components/press-cards";
import SectionHead from "@/components/ui/section-head";
import { STUDIO_MEDIA } from "@/lib/studio-media";

/**
 * The homepage press band. Coverage, not endorsement: it says FOX5 visited, and nothing
 * about what FOX5 thinks of the business.
 */
export default function PressSection() {
  if (STUDIO_MEDIA.length === 0) return null;

  return (
    <section className="press section section--evidence" id="press">
      <div className="container">
        <SectionHead
          center
          label="In the Local Press"
          title={
            <>
              As Seen on <span className="accent-green">FOX5 Las Vegas</span>
            </>
          }
          lead="FOX5 visited Las Vegas Mahjong for our Grand Opening to see the new studio and learn what American Mahjong is all about."
        />
        <PressCards />
      </div>
    </section>
  );
}
