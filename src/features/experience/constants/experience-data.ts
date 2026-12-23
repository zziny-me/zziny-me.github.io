import { Experience, ExperienceContent } from "../types";

export const EXPERIENCES: Record<"ko" | "en", Experience[]> = {
  "ko": [
    {
      "company": "㈜비단팝팝 | PopPop",
      "position": "Frontend Developer",
      "period": "2025.07 – 현재",
      "summary": "기프트카드 거래 서비스 운영 시스템 구축 및 약 140개 화면 규모의 이커머스 백오피스 개발 주도",
      "projects": [
        {
          "title": "이커머스 백오피스",
          "bullets": [
            "상품 등록·승인, 배송 정책, 정산 합의 화면 개발 및 운영자·공급사 권한별 접근 제어",
            "Turborepo 기반 모노레포 및 웹앱·백오피스 공용 디자인 시스템 구축",
            "72개 API 모듈의 호출·타입·쿼리 구조 표준화",
            "코드 리뷰 주도 및 공통 컴포넌트 설계 기준 정립"
          ]
        },
        {
          "title": "운영 자동화·성능 개선",
          "bullets": [
            "운영자가 배너와 상품을 직접 배치하는 노코드 편집기 및 미리보기 개발",
            "상품 이미지 최적화로 상품 상세 LCP 15.2초 → 4.3초 단축 (Lighthouse 모바일)",
            "회계팀과 정산 기준을 정의하고 Next.js·NestJS로 엑셀 수기 정산을 시스템화"
          ]
        }
      ],
      "skills": [
        "Next.js",
        "TypeScript",
        "Turborepo",
        "TanStack Query",
        "Zustand",
        "NestJS",
        "Prisma"
      ]
    },
    {
      "company": "레인트 | Raint",
      "position": "Frontend Developer",
      "period": "2024.06 – 2024.12",
      "summary": "GS리테일 상품·방송 관리 시스템의 XML 기반 화면을 React로 전환",
      "projects": [
        {
          "title": "상태 관리 및 렌더링 개선",
          "bullets": [
            "단일 Context에 집중된 상태를 도메인별로 분리",
            "Zustand로 컴포넌트별 상태 구독 범위를 좁혀 렌더링 시간 8초 → 0.1초 단축"
          ]
        }
      ],
      "skills": [
        "React",
        "Zustand",
        "MobX",
        "Storybook",
        "RealGrid"
      ]
    },
    {
      "company": "㈜밸런스 | Balance",
      "position": "Frontend Developer",
      "period": "2022.12 – 2024.03",
      "summary": "건강기능식품 커머스 플랫폼 초기 구축 및 운영",
      "projects": [
        {
          "title": "커머스·개발 생산성",
          "bullets": [
            "SSR·동적 메타데이터·JSON-LD 적용으로 월 자연 검색 유입 0명 → 1만 명 증가에 기여",
            "Turborepo 기반 공용 UI 패키지 구축 및 Storybook 컴포넌트 문서화",
            "마케팅팀의 콘텐츠 제작을 위한 Tiptap 기반 에디터 개선"
          ]
        }
      ],
      "skills": [
        "Next.js",
        "React",
        "Turborepo",
        "Storybook",
        "Tailwind CSS",
        "Tiptap"
      ]
    },
    {
      "company": "㈜파이러츠 | YOMANNA",
      "position": "Frontend Developer (React Native)",
      "period": "2022.05 – 2022.12",
      "summary": "요리 모임 앱 요만나의 초기 기획부터 참여해 프론트엔드 단독 개발 및 iOS 앱 출시",
      "projects": [
        {
          "title": "React Native 앱 출시",
          "bullets": [
            "React Native 앱 구조 설계 및 Redux Toolkit 기반 세션·결제 상태 관리",
            "PG 결제 및 FCM 푸시 알림 연동"
          ]
        }
      ],
      "skills": [
        "React Native",
        "Redux Toolkit",
        "FCM"
      ]
    }
  ],
  "en": [
    {
      "company": "PopPop",
      "position": "Frontend Developer",
      "period": "2025.07 – Present",
      "summary": "Led frontend development of an e-commerce back office spanning approximately 140 screens, and built operational tools for a gift-card trading service.",
      "projects": [
        {
          "title": "E-commerce back office",
          "bullets": [
            "Built product registration and approval, shipping policy and settlement agreement screens with role-based access for operators and suppliers.",
            "Built a Turborepo monorepo and shared design system for web apps and back office.",
            "Standardized request, type and query structures across 72 API modules.",
            "Led code reviews and established shared component design conventions."
          ]
        },
        {
          "title": "Operations automation and performance",
          "bullets": [
            "Built a no-code editor and preview for operators to arrange banners and products.",
            "Reduced product detail LCP from 15.2s to 4.3s through image optimization (mobile Lighthouse).",
            "Defined settlement rules with accounting and systemized spreadsheet-based settlement using Next.js and NestJS."
          ]
        }
      ],
      "skills": [
        "Next.js",
        "TypeScript",
        "Turborepo",
        "TanStack Query",
        "Zustand",
        "NestJS",
        "Prisma"
      ]
    },
    {
      "company": "Raint",
      "position": "Frontend Developer",
      "period": "2024.06 – 2024.12",
      "summary": "Migrated XML-based screens for GS Retail product and broadcast management to React.",
      "projects": [
        {
          "title": "State and rendering optimization",
          "bullets": [
            "Split the shared Context into domain-specific state.",
            "Narrowed component subscriptions with Zustand, reducing rendering time from 8s to 0.1s."
          ]
        }
      ],
      "skills": [
        "React",
        "Zustand",
        "MobX",
        "Storybook",
        "RealGrid"
      ]
    },
    {
      "company": "Balance",
      "position": "Frontend Developer",
      "period": "2022.12 – 2024.03",
      "summary": "Helped build and operate an early-stage health supplement commerce platform.",
      "projects": [
        {
          "title": "Commerce and developer productivity",
          "bullets": [
            "Contributed to monthly organic search traffic growth from 0 to 10,000 through SSR, dynamic metadata and JSON-LD.",
            "Built shared UI packages with Turborepo and documented components in Storybook.",
            "Improved a Tiptap editor for marketing content production."
          ]
        }
      ],
      "skills": [
        "Next.js",
        "React",
        "Turborepo",
        "Storybook",
        "Tailwind CSS",
        "Tiptap"
      ]
    },
    {
      "company": "Pirates | YOMANNA",
      "position": "Frontend Developer (React Native)",
      "period": "2022.05 – 2022.12",
      "summary": "Joined the cooking meetup app from initial planning, developed the frontend independently and launched on iOS.",
      "projects": [
        {
          "title": "React Native app launch",
          "bullets": [
            "Designed the app structure and managed session and payment state with Redux Toolkit.",
            "Integrated payment processing and FCM push notifications."
          ]
        }
      ],
      "skills": [
        "React Native",
        "Redux Toolkit",
        "FCM"
      ]
    }
  ]
};

export const EXPERIENCE_CONTENT: Record<"ko" | "en", ExperienceContent> = {
  "ko": {
    "title": "경력",
    "subtitle": "커머스와 운영 도구, 모바일 서비스에서 맡았던 역할과 결과입니다.",
    "keyAchievements": "주요 성과"
  },
  "en": {
    "title": "Experience",
    "subtitle": "My responsibilities and results across commerce, operational tools, and mobile products.",
    "keyAchievements": "Highlights"
  }
};
