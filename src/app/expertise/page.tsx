import type { Metadata } from "next";
import { skillCategories } from "@/data/skills";
import { buildMetadata } from "@/lib/seo";
import { ExpertiseGrid, PageHeader } from "@/components/sections";

export const metadata: Metadata = buildMetadata({
  title: "Technical Expertise",
  description:
    "Technical expertise across enterprise architecture, BPM, cloud and DevOps, backend, frontend, integration, data and AI.",
  path: "/expertise",
});

export default function ExpertisePage() {
  return (
    <>
      <PageHeader
        title="Technical Expertise"
        description="Eight skill categories spanning architecture, workflow, cloud, engineering, integration, data and AI."
      />
      <ExpertiseGrid categories={skillCategories} />
    </>
  );
}
