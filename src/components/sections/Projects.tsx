"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MousePointerClick } from "lucide-react";
import { useLanguage } from "@/components/language-provider";
import {
  FEATURED,
  projectPreview,
} from "@/features/projects/constants/project-data";
import {
  ProjectItem,
  projectHighlight,
} from "@/features/projects/components/ProjectItem";

export function Projects() {
  const { language } = useLanguage();
  const ko = language === "ko";
  const [filter, setFilter] = useState(0);
  useEffect(() => {
    // Preserve old shared modal links on static hosting.
    const url = new URL(location.href);
    const id = url.searchParams.get("project");
    if (id && FEATURED.ko.some((p) => p.id === id)) {
      url.searchParams.delete("project");
      location.replace("/projects/" + id + "/" + url.search);
      return;
    }

    const previous = history.state?.portfolio;
    if (previous) {
      setFilter(previous.filter);
      // Wait until the filtered layout and native hash navigation have settled.
      let frame = requestAnimationFrame(() => {
        frame = requestAnimationFrame(() => {
          window.scrollTo({ top: previous.y, behavior: "instant" });
        });
      });
      return () => cancelAnimationFrame(frame);
    }
  }, []);

  const demo = (
    <span className="demo-label">
      <MousePointerClick size={16} aria-hidden />
      {ko ? "인터랙티브 데모" : "Interactive demo"}
    </span>
  );
  const projects = FEATURED[language];
  const covers = [
    {
      id: "admin-initial-setup",
      alt: ko
        ? "가상 상점 백오피스 상품 조회 데모"
        : "Mock store product management demo",
    },
    {
      id: "zziny-studio",
      alt: ko
        ? "zziny studio의 Daybreak, Orbit, Cloud OS 포트폴리오 템플릿"
        : "Daybreak, Orbit and Cloud OS portfolio templates in zziny studio",
    },
    {
      id: "ai-saju-report",
      alt: ko
        ? "AI 사주 서비스 홈과 종합사주·연애사주 소개 화면"
        : "AI Saju homepage and two report introductions",
    },
    {
      id: "no-code-builder",
      alt: ko
        ? "전시 모듈 편집과 모바일 미리보기 데모"
        : "Module editor and mobile preview demo",
    },
    {
      id: "zziny-tools",
      alt: ko
        ? "zziny tools 동영상 GIF 변환기와 이미지 변환기"
        : "Video to GIF and image conversion with zziny tools",
    },
    {
      id: "sangjwo",
      alt: ko ? "상줘! 문방구·공주님·낙서 상장" : "Sangjwo! Three illustrated award templates",
    },
  ];
  const company = ko ? "회사 프로젝트" : "Company Project";
  const groups = [
    { label: ko ? "전체" : "All", items: projects },
    {
      label: ko ? "회사" : "Company",
      items: projects.filter((p) => p.type === company),
    },
    {
      label: ko ? "개인" : "Personal",
      items: projects.filter((p) => p.type !== company),
    },
  ];
  const list = groups[filter].items;
  const remaining = list.filter((p) => !covers.some((c) => c.id === p.id));
  const filters = (
    <div
      className="filters"
      role="group"
      aria-label={ko ? "프로젝트 유형" : "Project type"}
    >
      {groups.map(({ label, items }, i) => (
        <button
          key={label}
          aria-pressed={i === filter}
          onClick={() => setFilter(i)}
        >
          {label} <span>{items.length}</span>
        </button>
      ))}
    </div>
  );
  return (
    <section
      id="projects"
      className="container"
      onClickCapture={(event) => {
        if (!(event.target as Element).closest('a[href^="/projects/"]')) return;
        history.replaceState(
          { ...history.state, portfolio: { filter, y: window.scrollY } },
          ""
        );
      }}
    >
      <div className="section-title">
        <h2>
          <span>
            Projects
            <svg
              aria-hidden="true"
              className="work-stroke"
              viewBox="0 0 180 20"
              fill="none"
              preserveAspectRatio="none"
            >
              <path
                pathLength="1"
                d="M4 13Q72 0 175 6Q107 8 67 16"
                stroke="currentColor"
                strokeWidth="3.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
        </h2>
      </div>
      {filters}
      <div className="work-grid">
        {covers.map((cover) => {
          const project = list.find((p) => p.id === cover.id);
          if (!project) return null;
          const wide = cover.id === "sangjwo" || cover.id === "zziny-studio";
          return (
            <Link key={cover.id} href={"/projects/" + cover.id + "/"}>
              <div className="screen" data-cover={cover.id}>
                <Image
                  src={projectPreview(project)}
                  width={wide ? 1200 : 1485}
                  height={wide ? 630 : 900}
                  alt={cover.alt}
                />
                {cover.id === "admin-initial-setup" && demo}
              </div>
              <small>{project.company || project.type}</small>
              <h3>
                {project.title}
                <ArrowUpRight aria-hidden />
              </h3>
              <p>{projectHighlight(project, ko)}</p>
            </Link>
          );
        })}
      </div>
      {remaining.map((p) => (
        <ProjectItem key={`${filter}-${p.id}`} project={p} />
      ))}
    </section>
  );
}
