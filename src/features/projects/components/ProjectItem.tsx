"use client";

import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { Project } from "../types";

interface ProjectItemProps {
  project: Project;
  index?: number;
}

export function ProjectItem({ project, index = 0 }: ProjectItemProps) {
  return (
    <article className="group relative py-8 sm:py-10">
      <Link
        href={`/?project=${project.id}#projects`}
        scroll={false}
        className="absolute inset-0 z-0"
        aria-label={`View ${project.title}`}
      />

      <div className="relative z-10 grid gap-5 pointer-events-none tablet:grid-cols-[4rem_1fr_auto] tablet:items-start">
        <span className="text-sm text-background/35">
          {String(index + 1).padStart(2, "0")}
        </span>
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <h3 className="text-2xl font-semibold tracking-[-0.03em] text-background transition-colors group-hover:text-primary sm:text-3xl">
              {project.title}
            </h3>
            <span className="text-xs text-background/40">{project.company}</span>
          </div>
          <p className="mt-3 max-w-3xl leading-7 text-background/60">
            {project.description}
          </p>
          <div className="mt-5 flex flex-wrap gap-x-3 gap-y-1">
            {project.tags.slice(0, 4).map((tag) => (
              <span key={tag} className="text-xs text-background/40">
                {tag}
              </span>
            ))}
          </div>
        </div>
        <ArrowUpRight className="hidden h-7 w-7 text-background/30 transition-all group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-primary tablet:block" />
      </div>
    </article>
  );
}
