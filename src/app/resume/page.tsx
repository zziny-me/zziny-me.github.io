"use client";
import { Mail, Globe, Github, Share2, Download } from "lucide-react";
import { useState } from "react";
import Link from "next/link";
import { useLanguage } from "@/components/language-provider";
import { EXPERIENCES } from "@/features/experience/constants/experience-data";
import { LATEST_PROJECTS } from "@/features/projects/constants/latest-projects";
import { ABOUT_TEXTS, SKILLS } from "@/features/about/constants/about-data";
import { ACTIVITIES } from "@/features/activities/constants/activities-data";
import "./resume.css";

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
  return <h2 className="cv-title">{children}</h2>;
}

const metricRange =
  /(\d+(?:\.\d+)?[초회] → \d+(?:\.\d+)?(?:초|만 회)|from [\d,.]+s? to [\d,.]+s?)/g;

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="cv-points">
      {items.map((x) => (
        <li key={x}>
          {x.split(metricRange).map((part, i) =>
            i % 2 ? <strong key={i}>{part}</strong> : part
          )}
        </li>
      ))}
    </ul>
  );
}
export default function ResumePage() {
  const { language } = useLanguage();
  const ko = language === "ko";
  const name = ko ? "장혜진" : "Hyejin Jang";
  const [copied, setCopied] = useState(false);
  const shareLabel = ko ? "이력서 공유" : "Share résumé";
  const downloadLabel = ko ? "PDF 다운로드" : "Download PDF";

  async function shareResume() {
    const url = "https://zziny-me.github.io/resume/";
    if (navigator.share) {
      try {
        await navigator.share({ title: document.title, url });
        return;
      } catch (error) {
        if (error instanceof Error && error.name === "AbortError") return;
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.prompt(ko ? "이력서 링크 복사" : "Copy résumé link", url);
    }
  }

  const personal = LATEST_PROJECTS[language].filter(
    (x) => x.id === "ai-saju-report" || x.id === "zziny-tools"
  );
  return (
    <article className="resume-page resume-sheet" lang={language}>
      <div className="cv-profile">
        <div className="cv-identity">
          <h1>{name}<span aria-hidden="true">.</span></h1>
          <p>Frontend Developer</p>
        </div>
        <div className="cv-contact">
          {contact.map(({ label, href, icon: Icon }) => (
            <a key={href} href={href}>
              <Icon size={16} aria-hidden="true" />
              {label}
            </a>
          ))}
        </div>
        <div className="cv-actions">
          <button type="button" onClick={shareResume} aria-label={shareLabel} title={shareLabel}>
            <Share2 size={19} aria-hidden="true" />
          </button>
          <a
            href={ko ? "/resume-jang-hyejin.pdf" : "/resume-jang-hyejin-en.pdf"}
            download
            aria-label={downloadLabel}
            title={downloadLabel}
          >
            <Download size={19} aria-hidden="true" />
          </a>
          <span role="status">
            {copied && (ko ? "링크를 복사했어요" : "Link copied")}
          </span>
        </div>
      </div>
      <div className="cv-content">
        <section className="cv-about">
          <SectionTitle>About Me</SectionTitle>
          <p>
            {ko ? (
              <>
                <span>{ABOUT_TEXTS.ko.titlePrefix}</span>{" "}
                {ABOUT_TEXTS.ko.headline.slice(ABOUT_TEXTS.ko.titlePrefix.length + 1)}
              </>
            ) : ABOUT_TEXTS.en.headline}
          </p>
          <Bullets items={ABOUT_TEXTS[language].points} />
        </section>
        <section>
          <SectionTitle>Work</SectionTitle>
          <div className="resume-experience-list">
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
          <div className="cv-projects">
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
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {ko ? "서비스 바로가기 ↗" : "Visit service ↗"}
                  </a>
                )}
              </div>
            ))}
          </div>
        </section>
        <section>
          <SectionTitle>Tech Stack</SectionTitle>
          <div className="cv-skills">
            {Object.entries(SKILLS).map(([name, items]) => (
              <div
                key={name}
                className="resume-skill"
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
          <SectionTitle>Activities</SectionTitle>
          <div className="cv-history">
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
          <div className="cv-history">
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
  );
}
