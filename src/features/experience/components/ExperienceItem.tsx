import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Experience } from "../types";

interface ExperienceItemProps {
  experience: Experience;
  highlight: string;
  current: boolean;
  projects: { id: string; label: string }[];
}

export function ExperienceItem({ experience, highlight, current, projects }: ExperienceItemProps) {
  const { company, position, period, skills } = experience;
  return (
    <article className="group relative grid gap-2 pb-9 pl-7 last:pb-0 md:grid-cols-[1fr_1.5fr] md:gap-8 md:pb-10 md:pl-10">
      <span
        aria-hidden="true"
        className="absolute bottom-[-10px] left-[5px] top-[10px] w-px bg-border group-last:hidden"
      />
      <span
        aria-hidden="true"
        className={`absolute left-0 top-[9px] h-[11px] w-[11px] rounded-full transition-all duration-300 group-hover:bg-primary group-hover:ring-4 group-hover:ring-primary/15 ${
          current ? "bg-primary ring-4 ring-primary/15" : "bg-muted-foreground"
        }`}
      />
      <div>
        <h3 className="text-xl font-semibold leading-7 tracking-tight sm:text-2xl">{company}</h3>
        <p className="mt-1 text-sm tabular-nums text-muted-foreground">{period}</p>
      </div>
      <div>
        <p className="text-sm font-semibold leading-7 text-primary">{position}</p>
        <p className="mt-1 leading-7">{highlight}</p>
        <ul className="mt-3 flex flex-wrap gap-1.5">
          {skills.slice(0, 4).map((skill) => (
            <li
              key={skill}
              className="whitespace-nowrap rounded-[5px] bg-foreground/[0.06] px-2 py-1 text-xs font-medium tracking-normal text-foreground/80"
            >
              {skill}
            </li>
          ))}
        </ul>
        {projects.length > 0 && (
          <ul className="mt-2 flex flex-wrap gap-x-5">
            {projects.map(({ id, label }) => (
              <li key={id}>
                <Link
                  href={`/projects/${id}/`}
                  className="group/link inline-flex min-h-11 items-center gap-1 text-sm font-semibold text-foreground underline-offset-4 hover:underline focus-visible:underline focus-visible:outline-current"
                >
                  {label}
                  <ArrowUpRight size={15} aria-hidden="true" className="shrink-0 transition-transform group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5" />
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </article>
  );
}
