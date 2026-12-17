import type { MetadataRoute } from "next";
import { en } from "@/content";
import { getPublicSiteData } from "@/lib/site-data";

const staticRoutes = ["/", "/about", "/clients", "/gallery", "/contact", "/blog", "/privacy-policy"];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = en.site.url;
  const now = new Date();

  let posts: { slug: string; updatedAt?: Date | string }[] = [];
  try {
    const data = await getPublicSiteData();
    posts = (data.blogPosts || []).map((p: any) => ({ slug: p.slug, updatedAt: p.updatedAt || p.createdAt }));
  } catch {
    // fall back to static routes only
  }

  const staticEntries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: `${base}${route}`,
    lastModified: now,
    changeFrequency: route === "/" ? "weekly" : route === "/blog" ? "weekly" : "monthly",
    priority: route === "/" ? 1 : route === "/blog" ? 0.8 : 0.7,
  }));

  const postEntries: MetadataRoute.Sitemap = posts
    .filter((p) => p?.slug)
    .map((p) => ({
      url: `${base}/blog/${p.slug}`,
      lastModified: p.updatedAt ? new Date(p.updatedAt) : now,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    }));

  return [...staticEntries, ...postEntries];
}
