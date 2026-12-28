"use client";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { Project } from "../types";
import { useLanguage } from "@/components/language-provider";

export function projectHighlight(p: Project, ko: boolean) {
  const highlights: Record<string, string> = {
    "admin-initial-setup": ko
      ? "화면 약 140개 · API 모듈 72개"
      : "~140 screens · 72 API modules",
    "product-lcp": ko
      ? "메인 13.5초 → 8.4초 · 상세 15.2초 → 4.3초"
      : "Home 13.5s → 8.4s · Product 15.2s → 4.3s",
    "react-context-optimization": ko
      ? "EP 프론트엔드 단독 개발 · 모달 8초 → 0.1초"
      : "Sole EP frontend developer · Modal 8s → 0.1s",
    "seo-growth": ko
      ? "월 클릭수 0회 → 1만 회 · Google Search Console"
      : "0 → 10,000 monthly clicks · Google Search Console",
    "ai-saju-report": ko
      ? "유료 결제 200건 이상 · 2026.09.18 – 12.21"
      : "200+ paid transactions · Sep 18 – Dec 21, 2026",
  };
  return highlights[p.id] ?? p.tags.slice(0, 3).join(" / ");
}

export function ProjectItem({ project: p }: { project: Project }) {
  const ko = useLanguage().language === "ko";
  return (
    <Link
      className="work-row"
      href={"/?project=" + p.id + "#projects"}
      scroll={false}
    >
      <small>{p.company || p.type}</small>
      <strong>{p.title}</strong>
      <span>{projectHighlight(p, ko)}</span>
      <ArrowUpRight />
    </Link>
  );
}
