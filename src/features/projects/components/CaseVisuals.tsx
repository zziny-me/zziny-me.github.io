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
