import {
  Brain,
  Building,
  Cloud,
  Layers,
  Network,
  Users,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import type { Profile } from "@/types";
import { Container, Section, SectionHeading } from "@/components/ui";

interface FocusArea {
  title: string;
  description: string;
  icon: LucideIcon;
}

/**
 * Focus areas from the prompt (section 5B). These describe areas of practice
 * only, with no employers, clients or achievements.
 */
const focusAreas: FocusArea[] = [
  {
    title: "Solution & Enterprise Application Architecture",
    description:
      "Designing target-state solution and application architectures for large enterprise systems.",
    icon: Layers,
  },
  {
    title: "Banking and Insurance Domain",
    description: "Domain experience across banking and insurance platforms.",
    icon: Building,
  },
  {
    title: "BPM and Application Modernization",
    description:
      "Business Process Management and the modernization of existing enterprise applications.",
    icon: Workflow,
  },
  {
    title: "Integration & Cloud-Native Design",
    description: "Integration architecture and cloud-native application design.",
    icon: Cloud,
  },
  {
    title: "Technology Leadership",
    description: "Technology leadership and cross-functional collaboration.",
    icon: Users,
  },
  {
    title: "Generative AI and Agentic AI",
    description: "Active interest in Generative AI and Agentic AI for enterprise use.",
    icon: Brain,
  },
];

export interface AboutOverviewProps {
  profile: Profile;
}

/** About page body: configurable introduction plus the focus areas. */
export function AboutOverview({ profile }: AboutOverviewProps) {
  const { aboutParagraphs, yearsOfExperience } = profile;

  return (
    <>
      <Section aria-labelledby="about-intro-heading">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_16rem]">
            <div>
              <h2 id="about-intro-heading" className="sr-only">
                Professional introduction
              </h2>
              <div className="space-y-5 text-base leading-relaxed text-text sm:text-lg">
                {aboutParagraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>
            <p className="h-fit rounded-xl border border-border bg-bg-surface px-5 py-6 text-center">
              <span className="block text-4xl font-bold text-accent">{yearsOfExperience}</span>
              <span className="text-sm text-text-muted">years of IT experience</span>
            </p>
          </div>
        </Container>
      </Section>

      <Section alternate aria-labelledby="focus-areas-heading">
        <Container>
          <SectionHeading
            id="focus-areas-heading"
            title="Areas of Focus"
            subtitle="Where my architecture practice is concentrated."
          />
          <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3" role="list">
            {focusAreas.map(({ title, description, icon: Icon }) => (
              <li
                key={title}
                className="rounded-xl border border-border bg-bg p-6 transition-colors duration-150 hover:border-accent"
              >
                <span
                  className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10 text-accent"
                  aria-hidden="true"
                >
                  <Icon size={20} />
                </span>
                <h3 className="mt-4 text-lg font-semibold text-text">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-text-muted">{description}</p>
              </li>
            ))}
          </ul>
          <p className="mt-10 flex items-center justify-center gap-2 text-center text-sm text-text-muted">
            <Network size={14} aria-hidden="true" />
            Employment history, clients and achievements are added only where verified. See the
            Experience page for editable entries.
          </p>
        </Container>
      </Section>
    </>
  );
}
