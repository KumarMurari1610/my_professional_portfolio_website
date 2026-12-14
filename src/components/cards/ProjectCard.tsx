import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Project } from "@/types";
import { Badge } from "@/components/ui";

export interface ProjectCardProps {
  project: Project;
}

/** Card linking to an architecture case study at `/portfolio/[slug]`. */
export function ProjectCard({ project }: ProjectCardProps) {
  const visibleTech = project.technologies.slice(0, 5);
  const hiddenCount = project.technologies.length - visibleTech.length;

  return (
    <article className="group relative flex h-full flex-col rounded-xl border border-border bg-bg-surface p-6 transition-colors duration-150 focus-within:border-accent hover:border-accent">
      <p className="text-xs font-semibold uppercase tracking-widest text-accent">
        {project.domain}
      </p>
      <h3 className="mt-2 text-xl font-semibold text-text">
        <Link
          href={`/portfolio/${project.slug}`}
          className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-offset-4"
        >
          {project.title}
        </Link>
      </h3>
      <p className="mt-3 flex-1 text-sm leading-relaxed text-text-muted">{project.summary}</p>

      <ul className="mt-5 flex flex-wrap gap-2" role="list" aria-label="Technologies">
        {visibleTech.map((tech) => (
          <li key={tech}>
            <Badge variant="default">{tech}</Badge>
          </li>
        ))}
        {hiddenCount > 0 && (
          <li>
            <Badge variant="outline">+{hiddenCount} more</Badge>
          </li>
        )}
      </ul>

      <p className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-accent">
        View case study
        <ArrowRight
          size={14}
          aria-hidden="true"
          className="transition-transform duration-150 group-hover:translate-x-0.5"
        />
      </p>
    </article>
  );
}
