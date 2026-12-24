import { useState } from "react";
import {
  ArrowDown,
  ArrowUp,
  Eye,
  EyeOff,
  RotateCcw,
  ShoppingBag,
  Headphones,
  Watch,
  Camera,
  Moon,
  Sparkles,
  BookOpen,
  CreditCard,
  Check,
} from "lucide-react";

type Locale = { ko: boolean };

export function ModuleEditor({ ko }: Locale) {
  const labels = ko
    ? ["배너", "카테고리", "추천 상품"]
    : ["Banner", "Categories", "Picks"];
  const [order, setOrder] = useState([0, 1, 2]);
  const [hidden, setHidden] = useState<number[]>([]);
  const visible = order.filter((id) => !hidden.includes(id));
  function move(i: number, delta: number) {
    const next = order.slice();
    next.splice(i + delta, 0, ...next.splice(i, 1));
    setOrder(next);
  }
  return (
    <div className="cs-panel cs-builder">
      <div>
        <div className="cs-cap">
          {ko ? "모듈 구성 · 가상 데모" : "Modules · Demo"}
        </div>
        <h2>{ko ? "화면을 직접 구성해 보세요" : "Build a storefront"}</h2>
        <p>
          {ko
            ? "순서를 바꾸거나 모듈을 숨기면 미리보기에 바로 반영됩니다."
            : "Reorder or hide modules to update the preview."}
        </p>
        <div className="cs-modules">
          {order.map((id, i) => (
            <div key={id}>
              <strong>{labels[id]}</strong>
              {[-1, 1].map((delta) => (
                <button
                  key={delta}
                  disabled={i + delta < 0 || i + delta >= order.length}
                  onClick={() => move(i, delta)}
                  aria-label={
                    labels[id] +
                    (delta < 0
                      ? ko
                        ? " 위로"
                        : " up"
                      : ko
                        ? " 아래로"
                        : " down")
                  }
                >
                  {delta < 0 ? <ArrowUp /> : <ArrowDown />}
                </button>
              ))}
              <button
                aria-label={labels[id] + (ko ? " 표시" : " visible")}
                aria-pressed={!hidden.includes(id)}
                onClick={() =>
                  setHidden(
                    hidden.includes(id)
                      ? hidden.filter((x) => x !== id)
                      : [...hidden, id]
                  )
                }
              >
                {hidden.includes(id) ? <EyeOff /> : <Eye />}
              </button>
            </div>
          ))}
        </div>
        <button
          className="cs-reset"
          onClick={() => {
            setOrder([0, 1, 2]);
            setHidden([]);
          }}
        >
          <RotateCcw />
          {ko ? "초기화" : "Reset"}
        </button>
      </div>
      <div className="cs-store" aria-live="polite" aria-atomic="true">
        <div>
          <b>Studio Shop</b>
          <ShoppingBag size={17} />
        </div>
        {visible.length === 0 && (
          <p>
            {ko ? "표시할 모듈을 선택하세요." : "Select a module to display."}
          </p>
        )}
        {visible.map((id) => (
          <div
            key={id + "-" + visible.indexOf(id)}
            className={"cs-block cs-block-" + id}
          >
            {id === 0 ? (
              <>
                <b>
                  New
                  <br />
                  Objects.
                </b>
                <Headphones size={72} />
              </>
            ) : id === 1 ? (
              ["Audio", "Watches", "Cameras"].map((label) => (
                <span key={label}>{label}</span>
              ))
            ) : (
              [Headphones, Watch, Camera].map((Icon, i) => (
                <span key={i}>
                  <Icon aria-label={["Audio", "Watches", "Cameras"][i]} />
                </span>
              ))
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export function PerformanceChart({ ko }: Locale) {
  const data = [
    { label: ko ? "커머스 메인" : "Homepage", before: 13.5, after: 8.4 },
    { label: ko ? "상품 상세" : "Product page", before: 15.2, after: 4.3 },
  ];
  return (
    <figure className="cs-panel cs-chart">
      <figcaption className="cs-cap">
        LCP · {ko ? "운영 환경" : "Production"} · Lighthouse mobile
      </figcaption>
      {data.map(({ label, before, after }) => (
        <div className="cs-bars" key={label}>
          <h2>{label}</h2>
          {[before, after].map((value, i) => (
            <div key={value}>
              <span>
                {(ko ? ["개선 전", "개선 후"] : ["Before", "After"])[i]}
              </span>
              <div>
                <i style={{ width: (value / 16) * 100 + "%" }} />
              </div>
              <strong>{value}s</strong>
            </div>
          ))}
        </div>
      ))}
      <p>
        {ko
          ? "상품 상세는 동일 상품의 개선 전 1회 측정값과 개선 후 6회 중앙값을 비교했습니다."
          : "Product page: one baseline run compared with the median of six runs after optimization for the same product."}
      </p>
    </figure>
  );
}

export function StateMap({ ko }: Locale) {
  const [split, setSplit] = useState(true);
  return (
    <figure className="cs-panel cs-map">
      <figcaption className="cs-cap">
        {ko
          ? "모달 상태 변경 시 렌더링 범위 · 개념도"
          : "Render scope on modal state change · Illustration"}
      </figcaption>
      <div className="cs-switch">
        {(ko ? ["개선 전", "개선 후"] : ["Before", "After"]).map((s, i) => (
          <button
            key={i}
            onClick={() => setSplit(i === 1)}
            aria-pressed={split === (i === 1)}
          >
            {s}
          </button>
        ))}
      </div>
      <div aria-live="polite">
        <div className="cs-store-node">
          {split
            ? "Zustand · " + (ko ? "도메인별 구독" : "Scoped selectors")
            : "React · " + (ko ? "단일 Context" : "Shared Context")}
        </div>
        <div className="cs-nodes" key={String(split)}>
          {(ko
            ? ["상품 목록", "모달", "방송 목록"]
            : ["Products", "Modal", "Broadcasts"]
          ).map((label, i) => (
            <div key={label} data-active={!split || i === 1}>
              <b>{label}</b>
              <span>
                {!split || i === 1
                  ? ko
                    ? "다시 렌더링"
                    : "Re-render"
                  : ko
                    ? "유지"
                    : "Unchanged"}
              </span>
            </div>
          ))}
        </div>
      </div>
    </figure>
  );
}

export function ReportFlow({ ko }: Locale) {
  const [step, setStep] = useState(0);
  const icons = [Sparkles, Moon, CreditCard, BookOpen];
  const steps = ko
    ? [
        [
          "상품 안내",
          "이용자 리뷰와 리포트 구성을 확인합니다.",
          "리포트 살펴보기",
          "나를 위한 리포트",
          "이용자 리뷰",
        ],
        [
          "대화형 설문",
          "로그인 후 작성 중이던 질문과 답변을 복원합니다.",
          "설문 이어가기",
          "궁금한 주제는?",
          "일과 커리어",
        ],
        [
          "결제",
          "휴대폰 인증으로 회원가입 없이 결제할 수 있습니다.",
          "비회원 결제",
          "결제 방법",
          "휴대폰 인증",
        ],
        [
          "리포트",
          "목차를 탐색하고 마지막으로 읽은 위치로 돌아갑니다.",
          "다시 보기",
          "나의 리포트",
          "이어서 읽기",
        ],
      ]
    : [
        [
          "Overview",
          "Review the contents and reader feedback.",
          "Explore report",
          "Personal report",
          "Reader reviews",
        ],
        [
          "Survey",
          "Restore the current question and answers after sign-in.",
          "Continue survey",
          "Choose a topic",
          "Work and career",
        ],
        [
          "Checkout",
          "Verify a phone number to check out as a guest.",
          "Guest checkout",
          "Payment options",
          "Phone verification",
        ],
        [
          "Report",
          "Jump to a chapter or resume reading.",
          "Replay",
          "Your report",
          "Resume reading",
        ],
      ];
  const Icon = icons[step];
  return (
    <div className="cs-panel cs-flow">
      <div>
        <div className="cs-cap">
          {ko
            ? "사용 흐름 · 익명화한 예시"
            : "User journey · Anonymous example"}
        </div>
        <h2>{ko ? "설문부터 리포트까지" : "From survey to report"}</h2>
        {steps.map(([label, note], i) => (
          <button key={i} aria-pressed={i === step} onClick={() => setStep(i)}>
            <span>0{i + 1}</span>
            <strong>{label}</strong>
            {step === i && <Check size={16} />}
          </button>
        ))}
        <p aria-live="polite">{steps[step][1]}</p>
      </div>
      <div className="cs-phone">
        <div className="cs-notch" />
        <div className="cs-phone-view" key={step}>
          <span>0{step + 1} / 04</span>
          <Icon size={44} strokeWidth={1.4} />
          <b>{steps[step][3]}</b>
          <div>{steps[step][4]}</div>
        </div>
        <button onClick={() => setStep((step + 1) % steps.length)}>
          {steps[step][2]} →
        </button>
        <small>
          {ko ? "예시 화면 · 실제 결제 없음" : "Demo · No real payments"}
        </small>
      </div>
    </div>
  );
}
