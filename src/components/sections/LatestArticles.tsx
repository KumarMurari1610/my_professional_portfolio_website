import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Article } from "@/types";
import { Container, Section, SectionHeading } from "@/components/ui";
import { ArticleCard } from "@/components/cards";

export interface LatestArticlesProps {
  articles: Article[];
}

/**
 * Home page block with the latest technical articles. Shows a clear empty
 * state while no article content exists.
 */
export function LatestArticles({ articles }: LatestArticlesProps) {
  return (
    <Section aria-labelledby="latest-articles-heading">
      <Container>
        <SectionHeading
          id="latest-articles-heading"
          title="Latest Technical Articles"
          subtitle="Architecture insights and technical write-ups."
        />
        {articles.length === 0 ? (
          <p className="mx-auto max-w-xl rounded-xl border border-dashed border-border bg-bg-surface px-6 py-10 text-center text-sm text-text-muted">
            No articles have been added yet. Technical articles will appear here once they are added.
          </p>
        ) : (
          <>
            {articles.some((article) => article.status !== "published") && (
              <p className="mb-6 text-sm text-text-muted">
                Articles marked Placeholder or Draft are not published yet; their content is still to be
                written.
              </p>
            )}
            <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3" role="list">
              {articles.map((article) => (
                <li key={article.slug}>
                  <ArticleCard article={article} />
                </li>
              ))}
            </ul>
            <p className="mt-10 text-center">
              <Link
                href="/blog"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:text-accent-hover"
              >
                Browse all articles
                <ArrowRight size={14} aria-hidden="true" />
              </Link>
            </p>
          </>
        )}
      </Container>
    </Section>
  );
}
