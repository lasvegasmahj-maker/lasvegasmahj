import Icon from "@/components/ui/icon";
import { GOOGLE_REVIEWS } from "@/lib/reviews";
import { STUDIO_MEDIA } from "@/lib/studio-media";

type TrustItem = "reviews" | "press" | "studio";

/**
 * Evidence the site already states, in one compact row. The press item says FOX5 covered the
 * studio, never that FOX5 recommends it.
 */
export default function TrustStrip({ items = ["reviews", "press", "studio"] }: { items?: TrustItem[] }) {
  const show = items.filter((item) => item !== "press" || STUDIO_MEDIA.length > 0);
  return (
    <div className="trust-band">
      <ul className="trust-strip">
        {show.map((item) => (
          <li key={item}>
            {item === "reviews" && (
              <a className="trust-item" href={GOOGLE_REVIEWS.url} target="_blank" rel="noopener noreferrer">
                <span>
                  <span className="trust-stars" aria-hidden="true">
                    {[0, 1, 2, 3, 4].map((n) => (
                      <svg key={n} viewBox="0 0 24 24" focusable="false">
                        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                      </svg>
                    ))}
                  </span>
                  <strong>{GOOGLE_REVIEWS.score}</strong>{" "}
                  <span>{GOOGLE_REVIEWS.count}</span>
                </span>
              </a>
            )}
            {item === "press" && (
              <a className="trust-item" href="/studio#press">
                <Icon name="tv" chip="pink" />
                <span>
                  <strong>As Seen on FOX5 Las Vegas</strong>{" "}
                  <span>Grand Opening coverage</span>
                </span>
              </a>
            )}
            {item === "studio" && (
              <a className="trust-item" href="/studio">
                <Icon name="pin" chip="green" />
                <span>
                  <strong>Our studio inside Lucky Hare</strong>{" "}
                  <span>8687 W. Sahara Ave., Suite 200</span>
                </span>
              </a>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
