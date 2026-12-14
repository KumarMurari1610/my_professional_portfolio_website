import type { Metadata } from "next";
import { profile } from "@/data/profile";
import { getServices } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";
import { ServiceCard } from "@/components/cards";
import { ContactCta, PageHeader } from "@/components/sections";
import { Container, Section } from "@/components/ui";

export const metadata: Metadata = buildMetadata({
  title: "Consultancy",
  description:
    "Architecture and advisory service areas: enterprise architecture, solution assessments, modernization, cloud, BPM, microservices, AI and architecture reviews.",
  path: "/consultancy",
});

export default async function ConsultancyPage() {
  const services = await getServices();

  return (
    <>
      <PageHeader
        title="Consultancy Service Areas"
        description="Architecture and advisory areas I am offering or planning to offer."
      >
        <p
          role="note"
          className="mt-6 max-w-3xl rounded-xl border border-border bg-bg-surface px-5 py-4 text-sm leading-relaxed text-text-muted"
        >
          <strong className="font-semibold text-text">Please note:</strong> these are service
          areas that are offered or planned. They do not represent an existing registered
          consultancy business or company.
        </p>
      </PageHeader>

      <Section aria-labelledby="service-areas-heading" className="pt-0 md:pt-0 lg:pt-0">
        <Container>
          <h2 id="service-areas-heading" className="sr-only">
            Service areas
          </h2>
          <ul className="grid gap-6 md:grid-cols-2" role="list">
            {services.map((service) => (
              <li key={service.id}>
                <ServiceCard service={service} />
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      <ContactCta
        profile={profile}
        mode="mailto"
        mailtoSubject="Consultancy enquiry"
      />
    </>
  );
}
