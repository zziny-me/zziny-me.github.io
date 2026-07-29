"use client";

import Link from "next/link";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/components/language-provider";

const copy = {
  ko: {
    eyebrow: "Frontend Developer · Seoul",
    title: (
      <>
        운영의 문제를
        <br />
        <span className="text-primary">제품과 시스템</span>으로
        <br />
        해결합니다.
      </>
    ),
    description:
      "운영팀·회계팀과 직접 요구사항을 정의하고, 반복되는 수기 업무를 누구나 사용할 수 있는 제품으로 전환해 온 Web Developer 장혜진입니다.",
    projects: "프로젝트 보기",
    resume: "이력서 보기",
    metrics: [
      { value: "8s → 0.1s", label: "모달 렌더링 시간" },
      { value: "0 → 10K", label: "월 자연 검색 유입" },
      { value: "Dev → Ops", label: "페이지 제작 주체" },
    ],
  },
  en: {
    eyebrow: "Frontend Developer · Seoul",
    title: (
      <>
        I turn operational
        <br />
        problems into
        <br />
        <span className="text-primary">working systems.</span>
      </>
    ),
    description:
      "I'm Hyejin Jang, a web developer who defines requirements with operators and turns repetitive manual work into products people can use.",
    projects: "Selected work",
    resume: "View résumé",
    metrics: [
      { value: "8s → 0.1s", label: "Modal rendering" },
      { value: "0 → 10K", label: "Monthly organic traffic" },
      { value: "Dev → Ops", label: "Page ownership" },
    ],
  },
};

export function Hero() {
  const { language } = useLanguage();
  const content = copy[language];

  return (
    <section className="container w-full pt-24 pb-20 sm:pt-32 sm:pb-28">
      <div className="border-t border-foreground/20 pt-5">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-muted-foreground">
          {content.eyebrow}
        </p>
      </div>

      <div className="mt-10 grid gap-12 laptop:grid-cols-[1.45fr_0.55fr] laptop:items-end">
        <div>
          <h1 className="max-w-5xl text-[clamp(3rem,8vw,7.5rem)] font-semibold leading-[0.94] tracking-[-0.065em]">
            {content.title}
          </h1>
        </div>
        <div className="space-y-8 laptop:pb-2">
          <p className="text-lg leading-8 text-muted-foreground">
            {content.description}
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              href="#projects"
              className="inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-3 text-sm font-semibold text-background transition-transform hover:-translate-y-0.5"
            >
              {content.projects}
              <ArrowDownRight className="h-4 w-4" />
            </Link>
            <Link
              href="/resume"
              className="inline-flex items-center gap-2 rounded-full border border-foreground/20 px-5 py-3 text-sm font-semibold transition-colors hover:border-primary hover:text-primary"
            >
              {content.resume}
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>

      <div className="mt-20 grid border-y border-foreground/15 tablet:grid-cols-3">
        {content.metrics.map((metric, index) => (
          <div
            key={metric.label}
            className={`py-7 tablet:px-7 ${index > 0 ? "border-t border-foreground/15 tablet:border-l tablet:border-t-0" : ""}`}
          >
            <p className="text-3xl font-semibold tracking-tight">{metric.value}</p>
            <p className="mt-1 text-sm text-muted-foreground">{metric.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
