import type { Metadata } from "next";
import { getProjects } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";
import { ProjectCard } from "@/components/cards";
import { PageHeader } from "@/components/sections";
import { Container, Section } from "@/components/ui";

export const metadata: Metadata = buildMetadata({
  title: "Architecture Portfolio",
  description:
    "Anonymized architecture case studies covering business context, challenges, solution approach and technology stack.",
  path: "/portfolio",
});

export default async function PortfolioPage() {
  const projects = await getProjects();

  return (
    <>
      <PageHeader
        title="Architecture Portfolio"
        description="Anonymized case studies with illustrative diagrams. Client names, confidential details and invented results are intentionally excluded."
      />
      <Section aria-labelledby="case-studies-heading" className="pt-0 md:pt-0 lg:pt-0">
        <Container>
          <h2 id="case-studies-heading" className="sr-only">
            Case studies
          </h2>
          <ul className="grid gap-6 md:grid-cols-2" role="list">
            {projects.map((project) => (
              <li key={project.slug}>
                <ProjectCard project={project} />
              </li>
            ))}
          </ul>
        </Container>
      </Section>
    </>
  );
}
