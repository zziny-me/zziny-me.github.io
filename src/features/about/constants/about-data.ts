import { ReactNode } from "react";

export interface AboutContent {
  title: ReactNode;
  description: ReactNode;
}

export const SKILLS = [
  "React",
  "Next.js",
  "React Native",
  "NestJS",
  "Prisma",
  "PostgreSQL",
  "MySQL",
  "Redis",
  "TypeScript",
  "Zustand",
  "React Query",
  "Tailwind CSS",
  "Vercel",
  "GitHub Actions",
  "Datadog",
  "Git",
  "DataGrip",
  "Storybook",
  "Redux Toolkit",
  "Shadcn/UI",
];
export const ABOUT_TEXTS = {
  ko: {
    titlePrefix: "반복되는 수기 작업을 보면",
    titleHighlight: "시스템으로 바꿀 방법부터 찾습니다",
    description: `기획자와 디자이너가 없는 환경에서도 운영팀·회계팀과 직접 대화하며 상품·주문·정산 업무를 백오피스 제품으로 만들어 왔습니다.

노코드 페이지 빌더와 약관 관리 도구를 개발해 운영팀이 개발자 없이 콘텐츠를 관리하도록 만들고, 수기로 처리하던 정산 기준과 예외 조건을 서버부터 관리자 화면까지 하나의 시스템으로 옮겼습니다.

Next.js와 NestJS, Prisma를 활용해 API와 데이터 구조까지 함께 설계하고, 공통 컴포넌트와 API Layer를 정비해 동료들이 더 빠르고 일관되게 개발할 수 있는 환경을 만듭니다.`,
  },
  en: {
    titlePrefix: "When I see repetitive manual work,",
    titleHighlight: "I look for how to systemize it",
    description: `Even without dedicated PMs or designers, I work directly with operations and accounting teams to turn manual processes around products, orders, and settlements into back-office products.

I built a no-code page builder and terms management tool so the operations team could manage content without a developer, and moved manual settlement rules and edge cases into a single system spanning the server to the admin dashboard.

I design APIs and data structures alongside the frontend using Next.js, NestJS, and Prisma, and maintain shared components and an API layer so teammates can build faster and more consistently.`,
  },
};

export const PROFILE_INFO = {
  ko: {
    role: "Frontend Developer (Full-stack Scope)",
    location: "서울, 대한민국",
    years: "약 4년",
    yearsLabel: "경력",
    projects: "4+",
    projectsLabel: "프로젝트",
  },
  en: {
    role: "Frontend Developer (Full-stack Scope)",
    location: "Seoul, Republic of Korea",
    years: "3+",
    yearsLabel: "Years of Exp",
    projects: "4+",
    projectsLabel: "Projects",
  },
};
