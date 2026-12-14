import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Project } from "@/types";
import { Container, Section, SectionHeading } from "@/components/ui";
import { ProjectCard } from "@/components/cards";

export interface FeaturedProjectsProps {
  projects: Project[];
}

/** Home page block listing featured anonymized architecture case studies. */
export function FeaturedProjects({ projects }: FeaturedProjectsProps) {
  if (projects.length === 0) return null;

  return (
    <Section aria-labelledby="featured-projects-heading">
      <Container>
        <SectionHeading
          id="featured-projects-heading"
          title="Featured Architecture Projects"
          subtitle="Anonymized case studies covering business context, architecture challenges and solution approach."
        />
        <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3" role="list">
          {projects.map((project) => (
            <li key={project.slug}>
              <ProjectCard project={project} />
            </li>
          ))}
        </ul>
        <p className="mt-10 text-center">
          <Link
            href="/portfolio"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:text-accent-hover"
          >
            View the full architecture portfolio
            <ArrowRight size={14} aria-hidden="true" />
          </Link>
        </p>
      </Container>
    </Section>
  );
}
