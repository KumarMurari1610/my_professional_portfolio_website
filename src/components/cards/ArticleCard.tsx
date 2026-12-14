import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Article } from "@/types";
import { Badge } from "@/components/ui";
import { formatDate } from "@/lib/utils";

export interface ArticleCardProps {
  article: Article;
}

/**
 * Card linking to an article at `/blog/[slug]`.
 * Draft and placeholder articles are labelled and never show a publication date.
 */
export function ArticleCard({ article }: ArticleCardProps) {
  const isPublished = article.status === "published";

  return (
    <article className="group relative flex h-full flex-col rounded-xl border border-border bg-bg-surface p-6 transition-colors duration-150 focus-within:border-accent hover:border-accent">
      <div className="flex flex-wrap items-center gap-2">
        <Badge variant="accent">{article.category}</Badge>
        {!isPublished && (
          <Badge variant="warning">{article.status === "draft" ? "Draft" : "Placeholder"}</Badge>
        )}
      </div>
      <h3 className="mt-3 text-lg font-semibold leading-snug text-text">
        <Link
          href={`/blog/${article.slug}`}
          className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-offset-4"
        >
          {article.title}
        </Link>
      </h3>
      <p className="mt-3 flex-1 text-sm leading-relaxed text-text-muted">{article.summary}</p>
      <p className="mt-5 flex items-center justify-between gap-3 text-xs text-text-muted">
        <span>
          {isPublished && article.date ? `${formatDate(article.date)} · ` : ""}
          {article.readingTime}
        </span>
        <span className="inline-flex items-center gap-1 font-medium text-accent">
          Read
          <ArrowRight
            size={12}
            aria-hidden="true"
            className="transition-transform duration-150 group-hover:translate-x-0.5"
          />
        </span>
      </p>
    </article>
  );
}
