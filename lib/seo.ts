import type { Metadata } from "next";

export const SITE_URL = "https://www.founderstreet.in";
export const SITE_NAME = "FounderStreet";

/** Trim to what Google usually shows, without cutting a word in half. */
function clip(text: string, max = 155): string {
  const t = text.replace(/\s+/g, " ").trim();
  if (t.length <= max) return t;
  const cut = t.slice(0, max - 1);
  return cut.slice(0, cut.lastIndexOf(" ")).replace(/[,;:.]$/, "") + "…";
}

/** Per-page title, description, canonical URL and social tags. */
export function pageMeta(path: string, title: string, description: string, image = "/og-image.png"): Metadata {
  // The layout template adds "| FounderStreet", so drop any copy already in the title.
  const base = title.replace(/(\s*\|\s*FounderStreet)+\s*$/i, "");
  const full = /founderstreet/i.test(base) ? base : `${base} | ${SITE_NAME}`;
  const desc = clip(description);
  return {
    title: { absolute: full },
    description: desc,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "en_IN",
      siteName: SITE_NAME,
      url: path,
      title: full,
      description: desc,
      images: [image],
    },
    twitter: { card: "summary_large_image", title: full, description: desc, images: [image] },
  };
}
