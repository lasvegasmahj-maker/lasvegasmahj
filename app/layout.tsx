import type { Metadata } from "next";
import { Bebas_Neue, Montserrat, DM_Sans } from "next/font/google";
import { Analytics, AnalyticsNoscript } from "@/components/analytics";
import TexturePreload from "@/components/ui/texture-preload";
import { OPEN_PLAY_SERVICE } from "@/lib/schema";
import "./globals.css";
import "./styles/system.css";
import "./styles/home.css";
import "./styles/about-studio.css";
import "./styles/lessons.css";
import "./styles/learn-local.css";
import "./styles/schedule-openplay.css";
import "./styles/leagues-visitors.css";
import "./styles/parties-contact.css";
import "./styles/corporate.css";
import "./styles/site-other.css";

const bebasNeue = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-bebas-neue",
  display: "swap",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "600", "700", "900"],
  variable: "--font-montserrat",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.lasvegasmahj.com"),
  title: {
    default:
      "Las Vegas Mahjong | Lessons, Events & Open Play",
    template: "%s | Las Vegas Mahjong",
  },
  description:
    "Mahjong lessons, open play, and private parties across Las Vegas, Summerlin, and Henderson. Beginner classes need no experience.",
  openGraph: {
    title:
      "Las Vegas Mahjong | Lessons, Events & Open Play Across the Valley",
    description:
      "Join Las Vegas's most vibrant mahjong community. Beginner-friendly lessons, open play events, private parties, corporate team building, leagues & tournaments from Summerlin to Henderson. Beginner classes need no experience.",
    type: "website",
    locale: "en_US",
    url: "https://www.lasvegasmahj.com",
    siteName: "Las Vegas Mahjong",
    images: [
      {
        url: "https://www.lasvegasmahj.com/hero-bg.jpg",
        width: 1599,
        height: 2000,
        alt: "Mahjong tiles at a Las Vegas Mahjong event",
        type: "image/jpeg",
      },
      {
        url: "https://www.lasvegasmahj.com/studio-shauna-neon-sign.jpg",
        width: 1500,
        height: 2000,
        alt: "Shauna inside the Las Vegas Mahjong Studio, pointing to a neon sign reading Let's Mahjong on the pink tile-patterned wall",
        type: "image/jpeg",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
  },
  // Preview directives only. An index/follow value here would land on 404s too, where Next
  // injects its own noindex, and the two would contradict each other.
  robots: {
    googleBot: {
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  category: "entertainment",
  verification: {
    google: "-NE1c8pIzgalnYk06tWpFLNGdN0tiezaECY2vyCo9BE",
  },
};

/* ── STRUCTURED DATA ── */

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": "https://www.lasvegasmahj.com/#business",
  name: "Las Vegas Mahjong",
  alternateName: "LV Mahjong",
  description:
    "American Mahjong in Las Vegas, played with the National Mah Jongg League (NMJL) card: lessons from first tile to confident play, Social Open Play, leagues, and private and corporate mahjong experiences. The Las Vegas Mahjong studio is inside Lucky Hare at 8687 W. Sahara Ave., Suite 200. Founded by Shauna in 2025.",
  url: "https://www.lasvegasmahj.com",
  email: "hello@lasvegasmahj.com",
  image: [
    "https://www.lasvegasmahj.com/hero-bg.jpg",
    "https://www.lasvegasmahj.com/studio-shauna-neon-sign.jpg",
  ],
  currenciesAccepted: "USD",
  paymentAccepted: "Cash, Credit Card, Venmo, Zelle",
  foundingDate: "2025",
  knowsAbout: [
    "American Mahjong",
    "American Mah Jongg",
    "NMJL",
    "National Mah Jongg League card",
    "mahjong open play",
    "mahjong instruction",
    "corporate team building",
    "team building activities",
    "corporate event entertainment",
    "corporate events",
    "group events",
    "private events",
  ],
  address: {
    "@type": "PostalAddress",
    streetAddress: "8687 W. Sahara Ave., Suite 200",
    addressLocality: "Las Vegas",
    addressRegion: "NV",
    postalCode: "89117",
    addressCountry: "US",
  },
  // By reference, not a second address block: the full Lucky Hare Place (same @id) is
  // defined in lib/schema.ts and emitted on /studio and /schedule, so the business carries
  // one address and still names the venue it sits inside on every page.
  containedInPlace: {
    "@type": "Place",
    "@id": "https://www.lasvegasmahj.com/#studio",
    name: "Lucky Hare",
  },
  areaServed: [
    { "@type": "City", name: "Las Vegas" },
    { "@type": "City", name: "Henderson" },
    { "@type": "Place", name: "Summerlin" },
    { "@type": "Place", name: "Green Valley" },
    { "@type": "Place", name: "Anthem" },
    { "@type": "Place", name: "Las Vegas Valley" },
  ],
  founder: {
    "@type": "Person",
    "@id": "https://www.lasvegasmahj.com/about#shauna",
    name: "Shauna",
    jobTitle: "Founder and Mahjong Instructor",
    description:
      "Founder of Las Vegas Mahjong, with nearly 18 years of mahjong experience, teaching across the Las Vegas Valley.",
    url: "https://www.lasvegasmahj.com/about",
    image: "https://www.lasvegasmahj.com/studio-shauna-neon-sign.jpg",
    hasCredential: {
      "@type": "EducationalOccupationalCredential",
      credentialCategory: "certification",
      name: "Certified Oh My Mahjong Instructor",
      recognizedBy: { "@type": "Organization", name: "Oh My Mahjong" },
    },
  },
  hasMap: "https://maps.app.goo.gl/dGeHMfMDjuXjDFPs5",
  sameAs: [
    "https://www.facebook.com/lasvegasmahjong",
    "https://www.instagram.com/lasvegasmahjong",
    "https://www.tiktok.com/@lasvegasmahjong",
  ],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Mahjong Services",
    itemListElement: [
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "MAHJ101 - Beginner Mahjong Lessons",
          description:
            "Complete beginner mahjong lessons starting from scratch. Learn tile sorting, card reading, and play your first hand.",
        },
        price: "60.00",
        priceCurrency: "USD",
        priceSpecification: {
          "@type": "UnitPriceSpecification",
          price: "60.00",
          priceCurrency: "USD",
          unitText: "person",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "MAHJ102 - Beyond the Basics",
          description:
            "Intermediate mahjong lessons building on MAHJ101. More hands, more practice, more confidence at the table.",
        },
        price: "60.00",
        priceCurrency: "USD",
        priceSpecification: {
          "@type": "UnitPriceSpecification",
          price: "60.00",
          priceCurrency: "USD",
          unitText: "person",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "MAHJ103 - Confident Play",
          description:
            "Advanced mahjong lessons covering the Charleston, defensive play, joker exchanges, and playing confidently on your own.",
        },
        price: "60.00",
        priceCurrency: "USD",
        priceSpecification: {
          "@type": "UnitPriceSpecification",
          price: "60.00",
          priceCurrency: "USD",
          unitText: "person",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Private Mahjong Lessons",
          description:
            "One-on-one or small group private mahjong instruction at the Las Vegas Mahjong studio, with in-home lessons available on request. Contact for pricing.",
        },
      },
      {
        "@type": "Offer",
        itemOffered: OPEN_PLAY_SERVICE,
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Corporate & Private Event Mahjong",
          description:
            "Custom mahjong experiences for birthday parties, corporate team building, girls nights, charity events, and more.",
        },
      },
    ],
  },
};

const courseSchema = [
  {
    "@context": "https://schema.org",
    "@type": "Course",
    name: "MAHJ101 - Beginner Mahjong Lessons",
    description:
      "Complete beginner American Mahjong lessons in Las Vegas. Learn tile sorting, NMJL card reading, and play your first hand. No experience needed.",
    provider: {
      "@type": "Organization",
      "@id": "https://www.lasvegasmahj.com/#business",
      name: "Las Vegas Mahjong",
      url: "https://www.lasvegasmahj.com",
    },
    offers: {
      "@type": "Offer",
      price: "60.00",
      priceCurrency: "USD",
      availability: "https://schema.org/InStock",
      category: "In-Person",
    },
    courseMode: "onsite",
    hasCourseInstance: {
      "@type": "CourseInstance",
      courseMode: "onsite",
      location: { "@type": "Place", name: "Las Vegas, NV" },
    },
    locationCreated: {
      "@type": "Place",
      name: "Las Vegas, NV",
    },
    audience: {
      "@type": "Audience",
      audienceType: "Complete beginners, no experience needed",
    },
  },
  {
    "@context": "https://schema.org",
    "@type": "Course",
    name: "MAHJ102 - Beyond the Basics Mahjong",
    description:
      "Intermediate American Mahjong lessons in Las Vegas. Build on MAHJ101 with more hands, strategy, and table time.",
    provider: {
      "@type": "Organization",
      "@id": "https://www.lasvegasmahj.com/#business",
      name: "Las Vegas Mahjong",
      url: "https://www.lasvegasmahj.com",
    },
    offers: {
      "@type": "Offer",
      price: "60.00",
      priceCurrency: "USD",
      availability: "https://schema.org/InStock",
      category: "In-Person",
    },
    courseMode: "onsite",
    hasCourseInstance: {
      "@type": "CourseInstance",
      courseMode: "onsite",
      location: { "@type": "Place", name: "Las Vegas, NV" },
    },
  },
];

/* Hidden until the next live event:
const cafeLolaEventSchema = {
  "@context": "https://schema.org",
  "@type": "Event",
  name: "Cafe Lola Open Play Mahjong Party",
  description:
    "Join Las Vegas Mahjong for an open play mahjong party at Cafe Lola! All skill levels welcome. Come play, meet fellow mahjong lovers, and enjoy a fun evening in Las Vegas. Hosted by Shauna.",
  startDate: "2026-05-31T18:00:00-07:00",
  endDate: "2026-05-31T20:00:00-07:00",
  eventStatus: "https://schema.org/EventScheduled",
  eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
  location: {
    "@type": "Place",
    name: "Cafe Lola",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Las Vegas",
      addressRegion: "NV",
      addressCountry: "US",
    },
  },
  organizer: {
    "@type": "Organization",
    name: "Las Vegas Mahjong",
    url: "https://www.lasvegasmahj.com",
    email: "hello@lasvegasmahj.com",
  },
  image: [
    "https://www.lasvegasmahj.com/hero-bg.jpg",
    "https://www.lasvegasmahj.com/studio-shauna-neon-sign.jpg",
  ],
  url: "https://www.lasvegasmahj.com",
  offers: {
    "@type": "Offer",
    availability: "https://schema.org/InStock",
    url: "https://ilovecafelola.com",
    validFrom: "2026-05-01",
  },
};
*/

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": "https://www.lasvegasmahj.com/#website",
  name: "Las Vegas Mahjong",
  url: "https://www.lasvegasmahj.com",
  description:
    "American Mahjong lessons, Social Open Play and events at the Las Vegas Mahjong studio inside Lucky Hare in Las Vegas.",
  publisher: {
    "@type": "Organization",
    "@id": "https://www.lasvegasmahj.com/#business",
    name: "Las Vegas Mahjong",
    url: "https://www.lasvegasmahj.com",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${bebasNeue.variable} ${montserrat.variable} ${dmSans.variable}`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusinessSchema).replace(/</g, "\\u003c"),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(courseSchema).replace(/</g, "\\u003c"),
          }}
        />
        {/* Hidden until the next live event:
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(cafeLolaEventSchema).replace(/</g, "\\u003c"),
          }}
        />
        */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(websiteSchema).replace(/</g, "\\u003c"),
          }}
        />
      </head>
      <body>
        <TexturePreload />
        <AnalyticsNoscript />
        <Analytics />
        {children}
      </body>
    </html>
  );
}
