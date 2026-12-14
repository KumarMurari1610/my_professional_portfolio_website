import type { Metadata } from "next";
import { getExperiences } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";
import { ExperienceTimeline, PageHeader } from "@/components/sections";

export const metadata: Metadata = buildMetadata({
  title: "Professional Experience",
  description: "Professional experience timeline: organizations, roles, responsibilities and technologies.",
  path: "/experience",
});

export default async function ExperiencePage() {
  const experiences = await getExperiences();
  const hasPlaceholders = experiences.some((experience) => experience.isPlaceholder);

  return (
    <>
      <PageHeader
        title="Professional Experience"
        description="Roles, responsibilities, major contributions and technologies."
      >
        {hasPlaceholders && (
          <p
            role="note"
            className="mt-6 max-w-3xl rounded-lg border border-warning/30 bg-warning/10 px-4 py-3 text-sm text-text"
          >
            Entries marked &ldquo;Placeholder entry&rdquo; contain placeholder organizations, dates
            and details. Replace them in <code className="font-mono">src/content/experience</code>{" "}
            with verified information.
          </p>
        )}
      </PageHeader>
      <ExperienceTimeline experiences={experiences} />
    </>
  );
}
