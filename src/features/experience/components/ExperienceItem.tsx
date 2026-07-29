"use client";

import { Calendar } from "lucide-react";
import { Experience } from "../types";
import { cn } from "@/lib/utils";

interface ExperienceItemProps {
  experience: Experience;
}

export function ExperienceItem({ experience }: ExperienceItemProps) {
  return (
    <article className="border-t border-foreground/15 py-10 first:border-t-0 first:pt-0">
      <div className="grid gap-8 laptop:grid-cols-[0.62fr_1.38fr]">
        <div>
          <h3 className="text-2xl font-semibold tracking-[-0.03em]">
            {experience.position}
          </h3>
          <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2">
            <p
              className={cn(
                "font-semibold text-primary",
                experience.url && "cursor-pointer underline underline-offset-4"
              )}
              onClick={() => experience.url && window.open(experience.url, "_blank")}
            >
              {experience.company}
            </p>
            <div className="flex items-center gap-1.5 whitespace-nowrap text-sm text-muted-foreground">
              <Calendar className="h-4 w-4" />
              {experience.period}
            </div>
          </div>
          <p className="mt-6 max-w-md text-sm leading-6 text-muted-foreground">
            {experience.summary}
          </p>
          <div className="mt-6 flex flex-wrap gap-x-3 gap-y-1">
            {experience.skills.slice(0, 7).map((skill) => (
              <span key={skill} className="text-xs text-muted-foreground">
                {skill}
              </span>
            ))}
          </div>
        </div>

        <div className="grid gap-y-9">
          {experience.projects.map((project, idx) => (
            <div key={idx}>
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-foreground/10 pb-3">
                <p className="font-semibold">{project.title}</p>
                {(project.period || project.contribution) && (
                  <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                    {project.period && <span>{project.period}</span>}
                    {project.contribution && (
                      <span className="text-primary">{project.contribution}</span>
                    )}
                  </div>
                )}
              </div>
              <ul className="mt-4 grid gap-y-3">
                {project.bullets.map((bullet, index) => (
                  <li
                    key={index}
                    className="flex items-start gap-3 leading-7 text-muted-foreground"
                  >
                    <span className="mt-3 h-1 w-1 flex-shrink-0 rounded-full bg-primary" />
                    {bullet}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </article>
  );
}
