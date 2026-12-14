import type { SkillCategory } from "@/types";
import { Container, Section } from "@/components/ui";
import { SkillCategoryCard } from "@/components/cards";

export interface ExpertiseGridProps {
  categories: SkillCategory[];
}

/** Full grid of categorized skill cards used on the Expertise page. */
export function ExpertiseGrid({ categories }: ExpertiseGridProps) {
  return (
    <Section aria-labelledby="skill-categories-heading">
      <Container>
        <h2 id="skill-categories-heading" className="sr-only">
          Skill categories
        </h2>
        <ul className="grid gap-6 md:grid-cols-2" role="list">
          {categories.map((category) => (
            <li key={category.id}>
              <SkillCategoryCard category={category} />
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
