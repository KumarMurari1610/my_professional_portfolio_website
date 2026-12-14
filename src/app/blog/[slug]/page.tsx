import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getArticleBySlug, getArticles } from "@/lib/content";
import { articleJsonLd, breadcrumbJsonLd, buildMetadata, buildNotFoundMetadata } from "@/lib/seo";
import { ArticleDetail } from "@/components/sections";
import { JsonLd } from "@/components/ui";

export async function generateStaticParams() {
  const articles = await getArticles();
  return articles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata(props: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const article = await getArticleBySlug(slug);
  if (!article) return buildNotFoundMetadata("Article not found");

  const published = article.status === "published";

  return buildMetadata({
    title: article.seo?.title || article.title,
    description: article.seo?.description || article.summary,
    path: `/blog/${article.slug}`,
    keywords: article.seo?.keywords,
    type: "article",
    // Placeholder and draft articles must not be indexed as published content.
    noindex: !published,
    publishedTime: published && article.date ? article.date : undefined,
    authors: published ? [article.author] : undefined,
  });
}

export default async function ArticlePage(props: PageProps<"/blog/[slug]">) {
  const { slug } = await props.params;
  const article = await getArticleBySlug(slug);
  if (!article) notFound();

  // Structured data is emitted for published articles only.
  const structuredData = articleJsonLd(article);

  return (
    <>
      {structuredData && (
        <>
          <JsonLd data={structuredData} />
          <JsonLd
            data={breadcrumbJsonLd([
              { name: "Home", path: "/" },
              { name: "Blog", path: "/blog" },
              { name: article.title, path: `/blog/${article.slug}` },
            ])}
          />
        </>
      )}
      <ArticleDetail article={article} />
    </>
  );
}
