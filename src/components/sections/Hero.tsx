"use client";
import { ABOUT_TEXTS } from "@/features/about/constants/about-data";
import { Knot } from "./Knot";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/components/language-provider";

const results = [
  [
    "product-lcp",
    "15.2s",
    "4.3s",
    "상품 상세 LCP",
    "Product page LCP",
    "PopPop · Lighthouse mobile",
  ],
  [
    "react-context-optimization",
    "8s",
    "0.1s",
    "버튼 클릭 → 모달 표시",
    "Click to modal display",
    "Raint · GS Retail",
  ],
  [
    "seo-growth",
    "0",
    "10,000",
    "구글 검색 월 클릭수 증가에 기여",
    "Monthly Google Search clicks · contributed",
    "Balance · Google Search Console",
  ],
];
export function Hero() {
  const { language } = useLanguage();
  const ko = language === "ko";
  return (
    <section className="container intro">
      <div className="cover">
        <div>
          <h1>
            Frontend
            <br />
            Developer<span>.</span>
          </h1>
          <p className="max-w-[58%] text-balance">
            <strong>{ABOUT_TEXTS[language].headline}</strong>
          </p>
        </div>
        <Knot />
      </div>
      <div className="results">
        {results.map(([id, start, end, title, en, source]) => (
          <Link key={id} href={"/?project=" + id + "#projects"} scroll={false}>
            <div>
              {ko ? title : en}
              <ArrowUpRight size={18} />
            </div>
            <b>
              {start}
              <span>→</span>
              {end}
            </b>
            <small>{source}</small>
          </Link>
        ))}
      </div>
    </section>
  );
}
