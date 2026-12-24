import { Experience, ExperienceContent } from "../types";

export const EXPERIENCES: Record<"ko" | "en", Experience[]> = {
  "ko": [
    {
      "company": "㈜비단팝팝 (PopPop)",
      "position": "Frontend Developer",
      "period": "2025.07 – 현재",
      "summary": "소셜 커머스 플랫폼 팝팝의 웹앱·백오피스 프론트엔드 아키텍처 설계 및 구축과 약 140개 화면 규모의 백오피스 개발 주도",
      "projects": [
        {
          "title": "웹앱·백오피스 아키텍처",
          "bullets": [
            "Turborepo 기반 모노레포를 구축하고 디자인 시스템·API 클라이언트·유틸리티를 공용 패키지로 분리",
            "API 호출과 요청·응답 타입, TanStack Query 기반 조회·변경 로직을 분리하고 72개 API 모듈에 공통 설계 규칙 적용",
            "기획자와 업무 정책 및 예외 조건을 구체화하고 운영자와 직접 소통하며 멀티탭, 검색 상태 복원, 세션 만료 사전 안내 등 UX 개선 주도"
          ]
        },
        {
          "title": "운영 도구와 커머스 성능 개선",
          "bullets": [
            "운영자가 쇼핑몰 화면을 직접 구성하고 미리 볼 수 있는 노코드 전시 편집기 설계·개발",
            "커머스 메인 페이지 리뉴얼 및 웹폰트·이미지 최적화로 메인 LCP 13.5초 → 8.4초, 상품 상세 LCP 15.2초 → 4.3초 단축 (운영 환경, Lighthouse 모바일)",
            "회계팀과 거래 유형별 정산 기준 및 예외 조건을 정의하고, 엑셀 수기 집계를 대체하는 정산 API 및 관리 화면 개발"
          ]
        }
      ],
      "skills": [
        "TypeScript",
        "React",
        "Next.js",
        "TanStack Query",
        "TanStack Table",
        "Turborepo",
        "NestJS"
      ]
    },
    {
      "company": "레인트",
      "position": "Frontend Developer",
      "period": "2024.06 – 2024.12",
      "summary": "GS리테일 홈쇼핑 상품·방송 관리 시스템의 React 전환 및 신규 기능 개발",
      "projects": [
        {
          "title": "제휴 채널 관리와 모달 성능 개선",
          "bullets": [
            "외부 제휴 채널의 상품 연동·배치 모니터링·판매 실적 관리 시스템(EP) 프론트엔드 단독 개발",
            "단일 Context에 집중된 상태를 도메인별로 분리하고 Zustand로 구독 범위를 최적화해 모달 표시 시간 8초 → 0.1초 단축"
          ]
        }
      ],
      "skills": [
        "React",
        "Zustand"
      ]
    },
    {
      "company": "㈜밸런스 (Balance)",
      "position": "Frontend Developer",
      "period": "2022.12 – 2024.03",
      "summary": "건강기능식품 커머스 플랫폼의 고객용 웹 전면 리뉴얼 및 백오피스 개발",
      "projects": [
        {
          "title": "검색 최적화와 커머스 리뉴얼",
          "bullets": [
            "마케터와 키워드 전략을 수립하고 SSR·동적 메타데이터·JSON-LD를 적용해 구글 검색 월 클릭수 0회 → 1만 회 증가에 기여",
            "마케팅팀이 SEO 콘텐츠를 직접 제작할 수 있도록 기존 텍스트 입력 기능을 Tiptap 기반 에디터로 고도화",
            "고객용 웹을 Next.js 12(Pages Router)에서 Next.js 14(App Router)로 마이그레이션",
            "Tailwind CSS 도입을 제안하고 공용 UI 컴포넌트 개발 및 Storybook 문서화"
          ]
        }
      ],
      "skills": [
        "Next.js",
        "Tiptap",
        "Tailwind CSS",
        "Storybook"
      ]
    },
    {
      "company": "㈜파이러츠 (YOMANNA)",
      "position": "Frontend Developer (React Native)",
      "period": "2022.05 – 2022.12",
      "summary": "요리 소모임 플랫폼 요만나의 초기 기획부터 프론트엔드 단독 개발, App Store 심사 및 배포까지 담당",
      "projects": [
        {
          "title": "React Native 앱 출시",
          "bullets": [
            "React Native 기반 앱 구조 설계 및 모임 개설·참여 신청 등 핵심 기능 구현",
            "Redux Toolkit 기반 세션·결제 상태 관리 및 Sendbird 채팅·PG 결제·FCM 푸시 알림 연동"
          ]
        }
      ],
      "skills": [
        "React Native",
        "Redux Toolkit",
        "Sendbird",
        "FCM"
      ]
    }
  ],
  "en": [
    {
      "company": "PopPop",
      "position": "Frontend Developer",
      "period": "2025.07 – Present",
      "summary": "Designed and built the frontend architecture for PopPop’s social commerce web app and back office. Led development of the back office across approximately 140 screens.",
      "projects": [
        {
          "title": "Web app and back-office architecture",
          "bullets": [
            "Set up a Turborepo monorepo with shared packages for the design system, API client and utilities.",
            "Separated API calls, request and response types, and TanStack Query queries and mutations. Applied the same conventions across 72 API modules.",
            "Clarified business rules and exceptions with planners and worked directly with operators to introduce multiple tabs, restore search state and warn users before sessions expired."
          ]
        },
        {
          "title": "Operations tools and commerce performance",
          "bullets": [
            "Designed and built a no-code editor for operators to assemble and preview storefront pages.",
            "Redesigned the storefront homepage and optimized web fonts and images. Production mobile Lighthouse LCP fell from 13.5s to 8.4s on the homepage and from 15.2s to 4.3s on product pages.",
            "Defined settlement rules and exceptions by transaction type with accounting and replaced manual Excel aggregation with a settlement API and admin screens."
          ]
        }
      ],
      "skills": [
        "TypeScript",
        "React",
        "Next.js",
        "TanStack Query",
        "TanStack Table",
        "Turborepo",
        "NestJS"
      ]
    },
    {
      "company": "Raint",
      "position": "Frontend Developer",
      "period": "2024.06 – 2024.12",
      "summary": "Migrated GS Retail’s home shopping product and broadcast management system to React and developed new features.",
      "projects": [
        {
          "title": "Partner channels and modal performance",
          "bullets": [
            "Sole frontend developer for the EP system, covering product synchronization, batch monitoring and sales reporting for external partners.",
            "Split a shared Context by domain and narrowed subscriptions with Zustand, cutting the time from button click to modal display from 8s to 0.1s."
          ]
        }
      ],
      "skills": [
        "React",
        "Zustand"
      ]
    },
    {
      "company": "Balance",
      "position": "Frontend Developer",
      "period": "2022.12 – 2024.03",
      "summary": "Rebuilt the customer-facing website and developed the back office for a health supplement marketplace.",
      "projects": [
        {
          "title": "Search optimization and storefront renewal",
          "bullets": [
            "Worked with marketers on keyword strategy and implemented SSR, dynamic metadata and JSON-LD, helping monthly Google Search clicks grow from 0 to 10,000 in Google Search Console.",
            "Replaced a basic text field with a Tiptap editor so marketers could publish SEO content themselves.",
            "Migrated the storefront from Next.js 12 (Pages Router) to Next.js 14 (App Router).",
            "Proposed Tailwind CSS, built shared UI components and documented them in Storybook."
          ]
        }
      ],
      "skills": [
        "Next.js",
        "Tiptap",
        "Tailwind CSS",
        "Storybook"
      ]
    },
    {
      "company": "Pirates (YOMANNA)",
      "position": "Frontend Developer (React Native)",
      "period": "2022.05 – 2022.12",
      "summary": "Led frontend development as the sole frontend engineer on YOMANNA, a cooking meetup app, from initial planning through App Store review and release.",
      "projects": [
        {
          "title": "React Native app launch",
          "bullets": [
            "Designed the React Native app architecture and built core features for creating and joining meetups.",
            "Managed sessions and payment state with Redux Toolkit and integrated Sendbird chat, a payment gateway and FCM push notifications."
          ]
        }
      ],
      "skills": [
        "React Native",
        "Redux Toolkit",
        "Sendbird",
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
