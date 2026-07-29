"use client";

import { useLanguage } from "@/components/language-provider";
import {
  EXPERIENCES,
  EXPERIENCE_CONTENT,
} from "@/features/experience/constants/experience-data";
import { ExperienceItem } from "@/features/experience/components/ExperienceItem";

export function Experience() {
  const { language } = useLanguage();
  const experiences = EXPERIENCES[language];
  const content = EXPERIENCE_CONTENT[language];

  return (
    <section
      id="experience"
      className="relative py-24 sm:py-32 overflow-hidden"
    >
      <div className="container flex flex-col gap-12">
        <div className="border-t border-foreground/15 pt-5">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-muted-foreground">
            03 — Experience
          </p>
          <h2 className="mt-10 text-4xl font-semibold tracking-[-0.045em] sm:text-6xl">
            함께 만든 <span className="text-primary">변화</span>
          </h2>
          <p className="mt-5 max-w-2xl text-lg text-muted-foreground">
            {content.subtitle}
          </p>
        </div>

        <div className="w-full">
          <div className="w-full">
            {experiences.map((exp, index) => (
              <ExperienceItem key={index} experience={exp} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
