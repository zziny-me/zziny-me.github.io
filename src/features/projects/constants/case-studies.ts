import { SAJU_SERVICE_URL } from "./latest-projects";
import { EXPERIENCES } from "../../experience/constants/experience-data";
import type { Experience } from "../../experience/types";
import type { Project, Study } from "../types";

type Language = "ko" | "en";

const studies = {
  ko: {
    architecture: {
      title: "프론트엔드 아키텍처 설계 및 초기 구축",
      summary:
        "Turborepo에서 디자인 시스템과 API 클라이언트를 공용화하고 72개 API 모듈의 설계 규칙을 통일했습니다.",
      problem:
        "팝팝 2.0의 기술 스택을 선정할 때 두 앱에서 같은 UI를 따로 개발하면 전시 미리보기와 실제 쇼핑몰이 달라질 수 있다고 판단했습니다. 공용 코드는 함께 관리하되 앱별로 검증과 배포를 나눴습니다.",
      solution: [
        "Turborepo에서 디자인 토큰, UI 컴포넌트, API 클라이언트와 유틸리티를 공용 패키지로 분리했습니다. 디자이너와 사용 기준을 공유할 수 있도록 토큰과 컴포넌트를 Storybook에 문서화했습니다.",
        "배포 PR을 만들기 전에 Git 변경 이력과 Turborepo의 --filter로 검증할 앱을 골랐습니다. 공용 패키지가 바뀌면 두 앱을 모두 빌드했습니다.",
        "GitHub Actions의 paths 필터와 별도 Vercel 프로젝트로 배포 대상을 나누고 환경별 동시 실행 정책으로 중복 배포를 제어했습니다.",
        "요청·응답 타입, API 호출, TanStack Query의 조회·변경 로직을 분리했습니다. 페이지네이션·공통 응답 타입·오류 처리를 표준화하고 신규 화면 개발과 공용 컴포넌트 사용 절차를 문서화한 뒤 코드 리뷰를 주도했습니다.",
      ],
      achievements: [
        "전시 편집기에서 웹앱의 컴포넌트를 그대로 사용해 미리보기와 실제 화면이 같은 방식으로 표시됩니다.",
        "두 앱을 독립적으로 배포할 수 있게 됐고, 72개 API 모듈에 공통 설계 규칙을 적용했습니다.",
      ],
    },
    backoffice: {
      title: "커머스 백오피스 구축 및 운영 UX 개선",
      summary:
        "멀티탭과 검색 상태 복원을 구현하고 TypeScript로 행 선택 시 고유 ID 설정을 필수화했습니다.",
      problem:
        "상세에서 목록으로 돌아올 때마다 검색 조건을 다시 입력해야 했습니다. 서버 페이지네이션을 쓰는 표에서는 다음 페이지의 같은 위치에 있는 다른 행이 선택되기도 했습니다.",
      solution: [
        "주문과 회원 정보를 동시에 열 수 있는 멀티탭을 만들고, Zustand와 sessionStorage에 탭별 경로·검색 조건·페이지를 저장했습니다.",
        "usePersistedListState 훅으로 목록 복귀와 신규 진입을 구분했습니다. 잘못된 조건으로 4xx가 발생하면 해당 목록의 저장 상태만 지웠습니다.",
        "TanStack Table의 기본 행 ID인 배열 인덱스가 페이지마다 반복되는 것을 확인했습니다. 고유 ID로 전환하고 페이지나 검색 조건이 바뀌면 선택을 해제했습니다.",
        "TypeScript 판별 유니온으로 rowSelection을 사용할 때 getRowId를 필수로 지정했습니다.",
        "엑셀 일괄 등록과 실패 항목 다운로드, 작성 중 이탈 확인, 세션 만료 5분 전 알림과 연장 기능을 구현했습니다.",
      ],
      achievements: [
        "돌아온 탭에서는 기존 검색을 이어가고 새 목록은 초기 상태로 열립니다. 등록 실패 항목만 따로 내려받아 다시 처리할 수 있습니다.",
        "공통 테이블에서 행 선택에 필요한 ID 설정을 빠뜨리면 컴파일 단계에서 확인할 수 있습니다.",
      ],
    },
    performance: {
      title: "커머스 메인·상품 상세 LCP 개선",
      description:
        "메인에서는 한글 웹폰트와 배너 로딩을 조정하고, 상품 상세에서는 캐러셀의 원본 이미지 요청을 줄였습니다.",
      contribution: "메인 리뉴얼 및 성능 분석·개선",
      summary:
        "운영 환경 Lighthouse 모바일 기준 메인 LCP 13.5초 → 8.4초, 상품 상세 15.2초 → 4.3초로 단축했습니다.",
      problem:
        "한글 웹폰트를 한 번에 내려받는 문제를 해결해도 상품 상세 LCP는 개선되지 않았습니다. Lighthouse로 상세 페이지의 병목을 다시 추적했습니다.",
      solution: [
        "한글 서브셋에 없는 글자만 원본 폰트로 표시하고 첫 화면 배너의 로딩 우선순위를 높였습니다.",
        "캐러셀이 고해상도 PNG 원본을 요청하고 있었습니다. Next.js 이미지 최적화를 우회하던 설정을 제거해 표시 크기에 맞게 리사이징하고 WebP로 변환했습니다.",
        "API 서버에 preconnect를 적용해 초기 연결 비용을 줄였습니다.",
      ],
      achievements: [
        "웹폰트 전송량은 1,517KB → 524KB로 65% 줄었고, 메인 LCP는 13.5초 → 8.4초로 단축됐습니다.",
        "상품 상세 LCP는 15.2초 → 4.3초, 성능 점수는 55점 → 73점으로 개선됐습니다. 두 페이지 모두 운영 환경 Lighthouse 모바일 기준이며, 상품 상세는 동일 상품의 개선 전 1회와 개선 후 6회 중앙값을 비교했습니다.",
        "개발 환경에서 대표 이미지 용량은 692KB → 25KB로 줄었습니다.",
      ],
    },
    editor: {
      title: "노코드 전시 편집기 설계 및 개발",
      description:
        "운영자가 배너와 상품 목록, 카테고리를 조합해 쇼핑몰 화면을 직접 구성하는 편집기와 전시 API를 개발했습니다.",
      contribution: "편집기 설계·개발 및 API 구현",
      summary:
        "웹앱과 같은 컴포넌트로 미리보기를 만들고 NestJS·Prisma로 전시 관리와 조회 API를 구현했습니다.",
      problem:
        "서비스 구축 초기부터 운영자가 개발이나 배포 없이 전시를 바꿀 수 있어야 했습니다. 편집 중인 화면을 실제 쇼핑몰과 같은 모습으로 확인하는 데 초점을 맞췄습니다.",
      solution: [
        "모듈 구성, 미리보기, 상세 설정으로 작업 영역을 나누고 웹앱의 디자인 시스템 컴포넌트로 실시간 미리보기를 구현했습니다.",
        "기존 전시 복제, 상품 일괄 등록, 모듈 순서 변경을 지원했습니다.",
        "NestJS와 Prisma로 관리자용 전시 관리 API와 사용자용 조회 API를 구현했습니다. 상품 목록은 기존 데이터와 비교해 변경분만 트랜잭션으로 처리했습니다.",
      ],
      achievements: [
        "운영자가 전시를 복제하고 결과를 확인한 뒤 직접 변경할 수 있습니다. 상시 노출 대상이 기존 설정과 충돌하면 운영자 확인을 거쳐 적용합니다.",
      ],
    },
    partners: {
      title: "제휴 채널 상품 연동과 판매 실적 관리",
      summary:
        "외부 채널별 상품 노출 설정, 배치 전송 모니터링, 기간별 판매 수량·매출액 조회를 구현했습니다.",
      problem:
        "외부 채널별로 어떤 상품이 노출되고 실제로 전송됐는지, 이후 판매 실적은 어땠는지 확인할 수 있어야 했습니다.",
      solution: [
        "네이버 등 제휴 채널별로 상품을 조회하고 노출 여부를 설정할 수 있게 했습니다.",
        "배치 실행 이력과 성공 여부, 채널별 상품 전송 건수를 함께 보여주는 모니터링 화면을 만들었습니다.",
      ],
      achievements: [
        "운영자가 채널별 전송 상태를 확인하고 원하는 기간의 상품별 판매 수량과 매출액을 조회할 수 있습니다.",
      ],
    },
    modal: {
      title: "모달 표시 시간 8초 → 0.1초",
      summary:
        "Zustand로 구독 범위를 좁혀 버튼 클릭부터 모달 표시까지 코드로 측정한 시간을 8초에서 0.1초로 단축했습니다.",
      problem:
        "여러 업무의 상태가 하나의 Context에 모여 있어 일부 값만 바뀌어도 관련 없는 컴포넌트가 다시 렌더링됐습니다.",
      solution: [
        "업무 도메인별로 상태를 나누고 Zustand로 각 컴포넌트가 사용하는 값만 구독하도록 변경했습니다.",
        "사용자가 기다리는 시간을 확인하기 위해 버튼 클릭부터 모달이 화면에 표시될 때까지 코드로 직접 측정했습니다.",
      ],
      achievements: [
        "버튼 클릭부터 모달 표시까지 걸린 시간이 8초에서 0.1초로 줄었습니다.",
      ],
    },
    search: {
      title: "구글 검색 월 클릭수 0회 → 1만 회 증가에 기여",
      summary:
        "마케터와 키워드를 선정하고 SSR·동적 메타데이터·JSON-LD와 Tiptap 에디터를 적용했습니다. Google Search Console 월 클릭수 기준입니다.",
      problem:
        "검색 엔진이 상품과 콘텐츠 정보를 읽을 수 있어야 했고, 마케팅팀은 단순 텍스트 입력란만으로 콘텐츠를 발행하기 어려웠습니다.",
      solution: [
        "마케터와 블랙키위로 검색 키워드를 고르고 페이지 문구를 바꿔 가며 테스트했습니다.",
        "SSR과 동적 메타데이터, JSON-LD를 적용해 검색 엔진이 페이지 내용을 수집할 수 있도록 했습니다.",
        "기존 입력란을 Tiptap 기반 콘텐츠 에디터로 교체했습니다.",
      ],
      achievements: [
        "마케팅팀이 직접 콘텐츠를 발행할 수 있게 됐고, Google Search Console 기준 구글 검색 월 클릭수가 0회에서 1만 회로 증가하는 데 기여했습니다.",
      ],
    },
    storefront: {
      title: "고객용 웹 전면 리뉴얼과 공용 UI 개발",
      summary:
        "Next.js 12에서 14로 이전하고 Tailwind CSS를 제안·도입했습니다. 상사가 설계한 모노레포에서 동료와 공용 UI 개발을 분담하고 직접 만든 컴포넌트를 Storybook에 문서화했습니다.",
      problem:
        "Emotion으로 화면마다 비슷한 스타일을 반복해서 선언하고 있었습니다. 공용 UI를 개발하면서 스타일을 재사용하는 방식도 바꾸기로 했습니다.",
      solution: [
        "반복 선언을 줄이기 위해 Tailwind CSS 도입을 제안하고 적용했습니다.",
        "상사가 설계한 Turborepo 모노레포에서 동료와 공용 UI 컴포넌트 개발을 나눠 맡았습니다.",
      ],
      achievements: [
        "고객용 웹을 App Router로 전환하고 제가 개발한 컴포넌트의 사용법을 Storybook에 문서화했습니다.",
      ],
    },
    yomanna: {
      title: "요만나 소모임 앱 기획부터 iOS 출시까지",
      bullets: [
        "React Native와 TypeScript로 앱 구조를 설계하고 모임 개설과 참여 신청 기능을 구현했습니다.",
        "Sendbird로 참가자 채팅을 구현하고 FCM으로 푸시 알림을 연동했습니다.",
        "PG 결제 모듈을 연동하고 Redux Toolkit으로 로그인 세션과 결제 상태를 관리했습니다.",
      ],
    },
    saju: {
      title: "AI 사주 리포트 서비스",
      description: "대화형 설문에 답하면 개인 맞춤형 AI 사주 리포트를 받아보는 모바일 웹 서비스입니다.",
      contribution: "UI/UX 디자인·프론트엔드 전담 · 광고 소재 제작",
      cases: [
        {
          title: "아이디어에서 유료 서비스까지",
          problem: "주변에서 ChatGPT로 사주를 보는 사람이 늘면서 한 가지가 궁금해졌습니다. 나만을 위한 사주 리포트라면 돈을 내고 읽을 사람도 있을까?",
          solution: [
            "백엔드 개발자와 둘이서 서비스를 기획했습니다. 사용자가 질문에 하나씩 답하고 결제를 마치면 자신의 리포트를 읽을 수 있도록 전체 흐름을 설계했습니다.",
          ],
          achievements: [],
        },
        {
          title: "디자이너 없이 서비스 만들기",
          problem: "팀에 디자이너가 없어 화면 디자인과 프론트엔드 개발을 모두 맡았습니다.",
          solution: [
            "처음에는 화면을 어떻게 구성할지 결정하는 일부터 쉽지 않았습니다. AI의 도움을 받아 UI를 디자인하고, 사용자가 서비스를 처음 접하는 광고 소재도 직접 만들었습니다.",
          ],
          achievements: [],
        },
        {
          title: "왜 구매로 이어지지 않을까?",
          problem: "하루 동안 결제가 한 건도 없는 날이면 광고가 관심을 끌지 못한 건지, 들어온 사람들이 어디선가 막힌 건지 궁금했습니다.",
          solution: [
            "먼저 사이트 안에서 어디까지 진행하는지 살펴봤습니다. Google Tag Manager로 상품 안내, 정보 입력, 이전 단계 이동, 결제 버튼 클릭을 추적했습니다. GA4에서 상품 상세와 정보 입력 단계에 이탈이 집중되는 것을 확인했습니다.",
            "상품 상세에서 구매를 고민하는 사람이 참고할 수 있도록 실제 이용자 리뷰를 모아 보여줬습니다.",
            "설문 도중 로그인해도 이어서 답할 수 있게 진행 단계와 답변, 작성 중인 내용을 sessionStorage에 저장했습니다. 복귀 식별자와 설문 버전이 모두 맞을 때만 복원하고, 새 설문을 시작하면 임시 응답을 지웠습니다.",
            "회원가입 없이 휴대폰 인증만으로 결제할 수 있는 비회원 결제를 구현했습니다.",
          ],
          achievements: [],
        },
        {
          title: "실제 운영 환경에서 마주한 문제",
          problem: "운영하면서 인앱 브라우저의 입력 문제와 해외 결제 제한에 대응했습니다.",
          solution: [
            "Android의 Instagram·Facebook 인앱 브라우저에서는 키보드가 입력란을 가렸습니다. 화면 상단에 별도 입력창을 만들고, 창을 여는 터치가 배경 클릭으로 이어져 곧바로 닫히는 문제도 해결했습니다.",
            "해외 결제 제한에 대응해 결제 대행사를 추가로 연동하고, 여러 상품에서 같은 결제 화면을 쓰도록 만들었습니다.",
            "설문에서는 답변 시점에 맞춰 캐릭터 영상과 다음 질문을 보여줬습니다. 리포트는 상품별 JSON 설정으로 이미지와 텍스트 블록을 조합하고, 긴 글을 나눠 읽을 수 있게 목차 이동과 마지막 위치에서 이어 읽기, 결과 공유를 지원했습니다.",
          ],
          achievements: [],
        },
      ],
    },
  },
  en: {
    architecture: {
      title: "Frontend architecture and initial setup",
      summary:
        "I created shared packages for the design system and API client in Turborepo and standardized 72 API modules.",
      problem:
        "When choosing the stack for PopPop 2.0, I wanted to avoid building the same UI twice and risking discrepancies between previews and the live store. I wanted to share code while keeping releases independent.",
      solution: [
        "I split design tokens, UI components, the API client and utilities into shared Turborepo packages. I documented tokens and components in Storybook to agree on usage with designers.",
        "Before opening a release PR, I used Git history and Turborepo’s --filter to build affected apps. Shared package changes triggered both builds.",
        "I used GitHub Actions paths filters and separate Vercel projects for independent deployments, with concurrency rules per environment.",
        "I separated request and response types, API calls and TanStack Query reads and mutations. I standardized pagination, response types and error handling, documented screen setup and component usage, and led code reviews.",
      ],
      achievements: [
        "The editor preview uses the same components as the live storefront.",
        "The apps can ship independently, and 72 API modules follow the same conventions.",
      ],
    },
    backoffice: {
      title: "Commerce back office and operator workflows",
      summary:
        "I added tabs and search restoration, and required unique row IDs for selection in TypeScript.",
      problem:
        "Operators retyped filters after each detail view. With server pagination, a different record at the same position could appear selected on the next page.",
      solution: [
        "I built tabs for concurrent tasks such as orders and member lookup. Zustand and sessionStorage held the route, filters and page for each tab.",
        "My usePersistedListState hook distinguishes a return visit from a fresh search. A 4xx caused by invalid filters clears only the affected list’s state.",
        "TanStack Table reused array indices as row IDs across pages. I switched to unique record IDs and cleared selections when filters or pages changed.",
        "I used a TypeScript discriminated union to require getRowId whenever rowSelection is enabled.",
        "I added bulk Excel uploads, downloads of failed rows, unsaved-change warnings and a session extension prompt five minutes before expiry.",
      ],
      achievements: [
        "Operators can resume a search, start fresh in a new list and retry only failed rows.",
        "TypeScript catches missing row IDs for selectable tables at compile time.",
      ],
    },
    performance: {
      title: "Improving homepage and product page LCP",
      description:
        "I optimized Korean fonts and banner loading on the homepage, then traced a separate bottleneck to the product carousel.",
      contribution: "Homepage redesign and performance analysis",
      summary:
        "Production Lighthouse mobile LCP fell from 13.5s to 8.4s on the homepage and from 15.2s to 4.3s on the product page.",
      problem:
        "Font optimization did not improve product page LCP. I used Lighthouse to investigate what was still delaying the largest element.",
      solution: [
        "I served a Korean font subset, falling back to the original only for missing characters, and prioritized the first banner.",
        "The carousel requested full-resolution PNGs. I removed the setting that bypassed Next.js image optimization so images were resized for display and converted to WebP.",
        "I added preconnect for the API server to reduce connection overhead.",
      ],
      achievements: [
        "Font transfer fell 65%, from 1,517KB to 524KB. Homepage LCP fell from 13.5s to 8.4s.",
        "Product page LCP fell from 15.2s to 4.3s and the performance score rose from 55 to 73. Both pages were measured in production with Lighthouse mobile. For the same product, I compared one baseline run with the median of six runs after the changes.",
        "In development, the main product image fell from 692KB to 25KB.",
      ],
    },
    editor: {
      title: "No-code storefront editor",
      description:
        "I built an editor and APIs so operators could compose storefront pages from banners, product lists and categories.",
      contribution: "Editor design, development and APIs",
      summary:
        "I reused storefront components for previews and built management and read APIs with NestJS and Prisma.",
      problem:
        "Operators needed to change pages without a developer or a deployment. The preview had to match what customers would see.",
      solution: [
        "I divided the editor into module layout, live preview and settings. The preview renders the storefront’s own design system components.",
        "I added page duplication, bulk product entry and module reordering.",
        "I built management and customer read APIs with NestJS and Prisma. On save, I compared product lists and wrote only changes in a transaction.",
      ],
      achievements: [
        "Operators can duplicate, preview and update pages themselves. Conflicts with existing always-on placements require explicit confirmation.",
      ],
    },
    partners: {
      title: "Partner product feeds and sales reporting",
      summary:
        "I built partner visibility controls, batch monitoring and reports on units sold and sales by period.",
      problem:
        "Operators needed to distinguish products marked for display from products actually sent to each channel, then review sales.",
      solution: [
        "I built product search and visibility controls for partner channels including Naver.",
        "I grouped batch run history, success status and per-channel product counts in a monitoring view.",
      ],
      achievements: [
        "Operators can verify deliveries and look up units sold and sales revenue by product for a selected period.",
      ],
    },
    modal: {
      title: "Modal display time from 8s to 0.1s",
      summary:
        "I narrowed subscriptions with Zustand. Instrumented time from button click to modal display fell from 8s to 0.1s.",
      problem:
        "A single Context held state for unrelated workflows. Even a small change caused components outside that workflow to render again.",
      solution: [
        "I separated state by domain and used Zustand selectors so each component subscribed only to the values it used.",
        "I instrumented the interval from the button click until the modal appeared on screen.",
      ],
      achievements: [
        "The measured click-to-display time fell from 8s to 0.1s.",
      ],
    },
    search: {
      title: "Helping grow monthly Google Search clicks from 0 to 10,000",
      summary:
        "I worked with marketing on keywords and implemented SSR, dynamic metadata, JSON-LD and a Tiptap editor. Clicks are monthly totals from Google Search Console.",
      problem:
        "Search engines needed access to product and article information. A plain text field limited what marketers could publish.",
      solution: [
        "I selected keywords with a marketer using BlackKIWI and tested variations of page copy.",
        "I implemented SSR, dynamic metadata and JSON-LD so crawlers could read the content.",
        "I replaced the plain text field with a Tiptap editor in the back office.",
      ],
      achievements: [
        "Marketers could publish directly. Our work contributed to an increase from 0 to 10,000 monthly Google Search clicks, measured in Google Search Console.",
      ],
    },
    storefront: {
      title: "Storefront rebuild and shared UI",
      summary:
        "I migrated Next.js 12 to 14 and introduced Tailwind CSS. In the monorepo my manager designed, a colleague and I split UI development. I documented my components in Storybook.",
      problem:
        "We kept repeating style declarations in Emotion. Building shared components was an opportunity to reuse styles as well.",
      solution: [
        "I proposed and adopted Tailwind CSS to reduce repeated declarations.",
        "My manager designed the Turborepo monorepo. A colleague and I split the work of building shared UI components.",
      ],
      achievements: [
        "I completed the App Router migration and documented the components I built in Storybook.",
      ],
    },
    yomanna: {
      title: "YOMANNA from planning to iOS release",
      bullets: [
        "I designed the React Native and TypeScript app structure and built gathering creation and join requests.",
        "I integrated Sendbird for participant chat and FCM for push notifications.",
        "I integrated a payment gateway and used Redux Toolkit for login sessions and payment state.",
      ],
    },
    saju: {
      title: "AI Saju Report Service",
      description: "A mobile web service that turns answers from a conversational questionnaire into a personalized AI Saju reading.",
      contribution: "UI/UX design, frontend development and ad creative",
      cases: [
        {
          title: "From an idea to a paid service",
          problem: "I noticed more people asking ChatGPT for Saju readings and wondered whether they would pay for a personalized report.",
          solution: [
            "A backend developer and I planned the service together. I designed the journey from answering one question at a time through checkout to reading the finished report.",
          ],
          achievements: [],
        },
        {
          title: "Building without a designer",
          problem: "With no designer on our two-person team, I took on both UI/UX design and frontend development.",
          solution: [
            "Even deciding how to lay out the first screens was a challenge. I used AI to help design the interface. I also created the ads that introduced people to the service.",
          ],
          achievements: [],
        },
        {
          title: "Why weren’t visitors buying?",
          problem: "On days without a single sale, I wondered whether the ads were failing to attract interest or people were getting stuck after they arrived.",
          solution: [
            "I started by tracking product information clicks, data entry, back navigation and checkout clicks in Google Tag Manager. GA4 showed that visitors most often left on the product page and during data entry.",
            "I added reviews from real customers to the product page to help visitors decide whether to buy.",
            "To let people pick up where they left off after signing in, I saved their step, answers and draft text in sessionStorage. I restored them only when both the return identifier and survey version matched, and cleared them when a new survey started.",
            "I added guest checkout with phone verification so customers could pay without creating an account.",
          ],
          achievements: [],
        },
        {
          title: "What surfaced after launch",
          problem: "I worked through input issues in in-app browsers and restrictions on international payments.",
          solution: [
            "In Instagram and Facebook’s in-app browsers on Android, the keyboard covered the input field. I added a separate field at the top and prevented the opening tap from also dismissing it.",
            "I integrated a second payment gateway to handle international payment restrictions and built a shared checkout for multiple products.",
            "I timed character videos and follow-up questions to each answer. Each report combines image and text blocks based on product-specific JSON. Readers can jump between sections, resume where they left off and share their results.",
          ],
          achievements: [],
        },
      ],
    },
  },
};

const summaries = [
  [
    "채팅과 상품 구매·선물을 결합한 소셜 커머스 플랫폼입니다. 프론트엔드 3인 팀에서 웹앱과 백오피스의 초기 구조를 설계·구축하고 약 140개 화면의 백오피스 개발을 주도했습니다.",
    "PopPop combines chat, shopping and gifting. On a three-person frontend team, I designed and built the initial architecture for both apps and led development of the roughly 140-screen back office.",
  ],
  [
    "GS리테일 홈쇼핑의 XML 기반 상품·방송 관리 화면을 React로 전환하는 프로젝트에 참여했습니다. 신규 제휴 채널 관리 시스템(EP)의 프론트엔드를 단독 개발했습니다.",
    "I joined the React migration of GS Retail’s XML-based product and broadcast management screens and independently developed the frontend for the new partner channel system (EP).",
  ],
  [
    "건강기능식품 커머스 서비스 출시 직전에 합류해 고객용 웹과 백오피스를 개발했습니다. V2에서는 고객용 웹 전면 리뉴얼을 맡았습니다.",
    "I joined a health supplement marketplace shortly before launch, built storefront and back-office features and took on the full storefront rebuild for V2.",
  ],
  [
    "함께 요리하고 식사할 사람을 찾는 소모임 앱의 초기 기획에 참여했습니다. 프론트엔드를 단독 개발하고 App Store 심사와 iOS 배포까지 담당했습니다.",
    "I helped plan an app for finding people to cook and eat with. As the sole frontend developer, I built the app and handled App Store review and iOS release.",
  ],
];

export function portfolioExperience(language: Language): Experience[] {
  const s = studies[language];
  const groups = [
    [s.architecture, s.backoffice, s.performance, s.editor],
    [s.partners, s.modal],
    [s.search, s.storefront],
    [s.yomanna],
  ];
  return EXPERIENCES[language].map((job, index) => ({
    ...job,
    company:
      index === 1
        ? language === "ko"
          ? "레인트 (GS리테일)"
          : "Raint (GS Retail)"
        : job.company,
    summary: summaries[index][language === "ko" ? 0 : 1],
    projects: groups[index].map((study) => ({
      title: study.title,
      bullets: "bullets" in study ? study.bullets : [study.summary],
    })),
  }));
}

export function featuredProjects(language: Language): Project[] {
  const ko = language === "ko";
  const s = studies[language];
  const [pop, raint, balance] = portfolioExperience(language);
  function companyProject(
    job: Experience,
    id: string,
    tags: string[],
    cases: Study[],
    {
      title,
      description,
      contribution,
    }: Pick<Project, "title" | "description" | "contribution">,
    gallery?: Project["gallery"]
  ): Project {
    return {
      id,
      title,
      description,
      contribution,
      tags,
      gallery,
      cases,
      company: job.company,
      period: job.period,
      type: ko ? "회사 프로젝트" : "Company Project",
      link: "",
      github: "",
    };
  }

  return [
    companyProject(
      pop,
      "admin-initial-setup",
      [
        "Turborepo",
        "TypeScript",
        "TanStack Query",
        "TanStack Table",
        "Zustand",
        "Storybook",
        "GitHub Actions",
        "Vercel",
      ],
      [s.architecture, s.backoffice],
      {
        title: ko
          ? "백오피스 2.0 구축과 운영 UX 개선"
          : "Backoffice 2.0 and operator workflows",
        description: pop.summary,
        contribution: ko
          ? "초기 아키텍처 설계·구축 및 백오피스 개발 주도"
          : "Initial architecture and technical leadership for the back office",
      }
    ),
    companyProject(
      pop,
      "no-code-builder",
      ["React", "NestJS", "Prisma"],
      [s.editor],
      s.editor,
      [
        {
          src: "/assets/projects/no-code-builder/editor-sanitized.png",
          alt: ko
            ? "전시 모듈 구성과 미리보기"
            : "Storefront module layout and preview",
          width: 1596,
          height: 986,
        },
      ]
    ),
    companyProject(
      pop,
      "product-lcp",
      ["Next.js", "WebP", "Lighthouse"],
      [s.performance],
      s.performance
    ),
    companyProject(
      raint,
      "react-context-optimization",
      ["React", "Zustand"],
      [s.partners, s.modal],
      {
        title: ko
          ? "GS리테일 EP 개발과 모달 표시 시간 개선"
          : "GS Retail partner tools and modal performance",
        description: raint.summary,
        contribution: ko
          ? "신규 EP 프론트엔드 단독 개발·관리 화면 성능 개선"
          : "Sole EP frontend developer and management UI optimization",
      }
    ),
    companyProject(
      balance,
      "seo-growth",
      ["Next.js", "Tiptap", "Tailwind CSS", "Storybook", "Turborepo"],
      [s.search, s.storefront],
      {
        title: ko
          ? "구글 검색 클릭수 개선과 고객용 웹 리뉴얼"
          : "Google Search growth and storefront rebuild",
        description: ko
          ? "마케터와 검색 키워드를 선정하고 콘텐츠 발행 도구를 개발해 구글 검색 월 클릭수가 0회에서 1만 회로 늘어나는 데 기여했습니다. V2에서는 고객용 웹을 전면 리뉴얼했습니다."
          : "I worked with marketing on keywords and built publishing tools, helping monthly Google Search clicks grow from 0 to 10,000. I rebuilt the storefront for V2.",
        contribution: ko
          ? "기술 SEO·웹 리뉴얼 및 공용 UI 분담"
          : "Technical SEO, storefront rebuild and shared UI development",
      },
      [
        {
          src: "/assets/projects/seo-growth/editor-sanitized.png",
          alt: ko ? "백오피스 콘텐츠 에디터" : "Back-office content editor",
          width: 1595,
          height: 986,
        },
      ]
    ),
    {
      id: "ai-saju-report",
      title: s.saju.title,
      description: s.saju.description,
      contribution: s.saju.contribution,
      type: ko ? "사이드 프로젝트" : "Side project",
      company: ko ? "2인 사이드 프로젝트" : "Two-person side project",
      period: ko ? "2026.04 – 현재" : "2026.04 – Present",
      tags: ["GA4", "Google Tag Manager", "sessionStorage", "JSON"],
      link: SAJU_SERVICE_URL,
      gallery: [
        {
          src: "/assets/projects/selected/fortune.jpg",
          alt: ko
            ? "AI 사주 서비스 홈과 종합사주·연애사주 소개 화면"
            : "AI Saju homepage and two report introductions",
          width: 1485,
          height: 900,
        },
      ],
      github: "",
      cases: s.saju.cases,
    },
  ];
}
