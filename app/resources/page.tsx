import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { getAllPosts } from "@/lib/cms";
import { getSiteContent } from "@/lib/site-content";
import ResourcesPageClient from "./ResourcesPageClient";

export const revalidate = 60;

export const metadata: Metadata = pageMeta(
  "/resources",
  "Resources for Indian Founders",
  "Playbooks and news for Indian founders on unit economics, fundraising, legal and more."
);

export default async function ResourcesPage() {
  const [posts, site] = await Promise.all([getAllPosts("published"), getSiteContent()]);
  return <ResourcesPageClient posts={posts} copy={site.resourcesPage} />;
}
