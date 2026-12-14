import type { Metadata } from "next";
import { getArticles } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";
import { ArticleCard } from "@/components/cards";
import { PageHeader } from "@/components/sections";
import { Container, Section } from "@/components/ui";

export const metadata: Metadata = buildMetadata({
  title: "Technical Blog",
  description:
    "Technical articles on enterprise architecture, microservices, BPM, cloud, data and AI. Articles marked Placeholder or Draft are not published yet.",
  path: "/blog",
});

export default async function BlogPage() {
  const articles = await getArticles();
  const hasUnpublished = articles.some((article) => article.status !== "published");

  return (
    <>
      <PageHeader
        title="Technical Blog"
        description="Architecture insights and technical write-ups on enterprise architecture, integration, BPM, cloud and AI."
      >
        {hasUnpublished && (
          <p
            role="note"
            className="mt-6 max-w-3xl rounded-lg border border-border bg-bg-surface px-4 py-3 text-sm text-text-muted"
          >
            Articles labelled <strong className="text-text">Placeholder</strong> or{" "}
            <strong className="text-text">Draft</strong> are not published yet. They list the planned
            topics only, and their content is still to be written.
          </p>
        )}
      </PageHeader>
      <Section aria-labelledby="articles-heading" className="pt-0 md:pt-0 lg:pt-0">
        <Container>
          <h2 id="articles-heading" className="sr-only">
            Articles
          </h2>
          {articles.length === 0 ? (
            <p className="mx-auto max-w-xl rounded-xl border border-dashed border-border bg-bg-surface px-6 py-10 text-center text-sm text-text-muted">
              No articles have been added yet. Technical articles will appear here once they are added.
            </p>
          ) : (
            <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3" role="list">
              {articles.map((article) => (
                <li key={article.slug}>
                  <ArticleCard article={article} />
                </li>
              ))}
            </ul>
          )}
        </Container>
      </Section>
    </>
  );
}
