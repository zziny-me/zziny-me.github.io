import type { Experience } from "../types";

interface ExperienceItemProps {
  experience: Experience;
  highlight: string;
  current: boolean;
}

export function ExperienceItem({ experience, highlight, current }: ExperienceItemProps) {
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
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          {skills.slice(0, 4).join("  ·  ")}
        </p>
      </div>
    </article>
  );
}
