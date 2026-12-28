"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/components/language-provider";
import { FEATURED } from "@/features/projects/constants/project-data";
import { portfolioExperience } from "@/features/projects/constants/case-studies";
import { ExperienceItem } from "@/features/experience/components/ExperienceItem";

const highlights = {
  ko: [
    "소셜 커머스 웹앱과 백오피스의 초기 아키텍처를 설계하고 약 140개 화면의 백오피스 개발을 주도했습니다.",
    "GS리테일 홈쇼핑 관리 화면의 React 전환에 참여하고 제휴 채널 관리 시스템(EP)의 프론트엔드를 단독 개발했습니다.",
    "건강기능식품 쇼핑몰의 고객용 웹을 전면 리뉴얼하고 마케팅팀을 위한 콘텐츠 발행 도구를 개발했습니다.",
    "요리 소모임 앱 요만나의 초기 기획에 참여하고 프론트엔드를 단독 개발해 App Store 심사와 iOS 배포까지 맡았습니다.",
  ],
  en: [
    "I designed the initial storefront and back-office architecture and led development of roughly 140 back-office screens.",
    "I helped migrate GS Retail’s home shopping tools to React and built the partner channel frontend (EP) on my own.",
    "I rebuilt the storefront for a health supplement marketplace and developed publishing tools for the marketing team.",
    "I helped plan YOMANNA, built the app as its sole frontend developer and handled App Store review and iOS release.",
  ],
};

export function Experience() {
  const { language } = useLanguage();
  const ko = language === "ko";

  const labels: Record<string, string> = {
    "admin-initial-setup": ko ? "백오피스 2.0" : "Backoffice 2.0",
    "no-code-builder": ko ? "노코드 전시 편집기" : "No-code editor",
    "product-lcp": ko ? "LCP 개선" : "LCP optimization",
    "react-context-optimization": ko ? "GS리테일 EP와 모달 성능 개선" : "GS Retail EP and modal performance",
    "seo-growth": ko ? "검색 유입 개선과 웹 리뉴얼" : "Search growth and storefront rebuild",
  };

  return (
    <section id="experience" className="w-full bg-secondary/30 py-14 sm:py-20">
      <div className="container">
        <div className="border-t border-foreground/15 pt-5">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-muted-foreground">
            02 — experience
          </p>
          <h2 className="mt-8">{ko ? "경력" : "Experience"}</h2>
        </div>
        <div className="mt-10 sm:mt-14">
          {portfolioExperience(language).map((job, index) => (
            <ExperienceItem
              key={job.company}
              experience={job}
              highlight={highlights[language][index]}
              current={index === 0}
              projects={FEATURED[language]
                .filter((project) => project.company === job.company)
                .map(({ id, title }) => ({ id, label: labels[id] ?? title }))}
            />
          ))}
        </div>
        <Link
          className="group mt-9 inline-flex items-center gap-2 border-b border-current pb-1 font-semibold hover:text-primary"
          href="/resume/"
        >
          {ko ? "이력서 자세히 보기" : "View full résumé"}
          <ArrowUpRight size={18} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </Link>
      </div>
    </section>
  );
}
