import type { MetadataRoute } from "next";
import { site } from "@/data/site";
import { pages } from "@/content";
import { berichten } from "@/lib/kennisbank";

const priority = { home: 1, page: 0.9, product: 0.7, landing: 0.6, form: 0.8, reviews: 0.6, legal: 0.2 } as const;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();
  const kennisbank = (await berichten()).filter((b) => !b.concept);
  return [
    ...pages.map((p) => ({
      url: p.slug ? `${site.url}/${p.slug}` : site.url,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: priority[p.kind],
    })),
    { url: `${site.url}/kennisbank`, lastModified: now, changeFrequency: "weekly" as const, priority: 0.6 },
    ...kennisbank.map((b) => ({
      url: `${site.url}/kennisbank/${b.slug}`,
      lastModified: new Date(b.datum),
      changeFrequency: "yearly" as const,
      priority: 0.5,
    })),
    { url: `${site.url}/sitemap`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.3 },
  ];
}
