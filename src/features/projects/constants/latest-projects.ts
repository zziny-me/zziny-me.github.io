import { Project } from "../types";
export const SAJU_SERVICE_URL = "https://angel-fortune.com/";
export const LATEST_PROJECTS: Record<"ko" | "en", Project[]> = {
  "ko": [
    {
      "id": "product-lcp",
      "title": "커머스 메인·상품 상세 LCP 개선",
      "description": "커머스 메인 페이지 리뉴얼 및 웹폰트·이미지 최적화로 메인 LCP 13.5초 → 8.4초, 상품 상세 LCP 15.2초 → 4.3초 단축 (운영 환경, Lighthouse 모바일)",
      "tags": [
        "Next.js",
        "Image optimization",
        "Lighthouse"
      ],
      "link": "",
      "github": "",
      "type": "회사 프로젝트",
      "company": "PopPop",
      "period": "2025.07 – 현재",
      "details": {
        "overview": "커머스 메인 페이지 리뉴얼 및 웹폰트·이미지 최적화로 메인 LCP 13.5초 → 8.4초, 상품 상세 LCP 15.2초 → 4.3초 단축 (운영 환경, Lighthouse 모바일)",
        "role": [
          "커머스 메인 리뉴얼 및 상품 상세 성능 개선"
        ],
        "stack": [
          "Next.js",
          "Image optimization",
          "Lighthouse"
        ],
        "features": [
          "웹폰트·이미지 최적화"
        ],
        "problem": [
          "상품 상세 화면의 모바일 LCP가 15.2초"
        ],
        "solution": [
          "캐러셀에서 Next.js 이미지 최적화를 우회하던 설정 제거, 표시 크기에 맞춘 리사이징·WebP 변환 적용",
          "API 서버 사전 연결 설정 추가"
        ],
        "achievements": [
          "운영 환경 Lighthouse 모바일 기준 메인 LCP 13.5초 → 8.4초",
          "운영 환경 Lighthouse 모바일 기준 상품 상세 LCP 15.2초 → 4.3초, 성능 점수 55 → 73점",
          "개발 환경 대표 이미지 692KB → 25KB",
          "같은 상품에서 개선 전 1회와 개선 후 6회 중앙값 비교; 전체 전송량 21.6MB → 20.0MB"
        ]
      }
    },
    {
      "id": "ai-saju-report",
      "title": "AI 사주 리포트 서비스",
      "description": "대화형 설문을 통해 개인 맞춤형 AI 사주 리포트를 제공하는 모바일 웹 서비스",
      "tags": [
        "Mobile web",
        "GA4",
        "GTM",
        "JSON"
      ],
      "link": SAJU_SERVICE_URL,
      "github": "",
      "type": "2인 사이드 프로젝트",
      "company": "2인 사이드 프로젝트",
      "period": "2026.04 – 현재",
      "details": {
        "overview": "대화형 설문을 통해 개인 맞춤형 AI 사주 리포트를 제공하는 모바일 웹 서비스",
        "problem": [
          "설문부터 결제와 리포트 열람까지 하나의 사용자 흐름 필요"
        ],
        "role": [],
        "stack": [
          "Mobile web",
          "GA4",
          "GTM",
          "JSON"
        ],
        "features": [
          "백엔드 개발자와 서비스를 공동 기획하고 전체 UI/UX 디자인 및 프론트엔드 개발 전담",
          "GA4·GTM 기반 구매 퍼널 분석을 통해 주요 이탈 구간을 파악하고 설문 응답 복원 기능 및 상품 리뷰 섹션 도입",
          "회원가입 단계의 사용자 이탈을 줄이기 위해 휴대폰 인증 기반 비회원 결제 구현",
          "상품별 JSON 설정에 따라 이미지·텍스트 블록을 동적으로 조합하는 모듈형 리포트 UI 설계 및 구현"
        ],
        "achievements": [
          "유료 결제 200건 이상 달성 · 2026.09.18 – 2026.12.21 서비스 실적"
        ]
      },
      "contribution": "Frontend Developer (2인 사이드 프로젝트)"
    },
    {
      "id": "zziny-tools",
      "gallery": [
        {
          "src": "/assets/projects/gifly-public.png",
          "alt": "GIFly video to GIF converter",
          "caption": "GIFly · video to GIF",
          "width": 1360,
          "height": 850
        }
      ],
      "title": "zziny tools",
      "description": "동영상·이미지 변환, 영문 주소 변환 등 일상에 필요한 무료 웹 도구를 개발하고 운영하는 서비스",
      "tags": [
        "Vanilla JS",
        "Vite",
        "FFmpeg.wasm",
        "fflate"
      ],
      "link": "https://tools.zziny.me/",
      "github": "",
      "type": "개인 프로젝트",
      "company": "개인 프로젝트",
      "period": "2026.12 – 현재",
      "details": {
        "overview": "동영상·이미지 변환, 영문 주소 변환 등 일상에 필요한 무료 웹 도구를 개발하고 운영하는 서비스",
        "role": [
          "기획·구현·배포"
        ],
        "stack": [
          "Vanilla JS",
          "Vite",
          "FFmpeg.wasm",
          "fflate"
        ],
        "features": [
          "MP4·MOV·WebM → GIF, GIF → MP4",
          "구간·품질 선택, GIF 및 ZIP 다운로드"
        ],
        "problem": [
          "블로그용 짧은 영상을 GIF로 바꾸는 작업이 반복됨"
        ],
        "solution": [
          "FFmpeg.wasm을 활용해 브라우저에서 변환",
          "로그인이나 API 서버 없이 동작하도록 설계",
          "변환 도구별 가이드, canonical, sitemap 구성"
        ],
        "achievements": [
          "동영상·이미지 변환 및 영문 주소 변환 도구 운영"
        ]
      }
    }
  ],
  "en": [
    {
      "id": "product-lcp",
      "title": "Improving homepage and product page LCP",
      "description": "Redesigned the storefront homepage and optimized web fonts and images. Production mobile Lighthouse LCP fell from 13.5s to 8.4s on the homepage and from 15.2s to 4.3s on product pages.",
      "tags": [
        "Next.js",
        "Image optimization",
        "Lighthouse"
      ],
      "link": "",
      "github": "",
      "type": "Company Project",
      "company": "PopPop",
      "period": "2025.07 – Present",
      "details": {
        "overview": "Redesigned the storefront homepage and optimized web fonts and images. Production mobile Lighthouse LCP fell from 13.5s to 8.4s on the homepage and from 15.2s to 4.3s on product pages.",
        "role": [
          "Homepage redesign and product page performance optimization"
        ],
        "stack": [
          "Next.js",
          "Image optimization",
          "Lighthouse"
        ],
        "features": [
          "Web font and image optimization"
        ],
        "problem": [
          "Mobile product detail LCP was 15.2s."
        ],
        "solution": [
          "Removed the setting that bypassed Next.js image optimization in the carousel; resized images for display and converted them to WebP.",
          "Added a preconnect to the API server."
        ],
        "achievements": [
          "Homepage LCP in production (Lighthouse mobile): 13.5s → 8.4s",
          "Product page in production (Lighthouse mobile): LCP 15.2s → 4.3s, performance score 55 → 73",
          "Representative image size in development: 692 KB to 25 KB.",
          "Compared one pre-change run against the median of six post-change runs for the same product; total transfer size was 21.6 MB to 20.0 MB."
        ]
      }
    },
    {
      "id": "ai-saju-report",
      "title": "AI Saju Report Service",
      "description": "A mobile web service that uses a conversational questionnaire to deliver personalized AI Saju reports.",
      "tags": [
        "Mobile web",
        "GA4",
        "GTM",
        "JSON"
      ],
      "link": SAJU_SERVICE_URL,
      "github": "",
      "type": "Two-person side project",
      "company": "Two-person side project",
      "period": "2026.04 – Present",
      "details": {
        "overview": "A mobile web service that uses a conversational questionnaire to deliver personalized AI Saju reports.",
        "problem": [
          "Users needed a continuous path from the questionnaire through checkout to their report."
        ],
        "role": [],
        "stack": [
          "Mobile web",
          "GA4",
          "GTM",
          "JSON"
        ],
        "features": [
          "Co-planned the service with a backend developer and owned all UI/UX design and frontend development.",
          "Used GA4 and Google Tag Manager to identify drop-off points in the purchase funnel, then added questionnaire recovery and a product review section.",
          "Implemented guest checkout with phone verification to reduce drop-off at sign-up.",
          "Designed and built a modular report UI that dynamically combines image and text blocks based on each product’s JSON configuration."
        ],
        "achievements": [
          "200+ paid transactions · Service results, Sep 18 – Dec 21, 2026"
        ]
      },
      "contribution": "Frontend Developer (two-person side project)"
    },
    {
      "id": "zziny-tools",
      "gallery": [
        {
          "src": "/assets/projects/gifly-public.png",
          "alt": "GIFly video to GIF converter",
          "caption": "GIFly · video to GIF",
          "width": 1360,
          "height": 850
        }
      ],
      "title": "zziny tools",
      "description": "I build and maintain free web tools for everyday tasks, including video and image conversion and converting Korean addresses into English.",
      "tags": [
        "Vanilla JS",
        "Vite",
        "FFmpeg.wasm",
        "fflate"
      ],
      "link": "https://tools.zziny.me/",
      "github": "",
      "type": "Personal Project",
      "company": "Personal project",
      "period": "2026.12 – Present",
      "details": {
        "overview": "I build and maintain free web tools for everyday tasks, including video and image conversion and converting Korean addresses into English.",
        "role": [
          "Product planning, development, deployment"
        ],
        "stack": [
          "Vanilla JS",
          "Vite",
          "FFmpeg.wasm",
          "fflate"
        ],
        "features": [
          "MP4/MOV/WebM to GIF and GIF to MP4",
          "Clip range and quality controls; GIF and ZIP downloads"
        ],
        "problem": [
          "Repeatedly converting short videos into GIFs for blog posts."
        ],
        "solution": [
          "Used FFmpeg.wasm for in-browser conversion.",
          "Designed without sign-in or an API server.",
          "Added tool guides, canonical URLs and a sitemap."
        ],
        "achievements": [
          "Maintain tools for video, image and address conversion."
        ]
      }
    }
  ]
};
