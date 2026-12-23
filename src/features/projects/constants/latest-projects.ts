import { Project } from "../types";
export const LATEST_PROJECTS: Record<"ko" | "en", Project[]> = {
  "ko": [
    {
      "id": "product-lcp",
      "title": "상품 상세 LCP 15.2초 → 4.3초",
      "description": "상품 이미지 최적화로 모바일 Lighthouse 기준 LCP를 단축했습니다.",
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
        "overview": "상품 이미지 최적화로 모바일 Lighthouse 기준 LCP를 단축했습니다.",
        "role": [
          "상품 상세 프론트엔드 성능 개선"
        ],
        "stack": [
          "Next.js",
          "Image optimization",
          "Lighthouse"
        ],
        "features": [
          "상품 이미지 최적화"
        ],
        "problem": [
          "상품 상세 화면의 모바일 LCP가 15.2초"
        ],
        "solution": [
          "캐러셀에서 Next.js 이미지 최적화를 우회하던 설정 제거, 표시 크기에 맞춘 리사이징·WebP 변환 적용",
        "API 서버 사전 연결 설정 추가"
        ],
        "achievements": [
          "모바일 Lighthouse 기준 LCP 15.2초 → 4.3초, 성능 점수 55 → 73점",
        "개발 환경 대표 이미지 692KB → 25KB",
        "같은 상품에서 개선 전 1회와 개선 후 6회 중앙값 비교; 전체 전송량 21.6MB → 20.0MB"
        ]
      }
    },
    {
      "id": "seonnyeomong",
      "title": "선녀몽 · AI 리포트 모바일 웹",
      "description": "사용자 정보 입력부터 결제, 개인 맞춤형 AI 리포트 열람까지 모바일 웹을 개발했습니다.",
      "tags": [
        "Mobile web",
        "Payment",
        "AI report UI"
      ],
      "link": "",
      "github": "",
      "type": "개인 프로젝트",
      "company": "개인 프로젝트",
      "period": "2026.04 – 현재",
      "details": {
        "overview": "사용자 정보 입력부터 결제, 개인 맞춤형 AI 리포트 열람까지 모바일 웹을 개발했습니다.",
        "role": [
          "모바일 웹 프론트엔드 개발"
        ],
        "stack": [
          "Mobile web",
          "Payment",
          "AI report UI"
        ],
        "features": [
          "토스페이먼츠·NHN KCP 연동",
          "휴대폰 인증 기반 비회원 결제",
          "상품별 설정에 따른 이미지·텍스트 리포트 UI"
        ],
        "problem": [
          "설문부터 결제와 리포트 열람까지 하나의 사용자 흐름 필요",
          "로딩 이미지 6장의 총용량 9.14MB"
        ],
        "solution": [
          "구매·결제·리포트 화면 구현",
          "로딩 이미지 최적화"
        ],
        "achievements": [
          "서비스 실적: 결제 완료 201건, 순매출 580만 원 (2026.09.18–12.21)",
          "로딩 이미지 총용량 9.14MB → 1.59MB (82.6% 절감)"
        ]
      }
    },
    {
      "id": "zziny-tools",
      "gallery": [{ "src": "/assets/projects/gifly-public.png", "alt": "GIFly video to GIF converter", "caption": "GIFly · video to GIF", "width": 1360, "height": 850 }],
      "title": "zziny tools · GIFly",
      "description": "동영상과 GIF를 서버에 업로드하지 않고 브라우저에서 변환하는 무료 웹 도구를 공개 배포했습니다.",
      "tags": [
        "Vanilla JS",
        "Vite",
        "FFmpeg.wasm",
        "fflate"
      ],
      "link": "https://zziny.me/",
      "github": "",
      "type": "개인 프로젝트",
      "company": "개인 프로젝트",
      "period": "2026.12",
      "details": {
        "overview": "동영상과 GIF를 서버에 업로드하지 않고 브라우저에서 변환하는 무료 웹 도구를 공개 배포했습니다.",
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
          "두 변환 도구 공개 배포",
          "16개 테스트 및 빌드 통과",
          "Google·네이버·Bing 사이트맵 제출 완료 (검색 노출 여부는 확인 중)"
        ]
      }
    }
  ],
  "en": [
    {
      "id": "product-lcp",
      "title": "Product detail LCP: 15.2s → 4.3s",
      "description": "Optimized product images to improve LCP in mobile Lighthouse.",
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
        "overview": "Optimized product images to improve LCP in mobile Lighthouse.",
        "role": [
          "Frontend performance optimization"
        ],
        "stack": [
          "Next.js",
          "Image optimization",
          "Lighthouse"
        ],
        "features": [
          "Product image optimization"
        ],
        "problem": [
          "Mobile product detail LCP was 15.2s."
        ],
        "solution": [
          "Removed the setting that bypassed Next.js image optimization in the carousel; resized images for display and converted them to WebP.",
        "Added a preconnect to the API server."
        ],
        "achievements": [
          "Mobile Lighthouse LCP reduced from 15.2s to 4.3s; score improved from 55 to 73.",
        "Representative image size in development: 692 KB to 25 KB.",
        "Compared one pre-change run against the median of six post-change runs for the same product; total transfer size was 21.6 MB to 20.0 MB."
        ]
      }
    },
    {
      "id": "seonnyeomong",
      "title": "Seonnyeomong · AI report mobile web",
      "description": "Built the mobile web flow from user information and checkout through personalized AI report viewing.",
      "tags": [
        "Mobile web",
        "Payment",
        "AI report UI"
      ],
      "link": "",
      "github": "",
      "type": "Personal Project",
      "company": "Personal project",
      "period": "2026.04 – Present",
      "details": {
        "overview": "Built the mobile web flow from user information and checkout through personalized AI report viewing.",
        "role": [
          "Mobile web frontend development"
        ],
        "stack": [
          "Mobile web",
          "Payment",
          "AI report UI"
        ],
        "features": [
          "Toss Payments and NHN KCP integration",
          "Guest checkout with phone verification",
          "Product-configured image and text report UI"
        ],
        "problem": [
          "Needed a unified questionnaire, payment, and report viewing flow.",
          "Six loading images totaled 9.14 MB."
        ],
        "solution": [
          "Implemented checkout, payment, and report screens.",
          "Optimized loading images."
        ],
        "achievements": [
          "Product results: 201 completed payments and KRW 5.8M net revenue (Sep 18–Dec 21, 2026).",
          "Reduced total loading-image size from 9.14 MB to 1.59 MB (82.6%)."
        ]
      }
    },
    {
      "id": "zziny-tools",
      "gallery": [{ "src": "/assets/projects/gifly-public.png", "alt": "GIFly video to GIF converter", "caption": "GIFly · video to GIF", "width": 1360, "height": 850 }],
      "title": "zziny tools · GIFly",
      "description": "Published free browser-based video and GIF conversion tools that do not upload files to a server.",
      "tags": [
        "Vanilla JS",
        "Vite",
        "FFmpeg.wasm",
        "fflate"
      ],
      "link": "https://zziny.me/",
      "github": "",
      "type": "Personal Project",
      "company": "Personal project",
      "period": "2026.12",
      "details": {
        "overview": "Published free browser-based video and GIF conversion tools that do not upload files to a server.",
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
          "Deployed both tools.",
          "16 tests and production build passed.",
          "Submitted sitemaps to Google, Naver and Bing; indexing is pending."
        ]
      }
    }
  ]
};
