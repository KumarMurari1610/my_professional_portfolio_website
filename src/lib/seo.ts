import type { Metadata } from "next";
import { profile } from "@/data/profile";
import { getSafeExternalUrl } from "@/lib/contact";
import type { Article } from "@/types";

/* =========================================================================
   SITE URL
   ========================================================================= */

/**
 * Resolves the public site origin (no trailing slash).
 *
 * Order of precedence:
 *   1. `NEXT_PUBLIC_SITE_URL` (set in the hosting environment, see `.env.example`)
 *   2. `profile.siteUrl` (a placeholder until the real domain is configured)
 *
 * Invalid values are ignored so a typo cannot break the build.
 */
export function getSiteUrl(): string {
  const candidates = [process.env.NEXT_PUBLIC_SITE_URL, profile.siteUrl];
  for (const candidate of candidates) {
    const value = candidate?.trim();
    if (!value) continue;
    try {
      const url = new URL(value);
      if (url.protocol === "http:" || url.protocol === "https:") {
        return url.origin;
      }
    } catch {
      // Ignore invalid values and try the next candidate.
    }
  }
  return "http://localhost:3000";
}

/** Builds an absolute URL for a site path such as `/blog`. */
export function absoluteUrl(path = "/"): string {
  return new URL(path, `${getSiteUrl()}/`).toString();
}

/* =========================================================================
   PAGE METADATA
   ========================================================================= */

/**
 * Default share image served by `src/app/opengraph-image.tsx`. Pages that define their own
 * `openGraph` / `twitter` replace the inherited file-based image, so it is set explicitly here.
 */
const DEFAULT_SHARE_IMAGE = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: `${profile.name} – ${profile.designation}`,
};

export interface BuildMetadataOptions {
  /** Page title. Joined with the site name through the layout title template. */
  title: string;
  description: string;
  /** Site-relative path such as `/about`. Used for the canonical URL and `og:url`. */
  path: string;
  /** When true the title is used as is (no `| Name` template), e.g. the home page. */
  absoluteTitle?: boolean;
  /** Set for placeholder or draft content that must not be indexed. */
  noindex?: boolean;
  keywords?: string[];
  /** Open Graph type. Defaults to `website`. */
  type?: "website" | "article";
  /** ISO date string, only used for `article`. */
  publishedTime?: string;
  authors?: string[];
}

/**
 * Builds the metadata for one page: title, description, canonical URL,
 * Open Graph, Twitter card and robots. Relative URLs resolve against the
 * `metadataBase` set in the root layout.
 */
export function buildMetadata({
  title,
  description,
  path,
  absoluteTitle = false,
  noindex = false,
  keywords,
  type = "website",
  publishedTime,
  authors,
}: BuildMetadataOptions): Metadata {
  // Open Graph and Twitter titles do not inherit the layout title template.
  const fullTitle = absoluteTitle ? title : `${title} | ${profile.name}`;

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    keywords,
    alternates: { canonical: path },
    robots: noindex ? { index: false, follow: true } : undefined,
    openGraph: {
      type,
      url: path,
      siteName: profile.name,
      title: fullTitle,
      description,
      images: [DEFAULT_SHARE_IMAGE],
      ...(type === "article" && publishedTime ? { publishedTime } : {}),
      ...(type === "article" && authors?.length ? { authors } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [{ url: DEFAULT_SHARE_IMAGE.url, alt: DEFAULT_SHARE_IMAGE.alt }],
    },
  };
}

/** Metadata for an unknown dynamic slug. The 404 UI is noindex anyway. */
export function buildNotFoundMetadata(title: string): Metadata {
  return { title, robots: { index: false, follow: false } };
}

/* =========================================================================
   JSON-LD
   ========================================================================= */

export type JsonLdObject = Record<string, unknown>;

/**
 * Serialises JSON-LD for inline use in a `<script type="application/ld+json">`.
 * `<`, `>`, `&` and the U+2028/U+2029 line separators are escaped as unicode
 * sequences, so content can never close the script tag or break out of it.
 * The result is still valid JSON.
 */
export function serializeJsonLd(data: JsonLdObject): string {
  return JSON.stringify(data)
    .replace(/</g, "\\u003c")
    .replace(/>/g, "\\u003e")
    .replace(/&/g, "\\u0026")
    .replace(/\u2028/g, "\\u2028")
    .replace(/\u2029/g, "\\u2029");
}

/** Person JSON-LD for the home page. Uses profile data only. */
export function personJsonLd(): JsonLdObject {
  const sameAs = [profile.linkedinUrl, profile.githubUrl]
    .map((url) => getSafeExternalUrl(url))
    .filter((url): url is string => Boolean(url));

  const photoPath = profile.photoPath?.trim();
  const jobTitle = profile.designation.split("|")[0]?.trim();

  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    url: absoluteUrl("/"),
    ...(jobTitle ? { jobTitle } : {}),
    description: profile.intro,
    ...(photoPath ? { image: absoluteUrl(photoPath) } : {}),
    ...(sameAs.length > 0 ? { sameAs } : {}),
  };
}

/**
 * Article JSON-LD. Returns `null` for anything that is not a published article,
 * so draft and placeholder content never gets structured data.
 */
export function articleJsonLd(article: Article): JsonLdObject | null {
  if (article.status !== "published") return null;

  const url = absoluteUrl(`/blog/${article.slug}`);
  const description = article.seo?.description || article.summary;

  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.seo?.title || article.title,
    ...(description ? { description } : {}),
    author: { "@type": "Person", name: article.author || profile.name },
    ...(article.date ? { datePublished: article.date } : {}),
    ...(article.tags && article.tags.length > 0 ? { keywords: article.tags.join(", ") } : {}),
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    url,
  };
}

export interface BreadcrumbItem {
  name: string;
  /** Site-relative path such as `/portfolio`. */
  path: string;
}

/** BreadcrumbList JSON-LD. The last item is the current page. */
export function breadcrumbJsonLd(items: BreadcrumbItem[]): JsonLdObject {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}
