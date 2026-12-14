import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { SkillCategory } from "@/types";
import { Container, Section, SectionHeading } from "@/components/ui";
import { SkillCategoryCard } from "@/components/cards";

export interface ExpertiseHighlightsProps {
  categories: SkillCategory[];
  yearsOfExperience: number | string;
}

/** Home page block summarising the eight core expertise categories. */
export function ExpertiseHighlights({ categories, yearsOfExperience }: ExpertiseHighlightsProps) {
  return (
    <Section alternate aria-labelledby="expertise-heading">
      <Container>
        <SectionHeading
          id="expertise-heading"
          title="Core Technical Expertise"
          subtitle={`${yearsOfExperience} years of IT experience across architecture, integration, cloud, data and AI.`}
        />
        <ul className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4" role="list">
          {categories.map((category) => (
            <li key={category.id}>
              <SkillCategoryCard category={category} compact />
            </li>
          ))}
        </ul>
        <p className="mt-10 text-center">
          <Link
            href="/expertise"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:text-accent-hover"
          >
            See the full expertise breakdown
            <ArrowRight size={14} aria-hidden="true" />
          </Link>
        </p>
      </Container>
    </Section>
  );
}
