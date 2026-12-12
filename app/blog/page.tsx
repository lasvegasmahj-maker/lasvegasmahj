import type { Metadata } from "next";
import Link from "next/link";
import { OG_HERO } from "@/lib/og";
import SubpageNav from "@/components/subpage-nav";
import Footer from "@/components/footer";
import PageHero from "@/components/ui/page-hero";

export const metadata: Metadata = {
  title: { absolute: "Mahjong Blog | Las Vegas Mahjong" },
  description:
    "Mahjong tips and ideas for players in Las Vegas from Las Vegas Mahjong.",
  alternates: {
    canonical: "https://www.lasvegasmahj.com/blog",
  },
  // Empty while the only guide is retired. Drop this and re-add the sitemap entry the moment
  // a post lands in the array below.
  robots: { index: false, follow: true },
  openGraph: {
    title: "Mahjong Blog | Las Vegas Mahjong",
    description:
      "Mahjong tips and ideas for players in Las Vegas from Las Vegas Mahjong.",
    url: "https://www.lasvegasmahj.com/blog",
    type: "website",
    siteName: "Las Vegas Mahjong",
    locale: "en_US",
    images: [OG_HERO],
  },
};

type Post = {
  href: string;
  title: string;
  description: string;
  tag: string;
  tagColor: string;
};

// The one guide that lived here was retired by the owner: Search Console showed 0 clicks and
// 0 impressions over 90 days. Add a post here and it renders again.
const posts: Post[] = [];

export default function BlogPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: "https://www.lasvegasmahj.com" }, { "@type": "ListItem", position: 2, name: "Blog", item: "https://www.lasvegasmahj.com/blog" }] }).replace(/</g, "\\u003c") }} />
      {posts.length > 0 && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "CollectionPage", name: "Mahjong Blog", url: "https://www.lasvegasmahj.com/blog", hasPart: posts.map(p => ({ "@type": "Article", headline: p.title, url: `https://www.lasvegasmahj.com${p.href}` })), mainEntity: { "@type": "ItemList", itemListElement: posts.map((p, i) => ({ "@type": "ListItem", position: i + 1, url: `https://www.lasvegasmahj.com${p.href}` })) } }).replace(/</g, "\\u003c") }} />
      )}
      <SubpageNav />

      <main id="main-content" className="page">
        <PageHero
          label="Resources"
          title={<>Las Vegas Mahjong <span className="accent-pink">Blog</span></>}
          lead={
            posts.length === 0 ? (
              <>
                Tips, guides, and ideas for mahjong lovers in Las Vegas.
                <span className="blog-hero-line">
                  New guides are in the works. In the meantime, the{" "}
                  <Link href="/rules">rules guide</Link>{" "}
                  and{" "}
                  <Link href="/ask">Ask a Rule</Link>{" "}
                  answer most questions straight away.
                </span>
              </>
            ) : (
              "Tips, guides, and ideas for mahjong lovers in Las Vegas."
            )
          }
        />

        {posts.length > 0 && (
          <section className="section section--mid">
            <div className="container container--mid grid-auto">
              {posts.map((post) => (
                <article key={post.href} className="card blog-card">
                  <span className={`blog-tag ${post.tagColor}`}>{post.tag}</span>
                  <h2 className="card-title">{post.title}</h2>
                  <p>{post.description}</p>
                  <Link href={post.href} className="card-cue">
                    Read more
                  </Link>
                </article>
              ))}
            </div>
          </section>
        )}

        <section className={`section section--center ${posts.length > 0 ? "section--deep" : "section--mid"}`}>
          <div className="container">
            <p className="lead blog-links-lead">
              Ready to play? Join a class or book a private party in Las Vegas.
            </p>
            <div className="related blog-links">
              <Link href="/#classes" className="card">
                <span className="card-cue">View Classes</span>
              </Link>
              <Link href="/mahjong-parties-las-vegas" className="card">
                <span className="card-cue">Plan a Party</span>
              </Link>
              <Link href="/rules" className="card">
                <span className="card-cue">rules guide</span>
              </Link>
              <Link href="/ask" className="card">
                <span className="card-cue">Ask a Rule</span>
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
