import type { Metadata } from "next";
import {
  PROJECTS,
  FEATURED,
  projectPreview,
} from "@/features/projects/constants/project-data";
import { ProjectDetail } from "@/features/projects/components/ProjectDetail";

export function generateStaticParams() {
  return PROJECTS.ko.map((project) => ({
    id: project.id || "not-found",
  }));
}

export function generateMetadata({
  params,
}: {
  params: { id: string };
}): Metadata {
  const project = FEATURED.ko.find((p) => p.id === params.id);
  if (!project) return {};
  const title = project.title + " | 장혜진 · zziny";
  const description = project.description;
  const url = "/projects/" + project.id + "/";
  const images = [projectPreview(project)];
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      images,
      type: "article",
      locale: "ko_KR",
      siteName: "Hyejin Jang Portfolio",
    },
    twitter: { card: "summary_large_image", title, description, images },
  };
}

export default function ProjectPage({ params }: { params: { id: string } }) {
  return (
    <div className="relative flex min-h-screen flex-col items-center">
      <ProjectDetail projectId={params.id} />
    </div>
  );
}
