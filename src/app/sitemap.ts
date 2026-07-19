import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site-config";
import { practiceAreas } from "@/lib/data/practice-areas";
import { posts } from "@/lib/data/posts";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/sobre",
    "/contato",
    "/areas-de-atuacao",
    "/blog",
    "/politica-de-privacidade",
  ].map((path) => ({
    url: `${siteConfig.url}${path}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: path === "" ? 1 : 0.7,
  }));

  const areaRoutes = practiceAreas.map((area) => ({
    url: `${siteConfig.url}/areas-de-atuacao/${area.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  const postRoutes = posts.map((post) => ({
    url: `${siteConfig.url}/blog/${post.slug}`,
    lastModified: new Date(post.date),
    changeFrequency: "yearly" as const,
    priority: 0.5,
  }));

  return [...staticRoutes, ...areaRoutes, ...postRoutes];
}
