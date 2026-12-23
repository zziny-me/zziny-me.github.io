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
        {p.id === "seonnyeomong"
          ? ko
            ? "결제 완료 201건 · 2026.09–12"
            : "201 payments · Sep–Dec 2026"
          : p.id === "admin-initial-setup"
            ? ko
              ? "화면 약 140개 · API 모듈 72개"
              : "~140 screens · 72 API modules"
            : p.tags.slice(0, 3).join(" / ")}
      </span>
      <ArrowUpRight />
    </Link>
  );
}
