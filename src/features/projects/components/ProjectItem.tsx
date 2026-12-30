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
    "zziny-studio": ko
      ? "노코드 포트폴리오 에디터 · 템플릿 3종"
      : "No-code portfolio editor · 3 templates",
    sangjwo: ko ? "나만의 상장 만들기 · PNG 저장과 공유" : "Custom certificates · PNG export and sharing",
    "ai-saju-report": ko
      ? "유료 결제 200건 이상 · 2026.09.18 – 12.21"
      : "200+ paid transactions · Sep 18 – Dec 21, 2026",
  };
  return highlights[p.id] ?? p.tags.slice(0, 3).join(" / ");
}

export function ProjectItem({ project: p }: { project: Project }) {
  const ko = useLanguage().language === "ko";
  const metrics: Record<string, [string, string]> = {
    "product-lcp": [ko ? "상품 상세 LCP" : "Product LCP", "15.2s → 4.3s"],
    "react-context-optimization": [
      ko ? "모달 표시" : "Modal display",
      "8s → 0.1s",
    ],
    "seo-growth": [ko ? "월 클릭수" : "Monthly clicks", "0 → 10,000"],
  };
  const [label, value] = metrics[p.id] ?? ["", projectHighlight(p, ko)];
  return (
    <Link className="work-row" href={"/projects/" + p.id + "/"}>
      <small>{p.company || p.type}</small>
      <strong>{p.title}</strong>
      <span>
        {label} <b>{value}</b>
      </span>
      <ArrowUpRight />
    </Link>
  );
}
