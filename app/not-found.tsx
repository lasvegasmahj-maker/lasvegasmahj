import type { Metadata } from "next";
import Link from "next/link";
import { ogBase } from "@/lib/og";
import SubpageNav from "@/components/subpage-nav";
import Footer from "@/components/footer";
import PageHero from "@/components/ui/page-hero";

export const metadata: Metadata = {
  title: { absolute: "Page Not Found | Las Vegas Mahjong" },
  description:
    "That page does not exist. Find mahjong lessons, open play, and events at the Las Vegas Mahjong studio instead.",
  // No og:url: /404 is not a real address, and a 404 has no canonical to point at.
  openGraph: {
    ...ogBase,
    title: "Page Not Found | Las Vegas Mahjong",
    description: "That page does not exist.",
  },
  twitter: { card: "summary" },
};

export default function NotFound() {
  return (
    <>
      <SubpageNav />

      <main id="main-content" className="page nf-page">
        <PageHero
          label="404"
          title={<>Page <span className="accent-pink">Not Found</span></>}
          lead={<>This page doesn&apos;t exist, but your next mahjong lesson does.</>}
        >
          <Link href="/" className="btn-primary">
            Go Home
          </Link>
          <Link href="/mahjong-lessons-las-vegas" className="btn-outline">
            Book a Lesson
          </Link>
        </PageHero>
      </main>

      <Footer />
    </>
  );
}
