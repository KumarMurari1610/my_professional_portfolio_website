import type { Metadata } from "next";
import { getCertifications } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";
import { CertificationCard } from "@/components/cards";
import { PageHeader } from "@/components/sections";
import { Container, Section } from "@/components/ui";

export const metadata: Metadata = buildMetadata({
  title: "Certifications",
  description: "Professional certifications in cloud architecture, insurance solutions and AI.",
  path: "/certifications",
});

export default async function CertificationsPage() {
  const certifications = await getCertifications();

  return (
    <>
      <PageHeader
        title="Certifications"
        description="Professional certifications. Year, badge and verification link are shown only when configured."
      />
      <Section aria-labelledby="certifications-list-heading" className="pt-0 md:pt-0 lg:pt-0">
        <Container>
          <h2 id="certifications-list-heading" className="sr-only">
            Certifications list
          </h2>
          {certifications.length > 0 ? (
            <ul className="grid gap-6 sm:grid-cols-2" role="list">
              {certifications.map((certification) => (
                <li key={certification.id}>
                  <CertificationCard certification={certification} />
                </li>
              ))}
            </ul>
          ) : (
            <p className="rounded-xl border border-dashed border-border p-8 text-center text-text-muted">
              No certifications have been added yet.
            </p>
          )}
        </Container>
      </Section>
    </>
  );
}
