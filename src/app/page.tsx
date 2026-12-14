import type { Metadata } from "next";
import { profile } from "@/data/profile";
import { skillCategories } from "@/data/skills";
import { getCertifications, getFeaturedProjects, getLatestArticles } from "@/lib/content";
import { buildMetadata, personJsonLd } from "@/lib/seo";
import {
  CertificationsPreview,
  ContactCta,
  ExpertiseHighlights,
  FeaturedProjects,
  Hero,
  LatestArticles,
} from "@/components/sections";
import { JsonLd } from "@/components/ui";

export const metadata: Metadata = buildMetadata({
  title: `${profile.name} – Solution Architect`,
  description: profile.intro,
  path: "/",
  absoluteTitle: true,
});

export default async function HomePage() {
  const [featuredProjects, certifications, latestArticles] = await Promise.all([
    getFeaturedProjects(),
    getCertifications(),
    getLatestArticles(3),
  ]);

  return (
    <>
      <JsonLd data={personJsonLd()} />
      <Hero profile={profile} />
      <ExpertiseHighlights
        categories={skillCategories}
        yearsOfExperience={profile.yearsOfExperience}
      />
      <FeaturedProjects projects={featuredProjects} />
      <CertificationsPreview certifications={certifications} />
      <LatestArticles articles={latestArticles} />
      <ContactCta profile={profile} />
    </>
  );
}
