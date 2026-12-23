"use client";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MousePointer2 } from "lucide-react";
import { useLanguage } from "@/components/language-provider";

const results = [
  [
    "product-lcp",
    "15.2s",
    "4.3s",
    "상품 상세 LCP",
    "Product page LCP",
    "PopPop · Mobile Lighthouse",
  ],
  [
    "react-context-optimization",
    "8s",
    "0.1s",
    "모달 렌더링",
    "Modal rendering",
    "GS Retail · React",
  ],
  [
    "seo-growth",
    "0",
    "10,000",
    "월 자연 검색 유입 증가에 기여",
    "Monthly organic visits · contributed",
    "BALANCE · SEO",
  ],
];
export function Hero() {
  const ko = useLanguage().language === "ko";
  return (
    <section className="container intro">
      <div className="cover">
        <div>
          <h1>
            Frontend
            <br />
            Developer<span>.</span>
          </h1>
          <p>
            {ko ? (
              <>
                <strong>장혜진</strong>입니다. React와 Next.js로 커머스 서비스를
                만듭니다. <br />
                상품 상세 페이지의 로딩 시간을 줄이고 수기 정산을
                시스템화했습니다.
              </>
            ) : (
              <>
                I’m <strong>Hyejin Jang</strong>. I build commerce tools with
                React and Next.js, <br />
                from faster product pages to settlement workflows.
              </>
            )}
          </p>
        </div>
        <div className="sculpture" aria-hidden="true">
          <Image
            priority
            src="/assets/knot.png"
            width={1004}
            height={1025}
            alt=""
          />
          <span>
            <MousePointer2 size={34} fill="currentColor" stroke="white" />
            zziny
          </span>
        </div>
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
