import type { Metadata } from "next";
import "./fonts.css";
import "./globals.css";
import SiteChrome from "@/components/layout/SiteChrome";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { getSiteContent } from "@/lib/site-content";
import { SITE_NAME, SITE_URL } from "@/lib/seo";

export const revalidate = 60;

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: SITE_NAME,
  url: SITE_URL,
  logo: `${SITE_URL}/apple-touch-icon.png`,
  sameAs: ["https://www.instagram.com/founderstreet.in/"],
  parentOrganization: { "@type": "Organization", name: "Northville Consulting Group" },
};

export async function generateMetadata(): Promise<Metadata> {
  const site = await getSiteContent();
  const customFavicon = site.favicon?.trim() || "";

  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: "FounderStreet: One Stop for Startup Founders",
      template: "%s | FounderStreet",
    },
    description:
      "Compliance, accounting, marketing, strategy and fundraising support for Indian startups, from Day Zero to Series A.",
    keywords: [
      "startup consulting India",
      "company incorporation India",
      "startup accounting",
      "pitch deck India",
      "virtual CFO startup",
      "investor matching India",
    ],
    openGraph: {
      type: "website",
      locale: "en_IN",
      url: SITE_URL,
      siteName: "FounderStreet",
      title: "FounderStreet: One Stop for Startup Founders",
      description:
        "Elite expertise in Compliance, Accounting, Marketing, Strategy, and Investor funding for Indian founders.",
      images: [{ url: "/og-image.png", width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title: "FounderStreet",
      description: "One stop for startup founders. Compliance, Accounting, Marketing, Strategy, and Investor funding.",
    },
    robots: { index: true, follow: true },
    icons: { icon: customFavicon || "/favicon.ico", apple: "/apple-touch-icon.png" },
  };
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body style={{ fontFamily: "'Inter', system-ui, sans-serif", background: "#FAFAFA", color: "#3d4246" }}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }} />
        <SiteChrome>{children}</SiteChrome>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
