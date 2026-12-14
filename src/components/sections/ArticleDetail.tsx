import Link from "next/link";
import { MDXRemote } from "next-mdx-remote/rsc";
import { ArrowLeft } from "lucide-react";
import type { Article } from "@/types";
import { Badge, Container, Prose, Section } from "@/components/ui";
import { formatDate } from "@/lib/utils";

export interface ArticleDetailProps {
  article: Article;
}

/**
 * Article detail layout. Draft and placeholder articles show a status badge
 * and a "Planned" / "Draft" label instead of a publication date.
 */
export function ArticleDetail({ article }: ArticleDetailProps) {
  const { title, summary, author, date, category, readingTime, status, content } = article;
  const isPublished = status === "published";
  const dateLabel = isPublished && date ? formatDate(date) : status === "draft" ? "Draft" : "Planned";

  return (
    <>
      <Section className="pb-8 md:pb-10 lg:pb-12">
        <Container className="max-w-3xl">
          <Link
            href="/blog"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:text-accent-hover"
          >
            <ArrowLeft size={14} aria-hidden="true" />
            Back to blog
          </Link>
          <div className="mt-6 flex flex-wrap items-center gap-2">
            <Badge variant="accent">{category}</Badge>
            {!isPublished && (
              <Badge variant="warning">{status === "draft" ? "Draft" : "Placeholder"}</Badge>
            )}
          </div>
          <h1 className="mt-3 break-words text-4xl font-bold tracking-tight text-text sm:text-5xl">{title}</h1>
          <p className="mt-4 text-lg leading-relaxed text-text-muted">{summary}</p>
          <dl className="mt-6 flex flex-wrap gap-x-8 gap-y-2 text-sm text-text-muted">
            <div className="flex gap-2">
              <dt className="font-medium text-text">Author</dt>
              <dd>{author}</dd>
            </div>
            <div className="flex gap-2">
              <dt className="font-medium text-text">{isPublished ? "Published" : "Status"}</dt>
              <dd>{dateLabel}</dd>
            </div>
            <div className="flex gap-2">
              <dt className="font-medium text-text">Reading time</dt>
              <dd>{readingTime}</dd>
            </div>
          </dl>
          {!isPublished && (
            <p
              role="note"
              className="mt-6 rounded-lg border border-border bg-bg-surface px-4 py-3 text-sm text-text-muted"
            >
              {status === "draft"
                ? "This is a draft sample article. It is not presented as a published article, and its content may change."
                : "This is a placeholder. The article has not been written yet and nothing below should be read as final content."}
            </p>
          )}
        </Container>
      </Section>

      <Section className="pt-0 md:pt-0 lg:pt-0">
        <Container className="max-w-3xl">
          {content && content.trim() && (
            <Prose className="[&_h2]:text-2xl [&_h3]:text-xl [&_p:first-child]:mt-0">
              <MDXRemote source={content} />
            </Prose>
          )}
          <p className="mt-12 border-t border-border pt-6">
            <Link
              href="/blog"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:text-accent-hover"
            >
              <ArrowLeft size={14} aria-hidden="true" />
              Back to blog
            </Link>
          </p>
        </Container>
      </Section>
    </>
  );
}
