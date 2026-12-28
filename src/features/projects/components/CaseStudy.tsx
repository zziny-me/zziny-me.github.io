import Link from "next/link";
import Image from "next/image";
import {
  FEATURED,
  readingOrder,
  projectPreview,
} from "../constants/project-data";
import { ArrowRight, ArrowLeft, Maximize2 } from "lucide-react";
import { useLanguage } from "@/components/language-provider";
import type { Project, Study } from "../types";
import BackofficeDemo from "./backoffice/BackofficeDemo";
import { ModuleEditor, PerformanceChart, StateMap } from "./CaseVisuals";
import "./case-study.css";

function Highlights({ id, ko }: { id: string; ko: boolean }) {
  const metrics: Record<string, string[][]> = {
    "admin-initial-setup": [
      [ko ? "약 140개" : "~140", ko ? "백오피스 화면" : "Back-office screens"],
      ["72", ko ? "표준화한 API 모듈" : "Standardized API modules"],
    ],
    "no-code-builder": [
      [
        ko ? "구성 → 미리보기 → 설정" : "Build → Preview → Configure",
        ko
          ? "개발·배포 없이 운영자가 직접 전시 변경"
          : "Operators can edit the storefront without a deployment",
      ],
    ],
    "product-lcp": [
      ["15.2s → 4.3s", ko ? "상품 상세 LCP" : "Product page LCP"],
      [
        "55 → 73",
        ko
          ? "성능 점수 · 운영 환경 Lighthouse 모바일"
          : "Performance · Production Lighthouse mobile",
      ],
    ],
    "react-context-optimization": [
      [
        "8s → 0.1s",
        ko
          ? "버튼 클릭부터 모달 표시까지 직접 측정"
          : "Measured in code from button click to modal display",
      ],
    ],
    "seo-growth": [
      [
        "0 → 10,000",
        ko
          ? "월 클릭수 증가에 기여 · Google Search Console"
          : "Contributed to monthly click growth · Google Search Console",
      ],
    ],
    "ai-saju-report": [
      [
        "200+",
        ko
          ? "유료 결제 · 2026.09.18 – 2026.12.21"
          : "Paid transactions · Sep 18 – Dec 21, 2026",
      ],
    ],
  };
  if (!metrics[id]) return null;
  return (
    <div className="cs-highlights">
      {metrics[id]?.map(([value, label]) => (
        <div key={value}>
          <strong>{value}</strong>
          <span>{label}</span>
        </div>
      ))}
    </div>
  );
}

function topics(id: string, cases: Study[], ko: boolean) {
  if (id === "ai-saju-report") {
    const { problem, solution } = cases[0];
    return (
      ko
        ? [
            "구매 흐름 분석과 설문 복원",
            "모바일 입력과 비회원 결제",
            "대화형 설문과 모듈형 리포트",
          ]
        : [
            "Purchase funnel and survey recovery",
            "Mobile input and guest checkout",
            "Conversation and modular reports",
          ]
    ).map((title, i) => ({
      title,
      problem: i === 0 ? problem : "",
      solution: solution.slice(i * 2, i * 2 + 2),
      achievements: [] as string[],
    }));
  }
  if (id === "product-lcp") {
    const { solution, achievements, problem } = cases[0];
    return [
      {
        title: ko
          ? "메인 · 한글 웹폰트와 배너"
          : "Homepage · Fonts and banners",
        problem: "",
        solution: solution.slice(0, 1),
        achievements: achievements.slice(0, 1),
      },
      {
        title: ko
          ? "상품 상세 · 캐러셀 이미지"
          : "Product page · Carousel images",
        problem,
        solution: solution.slice(1),
        achievements: achievements.slice(1),
      },
    ];
  }
  return cases;
}

export function CaseStudy({ project }: { project: Project }) {
  const { language } = useLanguage();
  const ko = language === "ko";
  const id =
    project.id === "storybook-design-system" ? "seo-growth" : project.id;
  const admin = id === "admin-initial-setup";
  const image = project.gallery?.[0];
  const { story } = project;
  const position = readingOrder.indexOf(id);
  const neighbor = (step: number) =>
    FEATURED[language].find(
      (p) =>
        p.id ===
        readingOrder[
          (position + step + readingOrder.length) % readingOrder.length
        ]
    )!;
  const previous = neighbor(-1);
  const next = neighbor(1);

  const renderShot = (image: NonNullable<Project["gallery"]>[number]) => (
    <figure className="cs-shot">
      <a
        href={image.src}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={
          ko ? "새 탭에서 화면 확대" : "Open full image in a new tab"
        }
      >
        <Image
          src={image.src}
          width={image.width}
          height={image.height}
          alt={image.alt}
          priority={id === "seo-growth"}
        />
        <Maximize2 size={18} />
      </a>
      {!story && <figcaption>
        {id === "seo-growth"
          ? ko
            ? "마케팅팀이 직접 콘텐츠를 발행하는 Tiptap 에디터"
            : "Tiptap publishing editor for the marketing team"
          : image.alt}
      </figcaption>}
    </figure>
  );

  return (
    <article
      className={"case-study" + (admin ? " cs-wide" : "")}
      data-case={id}
    >
      <div className="cs-route">
        <Link className="cs-back" href="/#projects">
          <ArrowLeft size={16} />
          {ko ? "프로젝트 목록" : "Back to projects"}
        </Link>
        <span>
          {String(position + 1).padStart(2, "0")} /{" "}
          {String(readingOrder.length).padStart(2, "0")}
        </span>
      </div>
      <header className="cs-intro">
        <div className="cs-cap">
          {project.company || project.type}
          {project.period && <> <span>／</span> {project.period}</>}
        </div>
        <h1>{project.title}</h1>
        {story ? (
          <div className="cs-story">
            <p className="whitespace-pre-line">{story.opening}</p>
            <p><strong>{story.question}</strong></p>
            <p>{story.closing}</p>
          </div>
        ) : (
          <>
            <p>{project.description}</p>
            <div className="cs-role">
              <strong>{project.contribution}</strong>
              <span>{project.tags.join(" · ")}</span>
            </div>
          </>
        )}
      </header>
      <Highlights id={id} ko={ko} />
      {admin && <BackofficeDemo />}
      {id === "product-lcp" && <PerformanceChart ko={ko} />}
      {id === "no-code-builder" && <ModuleEditor ko={ko} />}
      {id === "react-context-optimization" && <StateMap ko={ko} />}
      {image && renderShot(image)}
      {story?.sections?.map((section) => (
        <section className="cs-story-section" key={section.title}>
          <h2>{section.title}</h2>
          <p>{section.body}</p>
          {section.image && renderShot(section.image)}
        </section>
      ))}
      {story && (
        <div className="cs-role">
          {project.contribution && <strong>{project.contribution}</strong>}
          <span>{project.tags.join(" · ")}</span>
        </div>
      )}
      {project.link && project.link !== "#" && (
        <a
          href={project.link}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-flex items-center gap-1 font-semibold text-primary underline underline-offset-4"
        >
          {story?.linkLabel ?? (ko ? "서비스 바로가기" : "Live site")} ↗
        </a>
      )}
      {project.cases && <div className="cs-notes">
        {topics(id, project.cases ?? [], ko).map((study, index) => (
          <section key={study.title}>
            <h2>
              <span>0{index + 1}</span>
              {study.title}
            </h2>
            <div>
              {study.problem && <p>{study.problem}</p>}
              <ul>
                {study.solution.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
              {study.achievements.length > 0 && (
                <div className="cs-outcome">
                  <strong>{ko ? "결과" : "Outcome"}</strong>
                  {study.achievements.map((item) => (
                    <p key={item}>{item}</p>
                  ))}
                </div>
              )}
            </div>
          </section>
        ))}
      </div>}
      <nav
        className="cs-nav"
        aria-label={ko ? "프로젝트 탐색" : "Project navigation"}
      >
        <Link href={"/projects/" + previous.id + "/"}>
          <span>
            <ArrowLeft size={16} />
            {ko ? "이전 프로젝트" : "Previous project"}
          </span>
          <strong>{previous.title}</strong>
        </Link>
        <Link href={"/projects/" + next.id + "/"}>
          <span>
            {ko ? "다음 프로젝트" : "Next project"}
            <ArrowRight size={16} />
          </span>
          <strong>{next.title}</strong>
          <Image src={projectPreview(next)} width={132} height={80} alt="" />
        </Link>
      </nav>
    </article>
  );
}
