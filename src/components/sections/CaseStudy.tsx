import Link from "next/link";
import { MDXRemote } from "next-mdx-remote/rsc";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { ReactNode } from "react";
import type { Project } from "@/types";
import { Badge, Container, Prose, Section, buttonStyles } from "@/components/ui";
import { ArchitectureDiagramPlaceholder } from "./ArchitectureDiagramPlaceholder";

export interface CaseStudyProps {
  project: Project;
  previous?: Project;
  next?: Project;
}

function CaseStudySection({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section aria-labelledby={id} className="border-t border-border pt-8">
      <h2 id={id} className="text-2xl font-semibold tracking-tight text-text">
        {title}
      </h2>
      <div className="mt-4 text-base leading-relaxed text-text-muted">{children}</div>
    </section>
  );
}

function BulletList({ items }: { items: string[] }) {
  return (
    <ul role="list" className="list-disc space-y-2 pl-6">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

/**
 * Case-study layout with the eight sections from prompt 5E. Structured fields
 * come from `src/data/projects.ts`; the optional MDX body adds extra narrative.
 */
export function CaseStudy({ project, previous, next }: CaseStudyProps) {
  const {
    title,
    summary,
    domain,
    technologies,
    businessContext,
    problemStatement,
    architectureChallenges,
    solutionApproach,
    keyResponsibilities,
    businessOutcomes,
    content,
  } = project;

  return (
    <>
      <Section className="pb-8 md:pb-10 lg:pb-12">
        <Container>
          <Link
            href="/portfolio"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:text-accent-hover"
          >
            <ArrowLeft size={14} aria-hidden="true" />
            Back to portfolio
          </Link>
          <p className="mt-6 text-xs font-semibold uppercase tracking-widest text-accent">{domain}</p>
          <h1 className="mt-2 break-words text-4xl font-bold tracking-tight text-text sm:text-5xl">{title}</h1>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-text-muted">{summary}</p>
          <p
            role="note"
            className="mt-6 max-w-3xl rounded-lg border border-border bg-bg-surface px-4 py-3 text-sm text-text-muted"
          >
            Anonymized case study. Client names, confidential details and proprietary implementation
            specifics are intentionally omitted, and no measured results are claimed.
          </p>
        </Container>
      </Section>

      <Section className="pt-0 md:pt-0 lg:pt-0">
        <Container className="max-w-4xl space-y-10">
          {businessContext && (
            <CaseStudySection id="business-context" title="Business context">
              <p>{businessContext}</p>
            </CaseStudySection>
          )}
          {problemStatement && (
            <CaseStudySection id="problem-statement" title="Problem statement">
              <p>{problemStatement}</p>
            </CaseStudySection>
          )}
          {architectureChallenges && architectureChallenges.length > 0 && (
            <CaseStudySection id="architecture-challenges" title="Architecture challenges">
              <BulletList items={architectureChallenges} />
            </CaseStudySection>
          )}
          {solutionApproach && solutionApproach.length > 0 && (
            <CaseStudySection id="solution-approach" title="Solution approach">
              <BulletList items={solutionApproach} />
            </CaseStudySection>
          )}
          <CaseStudySection id="technology-stack" title="Technology stack">
            <ul role="list" aria-label="Technologies" className="flex flex-wrap gap-2">
              {technologies.map((tech) => (
                <li key={tech}>
                  <Badge variant="default">{tech}</Badge>
                </li>
              ))}
            </ul>
          </CaseStudySection>
          <CaseStudySection id="architecture-diagram" title="Architecture diagram">
            <ArchitectureDiagramPlaceholder title={title} />
          </CaseStudySection>
          {keyResponsibilities && keyResponsibilities.length > 0 && (
            <CaseStudySection id="key-responsibilities" title="Key responsibilities">
              <BulletList items={keyResponsibilities} />
            </CaseStudySection>
          )}
          {businessOutcomes && businessOutcomes.length > 0 && (
            <CaseStudySection id="business-outcomes" title="Business benefits and outcomes">
              <BulletList items={businessOutcomes} />
            </CaseStudySection>
          )}
          {content && content.trim() && (
            <CaseStudySection id="additional-notes" title="Additional architecture notes">
              <Prose className="text-text-muted [&_p:first-child]:mt-0">
                <MDXRemote source={content} />
              </Prose>
            </CaseStudySection>
          )}
        </Container>
      </Section>

      <nav aria-label="Case study navigation" className="border-t border-border bg-bg-surface py-8">
        <Container className="flex flex-wrap items-center justify-between gap-4">
          {previous ? (
            <Link
              href={`/portfolio/${previous.slug}`}
              className={buttonStyles({ variant: "secondary", size: "md" })}
            >
              <ArrowLeft size={16} aria-hidden="true" />
              <span>
                <span className="sr-only">Previous case study: </span>
                {previous.title}
              </span>
            </Link>
          ) : (
            <span />
          )}
          {next ? (
            <Link
              href={`/portfolio/${next.slug}`}
              className={buttonStyles({ variant: "secondary", size: "md" })}
            >
              <span>
                <span className="sr-only">Next case study: </span>
                {next.title}
              </span>
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          ) : (
            <span />
          )}
        </Container>
      </nav>
    </>
  );
}
