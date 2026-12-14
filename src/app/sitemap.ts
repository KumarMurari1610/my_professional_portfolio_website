import type { MetadataRoute } from "next";
import { primaryNav } from "@/data/navigation";
import { getProjects, getPublishedArticles } from "@/lib/content";
import { absoluteUrl } from "@/lib/seo";

/**
 * Lists the static routes, every case study and published articles only.
 * Draft and placeholder articles are excluded. `lastModified` is set only for
 * articles that carry a publication date, so the build output stays deterministic.
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [projects, articles] = await Promise.all([getProjects(), getPublishedArticles()]);

  const staticRoutes: MetadataRoute.Sitemap = primaryNav.map((item) => ({
    url: absoluteUrl(item.href),
  }));

  const projectRoutes: MetadataRoute.Sitemap = projects.map((project) => ({
    url: absoluteUrl(`/portfolio/${project.slug}`),
  }));

  const articleRoutes: MetadataRoute.Sitemap = articles.map((article) => ({
    url: absoluteUrl(`/blog/${article.slug}`),
    ...(article.date ? { lastModified: article.date } : {}),
  }));

  return [...staticRoutes, ...projectRoutes, ...articleRoutes];
}
