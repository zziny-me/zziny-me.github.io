import { Experience, ExperienceContent } from "../types";

export const EXPERIENCES: Record<"ko" | "en", Experience[]> = {
  ko: [
    {
      company: "(주)비단팝팝 | PopPop",
      position: "Frontend Developer (Full-stack Scope)",
      period: "2025.07 - 현재",
      summary:
        "블록체인 기반 서비스에서 이커머스 플랫폼으로 확장되는 과정에 참여해, 운영·회계팀과 상품·배송·정산 요구사항을 정의하고 백오피스 2.0의 프론트엔드 개발을 주도하고 있습니다.",
      url: "https://www.poppop.co.kr/",
      projects: [
        {
          title: "사내 업무 자동화 및 생산성 도구",
          contribution: "기여도 100%",
          bullets: [
            "마케터가 블록을 조합해 반응형 웹을 직접 제작하는 노코드 랜딩페이지 빌더를 개발해 반복되는 프로모션 제작의 개발 의존도를 제거",
            "서버에 하드코딩된 약관을 HTML 실시간 편집·미리보기 도구로 전환하고, 동일 타입의 전체 개정 이력을 이전·다음 버전으로 탐색하도록 구현",
          ],
        },
        {
          title: "정산·결제 관리 시스템 초기 인프라",
          contribution: "정산 80% · UI/UX 100%",
          bullets: [
            "구매·교환·선물·취소와 PG·포인트·쿠폰·교환 상품금액을 통합 집계하는 정산 API와 관리자 화면 구축",
            "Shadcn/UI 기반 관리자 화면과 디자인 기준을 직접 설계하고 Vercel 자동 배포 환경 구축",
            "거래 상세 28개 항목과 정산 요약을 엑셀로 제공해 회계팀이 최종 정산금을 검증하는 운영 기반 마련",
          ],
        },
      ],
      skills: [
        "Next.js",
        "TypeScript",
        "NestJS",
        "Prisma",
        "TanStack Query",
        "TanStack Table",
        "Zustand",
        "Shadcn/ui",
        "Vercel",
      ],
    },
    {
      company: "레인트 | Raint",
      position: "Frontend Developer",
      period: "2024.06 - 2024.12",
      summary:
        "GS리테일 상품/방송 백오피스의 XML 기반 레거시 시스템을 Modern Web(React, Next.js) 환경으로 전환하고, 상태 관리 최적화를 통해 노출 속도를 98% 이상 단축했습니다.",
      projects: [
        {
          title: "리액트 렌더링 상태 성능 최적화",
          contribution: "기여도 100%",
          bullets: [
            "여러 도메인이 하나의 Context를 공유해 모달 상태 변경에도 페이지 전체가 리렌더링되는 원인을 코드에서 추적",
            "상태를 도메인 단위로 분리하고 Zustand selector로 필요한 컴포넌트만 구독하도록 재설계",
            "모달 표시 시간을 8초 → 0.1초로 단축해 운영자의 업무 대기 시간 개선",
            "개선 후 기술 공유회를 열어 React 렌더링 원리, Context 전파 범위와 상태 분리 기준을 실제 사례로 공유",
          ],
        },
        {
          title: "대규모 레거시 시스템 전환",
          contribution: "기여도 100%",
          bullets: [
            "GS리테일 상품 관리의 데이터 집약적인 엔진 페이지와 신규 기능을 React 18로 전담 개발",
            "방송 관리 프로젝트의 인프라 제약을 확인한 뒤 Next.js에서 React 16으로 신속히 전환해 일정 준수",
            "XML 기반 시스템을 컴포넌트 기반 웹 환경으로 이관해 유지보수성과 확장성 확보",
          ],
        },
      ],
      skills: ["React", "Next.js", "Zustand", "MobX", "Storybook", "RealGrid"],
    },
    {
      company: "밸런스 | BALANCE",
      position: "프론트엔드 개발자",
      period: "2022.12 - 2024.03",
      summary:
        "영양제 커머스 플랫폼의 프론트엔드를 담당하며 SEO 최적화로 자연 유입 1만 명을 달성하고, 모노레포 전환 및 디자인 시스템 구축을 통해 개발 생산성을 혁신했습니다.",
      url: "https://www.balance.site/",
      projects: [
        {
          title: "SEO 최적화 및 검색 가시성 확보",
          contribution: "기여도 100%",
          bullets: [
            "시맨틱 마크업과 동적 사이트맵을 적용해 계속 생성되는 콘텐츠의 검색 엔진 발견·이해 구조 개선",
            "모듈형 콘텐츠 에디터를 구축하고 검색 데이터 기반 인기 주제를 제안해 콘텐츠 발행 속도와 검색 수요 대응 강화",
            "기술 SEO와 콘텐츠 생산 프로세스를 함께 개선해 적용 6개월 만에 월 자연 유입 0 → 10,000명 달성",
          ],
        },
        {
          title: "인프라 개선 및 디자인 시스템 구축",
          contribution: "기여도 60%",
          bullets: [
            "분리된 Backoffice와 Commerce를 Turborepo로 통합하고 공통 UI·로직을 패키지화",
            "Storybook으로 UI 명세를 문서화해 디자인·개발 간 싱크와 재사용성 개선",
          ],
        },
        {
          title: "React-Tiptap 기반 에디터 고도화",
          contribution: "기여도 100%",
          bullets: [
            "텍스트·이미지·표·버튼 등 모듈을 조합하고 PC 결과를 미리보는 콘텐츠 에디터 구축",
            "임시 저장·불러오기와 메타 정보 입력 흐름을 제공해 에디터의 콘텐츠 제작 생산성 향상",
          ],
        },
      ],
      skills: [
        "Next.js",
        "React",
        "Turborepo",
        "Storybook",
        "Tailwind CSS",
        "React-Tiptap",
      ],
    },
    {
      company: "요만나 | YOMANNA",
      position: "프론트엔드 개발자",
      period: "2022.05 - 2022.12",
      summary:
        "소셜 요리 애플리케이션의 프론트엔드 전체 설계와 주요 기능 구현을 담당하며, 기획부터 iOS 앱스토어 출시까지 전 과정을 1인 리드했습니다.",
      url: "https://apps.apple.com/kr/app/%EC%9A%94%EB%A7%8C%EB%82%98/id6444424936",
      projects: [
        {
          title: "React Native 1인 개발 및 출시",
          contribution: "기여도 100%",
          bullets: [
            "서비스 기획 단계부터 참여하여 프론트엔드 아키텍처 설계 및 구현 전 과정 주도",
            "iOS 앱스토어 심사 및 최종 출시 성공",
          ],
        },
        {
          title: "주요 비즈니스 기능 구현",
          contribution: "기여도 100%",
          bullets: [
            "Redux Toolkit을 활용한 정밀한 전역 상태 관리 및 데이터 흐름 설계",
            "Iamport 결제 모듈 연동을 통한 인앱 결제 시스템 구축",
            "FCM 기반 푸시 알림 및 실시간 알림 시스템 구현",
          ],
        },
        {
          title: "협업 프로세스 도입",
          contribution: "프로세스 제안 및 정립",
          bullets: [
            "구두 요청으로 수정 사항과 이력이 누락되는 문제를 발견하고 Asana 도입 주도",
            "개발 요청을 티켓화하고 우선순위와 이력을 관리해 요청 누락을 방지",
          ],
        },
      ],
      skills: [
        "React Native",
        "Redux Toolkit",
        "Styled-components",
        "FCM",
        "Iamport",
      ],
    },
  ],
  en: [
    {
      company: "(주)비단팝팝 | PopPop",
      position: "Frontend Developer (Full-stack Scope)",
      period: "2025.07 - Present",
      summary:
        "In an early environment without planning and design, I built an E2E service integrated administrator (Admin) system using Next.js (FE) and NestJS (BE), and independently developed internal automation tools to maximize operational efficiency for repetitive marketing/operations tasks.",
      url: "https://www.poppop.co.kr/",
      projects: [
        {
          title:
            "Service Integrated Administrator (Admin) System E2E Implementation",
          contribution: "100% ownership (FE) / 40% (BE Architecture)",
          bullets: [
            "Led the entire process from information structure design to API implementation using Next.js(FE) and NestJS(BE) in an environment without initial planning/design",
            "Ensured development productivity by deploying a shadcn/ui-based design system and defining common components",
            "Established a stable operating environment and zero-downtime deployment by building an automated CI/CD pipeline based on Vercel",
          ],
        },
        {
          title: "Internal Operations Automation Tool Development",
          contribution: "100% ownership",
          bullets: [
            "Maximizing operational efficiency by independently planning and developing internal automation tools to solve repetitive marketing and operational tasks",
          ],
        },
      ],
      skills: [
        "Next.js",
        "TypeScript",
        "Nest.js",
        "Prisma",
        "Zustand",
        "Shadcn/ui",
        "Vercel",
      ],
    },
    {
      company: "Leint",
      position: "Freelance Frontend Engineer",
      period: "2024.06 - 2024.12",
      summary:
        "Migrated GS Retail's XML-based legacy back-office systems to a Modern Web (React, Next.js) environment and reduced rendering times by over 98% through state management optimization.",
      projects: [
        {
          title: "React Rendering Performance Optimization",
          contribution: "100% contribution",
          bullets: [
            "Solved unnecessary re-rendering issues caused by a monolithic context structure by splitting state into domain units and introducing Zustand",
            "Improved user experience by shortening screen rendering speed from 8s to 0.1s",
          ],
        },
        {
          title: "Large-scale Legacy System Migration",
          contribution: "100% contribution",
          bullets: [
            "Ensured maintainability by migrating aging XML-based large-scale back-office systems to a Modern Web environment based on React and Next.js",
            "Led the design and implementation of new domains, including Engine Pages (EP)",
          ],
        },
      ],
      skills: ["React", "Next.js", "Zustand", "MobX", "Storybook", "RealGrid"],
    },
    {
      company: "BALANCE",
      position: "Frontend Developer",
      period: "2022.12 - 2024.03",
      summary:
        "Responsible for the frontend of a supplement e-commerce platform, achieving 10k monthly organic traffic through SEO optimization, and innovating development productivity by migrating to a mono-repo and building a design system.",
      url: "https://www.balance.site/",
      projects: [
        {
          title: "SEO Optimization & Search Visibility",
          contribution: "100% contribution",
          bullets: [
            "Leveraged Next.js SSR and dynamic meta tags to ensure search engine visibility",
            "Contributed to business growth by achieving 0 to 10,000 monthly organic traffic",
          ],
        },
        {
          title: "Infrastructure Improvement & Design System",
          contribution: "70% contribution",
          bullets: [
            "Introduced Mono-repo (Turborepo) to eliminate code duplication and increase library management efficiency",
            "Optimized design-development collaboration by building a Storybook-based design system",
          ],
        },
        {
          title: "React-Tiptap Based Editor Advancement",
          contribution: "90% contribution",
          bullets: [
            "Migrated from a legacy text-based editor to a React-Tiptap based WYSIWYG editor",
            "Improved content production productivity and supported the publication of SEO-optimized content",
          ],
        },
      ],
      skills: [
        "Next.js",
        "React",
        "Turborepo",
        "Storybook",
        "Tailwind CSS",
        "React-Tiptap",
      ],
    },
    {
      company: "YOMANNA",
      position: "Frontend Developer",
      period: "2022.05 - 2022.12",
      summary:
        "Responsible for the overall frontend design and implementation of key features for a social cooking application, leading the entire process from planning to iOS App Store launch as a solo developer.",
      url: "https://apps.apple.com/kr/app/%EC%9A%94%EB%A7%8C%EB%82%98/id6444424936",
      projects: [
        {
          title: "React Native Solo Development & Launch",
          contribution: "100% contribution",
          bullets: [
            "Led the entire process from frontend architecture design to implementation from the service planning stage",
            "Succesfully navigated iOS App Store review and final launch",
          ],
        },
        {
          title: "Core Business Feature Implementation",
          contribution: "100% contribution",
          bullets: [
            "Designed precise global state management and data flow using Redux Toolkit",
            "Built an in-app payment system through Iamport payment module integration",
            "Implemented FCM-based push notifications and real-time notification systems",
          ],
        },
      ],
      skills: [
        "React Native",
        "Redux Toolkit",
        "Styled-components",
        "FCM",
        "Iamport",
      ],
    },
  ],
};

export const EXPERIENCE_CONTENT: Record<"ko" | "en", ExperienceContent> = {
  ko: {
    title: "경력",
    subtitle: "제가 함께 성장해 온 팀과 제품들입니다.",
    keyAchievements: "주요 성과",
  },
  en: {
    title: "Work History",
    subtitle:
      "My professional journey and the companies I've had the privilege to work with.",
    keyAchievements: "Key Achievements",
  },
};
