"use client";

import { Suspense } from "react";
import { useLanguage } from "@/components/language-provider";
import {
  PROJECTS,
  PROJECT_CONTENT,
} from "@/features/projects/constants/project-data";
import { ProjectItem } from "@/features/projects/components/ProjectItem";
import { ProjectQueryModal } from "@/features/projects/components/ProjectQueryModal";

export function Projects() {
  const { language } = useLanguage();
  const projects = PROJECTS[language];
  const content = PROJECT_CONTENT[language];

  return (
    <section id="projects" className="relative py-24 sm:py-32 overflow-hidden bg-foreground text-background">
      <Suspense fallback={null}>
        <ProjectQueryModal />
      </Suspense>

      <div className="container flex flex-col gap-14">
        <div className="border-t border-background/25 pt-5">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-background/55">
            02 — Selected Work
          </p>
          <h2 className="mt-10 max-w-4xl text-4xl font-semibold tracking-[-0.045em] sm:text-6xl">
            문제를 해결한 <span className="text-primary">프로젝트</span>
          </h2>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-background/60">
            {content.sectionSubtitle}
          </p>
        </div>

        <div className="divide-y divide-background/20 border-y border-background/20">
          {projects.slice(0, 6).map((project, index) => (
            <ProjectItem key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
