"use client";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { Project } from "../types";
import { useLanguage } from "@/components/language-provider";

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
      <span>
        {p.id === "ai-saju-report"
          ? ko
            ? "유료 결제 200건 이상"
            : "200+ paid transactions"
          : p.id === "admin-initial-setup"
            ? ko
              ? "화면 약 140개 · API 모듈 72개"
              : "~140 screens · 72 API modules"
            : p.id === "zziny-tools"
              ? p.period
              : p.id === "seo-growth"
                ? "Google Search Console"
                : p.id === "product-lcp"
                  ? ko
                    ? "메인 13.5초 → 8.4초 · 상세 15.2초 → 4.3초"
                    : "Home 13.5s → 8.4s · Product 15.2s → 4.3s"
                  : p.tags.slice(0, 3).join(" / ")}
      </span>
      <ArrowUpRight />
    </Link>
  );
}
