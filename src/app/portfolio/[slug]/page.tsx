import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProjectBySlug, getProjects } from "@/lib/content";
import { breadcrumbJsonLd, buildMetadata, buildNotFoundMetadata } from "@/lib/seo";
import { CaseStudy } from "@/components/sections";
import { JsonLd } from "@/components/ui";

export async function generateStaticParams() {
  const projects = await getProjects();
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata(props: PageProps<"/portfolio/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const project = await getProjectBySlug(slug);
  if (!project) return buildNotFoundMetadata("Case study not found");

  return buildMetadata({
    title: project.title,
    description: project.summary,
    path: `/portfolio/${project.slug}`,
  });
}

export default async function CaseStudyPage(props: PageProps<"/portfolio/[slug]">) {
  const { slug } = await props.params;
  const [project, projects] = await Promise.all([getProjectBySlug(slug), getProjects()]);
  if (!project) notFound();

  const index = projects.findIndex((p) => p.slug === slug);

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Portfolio", path: "/portfolio" },
          { name: project.title, path: `/portfolio/${project.slug}` },
        ])}
      />
      <CaseStudy
        project={project}
        previous={index > 0 ? projects[index - 1] : undefined}
        next={index >= 0 && index < projects.length - 1 ? projects[index + 1] : undefined}
      />
    </>
  );
}
