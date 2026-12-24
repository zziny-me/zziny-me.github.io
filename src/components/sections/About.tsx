"use client";

import { Database } from "lucide-react";
import { useLanguage } from "@/components/language-provider";
import {
  ABOUT_TEXTS,
  PROFILE_INFO,
  SKILLS,
} from "@/features/about/constants/about-data";

export function About() {
  const { language } = useLanguage();
  const texts = ABOUT_TEXTS[language];
  const profile = PROFILE_INFO[language];

  return (
    <section
      id="about"
      className="relative py-16 sm:py-24 overflow-hidden container"
    >
      <div className="border-t border-foreground/15 pt-5">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-muted-foreground">
          03 — about
        </p>
      </div>

      <div className="mt-12 grid gap-12 laptop:grid-cols-[0.85fr_1.15fr]">
        <div>
          <h2 className="text-4xl font-semibold leading-tight tracking-[-0.045em] sm:text-5xl">
            {texts.titlePrefix}
            <br />
            <span className="text-primary">{texts.titleHighlight}</span>
          </h2>
          <p className="mt-6 text-sm text-muted-foreground">
            {profile.role} · {profile.location}
          </p>
        </div>

        <div>
          <ul className="list-disc space-y-2 pl-5 text-lg leading-8 text-muted-foreground">
            {texts.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>

          <div className="mt-12 border-t border-foreground/15 pt-6">
            <h3 className="flex items-center gap-2 text-sm font-semibold">
              <Database className="h-4 w-4 text-primary" /> Tech Stack
            </h3>
            <dl className="mt-4 space-y-3 text-sm">
              {Object.entries(SKILLS).map(([label, skills]) => (
                <div
                  key={label}
                  className="grid gap-1 sm:grid-cols-[10rem_1fr]"
                >
                  <dt className="font-semibold">{label}</dt>
                  <dd className="text-muted-foreground">{skills.join(", ")}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
