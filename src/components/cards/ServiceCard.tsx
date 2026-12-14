import {
  Brain,
  CircleCheck,
  Cloud,
  Layers,
  RefreshCw,
  Server,
  ShieldCheck,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import type { Service } from "@/types";

/**
 * Maps the icon identifiers used in `src/data/services.ts` to Lucide components.
 * `CheckCircle` is not exported by the installed lucide-react, so it maps to `CircleCheck`.
 * Unknown identifiers fall back to `Layers`.
 */
const iconMap: Record<string, LucideIcon> = {
  Layers,
  CheckCircle: CircleCheck,
  RefreshCw,
  Cloud,
  Workflow,
  Server,
  Brain,
  ShieldCheck,
};

export interface ServiceCardProps {
  service: Service;
}

/** Card presenting one consultancy service area. */
export function ServiceCard({ service }: ServiceCardProps) {
  const Icon = (service.icon && iconMap[service.icon]) || Layers;
  const { deliverables, targetAudience } = service;

  return (
    <article className="flex h-full flex-col rounded-xl border border-border bg-bg-surface p-6 transition-colors duration-150 hover:border-accent">
      <div className="flex items-center gap-3">
        <span
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent/10 text-accent"
          aria-hidden="true"
        >
          <Icon size={20} />
        </span>
        <h3 className="text-lg font-semibold text-text">{service.title}</h3>
      </div>

      <p className="mt-4 text-sm leading-relaxed text-text-muted">{service.description}</p>

      {deliverables && deliverables.length > 0 && (
        <div className="mt-5">
          <h4 className="text-xs font-semibold uppercase tracking-widest text-text-muted">
            Typical deliverables
          </h4>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-text">
            {deliverables.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      )}

      {targetAudience && (
        <p className="mt-5 text-sm text-text-muted">
          <span className="font-medium text-text">Relevant for: </span>
          {targetAudience}
        </p>
      )}
    </article>
  );
}
