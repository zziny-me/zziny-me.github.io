"use client";
import { Suspense, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MousePointerClick } from "lucide-react";
import { useLanguage } from "@/components/language-provider";
import { FEATURED } from "@/features/projects/constants/project-data";
import {
  ProjectItem,
  projectHighlight,
} from "@/features/projects/components/ProjectItem";
import { ProjectQueryModal } from "@/features/projects/components/ProjectQueryModal";

export function Projects() {
  const { language } = useLanguage();
  const ko = language === "ko";
  const [filter, setFilter] = useState(0);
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
      file: "admin",
      alt: ko
        ? "가상 상점 백오피스 상품 조회 데모"
        : "Mock store product management demo",
    },
    {
      id: "ai-saju-report",
      file: "fortune",
      alt: ko
        ? "AI 사주 서비스 홈과 종합사주·연애사주 소개 화면"
        : "AI Saju homepage and two report introductions",
    },
    {
      id: "no-code-builder",
      file: "builder",
      alt: ko
        ? "전시 모듈 편집과 모바일 미리보기 데모"
        : "Module editor and mobile preview demo",
    },
    {
      id: "zziny-tools",
      file: "tools",
      alt: ko
        ? "zziny tools 동영상 GIF 변환기와 이미지 변환기"
        : "Video to GIF and image conversion with zziny tools",
    },
  ];
  const company = ko ? "회사 프로젝트" : "Company Project";
  const list = projects.filter(
    (p) => !filter || (filter === 1 ? p.type === company : p.type !== company)
  );
  const remaining = list.filter((p) => !covers.some((c) => c.id === p.id));
  const filters = (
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
          return (
            <Link
              key={cover.id}
              href={"/?project=" + cover.id + "#projects"}
              scroll={false}
            >
              <div className="screen">
                <Image
                  src={"/assets/projects/selected/" + cover.file + ".jpg"}
                  width={1485}
                  height={900}
                  alt={cover.alt}
                />
                {cover.file === "admin" && demo}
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
      {remaining.length > 0 && (
        <h3 className="other-work">
          {ko ? "그 외 프로젝트" : "More projects"}
        </h3>
      )}
      {remaining.map((p) => (
        <ProjectItem key={`${filter}-${p.id}`} project={p} />
      ))}
    </section>
  );
}
