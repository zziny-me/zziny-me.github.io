"use client";
import { Mail, Globe, Github, Printer, Download } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { useLanguage } from "@/components/language-provider";
import { EXPERIENCES } from "@/features/experience/constants/experience-data";
import { LATEST_PROJECTS } from "@/features/projects/constants/latest-projects";
import { ABOUT_TEXTS, SKILLS } from "@/features/about/constants/about-data";
import { ACTIVITIES } from "@/features/activities/constants/activities-data";
import { Button } from "@/components/ui/button";

const contact = [
  {
    label: "hziny722@naver.com",
    href: "mailto:hziny722@naver.com",
    icon: Mail,
  },
  {
    label: "zziny-me.github.io",
    href: "https://zziny-me.github.io/",
    icon: Globe,
  },
  {
    label: "github.com/zziny-me",
    href: "https://github.com/zziny-me",
    icon: Github,
  },
  {
    label: "zinny-22.tistory.com",
    href: "https://zinny-22.tistory.com/",
    icon: Globe,
  },
];
const education = {
  ko: [
    ["한국방송통신대학교", "컴퓨터과학과 재학", "2025.03 – 현재"],
    ["대진대학교", "국제통상학과 졸업", "2015.03 – 2020.03"],
    ["쑤저우대학교", "중어중문학 과정 수료", "2016.03 – 2020.03"],
  ],
  en: [
    [
      "Korea National Open University",
      "Computer Science, enrolled",
      "2025.03 – Present",
    ],
    [
      "Daejin University",
      "International Trade, graduated",
      "2015.03 – 2020.03",
    ],
    [
      "Soochow University",
      "Chinese Language and Literature, completed",
      "2016.03 – 2020.03",
    ],
  ],
};
function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="mb-4 border-b border-foreground/15 pb-2 text-sm font-semibold text-primary">
      {children}
    </h2>
  );
}
function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-6 text-foreground/90">
      {items.map((x) => (
        <li key={x}>{x}</li>
      ))}
    </ul>
  );
}
export default function ResumePage() {
  const { language } = useLanguage();
  const ko = language === "ko";
  const name = ko ? "장혜진" : "Hyejin Jang";
  const personal = LATEST_PROJECTS[language].filter(
    (x) => x.id === "ai-saju-report" || x.id === "zziny-tools"
  );
  return (
    <div className="resume-page bg-background px-4 py-10 sm:px-6 print:p-0">
      <article className="resume-sheet mx-auto max-w-4xl rounded-xl border bg-card p-6 sm:p-12 print:rounded-none print:border-0 print:bg-white">
        <div className="flex flex-wrap items-start justify-between gap-5">
          <div className="min-w-0 flex-1">
            <p className="mb-2 text-xs tracking-[0.14em] text-muted-foreground">
              zziny · résumé
            </p>
            <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
              {name}
            </h1>
            <p className="mt-2 text-lg font-semibold text-primary">
              {ABOUT_TEXTS[language].headline}
            </p>
            <div className="mt-4 grid gap-2 text-sm text-muted-foreground tablet:grid-cols-2">
              {contact.map(({ label, href, icon: Icon }) => (
                <a
                  key={href}
                  href={href}
                  className="flex min-w-0 items-center gap-2 break-all hover:text-primary"
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  {label}
                </a>
              ))}
            </div>
          </div>
          <div className="flex flex-col items-start gap-3 sm:items-end">
            <div className="relative hidden h-24 w-20 overflow-hidden rounded-lg sm:block print:block">
              <Image
                src="/assets/ziny.png"
                alt={name}
                fill
                className="object-cover"
                priority
              />
            </div>
            {ko && (
              <Button asChild variant="outline" className="gap-2 print:hidden">
                <a href="/resume-jang-hyejin.pdf" download>
                  <Download className="h-4 w-4" />
                  PDF 다운로드
                </a>
              </Button>
            )}
            <Button
              variant="outline"
              onClick={() => window.print()}
              className="gap-2 print:hidden"
            >
              <Printer className="h-4 w-4" />
              {ko ? "PDF로 저장" : "Save as PDF"}
            </Button>
          </div>
        </div>
        <div className="mt-8 space-y-8">
          <section>
            <SectionTitle>About Me</SectionTitle>
            <Bullets items={ABOUT_TEXTS[language].points} />
          </section>
          <section>
            <SectionTitle>Tech Stack</SectionTitle>
            <div className="space-y-2">
              {Object.entries(SKILLS).map(([name, items]) => (
                <div
                  key={name}
                  className="resume-skill grid gap-1 text-sm tablet:grid-cols-[11rem_1fr]"
                >
                  <span className="font-semibold">{name}</span>
                  <span className="text-muted-foreground">
                    {items.join(", ")}
                  </span>
                </div>
              ))}
            </div>
          </section>
          <section>
            <SectionTitle>Work</SectionTitle>
            <div className="resume-experience-list space-y-6">
              {EXPERIENCES[language].map((x) => (
                <div key={x.company} className="resume-experience">
                  <div className="flex flex-wrap items-baseline justify-between gap-1">
                    <h3 className="text-lg font-semibold">{x.company}</h3>
                    <span className="text-xs text-muted-foreground">
                      {x.period}
                    </span>
                  </div>
                  <p className="mt-1 text-xs font-semibold text-primary">
                    {x.position}
                  </p>
                  <p className="mt-2 text-sm font-medium">{x.summary}</p>
                  <Bullets items={x.projects.flatMap((p) => p.bullets)} />
                </div>
              ))}
            </div>
          </section>
          <section className="resume-personal">
            <SectionTitle>Projects</SectionTitle>
            <div className="space-y-6">
              {personal.map((x) => (
                <div key={x.id}>
                  <div className="flex flex-wrap items-baseline justify-between gap-1">
                    <h3 className="text-lg font-semibold">
                      <Link href={`/projects/${x.id}/`}>{x.title}</Link>
                    </h3>
                    <span className="text-xs text-muted-foreground">
                      {x.period}
                    </span>
                  </div>
                  <p className="mt-1 text-xs font-semibold text-primary">
                    {x.contribution ?? x.company}
                  </p>
                  <p className="mt-2 text-sm font-medium">{x.description}</p>
                  {x.id === "ai-saju-report" && x.details && (
                    <>
                      <p className="mt-2 text-sm font-semibold">
                        {x.details.achievements[0]}
                      </p>
                      <Bullets items={x.details.features} />
                    </>
                  )}
                  {x.link && (
                    <a
                      className="mt-2 inline-block text-sm text-primary underline"
                      href={x.link}
                    >
                      {ko ? "서비스 바로가기 ↗" : "Visit service ↗"}
                    </a>
                  )}
                </div>
              ))}
            </div>
          </section>
          <section>
            <SectionTitle>Activities</SectionTitle>
            <div className="space-y-3">
              {ACTIVITIES[language].map(({ name, role, period }) => (
                <div
                  key={name}
                  className="flex flex-wrap items-baseline justify-between gap-1 text-sm"
                >
                  <span>
                    <strong>{name}</strong> · {role}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    {period}
                  </span>
                </div>
              ))}
            </div>
          </section>
          <section>
            <SectionTitle>Education</SectionTitle>
            <div className="space-y-3">
              {education[language].map(([name, desc, period]) => (
                <div
                  key={name}
                  className="flex flex-wrap items-baseline justify-between gap-1 text-sm"
                >
                  <span>
                    <strong>{name}</strong> · {desc}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    {period}
                  </span>
                </div>
              ))}
            </div>
          </section>
        </div>
      </article>
    </div>
  );
}
