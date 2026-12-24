import { SKILLS } from "@/features/about/constants/about-data";

export function TechStack() {
  return (
    <section id="tech-stack" className="container relative py-16 sm:py-24">
      <span id="about" aria-hidden="true" className="absolute top-0 scroll-mt-20" />
      <div className="border-t border-foreground/15 pt-5">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-muted-foreground">
          03 — Skills
        </p>
        <div className="mt-8 grid gap-7 laptop:grid-cols-[0.7fr_1.3fr]">
          <h2 className="text-4xl font-semibold tracking-[-0.045em] sm:text-5xl">
            Tech Stack
          </h2>
          <dl className="divide-y divide-foreground/10">
            {Object.entries(SKILLS).map(([label, skills]) => (
              <div
                key={label}
                className="grid gap-1 py-4 first:pt-0 last:pb-0 sm:grid-cols-[12rem_1fr]"
              >
                <dt className="font-semibold">{label}</dt>
                <dd className="leading-7 text-muted-foreground">{skills.join(", ")}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
