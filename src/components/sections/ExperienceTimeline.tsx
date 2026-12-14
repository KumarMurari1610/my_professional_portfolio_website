import type { Experience } from "@/types";
import { Container, Section, SectionHeading } from "@/components/ui";
import { ExperienceItem } from "@/components/cards";

export interface ExperienceTimelineProps {
  experiences: Experience[];
}

/** Vertical professional experience timeline. */
export function ExperienceTimeline({ experiences }: ExperienceTimelineProps) {
  return (
    <Section aria-labelledby="timeline-heading">
      <Container>
        <SectionHeading
          id="timeline-heading"
          title="Career Timeline"
          subtitle="Most recent role first."
        />
        {experiences.length === 0 ? (
          <p className="mx-auto max-w-xl rounded-xl border border-dashed border-border bg-bg-surface px-6 py-10 text-center text-sm text-text-muted">
            No experience entries have been added yet.
          </p>
        ) : (
          <ol className="relative mx-auto flex max-w-4xl flex-col gap-8 before:absolute before:bottom-0 before:left-3 before:top-2 before:w-px before:bg-border before:content-['']">
            {experiences.map((experience) => (
              <ExperienceItem key={experience.id} experience={experience} />
            ))}
          </ol>
        )}
      </Container>
    </Section>
  );
}
