import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PROJECTS, getNextProject, getProjectBySlug } from "@/data/projects";
import { SITE_PROFILE } from "@/data/profile";
import { DossierContent } from "@/components/work/DossierContent";

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    return { title: "Dossier Not Found" };
  }

  return {
    title: `${project.index} · ${project.title}`,
    description: project.executiveSummary,
    openGraph: {
      title: `${project.title} — ${SITE_PROFILE.publicName}`,
      description: project.executiveSummary,
      type: "article",
    },
  };
}

export default async function WorkDossierPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    notFound();
  }
  const nextProject = getNextProject(slug);

  return (
    <div className="min-h-[calc(100svh-48px)] bg-[var(--bg-canvas)]">
      <DossierContent project={project} nextProject={nextProject} />
    </div>
  );
}
