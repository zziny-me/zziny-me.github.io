"use client";

import { useLanguage } from "@/components/language-provider";
import { EXPERIENCE_CONTENT } from "@/features/experience/constants/experience-data";
import { portfolioExperience } from "@/features/projects/constants/case-studies";
import { ExperienceItem } from "@/features/experience/components/ExperienceItem";

export function Experience() {
  const { language } = useLanguage();
  const experiences = portfolioExperience(language);
  const content = EXPERIENCE_CONTENT[language];

  return (
    <section
      id="experience"
      className="relative w-full py-16 sm:py-24 overflow-hidden bg-secondary/30"
    >
      <div className="container flex flex-col gap-12">
        <div className="border-t border-foreground/15 pt-5">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-muted-foreground">
            02 — experience
          </p>
          <h2 className="mt-10 text-4xl font-semibold tracking-tight sm:text-5xl">
            {language === "ko" ? "경력" : "Experience"}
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
