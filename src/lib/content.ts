import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import type {
  Article,
  Certification,
  Experience,
  Project,
  Service,
} from "@/types";
import { profile } from "@/data/profile";
import { projects as fallbackProjects } from "@/data/projects";
import { services as staticServices } from "@/data/services";
import { calculateReadingTime } from "./utils";

const CONTENT_DIR = path.join(process.cwd(), "src", "content");

/**
 * Helper to safely read all files in a content sub-directory.
 * Returns empty array if directory does not exist or has no markdown files.
 */
function getContentFiles(subDir: string): string[] {
  const dirPath = path.join(CONTENT_DIR, subDir);
  if (!fs.existsSync(dirPath)) {
    return [];
  }
  return fs
    .readdirSync(dirPath)
    .filter((file) => file.endsWith(".md") || file.endsWith(".mdx"));
}

/* =========================================================================
   EXPERIENCE ACCESS
   ========================================================================= */

/**
 * Retrieves all professional experience entries parsed from markdown files in
 * src/content/experience/. Sorted by `order` ascending.
 */
export async function getExperiences(): Promise<Experience[]> {
  const files = getContentFiles("experience");
  const experiences: Experience[] = [];

  for (const file of files) {
    const filePath = path.join(CONTENT_DIR, "experience", file);
    const fileContent = fs.readFileSync(filePath, "utf-8");
    const { data } = matter(fileContent);

    experiences.push({
      id: data.id || file.replace(/\.mdx?$/, ""),
      organization: data.organization || "",
      designation: data.designation || "",
      duration: data.duration || "",
      location: data.location || undefined,
      projectOrDomain: data.projectOrDomain || "",
      responsibilities: Array.isArray(data.responsibilities)
        ? data.responsibilities
        : [],
      contributions: Array.isArray(data.contributions)
        ? data.contributions
        : [],
      technologies: Array.isArray(data.technologies) ? data.technologies : [],
      isPlaceholder: Boolean(data.isPlaceholder),
      order: typeof data.order === "number" ? data.order : 99,
    });
  }

  return experiences.sort((a, b) => (a.order ?? 99) - (b.order ?? 99));
}

/* =========================================================================
   CERTIFICATION ACCESS
   ========================================================================= */

/**
 * Retrieves all certification entries parsed from markdown files in
 * src/content/certifications/. Sorted by `order` ascending.
 */
export async function getCertifications(): Promise<Certification[]> {
  const files = getContentFiles("certifications");
  const certifications: Certification[] = [];

  for (const file of files) {
    const filePath = path.join(CONTENT_DIR, "certifications", file);
    const fileContent = fs.readFileSync(filePath, "utf-8");
    const { data } = matter(fileContent);

    certifications.push({
      id: data.id || file.replace(/\.mdx?$/, ""),
      name: data.name || "",
      issuer: data.issuer || "",
      year: data.year ? String(data.year) : undefined,
      badgeImage: data.badgeImage || undefined,
      verifyUrl: data.verifyUrl || undefined,
      description: data.description || undefined,
      skills: Array.isArray(data.skills) ? data.skills : undefined,
      order: typeof data.order === "number" ? data.order : 99,
    });
  }

  return certifications.sort((a, b) => (a.order ?? 99) - (b.order ?? 99));
}

/* =========================================================================
   PROJECT (CASE STUDY) ACCESS
   ========================================================================= */

/**
 * Retrieves all architecture case studies. Combines structured config from
 * src/data/projects.ts with any markdown/MDX content in src/content/projects/.
 */
export async function getProjects(): Promise<Project[]> {
  const files = getContentFiles("projects");
  const mdxProjectMap = new Map<string, { data: Record<string, unknown>; content: string }>();

  for (const file of files) {
    const slug = file.replace(/\.mdx?$/, "");
    const filePath = path.join(CONTENT_DIR, "projects", file);
    const fileContent = fs.readFileSync(filePath, "utf-8");
    const { data, content } = matter(fileContent);
    mdxProjectMap.set(slug, { data, content });
  }

  // Merge static project config with parsed MDX files
  const mergedProjects: Project[] = fallbackProjects.map((p) => {
    const mdx = mdxProjectMap.get(p.slug);
    if (!mdx) return p;
    return {
      ...p,
      title: (mdx.data.title as string) || p.title,
      summary: (mdx.data.summary as string) || p.summary,
      domain: (mdx.data.domain as string) || p.domain,
      technologies: Array.isArray(mdx.data.technologies)
        ? (mdx.data.technologies as string[])
        : p.technologies,
      featured: typeof mdx.data.featured === "boolean" ? mdx.data.featured : p.featured,
      diagramPlaceholder: (mdx.data.diagramPlaceholder as string) || p.diagramPlaceholder,
      readingTime: calculateReadingTime(mdx.content),
      content: mdx.content,
    };
  });

  return mergedProjects.sort((a, b) => (a.order ?? 99) - (b.order ?? 99));
}

/**
 * Retrieves only featured architecture projects for home page highlights.
 */
export async function getFeaturedProjects(): Promise<Project[]> {
  const allProjects = await getProjects();
  return allProjects.filter((p) => p.featured);
}

/**
 * Retrieves a single project by its unique slug.
 */
export async function getProjectBySlug(slug: string): Promise<Project | null> {
  const allProjects = await getProjects();
  const matched = allProjects.find((p) => p.slug === slug);
  if (!matched) return null;

  // Check if a dedicated MDX file exists
  const mdxPath = path.join(CONTENT_DIR, "projects", `${slug}.mdx`);
  const mdPath = path.join(CONTENT_DIR, "projects", `${slug}.md`);
  const filePath = fs.existsSync(mdxPath) ? mdxPath : fs.existsSync(mdPath) ? mdPath : null;

  if (filePath) {
    const fileContent = fs.readFileSync(filePath, "utf-8");
    const { data, content } = matter(fileContent);
    return {
      ...matched,
      title: (data.title as string) || matched.title,
      summary: (data.summary as string) || matched.summary,
      domain: (data.domain as string) || matched.domain,
      technologies: Array.isArray(data.technologies)
        ? (data.technologies as string[])
        : matched.technologies,
      readingTime: calculateReadingTime(content),
      content,
    };
  }

  return matched;
}

/* =========================================================================
   ARTICLE (BLOG) ACCESS
   ========================================================================= */

/**
 * Builds an Article from raw file content. Unknown or missing `status` values
 * fall back to "placeholder" so nothing is shown as published by accident.
 */
function parseArticle(slug: string, fileContent: string): Article {
  const { data, content } = matter(fileContent);
  // An unquoted YAML date (date: 2025-01-15) is parsed into a Date; keep it as YYYY-MM-DD.
  const date =
    data.date instanceof Date && !Number.isNaN(data.date.getTime())
      ? data.date.toISOString().slice(0, 10)
      : data.date
        ? String(data.date)
        : "";

  return {
    slug,
    title: data.title || "Untitled Article",
    summary: data.summary || "",
    author: data.author || profile.name,
    date,
    category: data.category || "Architecture",
    readingTime: data.readingTime || calculateReadingTime(content),
    status: data.status === "published" ? "published" : data.status === "draft" ? "draft" : "placeholder",
    tags: Array.isArray(data.tags) ? data.tags : [],
    seo: data.seo ? (data.seo as Article["seo"]) : undefined,
    order: typeof data.order === "number" ? data.order : 99,
    content,
  };
}

const STATUS_RANK: Record<Article["status"], number> = {
  published: 0,
  draft: 1,
  placeholder: 2,
};

/**
 * Retrieves all technical blog articles from src/content/articles/.
 * Sorted by status (published, draft, placeholder). Published articles are
 * newest first; undated articles fall back to `order`, then title.
 */
export async function getArticles(): Promise<Article[]> {
  const files = getContentFiles("articles");
  const articles = files.map((file) =>
    parseArticle(
      file.replace(/\.mdx?$/, ""),
      fs.readFileSync(path.join(CONTENT_DIR, "articles", file), "utf-8"),
    ),
  );

  return articles.sort((a, b) => {
    const rank = STATUS_RANK[a.status] - STATUS_RANK[b.status];
    if (rank !== 0) return rank;
    const aTime = a.date ? new Date(a.date).getTime() : NaN;
    const bTime = b.date ? new Date(b.date).getTime() : NaN;
    if (!Number.isNaN(aTime) && !Number.isNaN(bTime) && aTime !== bTime) return bTime - aTime;
    return (a.order ?? 99) - (b.order ?? 99) || a.title.localeCompare(b.title);
  });
}

/**
 * Retrieves only published articles (excludes draft and placeholder articles).
 */
export async function getPublishedArticles(): Promise<Article[]> {
  const articles = await getArticles();
  return articles.filter((a) => a.status === "published");
}

/**
 * Retrieves the first articles in listing order (published first, then drafts
 * and placeholders), up to a specified count.
 */
export async function getLatestArticles(limit = 3): Promise<Article[]> {
  const articles = await getArticles();
  return articles.slice(0, limit);
}

/**
 * Retrieves a single article by its slug.
 */
export async function getArticleBySlug(slug: string): Promise<Article | null> {
  const mdxPath = path.join(CONTENT_DIR, "articles", `${slug}.mdx`);
  const mdPath = path.join(CONTENT_DIR, "articles", `${slug}.md`);
  const filePath = fs.existsSync(mdxPath) ? mdxPath : fs.existsSync(mdPath) ? mdPath : null;

  if (!filePath) {
    return null;
  }

  return parseArticle(slug, fs.readFileSync(filePath, "utf-8"));
}

/* =========================================================================
   SERVICES ACCESS
   ========================================================================= */

/**
 * Retrieves all consultancy service areas sorted by order.
 */
export async function getServices(): Promise<Service[]> {
  return [...staticServices].sort((a, b) => (a.order ?? 99) - (b.order ?? 99));
}

/**
 * Retrieves a single consultancy service area by ID.
 */
export async function getServiceById(id: string): Promise<Service | null> {
  const service = staticServices.find((s) => s.id === id);
  return service || null;
}
