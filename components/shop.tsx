import SectionHead from "@/components/ui/section-head";

const shopItems = [
  {
    name: "Oh My Mahjong",
    url: "https://ohmymahjong.com?sca_ref=9661578.Ks3olHSQzr",
    site: "ohmymahjong.com",
    desc: "Beautiful mahjong sets, accessories & gifts. My go-to for everything mahjong!",
    cta: "Shop Now \u00B7 10% Off \u2197",
    logo: "/logos/ohmymahjong.svg",
  },
  {
    name: "Bespoke Mahjong",
    url: "https://www.bespokemahjong.com?sca_ref=10595326.4agm2llL78",
    site: "bespokemahjong.com",
    desc: "Custom, personalized mahjong sets: the perfect gift for the player who has everything.",
    cta: "Shop Now \u00B7 10% Off \u2197",
    logo: "/logos/bespoke.webp",
  },
  {
    name: "Mahjongg Maven",
    url: "https://mahjonggmaven.com/?ref=Lasvegasmahj",
    site: "mahjonggmaven.com",
    desc: "Everything a mahjong lover needs: sets, bags, accessories & more.",
    cta: "Shop Now \u00B7 10% Off \u2197",
    logo: "/logos/maven.jpg",
  },
  {
    name: "Peace Love Mahjong",
    url: "https://peacelovemahjong.com/?ref=LASVEGASMAHJ",
    site: "peacelovemahjong.com",
    desc: "Stylish mahjong gear for the modern player. Fun, fresh & totally giftable.",
    cta: "Shop Now \u00B7 10% Off \u2197",
    logo: "/logos/peacelovemahjong.avif",
  },
  {
    name: "My Fair Mahjong",
    url: "https://myfairmahjong.com/LASVEGASMAHJ",
    site: "myfairmahjong.com",
    desc: "Gorgeous mahjong sets and accessories with a beautiful, elegant aesthetic.",
    cta: "Shop Now \u00B7 10% Off \u2197",
    logo: "/logos/myfairmahjong.webp",
  },
  {
    name: "Bird Bam Boutique",
    url: "https://www.bambirdboutique.com/lasvegasmahj",
    site: "bambirdboutique.com",
    desc: "Cute mahjong-inspired apparel, accessories & lifestyle products for the tile obsessed.",
    cta: "Shop Now \u00B7 10% Off \u2197",
    logo: "/logos/birdbam.svg",
  },
  {
    name: "Mahjong Co.",
    url: "https://mahjongco.com?sca_ref=10562543.QSnXvEYdBu",
    site: "mahjongco.com",
    desc: "Premium mahjong sets and accessories for serious players and stylish beginners alike.",
    cta: "Shop Now \u00B7 10% Off \u2197",
    logo: "/logos/mahjongco.svg",
  },
  {
    name: "Modern Tribe",
    url: "https://moderntribe.com?aff=255",
    site: "moderntribe.com",
    desc: "Modern Judaica and lifestyle gifts, including beautiful mahjong-themed gifts and accessories with a contemporary twist.",
    cta: "Shop Now \u2197",
    logo: "/logos/moderntribe.avif",
  },
  {
    name: "Mini Mahjer",
    url: "https://minimahjer.com/?sca_ref=11310244.mc7Mmov3WzzM",
    site: "minimahjer.com",
    desc: "Mahjong made easy! Accessible sets and accessories designed for families, beginners, and the next generation of players.",
    cta: "Shop Now \u00B7 10% Off \u2197",
    logo: "/logos/minimahjer.webp",
  },
];

const amazonLinks = [
  {
    label: "Mahjong Book for Beginners",
    url: "https://amzn.to/3NjrPFl",
  },
  {
    label: "Beginner Mahjong Set",
    url: "https://amzn.to/4bxC9Bz",
  },
  {
    label: "Mahjong Line Finders",
    url: "https://amzn.to/4bsjmaC",
  },
  {
    label: "Mahjong Co. on Amazon",
    url: "https://amzn.to/4bLjW4G",
  },
];

export default function Shop() {
  return (
    <section id="shop" className="shop-section section section--mid">
      <div className="container">
        <div className="shop-intro">
          <SectionHead
            label="Shop"
            title={
              <>
                My Favorite <span className="accent-green">Finds</span>
              </>
            }
            lead={
              <>
                Products I personally use, love, and recommend. Shop through these
                links to support Las Vegas Mahjong!
              </>
            }
          />
          <div className="shop-intro-side">
            <p className="note">
              Some links are affiliate links. I may earn a small commission
              at no extra cost to you. As an Amazon Associate I earn from
              qualifying purchases.
            </p>
            <div className="shop-code">
              <span className="shop-code-label">
                Use code &middot;{" "}
              </span>
              <span className="shop-code-value">
                LASVEGASMAHJ
              </span>
            </div>
          </div>
        </div>

        <div className="shop-grid">
          {shopItems.map((item) => (
            <div className="event-card" key={item.name}>
              <div className="event-card-header">
                <img
                  className="shop-card-logo"
                  src={item.logo}
                  alt={`${item.name} logo`}
                  width={300}
                  height={120}
                  loading="lazy"
                  decoding="async"
                />
                <div>
                  <h3>{item.name}</h3>
                  <p className="event-meta">{item.site}</p>
                </div>
              </div>
              <div className="event-card-body">
                <p>{item.desc}</p>
                <a
                  href={item.url}
                  target="_blank"
                  rel="sponsored noopener noreferrer"
                  className="btn-outline btn-sm"
                >
                  {item.cta}
                </a>
              </div>
            </div>
          ))}

          {/* Amazon Finds */}
          <div className="event-card shop-amazon">
            <div className="event-card-header">
              <div>
                <h3>Shauna&rsquo;s Amazon Finds</h3>
                <p className="event-meta">amazon.com &middot; Shauna&rsquo;s picks</p>
              </div>
            </div>
            <div className="event-card-body">
              {amazonLinks.map((link) => (
                <div className="shop-amazon-item" key={link.label}>
                  <p>{link.label}</p>
                  <a
                    href={link.url}
                    target="_blank"
                    rel="sponsored noopener noreferrer"
                    className="btn-outline btn-sm"
                  >
                    Shop on Amazon &#8599;
                  </a>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
