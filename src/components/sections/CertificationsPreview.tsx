import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Certification } from "@/types";
import { Container, Section, SectionHeading } from "@/components/ui";
import { CertificationCard } from "@/components/cards";

export interface CertificationsPreviewProps {
  certifications: Certification[];
}

/** Home page block showing the configured certifications. */
export function CertificationsPreview({ certifications }: CertificationsPreviewProps) {
  if (certifications.length === 0) return null;

  return (
    <Section alternate aria-labelledby="certifications-heading">
      <Container>
        <SectionHeading
          id="certifications-heading"
          title="Certifications"
          subtitle="Professional certifications in cloud architecture, insurance solutions and AI."
        />
        <ul className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4" role="list">
          {certifications.map((certification) => (
            <li key={certification.id}>
              <CertificationCard certification={certification} />
            </li>
          ))}
        </ul>
        <p className="mt-10 text-center">
          <Link
            href="/certifications"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:text-accent-hover"
          >
            View all certifications
            <ArrowRight size={14} aria-hidden="true" />
          </Link>
        </p>
      </Container>
    </Section>
  );
}
