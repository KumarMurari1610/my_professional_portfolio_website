import type { Metadata } from "next";
import { profile } from "@/data/profile";
import { buildMetadata } from "@/lib/seo";
import { AboutOverview, PageHeader } from "@/components/sections";

export const metadata: Metadata = buildMetadata({
  title: "About",
  description: `About ${profile.name}: solution architecture, enterprise applications, BPM, integration, cloud-native design and AI.`,
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <PageHeader
        title="About Me"
        description={`${profile.name} – ${profile.designation}`}
      />
      <AboutOverview profile={profile} />
    </>
  );
}
