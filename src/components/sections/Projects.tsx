"use client";
import { Suspense, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/components/language-provider";
import { FEATURED, PROJECTS } from "@/features/projects/constants/project-data";
import { ProjectItem } from "@/features/projects/components/ProjectItem";
import { ProjectQueryModal } from "@/features/projects/components/ProjectQueryModal";

export function Projects() {
  const { language } = useLanguage();
  const ko = language === "ko";
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState<number>();
  const [filter, setFilter] = useState(0);
  const projects = FEATURED[language];
  const tools = PROJECTS[language].find((p) => p.id === "zziny-tools");
  const screens = projects.filter((p) => p.gallery?.[0]);
  const selected = screens[index] ?? screens[0];
  const screen = selected?.gallery?.[0];
  const href = "/?project=" + selected?.id + "#projects";
  const company = ko ? "회사 프로젝트" : "Company Project";
  const list = projects.filter(
    (p) => !filter || (filter === 1 ? p.type === company : p.type !== company)
  );
  return (
    <section id="projects" className="container">
      <Suspense fallback={null}>
        <ProjectQueryModal />
      </Suspense>
      <div className="section-title">
        <h2>
          Selected{" "}
          <span>
            work
            <svg aria-hidden="true" className="work-stroke" viewBox="0 0 180 20" fill="none" preserveAspectRatio="none">
              <path pathLength="1" d="M4 13Q72 0 175 6Q107 8 67 16" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
        </h2>
        {screens.length > 1 && (
          <div className="pager">
            <span>
              0{index + 1} / 0{screens.length}
            </span>
            {[-1, 1].map((step) => (
              <button
                key={step}
                aria-label={
                  step === 1
                    ? ko
                      ? "다음 화면"
                      : "Next preview"
                    : ko
                      ? "이전 화면"
                      : "Previous preview"
                }
                onClick={() => {
                  setDirection(step);
                  setIndex((i) => (i + step + screens.length) % screens.length);
                }}
              >
                {step === 1 ? <ArrowRight /> : <ArrowLeft />}
              </button>
            ))}
          </div>
        )}
      </div>
      {selected && screen && (
        <article data-step={direction} className="showcase" key={selected.id} aria-live="polite">
          <Link className="screen" href={href} scroll={false}>
            <Image
              src={screen.src}
              width={screen.width}
              height={screen.height}
              alt={screen.alt}
            />
          </Link>
          <div>
            <small>
              {selected.company} &nbsp; / &nbsp; {selected.period}
            </small>
            <h3>{selected.title}</h3>
            <p>{selected.description}</p>
            <small>{selected.tags.slice(0, 4).join(" · ")}</small>
            <div className="mt-8 flex gap-6">
              <Link href={href} scroll={false}>
                {ko ? "프로젝트 상세" : "Case study"}
                <ArrowUpRight size={18} />
              </Link>
              {selected.link && selected.link !== "#" && (
                <a
                  href={selected.link}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {ko ? "서비스 바로가기" : "Live site"}
                  <ArrowUpRight size={18} />
                </a>
              )}
            </div>
          </div>
        </article>
      )}
      <div className="filters">
        {(ko
          ? ["전체", "회사", "사이드"]
          : ["All", "Company", "Side projects"]
        ).map((f, i) => (
          <button
            key={f}
            aria-pressed={i === filter}
            onClick={() => setFilter(i)}
          >
            {f}
          </button>
        ))}
        <span>
          {list.length}
          {ko ? "개" : list.length === 1 ? " project" : " projects"}
        </span>
      </div>
      {list.map((p) => (
        <ProjectItem key={`${filter}-${p.id}`} project={p} />
      ))}
      {filter !== 1 && tools && (
        <p className="mt-6 text-sm leading-6 text-muted-foreground">
          <a
            href={tools.link}
            className="font-semibold text-primary hover:underline"
          >
            {tools.title} ↗
          </a>
          {" · "}
          {tools.description}
        </p>
      )}
    </section>
  );
}
