import {
  Brain,
  Cloud,
  Database,
  Layers,
  LayoutPanelTop,
  Network,
  Server,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import type { SkillCategory } from "@/types";
import { Badge } from "@/components/ui";

/**
 * Maps the icon identifiers used in `src/data/skills.ts` to Lucide components.
 * Unknown identifiers fall back to `Layers`.
 */
const iconMap: Record<string, LucideIcon> = {
  Layers,
  Workflow,
  Cloud,
  Server,
  Layout: LayoutPanelTop,
  Network,
  Database,
  Brain,
};

export interface SkillCategoryCardProps {
  category: SkillCategory;
  /** Compact mode hides the description and is used for home page highlights. */
  compact?: boolean;
}

/** Card presenting one technical expertise category and its skills. */
export function SkillCategoryCard({ category, compact = false }: SkillCategoryCardProps) {
  const Icon = (category.icon && iconMap[category.icon]) || Layers;

  return (
    <article className="flex h-full flex-col rounded-xl border border-border bg-bg-surface p-6 transition-colors duration-150 hover:border-accent">
      <div className="flex items-center gap-3">
        <span
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent/10 text-accent"
          aria-hidden="true"
        >
          <Icon size={20} />
        </span>
        <h3 className="text-lg font-semibold text-text">{category.title}</h3>
      </div>

      {!compact && category.description && (
        <p className="mt-4 text-sm leading-relaxed text-text-muted">{category.description}</p>
      )}

      <ul className="mt-5 flex flex-wrap gap-2" role="list" aria-label={`${category.title} skills`}>
        {category.items.map((item) => (
          <li key={item}>
            <Badge variant="default">{item}</Badge>
          </li>
        ))}
      </ul>
    </article>
  );
}
