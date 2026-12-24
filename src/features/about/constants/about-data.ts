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
  ko: { titlePrefix: "반복되는 수기 업무를", titleHighlight: "사용할 수 있는 제품으로", description: "React와 Next.js로 커머스 서비스와 운영 도구를 개발하는 프론트엔드 개발자 장혜진입니다. 회계팀의 엑셀 정산을 자동화하고, 운영자가 직접 쇼핑몰 홈을 편집할 수 있는 도구를 만들었습니다. 개인 프로젝트인 AI 사주 리포트 서비스에서는 설문부터 결제, 리포트 열람까지 모바일 웹 개발을 맡았습니다." },
  en: { titlePrefix: "Turning manual workflows", titleHighlight: "into usable products", description: "I am Hyejin Jang, a frontend developer building commerce services and operations tools with React and Next.js. I automated spreadsheet-based settlements for accounting and built a storefront editor for operators. For my AI Saju Report Service, I built the mobile web flow from questionnaire to checkout and report viewing." },
};
export const PROFILE_INFO = {
  ko: { role: "Frontend Developer", location: "서울, 대한민국" },
  en: { role: "Frontend Developer", location: "Seoul, Republic of Korea" },
};
