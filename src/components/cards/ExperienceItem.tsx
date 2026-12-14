import { Briefcase, Clock, MapPin } from "lucide-react";
import type { Experience } from "@/types";
import { Badge } from "@/components/ui";

export interface ExperienceItemProps {
  experience: Experience;
}

/** One entry of the professional experience timeline. */
export function ExperienceItem({ experience }: ExperienceItemProps) {
  const {
    organization,
    designation,
    duration,
    location,
    projectOrDomain,
    responsibilities,
    contributions,
    technologies,
    isPlaceholder,
  } = experience;

  return (
    <li className="relative pl-8 sm:pl-10">
      {/* Timeline marker */}
      <span
        className="absolute left-0 top-1.5 flex h-6 w-6 items-center justify-center rounded-full border border-accent bg-bg text-accent"
        aria-hidden="true"
      >
        <Briefcase size={12} />
      </span>

      <article className="rounded-xl border border-border bg-bg-surface p-6">
        <header>
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="text-xl font-semibold text-text">{designation}</h3>
            {isPlaceholder && <Badge variant="warning">Placeholder entry</Badge>}
          </div>
          <p className="mt-1 text-base text-accent">{organization}</p>
          <p className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-text-muted">
            <span className="inline-flex items-center gap-1.5">
              <Clock size={14} aria-hidden="true" />
              {duration}
            </span>
            {location && (
              <span className="inline-flex items-center gap-1.5">
                <MapPin size={14} aria-hidden="true" />
                {location}
              </span>
            )}
          </p>
          <p className="mt-3 text-sm font-medium text-text">
            <span className="text-text-muted">Project / domain: </span>
            {projectOrDomain}
          </p>
        </header>

        {responsibilities.length > 0 && (
          <div className="mt-5">
            <h4 className="text-xs font-semibold uppercase tracking-widest text-text-muted">
              Responsibilities
            </h4>
            <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-text">
              {responsibilities.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        )}

        {contributions.length > 0 && (
          <div className="mt-5">
            <h4 className="text-xs font-semibold uppercase tracking-widest text-text-muted">
              Major contributions
            </h4>
            <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-text">
              {contributions.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        )}

        {technologies.length > 0 && (
          <div className="mt-5">
            <h4 className="text-xs font-semibold uppercase tracking-widest text-text-muted">
              Technologies
            </h4>
            <ul className="mt-2 flex flex-wrap gap-2" role="list" aria-label="Technologies used">
              {technologies.map((tech) => (
                <li key={tech}>
                  <Badge variant="accent">{tech}</Badge>
                </li>
              ))}
            </ul>
          </div>
        )}
      </article>
    </li>
  );
}
