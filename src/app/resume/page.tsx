"use client";

import { Button } from "@/components/ui/button";
import { Download, Mail, Globe, Github } from "lucide-react";
import { useLanguage } from "@/components/language-provider";
import Image from "next/image";

export default function ResumePage() {
  const { language } = useLanguage();

  const content = {
    ko: {
      name: "장혜진",
      title: "Frontend Developer (Full-stack Scope)",
      summary:
        "운영의 문제를 제품과 시스템으로 해결하는 Web Developer입니다. 운영팀·회계팀과 직접 요구사항을 정의하며 반복되는 수기 업무를 백오피스와 자동화 도구로 전환해 왔습니다. 프론트엔드를 넘어 API와 데이터 구조까지 함께 고려하며 문제를 끝까지 해결합니다.",
      contact: {
        email: "hziny722@naver.com",
        blog: "zinny-22.tistory.com",
        portfolio: "zziny-me.github.io",
        github: "github.com/zziny-me",
      },
      sections: {
        summary: "Summary",
        experience: "Experience",
        activities: "Activities",
        education: "Education",
        skills: "Tech Stack",
      },
      experience: [
        {
          company: "(주)비단팝팝 - PopPop",
          position: "Frontend Developer (Full-stack Scope)",
          period: "2025.07 ~ 현재",
          context:
            "블록체인 기반 기프트카드 거래 서비스의 관리 시스템을 운영하고, 신규 이커머스 프로젝트의 상품, 배송, 정산 등 운영 전반을 지원하는 백오피스와 프론트엔드 공통 아키텍처를 구축",
          summary:
            "기획과 디자인이 부재한 초기 환경에서 Next.js와 NestJS를 활용해 서비스 통합 관리자 시스템을 E2E로 구축하고, 반복되는 마케팅·운영 업무를 자동화 도구로 전환했습니다.",
          projects: [
            {
              title: "사내 업무 자동화 및 생산성 도구 개발",
              items: [
                {
                  name: "마케터를 위한 노코드 랜딩페이지 빌더",
                  contribution: "기여도 100%",
                  description:
                    "마케터가 블록을 조합해 반응형 웹을 직접 제작하도록 구현해 제작 주체를 개발자에서 마케터로 전환하고, 반복되는 프로모션 제작의 개발 의존도를 제거",
                },
                {
                  name: "약관 버전 시스템",
                  contribution: "기여도 100%",
                  description:
                    "앱 서버에 하드코딩된 약관을 HTML 실시간 편집·미리보기 도구로 전환하고, 동일 타입의 전체 개정 이력을 이전·다음 버전으로 탐색하도록 구현해 재배포 의존도 제거",
                },
              ],
            },
            {
              title: "정산·결제 관리 시스템 초기 인프라 구축",
              items: [
                {
                  name: "엑셀 수기 정산 업무의 시스템화",
                  contribution: "기여도 80%",
                  description:
                    "구매·교환·선물·취소 및 PG·포인트·쿠폰·교환 상품금액을 집계하는 정산 API와 관리자 화면을 구축하고, 거래 상세 28개 항목과 정산 요약을 엑셀로 제공",
                },
                {
                  name: "기획·디자인 부재 상황의 UI/UX 구축",
                  contribution: "기여도 100%",
                  description:
                    "Shadcn/UI 기반 관리자 화면과 디자인 기준을 직접 설계하고 Vercel 자동 배포 파이프라인을 구축해 즉시 운영 가능한 환경 마련",
                },
              ],
            },
          ],
          stack:
            "Next.js, TypeScript, Zustand, shadcn/ui, Tailwind CSS, NestJS, Storybook",
        },
        {
          company: "레인트",
          position: "Frontend Developer",
          period: "2024.06 ~ 2024.12",
          context:
            "GS리테일 상품·방송 관리 Backoffice의 React 기반 마이그레이션 프로젝트",
          summary:
            "XML 기반 대규모 시스템을 React 환경으로 마이그레이션하고, 비효율적인 상태 관리 로직을 개선해 모달 렌더링 시간을 8초에서 0.1초로 단축했습니다.",
          projects: [
            {
              title: "렌더링 성능 최적화 및 상태 관리 재설계",
              items: [
                {
                  name: "Context 구조 개선",
                  description:
                    "여러 도메인이 하나의 Context를 공유해 모달 상태 변경에도 페이지 전체가 리렌더링되는 원인을 코드에서 추적",
                },
                {
                  name: "Zustand 도입",
                  description:
                    "상태를 도메인 단위로 분리하고 필요한 컴포넌트만 구독하도록 재설계해 모달 표시 시간을 8초 → 0.1초로 단축",
                },
                {
                  name: "React 기술 공유회",
                  description:
                    "개선 사례를 바탕으로 React 렌더링 원리, Context 전파 범위와 상태 분리 기준을 팀에 공유해 같은 구조의 재발을 방지",
                },
              ],
            },
            {
              title: "대규모 레거시 시스템 전환",
              items: [
                {
                  name: "GS리테일 상품 관리",
                  contribution: "기여도 100%",
                  description:
                    "React 18 기반 데이터 집약적 엔진 페이지와 신규 기능을 전담 개발",
                },
                {
                  name: "GS리테일 방송 관리",
                  description:
                    "인프라 제약을 확인한 뒤 Next.js에서 React 16으로 신속히 전환해 일정을 준수하고 컴포넌트 기반 웹 환경으로 이관",
                },
              ],
            },
          ],
          stack:
            "TUI Grid, React 16, React 18, RealGrid, Next.js, TypeScript, Storybook, MobX",
        },
        {
          company: "주식회사 밸런스 - Balance",
          position: "Frontend Developer",
          period: "2022.12 ~ 2024.03",
          context: "건강기능식품 커머스 플랫폼 초기 구축 및 운영 고도화",
          summary:
            "초기 MVP부터 참여해 SEO로 월 자연 유입을 0명에서 10,000명으로 성장시키고, 모노레포와 디자인 시스템으로 개발 생산성을 개선했습니다.",
          projects: [
            {
              title: "검색 엔진 최적화 및 유입 증대",
              items: [
                {
                  name: "기술 SEO",
                  contribution: "기여도 100%",
                  description:
                    "시맨틱 마크업과 동적 사이트맵으로 콘텐츠의 검색 노출 기반을 만들고, 모듈형 에디터와 검색 데이터 기반 주제 제안으로 발행 프로세스를 개선해 6개월 만에 월 자연 유입 0 → 10,000명 달성",
                },
              ],
            },
            {
              title: "개발 생산성을 위한 인프라 개선",
              items: [
                {
                  name: "Mono-repo & Design System",
                  contribution: "기여도 60%",
                  description:
                    "분리된 Backoffice와 Commerce를 Turborepo로 통합하고 공통 UI·로직을 패키지화했으며 Storybook으로 컴포넌트 명세 문서화",
                },
                {
                  name: "Tiptap 콘텐츠 에디터",
                  contribution: "기여도 100%",
                  description:
                    "에디터가 텍스트·이미지·표·버튼 등을 조합하고 PC 결과를 미리보며 임시 저장·불러오기 할 수 있는 콘텐츠 제작 환경 구축",
                },
              ],
            },
          ],
          stack:
            "TanStack Query, Next.js, TypeScript, Storybook, React 16, Zustand",
        },
        {
          company: "(주)파이러츠 - YOMANNA (요만나)",
          position: "Frontend Developer (React Native)",
          period: "2022.05 ~ 2022.12",
          context:
            "요리 취향을 기반으로 사용자를 연결하는 소셜링 플랫폼의 초기 기획부터 개발까지 참여하고, 프론트엔드 1인 개발자로 iOS 앱을 출시",
          summary:
            "초기 멤버이자 프론트엔드 1인 개발자로 React Native 앱의 기획부터 iOS App Store 정식 출시까지 주도했습니다.",
          projects: [
            {
              title: "하이브리드 앱 개발 및 스토어 배포",
              items: [
                {
                  name: "React Native 앱 초기 구축",
                  contribution: "기여도 100%",
                  description:
                    "TypeScript 기반 프론트엔드 아키텍처를 설계하고 Redux Toolkit으로 사용자 세션·결제 상태를 관리해 iOS 심사와 출시 완료",
                },
              ],
            },
            {
              title: "핵심 비즈니스 기능 및 협업 프로세스",
              items: [
                {
                  name: "결제와 푸시 알림",
                  description:
                    "아임포트 PG 결제 검증·에러 처리와 FCM·Notifee 기반 채팅 및 마케팅 푸시 알림 구현",
                },
                {
                  name: "Asana 도입",
                  description:
                    "구두 요청을 티켓화하고 우선순위와 이력을 관리하는 프로세스를 정립해 요청 누락 방지",
                },
              ],
            },
          ],
          stack: "React Native, TypeScript, Redux Toolkit, Firebase (FCM)",
        },
      ],
      activities: [
        {
          name: "항해99 5기",
          role: "프론트엔드 과정 수료 및 팀 프로젝트 리딩",
          period: "2022.01 ~ 2022.04",
          description: [],
        },
        {
          name: "팀스파르타 로켓단 2~3기",
          role: "Unity 기반 하이퍼캐주얼 게임 개발",
          period: "2022.05 ~ 2022.07",
          description: [],
        },
      ],
      education: [
        {
          school: "한국방송통신대학교",
          major: "컴퓨터과학과 재학중",
          period: "2025.03 ~",
          status: "",
        },
        {
          school: "대진대학교",
          major: "국제통상학과 졸업",
          period: "2015.03 ~ 2020.03",
          status: "",
        },
        {
          school: "쑤저우대학교",
          major: "중어중문학 수료",
          period: "2016.03 ~ 2020.03",
          status: "",
        },
      ],
      skills: {
        Frontend: [
          "TypeScript",
          "JavaScript (ES6+)",
          "React",
          "Next.js (App Router)",
          "React Native",
        ],
        "State & Data": ["TanStack Query", "Zustand", "Redux Toolkit", "MobX"],
        UI: ["Tailwind CSS", "shadcn/ui", "styled-components", "Storybook"],
        "Backend & Infra": [
          "NestJS",
          "Prisma",
          "PostgreSQL",
          "Redis",
          "GitHub Actions",
          "Vercel",
        ],
        "Collaboration & Others": ["Jira", "Confluence"],
      },
      download: "PDF",
    },
    en: {
      name: "zziny",
      title: "Frontend Developer (Full-stack Scope)",
      summary:
        "A maker who implements service E2E (End-to-End) beyond the frontend. I lead everything from API design to DB modeling using Next.js and NestJS, with a strength in independently building internal automation tools and admin systems to solve repetitive inefficiencies. I focus on optimizing User Experience (UX) and introducing technologies that create business results.",
      contact: {
        email: "hziny722@naver.com",
        blog: "zinny-22.tistory.com",
        portfolio: "zziny-me.github.io",
        github: "github.com/zziny-me",
      },
      sections: {
        summary: "Summary",
        experience: "Experience",
        activities: "Activities",
        education: "Education",
        skills: "Tech Stack",
      },
      experience: [
        {
          company: "(주)비단팝팝 | PopPop",
          position: "Frontend Developer (Full-stack Scope)",
          period: "2025.07 - Present",
          context: "Blockchain-based gift card trading platform",
          summary:
            "Built an E2E admin system and internal automation tools in an early environment without dedicated product design.",
          projects: [
            {
              title: "Operations automation and settlement infrastructure",
              items: [
                {
                  name: "No-code landing-page builder",
                  contribution: "100% ownership",
                  description:
                    "Enabled marketers to build responsive pages and reduced production time to one hour.",
                },
                {
                  name: "Terms versioning",
                  contribution: "100% ownership",
                  description:
                    "Replaced hardcoded terms with live HTML editing and version history.",
                },
                {
                  name: "Settlement system",
                  contribution: "80% ownership",
                  description:
                    "Built settlement APIs and admin screens with the accounting team to replace spreadsheet workflows.",
                },
              ],
            },
          ],
          stack:
            "Next.js, TypeScript, Zustand, Shadcn/UI, Tailwind CSS, NestJS",
          description: [
            "Built service integrated administrator (Admin) systems E2E using Next.js(FE) and NestJS(BE)",
            "Led the entire process from information structure design to DB modeling and API implementation in an environment without initial planning/design",
            "Independently developed internal automation tools to maximize operational efficiency for repetitive marketing/operations tasks",
            "Established a stable operating environment and zero-downtime deployment by building an automated CI/CD pipeline based on Vercel",
          ],
        },
        {
          company: "Leint | Raint",
          position: "Freelance Frontend Engineer",
          period: "2024.06 - 2024.12",
          context: "GS Retail back-office modernization",
          summary:
            "Migrated XML systems to React and reduced modal rendering time from 8s to 0.1s.",
          projects: [],
          stack:
            "React 16, React 18, RealGrid, TUI Grid, Zustand, MobX, Storybook",
          description: [
            "Solved unnecessary re-rendering by improving monolithic context structure and introducing Zustand",
            "Improved user experience by shortening screen rendering speed from 8s to 0.1s (approx. 98% reduction)",
            "Migrated large-scale XML-based legacy back-office systems to a Modern Web environment (React, Next.js)",
          ],
        },
        {
          company: "BALANCE",
          position: "Frontend Developer",
          period: "2022.12 - 2024.03",
          context: "Health supplement commerce platform",
          summary:
            "Grew monthly organic traffic from 0 to 10,000 and improved development productivity.",
          projects: [],
          stack: "React, Next.js, Zustand, Storybook, TanStack Query, Tiptap",
          description: [
            "Achieved 10,000 monthly organic traffic (0 to 10k) through technical SEO (SSR, Dynamic Meta Tags, etc.)",
            "Eliminated code duplication and improved library management efficiency by introducing Mono-repo (Turborepo)",
            "Optimized design-development collaboration by building a Storybook-based design system",
            "Improved content production productivity by advancing a React-Tiptap based WYSIWYG editor",
          ],
        },
        {
          company: "YOMANNA",
          position: "Frontend Developer",
          period: "2022.05 - 2022.12",
          context: "Cooking-based social platform",
          summary:
            "Led the React Native frontend from planning through iOS App Store launch as a solo frontend developer.",
          projects: [],
          stack: "React Native, TypeScript, Redux Toolkit, Firebase, Notifee",
          description: [
            "Led the entire process of solo development and iOS App Store launch of a React Native-based social cooking app",
            "Built Redux Toolkit-based state management, Iamport payment module, and FCM push notification systems",
          ],
        },
      ],
      activities: [
        {
          name: "Team Sparta Rocket Dan 2nd ~ 3rd Batch",
          role: "Hyper-casual Game Development Project",
          period: "May 2022 - Jul 2022",
          description: [
            "Experience in creating hyper-casual games using Unity",
            "Experience in planning, developing, and deploying both 2D and 3D games",
          ],
        },
        {
          name: "Sparta Coding Club Hanghae99 5th Batch",
          role: "Web Developer Bootcamp - Frontend Course",
          period: "Jan 2022 - Apr 2022",
          description: [
            "Conducted 5 team projects (3 mini-projects, clone coding, final project)",
            "Led the team in the final project, gaining experience in team leading, development, and collaboration with non-developers",
          ],
        },
      ],
      education: [
        {
          school: "Korea National Open University",
          major: "Computer Science",
          period: "Mar 2025 - Present",
          status: "",
        },
        {
          school: "Daejin University",
          major: "International Trade",
          period: "Mar 2015 - Mar 2020",
          status: "Graduated",
        },
        {
          school: "Soochow University",
          major: "Chinese Language and Literature",
          period: "Mar 2016 - Mar 2020",
          status: "Certificate",
        },
      ],
      skills: {
        Frontend: [
          "Next.js",
          "React",
          "React Native",
          "TypeScript",
          "Zustand",
          "React Query",
          "Tailwind CSS",
          "Shadcn/UI",
        ],
        "Backend & Infra": [
          "NestJS",
          "Prisma",
          "Vercel",
          "GitHub Actions",
          "Git",
          "Datadog",
        ],
        Database: ["PostgreSQL", "MySQL", "Redis", "DataGrip"],
      },
      download: "Download PDF",
    },
  };

  const t = content[language];
  const aboutParagraphs =
    language === "ko"
      ? [
          "기획자와 디자이너가 없는 환경에서도 운영팀과 직접 요구사항을 정의하며 이커머스 백오피스를 구축해 왔습니다. 반복 업무를 발견하면 노코드 페이지 빌더, 약관 관리 도구, 정산 시스템과 같은 운영 도구로 전환하고, 프론트엔드를 넘어 API와 데이터 구조까지 이해하며 문제를 끝까지 해결합니다.",
          "또한 공통 컴포넌트와 디자인 시스템, API 아키텍처를 정비해 동료가 더 빠르고 일관되게 개발할 수 있는 환경을 만드는 것을 좋아합니다. SEO 작업을 통해 자연 검색 유입을 월 0명에서 10,000명으로 성장시키고, 모달 렌더링 시간을 8초에서 0.1초로 단축하는 등 기술적 선택을 실제 서비스 성과로 연결해 왔습니다.",
        ]
      : [t.summary];

  const experienceBullets =
    language === "ko"
      ? [
          [
            "기획자와 디자이너 없이 운영팀과 직접 요구사항을 정의하며 초기 백오피스를 구축하고, 현재 백오피스 2.0의 프론트엔드 개발을 주도",
            "상품 등록, 승인, 배송 정책, 주문 및 정산 등 이커머스 운영 프로세스를 관리자 시스템으로 구현",
            "노코드 페이지 빌더와 약관 관리 도구를 개발해 운영팀이 개발자 없이 콘텐츠를 관리할 수 있는 환경 구축",
            "회계팀과 정산 기준 및 예외 조건을 정의하고, 서버부터 관리자 화면까지 구현해 수기 정산 프로세스를 시스템으로 전환",
            "재사용 가능한 공통 컴포넌트를 구축하고 코드 리뷰를 주도하며 타입 설계와 디자인 시스템 기준을 정립",
          ],
          [
            "XML 기반 상품·방송 관리 화면을 React 기반 애플리케이션으로 마이그레이션",
            "Context에 집중된 상태 관리 구조를 도메인 단위로 재설계하고 Zustand를 도입해, 특정 모달의 표시 지연 시간을 8초에서 0.1초로 개선",
            "레거시 시스템의 유지보수성과 신규 기능 확장성 개선",
            "React 16과 React 18이 혼재된 환경에서 기존 서비스와 신규 화면 간 호환성을 고려해 점진적으로 전환",
          ],
          [
            "Next.js SSR, 동적 메타데이터, JSON-LD를 적용해 검색 노출 기반 구축",
            "검색 유입 데이터를 분석하며, SEO를 지속적으로 개선해 자연 검색 유입을 월 0명에서 10,000명으로 성장",
            "Turborepo 기반 모노레포와 디자인 시스템을 구축해 서비스 간 공통 UI와 로직을 재사용할 수 있는 환경 구성",
            "Storybook을 도입해 컴포넌트 명세를 문서화하고 디자이너와 협업 방식을 개선",
            "Tiptap 기반 콘텐츠 에디터를 고도화해 마케팅팀의 콘텐츠 제작 및 수정 효율성 향상",
            "프로모션 이벤트 페이지와 사용자 참여 기능의 프론트엔드 개발",
          ],
          [
            "React Native와 TypeScript 기반 모바일 애플리케이션 초기 구조 설계 및 개발",
            "Redux Toolkit 기반으로 사용자 인증과 결제 상태 관리 구조 구현",
            "PG 결제와 FCM 푸시 알림 등 핵심 기능 개발",
            "기획 단계부터 참여해 화면 흐름과 기능 요구사항을 구체화하고, 프론트엔드 1인 개발로 iOS App Store 정식 출시",
            "Asana를 도입해 개발 요청, 우선순위와 작업 이력을 관리하는 협업 프로세스 정립",
          ],
        ]
      : [
          [
            "Built the initial back-office with operations teams and led the frontend development of Backoffice 2.0.",
            "Systemized product, delivery, order, settlement, terms, and promotional content workflows.",
            "Built reusable components and established type and design-system conventions.",
          ],
          [
            "Migrated XML-based product and broadcast management screens to React.",
            "Redesigned monolithic Context state with Zustand and reduced modal rendering time from 8s to 0.1s.",
            "Shared React rendering principles and state separation guidelines with the team.",
          ],
          [
            "Built technical SEO foundations and grew monthly organic traffic from 0 to 10,000.",
            "Introduced a Turborepo monorepo, design system, Storybook, and a Tiptap content editor.",
          ],
          [
            "Designed and developed a React Native application as the sole frontend developer.",
            "Implemented payment and push notification systems and launched the iOS application.",
            "Introduced Asana to manage requests, priorities, and work history.",
          ],
        ];

  return (
    <div className="resume-page min-h-screen bg-background px-4 py-12 sm:px-6 lg:px-8 print:bg-white print:p-0">
      <div className="resume-sheet mx-auto max-w-5xl overflow-hidden border-x border-foreground/10 bg-background print:max-w-none print:border-0 print:bg-white">
        {/* Header Section */}
        <div className="p-8 sm:p-14 border-y border-foreground/15">
          <div className="mx-auto">
            <div className="grid grid-cols-[1fr_auto] gap-6">
              <div className="min-w-0">
                <h1 className="text-5xl font-semibold tracking-[-0.055em] text-foreground mb-3 sm:text-7xl">
                  {t.name}
                </h1>
                <p className="text-lg text-primary font-semibold">{t.title}</p>

                <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-muted-foreground justify-items-start">
                  <div className="flex items-center gap-2 hover:text-foreground transition-colors min-w-0">
                    <Mail className="w-4 h-4 shrink-0" />
                    <a className="truncate" href={`mailto:${t.contact.email}`}>
                      {t.contact.email}
                    </a>
                  </div>
                  <div className="flex items-center gap-2 hover:text-foreground transition-colors min-w-0">
                    <Globe className="w-4 h-4 shrink-0" />
                    <a
                      className="truncate"
                      href={`https://${t.contact.portfolio}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {t.contact.portfolio}
                    </a>
                  </div>
                  <div className="flex items-center gap-2 hover:text-foreground transition-colors min-w-0">
                    <Github className="w-4 h-4 shrink-0" />
                    <a
                      className="truncate"
                      href={`https://${t.contact.github}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {t.contact.github}
                    </a>
                  </div>
                  <div className="flex items-center gap-2 hover:text-foreground transition-colors min-w-0">
                    <Globe className="w-4 h-4 shrink-0" />
                    <a
                      className="truncate"
                      href={`https://${t.contact.blog}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {t.contact.blog}
                    </a>
                  </div>
                </div>
              </div>

              <div className="shrink-0 flex flex-col items-end gap-3">
                <div className="relative hidden h-32 w-28 overflow-hidden rounded-sm bg-secondary/40 sm:block sm:h-44 sm:w-36 print:block">
                  <Image
                    src="/assets/ziny.png"
                    alt={t.name}
                    fill
                    className="object-cover"
                    priority
                  />
                </div>
                <Button
                  asChild
                  variant="secondary"
                  className="h-auto w-32 gap-2 whitespace-normal py-2 text-center text-sm leading-snug sm:w-40 print:hidden"
                >
                  <a href="/resume-jang-hyejin.pdf" download>
                    <Download className="h-4 w-4 shrink-0" />
                    {t.download}
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </div>

        <div className="p-8 sm:p-14 space-y-16">
          {/* Summary */}
          <section>
            <h2 className="text-xs font-semibold uppercase tracking-[0.22em] text-muted-foreground mb-6">
              About Me
            </h2>
            <div className="max-w-4xl space-y-4 text-lg leading-relaxed text-foreground sm:text-xl">
              {aboutParagraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </section>

          {/* Skills */}
          <section>
            <h2 className="mb-8 border-t border-foreground/15 pt-5 text-xs font-semibold uppercase tracking-[0.22em] text-muted-foreground">
              {t.sections.skills}
            </h2>
            <div className="divide-y divide-foreground/10">
              {Object.entries(t.skills).map(([category, skills]) => (
                <div
                  key={category}
                  className="grid break-inside-avoid gap-2 py-4 first:pt-0 sm:grid-cols-[13rem_1fr]"
                >
                  <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-muted-foreground">
                    {category}
                  </h3>
                  <p className="leading-relaxed text-foreground">
                    {(skills as string[]).join(" · ")}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Experience */}
          <section>
            <h2 className="border-t border-foreground/15 pt-5 text-xs font-semibold uppercase tracking-[0.22em] text-muted-foreground mb-10">
              {t.sections.experience}
            </h2>
            <div className="resume-experience-list space-y-8">
              {t.experience.map((exp, index) => (
                <div
                  key={index}
                  className="resume-experience relative grid gap-5 border-t border-foreground/10 pt-8 first:border-t-0 first:pt-0 sm:grid-cols-[13rem_1fr]"
                >
                  <div className="mb-2">
                    <h3 className="text-xl font-bold text-foreground">
                      {exp.position}
                    </h3>
                    <div className="text-primary font-medium mb-1">
                      {exp.company}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {exp.period}
                    </div>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-foreground/70">
                      {exp.context}
                    </p>
                    <ul className="mt-4 space-y-2">
                      {experienceBullets[index].map((item) => (
                        <li
                          key={item}
                          className="grid grid-cols-[0.4rem_1fr] gap-2.5 leading-relaxed text-muted-foreground"
                        >
                          <span className="mt-2.5 h-1.5 w-1.5 rounded-full bg-primary/60" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                    <p className="mt-5 text-xs text-muted-foreground">
                      <span className="font-semibold text-foreground/80">
                        Tech Stack
                      </span>
                      {" · "}
                      {exp.stack}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Activities */}
          <section>
            <h2 className="mb-8 border-t border-foreground/15 pt-5 text-xs font-semibold uppercase tracking-[0.22em] text-muted-foreground">
              {t.sections.activities}
            </h2>
            <div className="divide-y divide-foreground/10">
              {t.activities.map((activity, index) => (
                <div
                  key={index}
                  className="grid break-inside-avoid gap-3 py-5 first:pt-0 sm:grid-cols-[13rem_1fr]"
                >
                  <div>
                    <h3 className="font-semibold text-foreground">
                      {activity.name}
                    </h3>
                    <div className="mt-1 text-sm tabular-nums text-muted-foreground">
                      {activity.period}
                    </div>
                  </div>
                  <div>
                    <p className="font-medium text-primary">{activity.role}</p>
                    {activity.description.length > 0 && (
                      <ul className="mt-2 space-y-1.5 text-muted-foreground">
                        {activity.description.map((desc, i) => (
                          <li
                            key={i}
                            className="grid grid-cols-[0.35rem_1fr] gap-2.5 leading-relaxed"
                          >
                            <span className="mt-2 h-1 w-1 rounded-full bg-primary/60" />
                            <span>{desc}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Education */}
          <section>
            <h2 className="mb-8 border-t border-foreground/15 pt-5 text-xs font-semibold uppercase tracking-[0.22em] text-muted-foreground">
              {t.sections.education}
            </h2>
            <div className="divide-y divide-foreground/10">
              {t.education.map((edu, index) => (
                <div
                  key={index}
                  className="grid break-inside-avoid gap-2 py-4 first:pt-0 sm:grid-cols-[1fr_auto] sm:items-baseline"
                >
                  <div>
                    <h3 className="font-semibold text-foreground">
                      {edu.school}
                    </h3>
                    <p className="mt-1 text-muted-foreground">
                      {edu.major}{" "}
                      {edu.status && (
                        <span className="text-sm">· {edu.status}</span>
                      )}
                    </p>
                  </div>
                  <div className="text-sm font-medium tabular-nums text-muted-foreground">
                    {edu.period}
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
