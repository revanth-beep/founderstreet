import type { MetadataRoute } from "next";
import { getAllPosts } from "@/lib/cms";
import { SITE_URL } from "@/lib/seo";

export const revalidate = 3600;

const PAGES = [
  "", "/about", "/team", "/contact", "/resources", "/case-studies", "/startup-health-check",
  "/services/incorporation", "/services/bookkeeping", "/services/accounting", "/services/web-development",
  "/services/marketing", "/services/pitch-deck", "/services/ai-pitch-deck", "/services/funding",
  "/services/validation", "/services/coworking", "/services/hire-talent", "/privacy", "/terms",
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await getAllPosts("published");
  return [
    ...PAGES.map((path) => ({ url: `${SITE_URL}${path}` })),
    ...posts.map((p) => ({ url: `${SITE_URL}/resources/${p.slug}`, lastModified: p.publishedAt })),
  ];
}
