"use client";

import { Badge } from "@/components/ui/badge";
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
      className="relative py-24 sm:py-32 overflow-hidden container"
    >
      <div className="border-t border-foreground/15 pt-5">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-muted-foreground">
          01 — About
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
          <p className="whitespace-pre-line text-lg leading-8 text-muted-foreground">
            {texts.description}
          </p>

          <div className="mt-12 border-t border-foreground/15 pt-6">
            <h3 className="flex items-center gap-2 text-sm font-semibold">
              <Database className="h-4 w-4 text-primary" /> Core stack
            </h3>
            <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2">
              {SKILLS.slice(0, 14).map((skill) => (
                <span key={skill} className="text-sm text-muted-foreground">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
