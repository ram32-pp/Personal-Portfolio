import { notFound } from "next/navigation";
import { getNextProject, getProjectBySlug } from "@/data/projects";
import { DossierDrawer } from "@/components/work/DossierDrawer";

export default async function InterceptedWorkModal({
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

  return <DossierDrawer project={project} nextProject={nextProject} />;
}
