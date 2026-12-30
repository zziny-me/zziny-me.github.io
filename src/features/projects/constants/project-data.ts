import { Project, ProjectContent } from "../types";
import { LATEST_PROJECTS } from "./latest-projects";

import { featuredProjects } from "./case-studies";

// Keep previously published links available outside Selected work.
const archived: Record<"ko" | "en", Project[]> = {
  ko: [
    {
      id: "admin-system",
      title: "수기 정산을 시스템으로",
      description:
        "회계팀과 정산 기준과 예외 조건을 정의하고, 엑셀 중심의 수기 업무를 서버부터 관리자 화면까지 하나의 시스템으로 전환했습니다.",
      tags: ["Next.js", "Tailwind CSS", "Zustand", "NestJS"],
      link: "#",
      github: "#",
      type: "회사 프로젝트",
      imageUrl: "/assets/projects/admin-system.svg",
      company: "PopPop",
      period: "약 3주",
      contribution: "기여도 80%",
      icon: "💳",
      gallery: [
        {
          src: "/assets/projects/settlement/admin-sanitized.png",
          alt: "민감 정보를 가린 정산 관리 화면",
          caption:
            "Settlement Admin — 거래 유형과 결제수단별 금액을 집계하고 최종 정산금을 검증합니다.",
          width: 1867,
          height: 842,
        },
      ],
      details: {
        overview:
          "회계팀이 주문·교환·선물·취소 데이터를 엑셀로 직접 취합하던 프로세스를 분석하고, 결제수단별 금액부터 공급가·수수료·플랫폼 매출·최종 정산금까지 한 화면에서 검증하는 시스템으로 전환했습니다.",
        role: [
          "Next.js 기반 프론트엔드/백엔드(BFF) 구현",
          "정산 로직 설계 및 구현",
          "데이터 시각화 및 UI 개발",
        ],
        stack: ["Next.js", "Tailwind CSS", "Zustand", "NestJS"],
        features: [
          "구매·교환·구매선물·취소 거래 유형 통합 조회",
          "기간·소싱처별 필터와 사용·미사용·취소 상태 구분",
          "PG·포인트·쿠폰·교환 상품금액 및 공급가·플랫폼 매출·정산금 집계",
          "거래 상세 28개 항목과 정산 요약을 포함한 엑셀 다운로드",
        ],
        problem: [
          "구매뿐 아니라 교환·선물·취소까지 거래 유형별 금액 반영 방식이 서로 달랐음",
          "PG·포인트·쿠폰과 교환에 사용된 상품금액을 분리해 추적해야 했음",
          "취소 건의 음수 처리와 상품별 수수료율을 반영한 정산금 검증이 필요했음",
        ],
        solution: [
          "회계팀과 거래 유형·상태·결제수단별 정산 기준과 예외 조건을 함께 정의",
          "주문과 취소, 구매확정 데이터를 집계하는 정산 API와 관리자 조회 화면 구현",
          "화면과 엑셀에서 동일한 항목과 정산 요약을 확인하도록 출력 구조 통일",
          "교환 원상품과 이벤트 상품 여부까지 추적할 수 있도록 데이터 구조 확장",
        ],
        achievements: [
          "회계팀이 별도 엑셀 계산 없이 관리자 화면에서 결제수단별 합계와 최종 정산금 확인",
          "거래 상세와 정산 요약을 엑셀로 내려받아 마감 자료로 검증할 수 있는 흐름 마련",
          "수기 취합을 반복 가능한 정산 프로세스로 전환하고 데이터 정합성 확보",
        ],
      },
    },
    {
      id: "terms-versioning",
      title: "배포 없이 관리하는 약관 버전 시스템",
      description:
        "서버에 하드코딩된 약관을 운영 도구로 분리하고, 같은 타입의 전체 개정 이력을 날짜 순으로 탐색할 수 있도록 구현했습니다.",
      tags: ["Next.js", "HTML Editor", "Version History", "Admin UX"],
      link: "#",
      github: "#",
      type: "회사 프로젝트",
      company: "PopPop",
      contribution: "기여도 100%",
      icon: "📄",
      gallery: [
        {
          src: "/assets/projects/terms-versioning/version-list.png",
          alt: "약관 타입과 시행일별 버전 목록",
          caption:
            "Version List — 타입과 시행일을 기준으로 전체 개정 이력을 관리합니다.",
          width: 2886,
          height: 1406,
        },
        {
          src: "/assets/projects/terms-versioning/edit-preview.png",
          alt: "HTML 약관 편집기와 실시간 미리보기",
          caption:
            "Edit & Preview — HTML을 편집하면서 실제 렌더링 결과를 동시에 확인합니다.",
          width: 3326,
          height: 1700,
        },
        {
          src: "/assets/projects/terms-versioning/published-result.png",
          alt: "실제 모바일 약관 화면의 이전 다음 버전 탐색",
          caption:
            "Published Result — 실제 서비스에서 시행일과 이전·다음 개정본을 탐색합니다.",
          width: 826,
          height: 1386,
        },
      ],
      details: {
        overview:
          "약관 HTML이 앱 서버에 하드코딩되어 있어 문구를 수정할 때마다 개발자가 코드를 변경하고 다시 배포해야 했으며, 이전 약관 이력도 체계적으로 확인할 수 없었습니다.",
        role: [
          "운영팀 요구사항 정의 및 약관 관리 UX 설계",
          "HTML 편집기와 실시간 미리보기 구현",
          "약관 타입·시행일 기반 버전 조회 흐름 구현",
        ],
        stack: ["Next.js", "TypeScript", "HTML Editor", "TanStack Query"],
        features: [
          "약관 타입·설명·시행일 등록",
          "HTML 실시간 편집과 동시 미리보기",
          "최신 버전 우선 목록 조회",
          "같은 약관 타입의 전체 이력 및 이전·다음 버전 탐색",
        ],
        problem: [
          "간단한 약관 문구 변경에도 앱 서버 코드 수정과 재배포 필요",
          "개정 시 기존 내용을 덮어써 과거 버전 추적이 어려움",
          "운영팀이 수정 결과를 실제 화면 형태로 확인할 방법이 없음",
        ],
        solution: [
          "약관 개정본을 기존 데이터에 덮어쓰지 않고 타입과 시행일을 가진 독립 레코드로 저장",
          "목록은 최신 항목을 우선 노출하고 상세에서는 동일 타입의 전체 버전을 조회",
          "HTML 편집기와 미리보기를 나란히 제공해 저장 전 결과를 즉시 검증",
        ],
        achievements: [
          "운영팀이 개발자 도움 없이 약관을 등록·수정하는 환경 구축",
          "약관 변경 시 앱 서버 재배포 의존도 제거",
          "동일 약관의 전체 개정 이력을 보존하고 이전·다음 버전을 탐색 가능",
        ],
      },
    },
    {
      id: "ps-learning-course",
      title: "PS Learning Course",
      description:
        "알고리즘 문제 풀이(PS)를 주차별 로드맵 + 문제 은행 + 노트/코드 기록 형태로 관리하는 개인용 학습 코스 웹앱입니다.",
      tags: ["React", "Vite", "TypeScript", "Tailwind CSS", "Zustand"],
      link: "https://ps-learning-course.vercel.app/",
      github: "https://github.com/zziny-me/ps-learning-course",
      type: "개인 프로젝트",
      company: "개인 프로젝트",
      period: "약 1주",
      contribution: "100%",
      icon: "📚",
      imageUrl: "/assets/projects/ps-learning-course.svg",
      details: {
        overview:
          "알고리즘 문제 풀이 학습을 주차별 로드맵으로 구성하고, 문제 은행/진도/노트/코드를 한 곳에서 관리할 수 있도록 만든 개인용 학습 코스 웹앱입니다.",
        role: [
          "React + Vite 기반 SPA 설계 및 구현",
          "Zustand(persist) 기반 상태/로컬 저장 구조 설계",
          "문제 상세(마크다운 노트 + 코드 에디터/하이라이트 + 복사/라인번호) UX 구현",
          "PDF 출력(브라우저 인쇄) 친화 UI 구성",
        ],
        stack: [
          "React",
          "Vite",
          "TypeScript",
          "Tailwind CSS",
          "Zustand (persist)",
          "React Router DOM",
          "Lucide React",
        ],
        features: [
          "학습 코스(홈): 전체 진행 상황 요약, 로드맵 개요, 학습 가이드",
          "주차별 계획(Weeks): 목표/포인트/체크리스트/대표 사고방식 기반 로드맵",
          "문제 은행(Problems): 전체 문제 리스트 + 검색/필터",
          "문제 상세: 마크다운 풀이 메모(보기/편집), 코드 작성/하이라이트/라인번호/복사",
          "진도 관리: TODO / DONE / RETRY 상태 및 주차/전체 진행률 표시",
          "LocalStorage 자동 저장(Zustand persist)",
        ],
        problemSolving: [
          "학습 데이터(커리큘럼/문제)와 사용자 기록(상태/노트/코드)을 분리해 정적 데이터는 코드로, 사용자 기록은 persist로 관리",
          "문제 상세에서 기록 UX가 끊기지 않도록 보기/편집 모드 전환과 저장 흐름을 단순화",
          "인쇄(PDF) 시 레이아웃이 무너지지 않도록 print 친화 스타일을 별도로 고려",
        ],
        achievements: [
          "주차별 계획과 문제 은행을 결합해 학습 흐름을 한 화면에서 관리 가능",
          "노트/코드/상태가 로컬에 자동 저장되어 재방문 시에도 학습 컨텍스트 유지",
        ],
      },
    },
    {
      id: "wealthfolio",
      title: "Wealthfolio",
      description:
        "금융 도메인에 대한 관심을 바탕으로, 흩어진 자산 현황을 한눈에 파악하기 위해 기획부터 DB 설계, 배포까지 전 과정을 주도한 풀스택 프로젝트입니다. Next.js와 Prisma를 활용해 백엔드 API를 직접 구현하고, Supabase와 연동하여 관계형 DB 구조를 설계했습니다.",
      tags: [
        "Next.js",
        "TypeScript",
        "Prisma",
        "Supabase",
        "Tailwind CSS",
        "Zustand",
      ],
      link: "https://wealthfolio-ochre.vercel.app/",
      github: "https://github.com/zziny-me/wealthfolio",
      type: "개인 프로젝트",
      company: "개인 프로젝트",
      period: "개인 프로젝트",
      contribution: "100%",
      icon: "💰",
      imageUrl: "/assets/projects/wealthfolio.svg",
      details: {
        overview:
          "금융 도메인에 대한 관심을 바탕으로, 흩어진 자산 현황을 한눈에 파악하기 위해 기획부터 DB 설계, 배포까지 전 과정을 주도한 풀스택 프로젝트입니다.",
        role: [
          "Next.js(App Router) 기반 Full-stack 설계 및 개발",
          "Prisma와 Supabase를 활용한 관계형 데이터베이스 모델링 및 연동",
          "RESTful API 설계 및 백엔드 로직 구현",
          "Recharts 기반 자산 배분 시각화 UI 구성",
        ],
        stack: [
          "Next.js (App Router)",
          "TypeScript",
          "Prisma",
          "Supabase (PostgreSQL)",
          "Tailwind CSS",
          "Zustand",
          "Recharts",
        ],
        features: [
          "통합 대시보드: 총 자산 및 자산군별 합계, 도넛 차트 시각화",
          "주식(포트폴리오): 매매 기록, 평가손익 자동 계산, 다중 통화 지원",
          "현금/예적금/보험: 자산별 상세 관리 및 만기 수령액 계산 로직",
        ],
        problemSolving: [
          "관계형 DB 설계를 통해 자산 간의 연관 관계를 정의하고 데이터 무결성 확보",
          "Prisma Client를 활용해 타입 안정성이 보장된 데이터 쿼리 환경 구축",
          "복잡한 자산 계산 로직을 서버 사이드에서 처리하여 클라이언트 부담 최소화",
        ],
        achievements: [
          "기획부터 배포까지 풀스택 E2E 개발 프로세스 완수",
          "실제 사용 가능한 수준의 개인 자산 관리 도구 구현",
        ],
      },
    },
    {
      id: "with-me",
      title: "WITH ME (네모위드미)",
      description:
        "혼자 집중하기 어려운 사람들을 위해, 다른 사람과 함께 실시간 화상 채팅과 공용 타이머로 몰입을 돕는 팀 프로젝트입니다.",
      tags: ["React", "TypeScript", "WebRTC", "Socket.io", "Styled-Components"],
      link: "",
      github: "https://github.com/Square-with-me/Square-with-me-FE",
      type: "팀 프로젝트",
      company: "항해99",
      period: "2022.02.25 ~ 2022.04.08 \n (6주)",
      contribution: "프론트엔드(React) 팀원",
      icon: "🧩",
      imageUrl: "",
      details: {
        overview:
          "실시간 화상 채팅방에서 서로의 집중을 응원하고, 공용 타이머/이모티콘/참여 기록을 통해 몰입 경험을 강화하는 서비스입니다.",
        role: [
          "React 기반 UI 구현 및 페이지 구성",
          "실시간 기능(채팅/타이머/이모티콘) 연동을 위한 이벤트 플로우 협업",
          "반응형 UI 구현 및 사용자 흐름 개선",
        ],
        stack: [
          "React",
          "TypeScript",
          "WebRTC",
          "Socket.io",
          "Styled-Components",
        ],
        features: [
          "로그인/회원가입 및 카카오 소셜 로그인",
          "실시간 화상 채팅",
          "실시간 이모티콘",
          "공용 타이머",
          "방 검색 및 카테고리별 필터링",
          "마이페이지 참여 기록 그래프",
          "뱃지 열람 및 대표 뱃지 설정",
          "반응형 웹",
        ],
        problem: [
          "타이머 신호가 중복 수신되어 공용 타이머가 정상적으로 동작하지 않는 이슈",
          "뒤로가기 등 비정상 종료 시 방 퇴장을 인식하지 못해 상태가 꼬이는 이슈",
          "입장/퇴장 시나리오에 따라 특정 유저의 비디오 스트림이 중복으로 렌더링되는 이슈",
        ],
        solution: [
          "클래스형 구현을 함수형 컴포넌트 + React Hooks 기반으로 전환하고, 타이머 값은 useRef 대신 useState로 관리해 실시간 갱신을 보장",
          "소켓을 페이지 단위 ref가 아닌 전역 상태로 관리하고(Local Storage에 방 정보가 남아있는 경우) 페이지 전환 시에도 퇴장 이벤트를 처리하도록 개선",
          "peersRef/peers 상태 업데이트 방식을 수정해 중복 stream이 setState에 누적되지 않도록 필터링/업데이트 전략을 정리",
          "초기 peers 목록을 한 번에 setState하는 방식 대신, map을 통해 개별 업데이트하여 중복 렌더를 방지",
        ],
        problemSolving: [
          "타이머 신호 중복 이슈: 클래스형 → 함수형(훅) 전환, useState 기반으로 실시간 변경 감지",
          "비정상 퇴장 인식: 소켓 연결을 전역화하고, 페이지 변화 시에도 퇴장 이벤트가 트리거되도록 구성",
          "방 내부 유저/스트림 중복: peersRef 필터링 및 setState 내부 필터링으로 중복 stream 누적 방지",
          "유저 목록 동기화: array 일괄 setState 대신 개별 업데이트로 중복 렌더 문제 완화",
        ],
        achievements: [
          "팀 단위로 실시간 기능이 포함된 서비스의 개발/협업 경험 축적",
          "발표 영상 : https://www.youtube.com/watch?v=QKoJh3oyPMs",
        ],
      },
    },
  ],
  en: [
    {
      id: "admin-system",
      title: "Admin Settlement & Payment Management System",
      description:
        "An admin system built for settlement and payment management at the request of the Finance team. Automated complex settlement logic and maximized operational efficiency through various filtering and data visualization.",
      tags: ["Next.js", "Tailwind CSS", "Zustand", "NestJS"],
      link: "#",
      github: "#",
      type: "Company Project",
      imageUrl: "/assets/projects/admin-system.svg",
      company: "PopPop",
      period: "~3 weeks",
      contribution: "80% contribution",
      icon: "💳",
      gallery: [
        {
          src: "/assets/projects/settlement/admin-sanitized.png",
          alt: "Settlement admin screen with sensitive values blurred",
          caption:
            "Settlement Admin — Aggregate payment methods and validate the final settlement amount.",
          width: 1867,
          height: 842,
        },
      ],
      details: {
        overview:
          "Needed an admin system where the Finance/Treasury team could aggregate settlement amounts based on purchase/cancellation data and verify them via UI.",
        role: [
          "Next.js based Frontend/Backend (BFF) implementation",
          "Settlement logic design and implementation",
          "Data visualization and UI development",
        ],
        stack: ["Next.js", "Tailwind CSS", "Zustand", "NestJS"],
        features: [
          "Settlement amount aggregation based on purchase/cancellation data",
          "Filtering by various criteria (purchase date, PG payment date, etc.)",
          "Aggregation and preview of settlement amounts (sales price, commission, supply price, points, coupons, etc.)",
          "CSV Excel download function",
        ],
        problem: [
          "Complex settlement calculation logic depending on purchase and cancellation status (e.g., confirmed, unsettled, cancelled)",
          "Need for filtering based on criteria desired by the finance team (purchase date vs PG payment date)",
          "Difficulty in summing up and previewing various settlement amounts (sales price, commission, supply price, points, coupons)",
        ],
        solution: [
          "Defined settlement logic in consultation with the finance team (unsettled vs settled distinction, commission rate policies)",
          "Implemented API to retrieve order/cancellation data by purchaseId and calculate settlement amounts",
          "Extracted and formatted necessary values from nested data structures for CSV and UI output",
          "Separated settlement amounts by transaction type for reconciliation",
        ],
        achievements: [
          "Enabled finance staff to check settlement results directly in UI without separate Excel calculations",
          "No errors in operation by reflecting complex cancellation/modification logic",
          "Completed data structure design compatible with future accounting automation",
        ],
      },
    },
    {
      id: "terms-versioning",
      title: "Terms Versioning Without Redeployment",
      description:
        "Moved hardcoded terms into an operations tool and enabled navigation across the complete revision history for each terms type.",
      tags: ["Next.js", "HTML Editor", "Version History", "Admin UX"],
      link: "#",
      github: "#",
      type: "Company Project",
      company: "PopPop",
      contribution: "100% ownership",
      icon: "📄",
      gallery: [
        {
          src: "/assets/projects/terms-versioning/version-list.png",
          alt: "Terms version list organized by type and effective date",
          caption:
            "Version List — Complete revision history by terms type and effective date.",
          width: 2886,
          height: 1406,
        },
        {
          src: "/assets/projects/terms-versioning/edit-preview.png",
          alt: "HTML terms editor with live preview",
          caption:
            "Edit & Preview — Edit HTML and validate the rendered result side by side.",
          width: 3326,
          height: 1700,
        },
        {
          src: "/assets/projects/terms-versioning/published-result.png",
          alt: "Published mobile terms screen with previous and next navigation",
          caption:
            "Published Result — Navigate revisions and see each effective date in the service.",
          width: 826,
          height: 1386,
        },
      ],
      details: {
        overview:
          "Terms HTML was hardcoded in the application server, so every text change required engineering work and redeployment, while previous versions were difficult to trace.",
        role: [
          "Defined requirements with operations and designed the admin UX",
          "Built the HTML editor and live preview",
          "Implemented version retrieval by terms type and effective date",
        ],
        stack: ["Next.js", "TypeScript", "HTML Editor", "TanStack Query"],
        features: [
          "Terms type, description, and effective-date management",
          "Live HTML editing and preview",
          "Newest-first terms list",
          "Previous and next navigation across all versions of the same type",
        ],
        problem: [
          "Minor wording changes required application-server updates and redeployment",
          "Overwriting content made historical revisions difficult to trace",
          "Operations could not verify the rendered result before publishing",
        ],
        solution: [
          "Stored each revision as an independent record with a type and effective date",
          "Listed newest records first and retrieved the full history for the selected type",
          "Placed the HTML editor and rendered preview side by side for immediate validation",
        ],
        achievements: [
          "Enabled operations to manage terms without engineering assistance",
          "Removed application redeployment from the terms-update workflow",
          "Preserved the complete revision history with previous and next navigation",
        ],
      },
    },
    {
      id: "ps-learning-course",
      title: "PS Learning Course",
      description:
        "A personal learning course web app for managing PS(algorithm problem solving) with weekly roadmap, problem bank, and note/code 기록.",
      tags: ["React", "Vite", "TypeScript", "Tailwind CSS", "Zustand"],
      link: "https://ps-learning-course.vercel.app/",
      github: "https://github.com/zziny-me/ps-learning-course",
      type: "Personal Project",
      period: "Personal project",
      contribution: "100%",
      icon: "📚",
      imageUrl: "/assets/projects/ps-learning-course.svg",
      details: {
        overview:
          "A personal web app that organizes algorithm problem solving into weekly roadmaps and provides a problem bank, progress tracking, and a workspace for notes and code.",
        role: [
          "Designed and implemented SPA with React + Vite",
          "Designed client-side state and persistence using Zustand (persist)",
          "Built problem detail UX: Markdown notes + code editor/highlight + copy/line numbers",
          "Implemented print-friendly layout for PDF export via browser printing",
        ],
        stack: [
          "React",
          "Vite",
          "TypeScript",
          "Tailwind CSS",
          "Zustand (persist)",
          "React Router DOM",
          "Lucide React",
        ],
        features: [
          "Home course page: overall progress summary, roadmap overview, principles/guide",
          "Weekly plans: goals, checkpoints, and curated thinking patterns",
          "Problem bank: full list with search and filtering",
          "Problem detail: Markdown memo (view/edit), code write/view with highlight and copy",
          "Progress tracking: TODO / DONE / RETRY + weekly/overall progress indicators",
          "Automatic LocalStorage persistence (Zustand persist)",
        ],
        problemSolving: [
          "Separated static learning data (curriculum/problems) from user 기록 (status/notes/code) and persisted only the user layer",
          "Kept note editing flow minimal with clear view/edit modes and predictable save behavior",
          "Considered print styles to prevent layout breaks when exporting to PDF",
        ],
        achievements: [
          "Unified weekly roadmap and problem bank to keep the learning flow consistent",
          "Preserved learning context across sessions with automatic local persistence",
        ],
      },
    },
    {
      id: "wealthfolio",
      title: "Wealthfolio",
      description:
        "A full-stack project driven by an interest in the finance domain, where I led the entire process from planning to DB design and deployment to track scattered asset statuses at a glance. I implemented backend APIs using Next.js and Prisma and designed a relational DB structure in integration with Supabase.",
      tags: [
        "Next.js",
        "TypeScript",
        "Prisma",
        "Supabase",
        "Tailwind CSS",
        "Zustand",
      ],
      link: "https://wealthfolio-ochre.vercel.app/",
      github: "https://github.com/zziny-me/wealthfolio",
      type: "Personal Project",
      company: "Personal project",
      period: "Personal project",
      contribution: "100%",
      icon: "💰",
      imageUrl: "/assets/projects/wealthfolio.svg",
      details: {
        overview:
          "A full-stack project driven by an interest in the finance domain, where I led the entire process from planning to DB design and deployment to track scattered asset statuses at a glance.",
        role: [
          "Full-stack design and development based on Next.js (App Router)",
          "Relational database modeling and integration using Prisma and Supabase",
          "RESTful API design and backend logic implementation",
          "Built asset allocation visualization UI using Recharts",
        ],
        stack: [
          "Next.js (App Router)",
          "TypeScript",
          "Prisma",
          "Supabase (PostgreSQL)",
          "Tailwind CSS",
          "Zustand",
          "Recharts",
        ],
        features: [
          "Unified Dashboard: Total assets and totals by asset class with donut chart visualization",
          "Stocks (Portfolio): Trade logs, automatic P/L calculation, multi-currency support",
          "Cash/Savings/Insurance: Detailed management per asset and maturity calculation logic",
        ],
        problemSolving: [
          "Defined relationships between assets and ensured data integrity through relational DB design",
          "Established a type-safe data querying environment using Prisma Client",
          "Minimized client-side overhead by processing complex asset calculation logic on the server side",
        ],
        achievements: [
          "Completed full-stack E2E development process from planning to deployment",
          "Implemented a production-ready personal asset management tool",
        ],
      },
    },
    {
      id: "with-me",
      title: "WITH ME (Square with me)",
      description:
        "A team project that helps people focus together through real-time video chat and a shared timer.",
      tags: ["React", "TypeScript", "WebRTC", "Socket.io", "Styled-Components"],
      link: "",
      github: "https://github.com/Square-with-me/Square-with-me-FE",
      type: "Team Project",
      company: "Square with me",
      period: "2022-02-25 ~ 2022-04-08 (6 weeks)",
      contribution: "Frontend (React) team member",
      icon: "🧩",
      imageUrl: "",
      details: {
        overview:
          "A service where users join a video chat room to encourage each other's focus, using a shared timer, reactions, and participation 기록.",
        role: [
          "Implemented UI and pages with React",
          "Collaborated on real-time event flows (chat/timer/reactions)",
          "Improved UX with responsive layout and user flow refinements",
        ],
        stack: [
          "React",
          "TypeScript",
          "WebRTC",
          "Socket.io",
          "Styled-Components",
        ],
        features: [
          "Login/Signup and Kakao social login",
          "Real-time video chat",
          "Real-time emoji reactions",
          "Shared timer",
          "Room search and category filters",
          "My page with participation charts",
          "Badges and featured badge selection",
          "Responsive web",
        ],
        problem: [
          "Duplicate timer signals caused the shared timer to behave inconsistently",
          "Leaving via abnormal navigation (e.g., back button) wasn't detected as a room exit",
          "Under certain join/leave sequences, video streams were duplicated in the UI",
        ],
        solution: [
          "Refactored from class-style implementation to functional components with React Hooks; replaced useRef with useState for timer values to ensure real-time updates",
          "Managed sockets in a global store so room exit events can be handled even across navigation changes (using persisted room info)",
          "Adjusted peersRef/peers update strategy to filter duplicates and prevent duplicated streams from being appended to state",
          "Avoided one-shot setState(array) for initial peer list; updated peers incrementally to reduce duplicate rendering",
        ],
        problemSolving: [
          "Duplicate timer signals: moved to functional hooks approach and state-driven timer updates",
          "Abnormal exit detection: global socket management + navigation-aware exit events",
          "Stream duplication: filtered via peersRef and state-level filtering to prevent duplicates",
          "Peer list sync: incremental updates instead of one-shot array assignment",
        ],
        achievements: [
          "Gained hands-on collaboration experience building a service with real-time features",
          "Troubleshooting Wiki: https://github.com/Square-with-me/Square-with-me-FE/wiki/%F0%9F%91%A9%E2%80%8D%F0%9F%92%BB-FE-%EA%B8%B0%EC%88%A0%EC%A0%81-%EB%8F%84%EC%A0%84-%EB%B0%8F-%ED%8A%B8%EB%9F%AC%EB%B8%94-%EC%8A%88%ED%8C%85-%F0%9F%94%A5",
          "FE Repo: https://github.com/Square-with-me/Square-with-me-FE",
        ],
      },
    },
  ],
};

function listedProjects(language: "ko" | "en"): Project[] {
  const tools = LATEST_PROJECTS[language].find((p) => p.id === "zziny-tools")!;
  const ko = language === "ko";
  return [
    ...featuredProjects(language),
    {
      id: "zziny-studio",
      title: "zziny studio",
      type: ko ? "개인 프로젝트" : "Personal Project",
      description: ko
        ? "템플릿을 고르고 내용을 편집해 포트폴리오를 HTML 파일 하나로 내려받는 노코드 에디터입니다."
        : "A no-code editor for customizing a portfolio and downloading it as a standalone HTML file.",
      link: ko ? "https://studio.zziny.me/" : "https://studio.zziny.me/en/",
      github: "",
      tags: ["JavaScript", "MessageChannel", "IndexedDB", "Canvas API"],
      contribution: ko ? "기획 · 디자인 · 개발" : "Product design & development",
      story: {
        opening: ko
          ? "제 포트폴리오를 본 디자이너 한 분이 자신도 비슷한 사이트를 만들고 싶었다고 하셨습니다.\nChatGPT로 직접 만들어 보니 생각보다 쉽지 않았다고요."
          : "A designer told me that seeing my portfolio made them want to build a similar site of their own. They tried using ChatGPT and found it harder than they expected.",
        question: ko
          ? "마음에 드는 디자인을 고르고 내 작업만 채워 넣으면 어떨까?"
          : "What if you could just pick a design you liked and add your work?",
        closing: ko
          ? "그 이야기를 계기로 zziny studio를 만들기 시작했습니다.\n처음에는 템플릿을 내려받을 수 있는 갤러리를 만들었는데, 이름 하나를 바꾸려 해도 코드를 열어야 했습니다.\n그래서 브라우저에서 바로 글을 쓰고 사진을 넣을 수 있는 에디터를 추가했습니다."
          : "That conversation led me to build zziny studio. I started with a gallery of downloadable templates, but even changing a name meant opening the code. So I added an editor for writing text and adding photos directly in the browser.",
        sections: [
          {
            title: ko ? "사진까지 담은 HTML 한 파일" : "A single file, photos included",
            body: ko
              ? "템플릿과 언어별 초안은 브라우저의 IndexedDB에 저장합니다. 프로젝트 사진도 기기 안에서 크기를 조절해 HTML에 넣습니다. 내려받은 파일은 별도 설치 없이 브라우저에서 열 수 있고, 스튜디오에 다시 접속할 필요도 없습니다."
              : "IndexedDB keeps a separate draft for each template and language. Photos are resized locally and embedded in the HTML. The downloaded portfolio opens in a browser without installation or a connection to Studio.",
          },
        ],
        linkLabel: ko ? "zziny studio 갤러리 보기" : "Explore the zziny studio gallery",
      },
    },
    {
      ...tools,
      contribution: tools.details?.role.join(" · "),
      story: {
        opening: ko
          ? "리뷰 블로그를 쓰다 보면 짧은 영상을 GIF로 바꿀 일이 자주 생깁니다.\n그때마다 ChatGPT에 변환을 부탁했는데, 개인적인 영상까지 올리려니 망설여졌습니다."
          : "I often turn short videos into GIFs for my review blog. I used to ask ChatGPT to convert them, but I hesitated when the footage was personal.",
        question: ko ? "내 컴퓨터에서 바로 변환할 수는 없을까?" : "Could I convert them right on my computer?",
        closing: ko
          ? "그래서 FFmpeg.wasm으로 브라우저에서 바로 GIF를 만드는 변환기를 만들었습니다. 원본 영상을 서버에 올리지 않고도 원하는 구간을 골라 GIF로 저장할 수 있습니다."
          : "I built a GIF converter with FFmpeg.wasm that runs in the browser. I can select a clip and save it as a GIF without uploading the original video to a server.",
        sections: [
          {
            title: ko ? "하나의 변환기에서 여러 가지 도구로" : "From one converter to a toolkit",
            body: ko
              ? "블로그를 쓰고 개발을 하다 보니 필요한 기능이 하나둘 늘어났습니다. 매번 새 사이트를 찾는 대신 자주 쓰는 도구를 한곳에 모으기 시작했습니다. 이제는 이미지 형식을 바꾸거나 사진에 모자이크를 넣고, 한글 주소를 영문으로 바꿀 수도 있습니다."
              : "As I wrote posts and worked on development projects, I kept looking for new tools. I started bringing them together in one place. Now I can convert images, pixelate parts of a photo and turn Korean addresses into English.",
            image: {
              src: "/assets/projects/selected/tools-home.jpg",
              width: 1240,
              height: 1020,
              alt: ko ? "영상·이미지 도구와 영문 주소 변환기를 모은 지니툴 홈" : "The zziny tools directory with video, image and address tools",
            },
          },
          {
            title: ko ? "블로거들과 함께 만들어가는 지니툴" : "Building with fellow bloggers",
            body: ko
              ? "다른 블로거들과 대화하다 보면 글을 쓸 때 어떤 작업이 번거로운지 알게 됩니다. ‘이런 기능이 있으면 좋겠다’는 이야기가 나오면 AI의 도움을 받아 바로 만들어 봅니다. 누구나 자주 반복하는 일을 간편하게 끝낼 수 있는 도구 모음이 목표입니다."
              : "I talk with other bloggers about the tedious parts of writing a post. When someone says “I wish there were a tool for that,” I use AI to quickly try out the idea. My goal is to make everyday tasks easy for anyone to finish.",
          },
        ],
        linkLabel: ko ? "지니툴 사용해 보기" : "Try zziny tools",
      },
      description: ko
        ? "동영상·이미지 변환과 영문 주소 변환 등 일상에 필요한 무료 웹 도구를 개발·운영하고 있습니다."
        : tools.description,
      gallery: [{
        src: "/assets/projects/selected/tools-gif.jpg",
        width: 1240,
        height: 730,
        alt: ko ? "지니툴 동영상 GIF 변환기의 파일 선택 및 상세 설정 화면" : "File selection and settings in the video to GIF converter",
      }],
    },
    {
      id: "sangjwo",
      title: ko ? "상줘!" : "Sangjwo!",
      type: ko ? "개인 프로젝트" : "Personal Project",
      description: ko
        ? "“오늘도 해냈상”처럼 작은 성취를 축하하는 상장을 만들어 친구에게 보내는 웹 서비스입니다."
        : "A playful certificate maker for celebrating everyday wins with friends.",
      link: "https://sangjwo.zziny.me/",
      github: "",
      story: ko
        ? {
            opening: "2026년을 마무리하며 친구들과 한 해를 돌아봤습니다.\n다들 올해는 아무것도 한 게 없다고 하더라고요.",
            question: "그래도 각자의 자리에서 열심히 살아왔는데, 우리라도 서로를 축하해 주면 어떨까?",
            closing: "그렇게 사소한 일에도 마음껏 상을 주고받을 수 있는 ‘상줘!’를 만들었습니다.",
            linkLabel: "상장 만들러 가기",
          }
        : {
            opening: "As 2026 drew to a close, my friends and I looked back on the year. We all felt like we hadn’t accomplished much.",
            question: "We’d all worked hard in our own ways. Why not celebrate each other?",
            closing: "That’s how I came to build Sangjwo!, a place to give each other awards for even the smallest wins.",
            linkLabel: "Make a certificate",
          },
      tags: ["JavaScript", "Canvas API", "Web Share API"],
      gallery: [{
        src: "/assets/projects/selected/sangjwo-editor.jpg",
        width: 1440,
        height: 1160,
        alt: ko ? "세 가지 테마를 고르고 문구를 편집하는 상장 미리보기 화면" : "Three themes and a live preview in the certificate editor",
      }],
    },
  ];
}

export const FEATURED = {
  ko: listedProjects("ko"),
  en: listedProjects("en"),
};

export const projectCovers: Record<string, string> = {
  "admin-initial-setup": "admin.jpg",
  "zziny-studio": "studio.png",
  "ai-saju-report": "fortune.jpg",
  "no-code-builder": "builder.jpg",
  "zziny-tools": "tools.jpg",
  sangjwo: "sangjwo.jpg",
};

export function projectPreview(project: Project) {
  const cover = projectCovers[project.id];
  if (cover) return "/assets/projects/selected/" + cover;
  if (["product-lcp", "react-context-optimization"].includes(project.id))
    return "/assets/projects/selected/" + project.id + ".png";
  return project.gallery?.[0]?.src ?? "/og.png?v=3";
}

export const readingOrder = [
  ...Object.keys(projectCovers),
  ...FEATURED.ko.map(p => p.id).filter(id => !projectCovers[id]),
];

function publishedProjects(language: "ko" | "en"): Project[] {
  const cases = FEATURED[language];
  const balance = cases.find((p) => p.id === "seo-growth")!;
  return [
    ...cases,
    { ...balance, id: "storybook-design-system" },
    ...archived[language],
  ];
}

export const PROJECTS = {
  ko: publishedProjects("ko"),
  en: publishedProjects("en"),
};

export const PROJECT_CONTENT: Record<"ko" | "en", ProjectContent> = {
  ko: {
    sectionTitle: "Featured Projects",
    sectionSubtitle:
      "무엇을 만들었는지보다, 어떤 문제를 발견하고 왜 그렇게 해결했는지를 담았습니다.",
    technologies: "사용 기술",
    links: "Links",
    liveDemo: "Live Demo",
    github: "GitHub",
    overview: "개요",
    role: "역할",
    features: "주요 기능",
    problem: "문제 상황",
    solution: "해결 방안 및 구현 내용",
    achievements: "성과",
    problemSolving: "문제 해결 및 개선",
    company: "소속/프로젝트",
    period: "기간",
    contribution: "기여/범위",
  },
  en: {
    sectionTitle: "Featured Projects",
    sectionSubtitle:
      "Here are some of the projects I've worked on. Each one represents a unique challenge and a learning opportunity.",
    technologies: "Stack",
    links: "Links",
    liveDemo: "Live Demo",
    github: "GitHub",
    overview: "Overview",
    role: "Role",
    features: "Key Features",
    problem: "Problem",
    solution: "Solution",
    achievements: "Achievements",
    problemSolving: "Problem Solving",
    company: "Context",
    period: "Duration",
    contribution: "Scope",
  },
};
