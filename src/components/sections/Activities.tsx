"use client";

import { useLanguage } from "@/components/language-provider";
import {
  ACTIVITIES,
  ACTIVITIES_CONTENT,
} from "@/features/activities/constants/activities-data";

export function Activities() {
  const { language } = useLanguage();
  const activities = ACTIVITIES[language];
  const content = ACTIVITIES_CONTENT[language];

  return (
    <section id="activities" className="relative py-20 sm:py-24">
      <div className="container">
        <div className="border-t border-foreground/15 pt-5">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-muted-foreground">
            04 — {content.label}
          </p>
        </div>
        <div className="mt-10 grid gap-8 tablet:grid-cols-2">
          {activities.map((activity) => (
            <article key={activity.name} className="border-l border-primary pl-5">
              <p className="text-xs text-muted-foreground">{activity.period}</p>
              <h3 className="mt-2 text-xl font-semibold tracking-tight">
                {activity.name}
              </h3>
              <p className="mt-1 text-sm font-medium text-primary">
                {activity.role}
              </p>
              <p className="mt-4 text-sm leading-6 text-muted-foreground">
                {activity.description.join(" · ")}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
