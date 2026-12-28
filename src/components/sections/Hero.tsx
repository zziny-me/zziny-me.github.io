"use client";
import { ABOUT_TEXTS } from "@/features/about/constants/about-data";
import { PixelZ } from "./PixelZ";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/components/language-provider";

const results = [
  {
    id: "product-lcp",
    title: { ko: "상품 상세 LCP", en: "Product page LCP" },
    value: <>15.2s<span>→</span>4.3s</>,
    source: "PopPop · Lighthouse mobile",
  },
  {
    id: "ai-saju-report",
    title: { ko: "유료 결제", en: "Paid transactions" },
    value: "200+",
    source: {
      ko: "AI 사주 리포트 서비스 · 2026.09.18–12.21",
      en: "AI Saju · 2026.09.18–12.21",
    },
  },
  {
    id: "seo-growth",
    title: { ko: "SEO 월 클릭수", en: "Monthly SEO clicks" },
    value: <>0<span>→</span>10,000</>,
    source: "Balance · Google Search Console",
  },
];

export function Hero() {
  const { language } = useLanguage();
  return (
    <section className="container intro">
      <div className="cover">
        <div>
          <h1 aria-label="Frontend Developer">
            <em>Frontend</em>
            <em>Developer<span>.</span></em>
          </h1>
          <p className="max-w-[58%] text-balance">
            <strong>{ABOUT_TEXTS[language].headline}</strong>
          </p>
        </div>
        <PixelZ />
      </div>
      <div className="results">
        {results.map(({ id, title, value, source }) => (
          <Link key={id} href={"/?project=" + id + "#projects"} scroll={false}>
            <div>
              {title[language]}
              <ArrowUpRight size={18} />
            </div>
            <b>{value}</b>
            <small>{typeof source === "string" ? source : source[language]}</small>
          </Link>
        ))}
      </div>
    </section>
  );
}
