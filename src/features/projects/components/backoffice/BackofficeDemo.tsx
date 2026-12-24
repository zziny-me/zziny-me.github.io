"use client";
import { useEffect, useRef, useState } from "react";
import {
  ChevronsLeft,
  ChevronsRight,
  ChevronRight,
  ChevronLeft,
  Search,
  RotateCcw,
  Check,
  Store,
  Package,
  List,
  Boxes,
  PanelsTopLeft,
  Menu,
  PanelLeftClose,
  PanelLeftOpen,
  ChevronDown,
  Maximize2,
  Minimize2,
  SlidersHorizontal,
  Plus,
  X,
} from "lucide-react";
import { useLanguage } from "@/components/language-provider";
import {
  colors,
  initial,
  Product,
  restore,
  persist,
  maxPrice,
  maxStock,
} from "./inventory";
import s from "./demo.module.css";

const defaultPageSize = 8;
const sections = ["products", "inventory", "display"] as const;
type Section = (typeof sections)[number];
const defaultTabs: Section[] = ["products", "inventory"];
const icons = { products: List, inventory: Boxes, display: PanelsTopLeft };
const tabId = (section: Section) => "catalog-" + section;
const number = (n: number) => n.toLocaleString("ko-KR");
function Cover({ product }: { product: Product }) {
  return (
    <span className={s.art} aria-hidden>
      <span style={{ backgroundColor: colors[product.color].hex }}>
        {product.sku.slice(-2)}
      </span>
    </span>
  );
}

export default function BackofficeDemo() {
  const { language } = useLanguage();
  const t = (ko: string, en: string) => (language === "ko" ? ko : en);
  const [expanded, setExpanded] = useState(false);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [openTabs, setOpenTabs] = useState(defaultTabs);
  const [active, setActive] = useState<Section>("products");
  const [collapsed, setCollapsed] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [groupOpen, setGroupOpen] = useState(true);
  const names = {
    products: t("상품 목록", "Products"),
    inventory: t("재고 관리", "Inventory"),
    display: t("진열 관리", "Display"),
  };
  const closedTab = sections.find((id) => !openTabs.includes(id));
  const [lowStock, setLowStock] = useState(false);
  const [display, setDisplay] = useState("all");
  const expandButton = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!expanded) return;
    function leave(e: KeyboardEvent) {
      if (e.key !== "Escape") return;
      e.preventDefault();
      e.stopPropagation();
      setExpanded(false);
      expandButton.current?.focus({ preventScroll: true });
    }
    window.addEventListener("keydown", leave, true);
    return () => window.removeEventListener("keydown", leave, true);
  }, [expanded]);
  const [list, setList] = useState(initial);
  const [scope, setScope] = useState("all");
  const [types, setTypes] = useState<string[]>([]);
  const categories = [
    ["note", t("노트", "Notebook")],
    ["planner", t("플래너", "Planner")],
    ["drawing", t("스케치북", "Sketchbook")],
  ];
  const resultsHeading = useRef<HTMLHeadingElement>(null);
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("all");
  const [pageSize, setPageSize] = useState(defaultPageSize);
  const [page, setPage] = useState(1);
  const [cover, setCover] = useState(0);
  const [editing, setEditing] = useState<Product | null>(null);
  const [review, setReview] = useState<Product | null>(null);
  const [reset, setReset] = useState(false);
  const [notice, setNotice] = useState<"saved" | "reset" | "temporary" | null>(
    null
  );
  const heading = useRef<HTMLHeadingElement>(null);
  const focus = useRef("");
  useEffect(() => {
    setList(restore());
  }, []);
  useEffect(() => {
    if (!focus.current) return;
    const el = document.getElementById(focus.current) ?? heading.current;
    el?.focus({ preventScroll: true });
    el?.scrollIntoView({
      block: el === heading.current ? "start" : "nearest",
      behavior: "instant",
    });
    focus.current = "";
  });
  const matched = list.filter((p) => {
    if (lowStock && p.stock > 10) return false;
    if (display !== "all" && p.displayed !== (display === "shown"))
      return false;
    if (types.length && !types.includes(p.kind)) return false;
    const terms =
      scope === "code"
        ? [p.sku]
        : scope === "name"
          ? [p.ko, p.en]
          : [p.ko, p.en, p.sku, p.brand];
    return terms.some((text) =>
      text.toLowerCase().includes(query.trim().toLowerCase())
    );
  });
  const available = (p: Product) => (p.stock > 0 ? "in" : "out");
  const items = matched.filter(
    (p) => status === "all" || status === available(p)
  );
  const pages = Math.max(1, Math.ceil(items.length / pageSize));
  const offset = (page - 1) * pageSize;
  const visible = items.slice(offset, offset + pageSize);

  function goToPage(next: number) {
    setPage(next);
    resultsHeading.current?.focus({ preventScroll: true });
    resultsHeading.current?.scrollIntoView({ block: "start" });
  }

  const filters = [
    ["all", t("전체", "All")],
    ["in", t("판매 중", "In stock")],
    ["out", t("품절", "Sold out")],
  ];
  function filterBy(value: string) {
    setStatus(value);
    setPage(1);
    setNotice(null);
  }
  function activateTab(section: Section) {
    if (!openTabs.includes(section)) setOpenTabs([...openTabs, section]);
    if (section !== active) clearFilters();
    setActive(section);
    setMenuOpen(false);
    setNotice(null);
    focus.current = tabId(section);
  }
  function closeTab(section: Section) {
    const remaining = openTabs.filter((id) => id !== section);
    setOpenTabs(remaining);
    const next =
      active === section
        ? (remaining[remaining.length - 1] ?? "products")
        : active;
    if (active !== next) {
      clearFilters();
      setActive(next);
    }
    focus.current = remaining.length ? tabId(next) : "restore-tabs";
  }
  function clearFilters() {
    setLowStock(false);
    setDisplay("all");
    setScope("all");
    setTypes([]);
    setQuery("");
    setPage(1);
    setStatus("all");
  }
  function close() {
    focus.current = editing?.sku ?? "reset";
    setEditing(null);
    setReview(null);
    setReset(false);
  }
  function save() {
    const next = review
      ? list.map((p) => (p.sku === review.sku ? review : p))
      : initial;
    setList(next);
    setNotice(persist(next) ? (review ? "saved" : "reset") : "temporary");
    if (!review) {
      clearFilters();
      setPageSize(defaultPageSize);
      setOpenTabs(defaultTabs);
      setActive("products");
    } else if (
      (status !== "all" && status !== available(review)) ||
      (display !== "all" && review.displayed !== (display === "shown")) ||
      (lowStock && review.stock > 10)
    ) {
      // Keep the saved product visible even when it leaves the current filter.
      clearFilters();
      setPage(
        Math.floor(list.findIndex((p) => p.sku === review.sku) / pageSize) + 1
      );
    }
    close();
  }
  const draft = review ?? editing;
  const title = reset
    ? t("데모를 초기화할까요?", "Reset the demo?")
    : review
      ? t("변경 내용 확인", "Review changes")
      : editing
        ? t("상품 수정", "Edit product")
        : t("상품 관리", "Products");
  const labels = [
    t("옵션 · 표지 색상", "Cover color"),
    t("판매가 (원)", "Price (KRW)"),
    t("재고 (개)", "Stock (units)"),
    t("진열 상태", "Visibility"),
  ];
  const fields = (p: Product) => [
    colors[p.color][language],
    "₩" + number(p.price),
    number(p.stock),
    p.displayed ? t("진열", "Visible") : t("숨김", "Hidden"),
  ];
  return (
    <div
      className={s.demo}
      data-expanded={expanded || undefined}
      role="region"
      aria-label={t("상품 관리 데모", "Product management demo")}
    >
      <div className={s.flag}>
        <Store size={17} aria-hidden />
        {t(
          "인터랙티브 데모 · 가상 데이터 · 실제 서비스 아님",
          "Interactive demo · Fictional data · Not a live service"
        )}
        <button
          ref={expandButton}
          className={s.expand}
          aria-pressed={expanded}
          aria-label={
            expanded
              ? t("원래 크기", "Exit full view")
              : t("전체 화면", "Full view")
          }
          onClick={() => {
            setExpanded(!expanded);
            requestAnimationFrame(() =>
              expandButton.current?.scrollIntoView({
                block: "nearest",
                behavior: "instant",
              })
            );
          }}
        >
          {expanded ? <Minimize2 size={16} /> : <Maximize2 size={16} />}
          <span>
            {expanded
              ? t("원래 크기", "Exit full view")
              : t("전체 화면", "Full view")}
          </span>
        </button>
      </div>
      <div className={s.workspace} data-collapsed={collapsed}>
        {!draft && !reset && (
          <button
            className={s.menuButton}
            aria-controls="catalog-nav"
            aria-expanded={menuOpen}
            onClick={() => {
              setMenuOpen(!menuOpen);
              setGroupOpen(true);
            }}
          >
            <Menu size={16} />
            {t("메뉴", "Menu")}
            <ChevronDown size={15} />
          </button>
        )}
        <nav
          className={s.side}
          data-open={menuOpen}
          aria-label={t("관리 메뉴", "Management")}
          id="catalog-nav"
        >
          <div className={s.sideHeader}>
            <strong>
              <Store size={17} />
              {t("가상 문구점", "Paper shop")}
            </strong>
            <button
              type="button"
              aria-controls="catalog-nav"
              aria-expanded={!collapsed}
              title={collapsed ? t("사이드바 펼치기", "Expand sidebar") : t("사이드바 접기", "Collapse sidebar")}
              onClick={() => setCollapsed(!collapsed)}
            >
              {collapsed ? <PanelLeftOpen size={17} /> : <PanelLeftClose size={17} />}
            </button>
          </div>
          <button
            className={s.groupToggle}
            aria-expanded={groupOpen}
            aria-controls="catalog-links"
            onClick={() => setGroupOpen(!groupOpen)}
          >
            <Package size={16} />
            {t("상품 관리", "Catalog")}
            <ChevronDown size={15} />
          </button>
          <div id="catalog-links" className={s.links} data-expanded={groupOpen}>
            {sections.map((id) => {
              const Icon = icons[id];
              return (
                <button
                  key={id}
                  title={names[id]}
                  aria-label={names[id]}
                  aria-current={id === active ? "page" : undefined}
                  disabled={!!draft || reset}
                  onClick={() => activateTab(id)}
                >
                  <Icon size={15} />
                  <span>{names[id]}</span>
                </button>
              );
            })}
          </div>
        </nav>
        <div className={s.main}>
          {!reset && (draft || openTabs.length > 0) && (
            <div
              className={s.tabs}
              role="group"
              aria-label={t("상품 관리 탭", "Catalog tabs")}
            >
              {draft ? (
                <>
                  <button onClick={close}>
                    {t("목록으로", "Back to list")}
                  </button>
                  <div className={s.tab} data-active="true">
                    <span>
                      {draft.sku} · {title}
                    </span>
                    <button
                      className={s.remove}
                      onClick={close}
                      aria-label={t("수정 탭 닫기", "Close edit tab")}
                    >
                      <X size={14} />
                    </button>
                  </div>
                </>
              ) : (
                <>
                  {openTabs.map((id) => (
                    <div key={id} className={s.tab} data-active={id === active}>
                      <button
                        id={tabId(id)}
                        aria-pressed={id === active}
                        onClick={() => activateTab(id)}
                      >
                        {names[id]}
                      </button>
                      <button
                        className={s.remove}
                        onClick={() => closeTab(id)}
                        aria-label={t(
                          names[id] + " 탭 닫기",
                          "Close " + names[id] + " tab"
                        )}
                      >
                        <X size={14} />
                      </button>
                    </div>
                  ))}
                  {closedTab && (
                    <button
                      className={s.restore}
                      onClick={() => activateTab(closedTab)}
                      title={t(
                        names[closedTab] + " 탭 열기",
                        "Open " + names[closedTab] + " tab"
                      )}
                    >
                      <Plus size={16} />
                    </button>
                  )}
                </>
              )}
            </div>
          )}
          <div className={s.trail}>
            <Package size={14} />
            {t("상품 관리", "Catalog")}
            <ChevronRight size={13} />
            {names[active]}
            {draft && (
              <>
                <ChevronRight size={13} />
                {title}
              </>
            )}
          </div>
          <div className={s.top}>
            <h2 tabIndex={-1} ref={heading}>
              {draft || reset
                ? title
                : active === "products"
                  ? t("상품 조회", "Find products")
                  : names[active]}
            </h2>
            {!draft && !reset && (
              <div className={s.controls}>
                {!openTabs.length && (
                  <button
                    id="restore-tabs"
                    title={t("탭 복원", "Restore tabs")}
                    onClick={() => {
                      setOpenTabs(defaultTabs);
                      focus.current = tabId("products");
                    }}
                  >
                    <Plus size={15} />
                    {t("탭", "Tabs")}
                  </button>
                )}
                <button
                  className={s.filterToggle}
                  aria-expanded={filtersOpen}
                  aria-controls="catalog-filters"
                  onClick={() => setFiltersOpen(!filtersOpen)}
                >
                  <SlidersHorizontal size={14} />
                  {t("필터", "Filters")}
                  {query ||
                  types.length ||
                  status !== "all" ||
                  display !== "all"
                    ? " •"
                    : ""}
                </button>
                <button
                  id="reset"
                  onClick={() => {
                    setMenuOpen(false);
                    setReset(true);
                    setNotice(null);
                    focus.current = "heading";
                  }}
                >
                  <RotateCcw size={15} />
                  {t("초기화", "Reset")}
                </button>
              </div>
            )}
          </div>
          <p role="status" className={s.message}>
            {notice === "saved"
              ? t("목록에 변경 사항을 반영했습니다.", "Product updated.")
              : notice === "reset"
                ? t("처음 상태로 복원했습니다.", "Demo reset.")
                : notice === "temporary"
                  ? t(
                      "브라우저 저장소를 사용할 수 없어 이 화면에서만 반영됩니다.",
                      "Storage unavailable. Changes apply to this view only."
                    )
                  : ""}
          </p>
          {reset ? (
            <div className={s.panel}>
              <p>
                {t(
                  "수정한 상품과 검색 조건을 모두 처음 상태로 되돌립니다.",
                  "All products and filters will return to their initial values."
                )}
              </p>
              <div className={s.actions}>
                <button onClick={close}>{t("취소", "Cancel")}</button>
                <button className={s.primary} onClick={save}>
                  {t("초기화 확인", "Confirm reset")}
                </button>
              </div>
            </div>
          ) : draft && editing ? (
            <div className={s.panel}>
              <div className={s.product}>
                <Cover product={{ ...draft, color: cover }} />
                <div>
                  <small>{draft.sku}</small>
                  <h3>{draft[language]}</h3>
                </div>
              </div>
              <form
                hidden={!!review}
                onSubmit={(e) => {
                  e.preventDefault();
                  const values = new FormData(e.currentTarget);
                  setReview({
                    ...editing,
                    color: cover,
                    displayed: values.get("displayed") === "shown",
                    price: Number(values.get("price")),
                    stock: Number(values.get("stock")),
                  });
                  focus.current = "heading";
                }}
              >
                <div className={s.jump}>
                  {[
                    [t("기본 정보", "Basic details"), "displayed"],
                    [t("판매 정보", "Sales"), "price"],
                    [t("옵션 · 재고", "Variant & stock"), "color"],
                  ].map(([label, key]) => (
                    <button
                      type="button"
                      key={key}
                      onClick={(e) => {
                        const target =
                          e.currentTarget.form?.elements.namedItem(key);
                        if (target instanceof HTMLElement) {
                          target.focus({ preventScroll: true });
                          target.scrollIntoView({ block: "center" });
                        }
                      }}
                    >
                      {label}
                    </button>
                  ))}
                </div>
                <div className={s.fields}>
                  <h4>{t("기본 정보", "Basic details")}</h4>
                  <div className={s.readonly}>
                    <span>{t("상품명", "Product name")}</span>
                    <strong>{draft[language]}</strong>
                  </div>
                  <div className={s.readonly}>
                    <span>{t("브랜드", "Brand")}</span>
                    <strong>{draft.brand}</strong>
                  </div>
                  <label>
                    <span>{labels[3]}</span>
                    <select
                      name="displayed"
                      defaultValue={editing.displayed ? "shown" : "hidden"}
                    >
                      <option value="shown">{t("진열", "Visible")}</option>
                      <option value="hidden">{t("숨김", "Hidden")}</option>
                    </select>
                  </label>
                  <h4>{t("판매 정보", "Sales")}</h4>
                  <label>
                    <span>{labels[1]}</span>
                    <input
                      type="number"
                      inputMode="numeric"
                      name="price"
                      min={0}
                      max={maxPrice}
                      required
                      defaultValue={editing.price}
                    />
                    <small>0 – {number(maxPrice)}</small>
                  </label>
                  <h4>{t("옵션 및 재고", "Variant and stock")}</h4>
                  <label>
                    <span>{labels[0]}</span>
                    <select
                      name="color"
                      value={cover}
                      onChange={(e) => setCover(Number(e.target.value))}
                    >
                      {colors.map((c, i) => (
                        <option key={c.en} value={i}>
                          {c[language]}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label>
                    <span>{labels[2]}</span>
                    <input
                      type="number"
                      inputMode="numeric"
                      name="stock"
                      min={0}
                      max={maxStock}
                      required
                      defaultValue={editing.stock}
                    />
                    <small>0 – {number(maxStock)}</small>
                  </label>
                </div>
                <div className={s.actions}>
                  <button type="button" onClick={close}>
                    {t("취소", "Cancel")}
                  </button>
                  <button className={s.primary}>
                    {t("변경 내용 확인", "Review changes")}
                    <ChevronRight size={16} />
                  </button>
                </div>
              </form>
              {review && (
                <>
                  <dl>
                    {labels.map((label, i) => (
                      <div key={label} className={s.change}>
                        <dt>{label}</dt>
                        <dd>
                          {fields(editing)[i]} → <b>{fields(review)[i]}</b>
                        </dd>
                      </div>
                    ))}
                  </dl>
                  <div className={s.actions}>
                    <button
                      onClick={() => {
                        setReview(null);
                        focus.current = "heading";
                      }}
                    >
                      {t("다시 수정", "Edit again")}
                    </button>
                    <button className={s.primary} onClick={save}>
                      <Check size={16} />
                      {t("모의 저장", "Save changes")}
                    </button>
                  </div>
                </>
              )}
            </div>
          ) : (
            <>
              <form
                id="catalog-filters"
                data-open={filtersOpen}
                className={s.tools}
                onSubmit={(e) => {
                  e.preventDefault();
                  setPage(1);
                  setFiltersOpen(false);
                  resultsHeading.current?.focus({ preventScroll: true });
                  resultsHeading.current?.scrollIntoView({ block: "nearest" });
                }}
              >
                <div className={s.searchRow}>
                  <span>{t("검색어", "Keyword")}</span>
                  <span className={s.search}>
                    <select
                      aria-label={t("검색 기준", "Search by")}
                      value={scope}
                      onChange={(e) => {
                        setScope(e.target.value);
                        setNotice(null);
                        setPage(1);
                      }}
                    >
                      <option value="all">{t("전체", "All")}</option>
                      <option value="name">{t("상품명", "Name")}</option>
                      <option value="code">{t("상품 코드", "SKU")}</option>
                    </select>
                    <input
                      type="search"
                      placeholder={
                        scope === "code"
                          ? "NB-1001"
                          : scope === "name"
                            ? t("상품명", "Product name")
                            : t("상품명 또는 상품 코드", "Product name or SKU")
                      }
                      aria-label={t("상품 검색", "Search products")}
                      value={query}
                      onChange={(e) => {
                        setQuery(e.target.value);
                        setPage(1);
                        setNotice(null);
                      }}
                    />
                  </span>
                </div>
                <div
                  className={s.kinds}
                  role="group"
                  aria-label={t("상품 유형", "Product type")}
                >
                  <span>{t("상품 유형", "Product type")}</span>
                  <div>
                    {[["", t("전체", "All")], ...categories].map(
                      ([id, name]) => (
                        <label key={id}>
                          <input
                            type="checkbox"
                            checked={
                              id ? types.includes(id) : types.length === 0
                            }
                            onChange={() => {
                              setPage(1);
                              setNotice(null);
                              setTypes((prev) =>
                                !id
                                  ? []
                                  : prev.includes(id)
                                    ? prev.filter((x) => x !== id)
                                    : [...prev, id]
                              );
                            }}
                          />
                          {name}
                        </label>
                      )
                    )}
                  </div>
                </div>
                <div className={s.states}>
                  <label>
                    <span>{t("판매 상태", "Availability")}</span>
                    <select
                      aria-label={t("판매 상태", "Availability")}
                      value={status}
                      onChange={(e) => filterBy(e.target.value)}
                    >
                      {filters.map(([v, label]) => (
                        <option key={v} value={v}>
                          {label}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label>
                    <span>{t("진열 상태", "Visibility")}</span>
                    <select
                      value={display}
                      onChange={(e) => {
                        setDisplay(e.target.value);
                        setPage(1);
                        setNotice(null);
                      }}
                    >
                      <option value="all">{t("전체", "All")}</option>
                      <option value="shown">{t("진열", "Visible")}</option>
                      <option value="hidden">{t("숨김", "Hidden")}</option>
                    </select>
                  </label>
                </div>
                <div className={s.actions}>
                  <button
                    type="button"
                    onClick={() => {
                      clearFilters();
                      setNotice(null);
                    }}
                  >
                    <RotateCcw size={13} />
                    {t("조건 초기화", "Clear")}
                  </button>
                  <button className={s.primary}>
                    <Search size={13} />
                    {t("검색", "Search")}
                  </button>
                </div>
              </form>
              <div className={s.results}>
                {active === "inventory" && (
                  <div
                    role="group"
                    className={s.quick}
                    aria-label={t("재고 수량", "Stock level")}
                  >
                    {[false, true].map((low) => (
                      <button
                        key={String(low)}
                        aria-pressed={low === lowStock}
                        onClick={() => {
                          setLowStock(low);
                          setPage(1);
                          setNotice(null);
                        }}
                      >
                        {low
                          ? t("재고 10개 이하", "Stock ≤ 10")
                          : t("모든 수량", "Any quantity")}
                      </button>
                    ))}
                  </div>
                )}
                {active === "display" && (
                  <div
                    role="group"
                    className={s.quick}
                    aria-label={t("진열 구분", "Display options")}
                  >
                    {[
                      ["all", t("모든 상품", "All items")],
                      ["shown", t("진열 중", "Visible")],
                      ["hidden", t("숨김", "Hidden")],
                    ].map(([value, label]) => (
                      <button
                        key={value}
                        aria-pressed={value === display}
                        onClick={() => {
                          setDisplay(value);
                          setPage(1);
                          setNotice(null);
                        }}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                )}
                <div className={s.listBar}>
                  <h3 tabIndex={-1} ref={resultsHeading} aria-live="polite">
                    {active === "inventory"
                      ? t("재고 현황", "Stock overview")
                      : active === "display"
                        ? t("진열 현황", "Visibility overview")
                        : t("상품 목록", "Product list")}{" "}
                    <small>
                      {t("총 ", "")}
                      <b>{items.length}</b>
                      {t("개", " products")}
                      {items.length > 0 && ` · ${offset + 1}–${offset + visible.length}`}
                    </small>
                  </h3>
                  <select
                    aria-label={t("페이지당 상품 수", "Products per page")}
                    value={pageSize}
                    onChange={(event) => {
                      setPageSize(Number(event.target.value));
                      setPage(1);
                    }}
                  >
                    {[defaultPageSize, 16, 32].map((size) => (
                      <option key={size} value={size}>
                        {size}{t("개씩 보기", " per page")}
                      </option>
                    ))}
                  </select>
                </div>
                <div className={s.list}>
                  <div className={s.columns}>
                    <span>NO</span>
                    <span className={s.extra}>{t("유형", "Type")}</span>
                    <span className={s.extra}>{t("브랜드", "Brand")}</span>
                    <span>{t("상품 코드", "SKU")}</span>
                    <span>{t("상품명 (옵션)", "Product (variant)")}</span>
                    <span>{t("판매가", "Price")}</span>
                    <span>{t("재고", "Stock")}</span>
                    <span className={s.extra}>
                      {active === "display"
                        ? t("판매 상태", "Status")
                        : t("진열 상태", "Visibility")}
                    </span>
                    <span>
                      {active === "display"
                        ? t("노출", "Listing")
                        : active === "inventory"
                          ? t("재고 상태", "Stock level")
                          : t("판매 상태", "Status")}
                    </span>
                  </div>
                  {visible.map((p, index) => (
                    <div key={p.sku} className={s.row}>
                      <span className={s.sequence}>
                        {offset + index + 1}
                      </span>
                      <span className={s.extra}>
                        {categories.find(([id]) => id === p.kind)?.[1]}
                      </span>
                      <span className={s.extra}>{p.brand}</span>
                      <span className={s.code}>{p.sku}</span>
                      <span className={s.product}>
                        <Cover product={p} />
                        <span>
                          <button
                            type="button"
                            id={p.sku}
                            className={s.productName}
                            aria-label={p[language] + " · " + p.sku}
                            onClick={() => {
                              setMenuOpen(false);
                              setCover(p.color);
                              setEditing(p);
                              setNotice(null);
                              focus.current = "heading";
                            }}
                          >
                            {p[language]}
                          </button>
                          <small>
                            <span className={s.mobileCode}>
                              {p.sku} ·{" "}
                              {!p.displayed ? t("숨김 · ", "Hidden · ") : ""}
                            </span>
                            {colors[p.color][language]}
                          </small>
                        </span>
                      </span>
                      <span className={s.price}>₩{number(p.price)}</span>
                      <span className={s.stock}>
                        {number(p.stock)}
                        {t("개", " units")}
                      </span>
                      <span className={s.extra}>
                        {active === "display"
                          ? p.stock
                            ? filters[1][1]
                            : filters[2][1]
                          : p.displayed
                            ? t("진열", "Visible")
                            : t("숨김", "Hidden")}
                      </span>
                      {active === "display" ? (
                        <span className={p.displayed ? s.available : s.empty}>
                          {p.displayed
                            ? t("진열", "Visible")
                            : t("숨김", "Hidden")}
                        </span>
                      ) : active === "inventory" ? (
                        <span className={p.stock > 10 ? s.available : s.empty}>
                          {!p.stock
                            ? t("소진", "Empty")
                            : p.stock <= 10
                              ? t("부족", "Low")
                              : t("충분", "OK")}
                        </span>
                      ) : (
                        <span className={p.stock ? s.available : s.empty}>
                          {p.stock ? filters[1][1] : filters[2][1]}
                        </span>
                      )}
                    </div>
                  ))}
                  {!items.length && (
                    <div className={s.none}>
                      {t("일치하는 상품이 없습니다.", "No matching products.")}
                      <button onClick={clearFilters}>
                        {t("검색 조건 지우기", "Clear filters")}
                      </button>
                    </div>
                  )}
                </div>
                {pages > 1 && (
                  <nav className={s.pager} aria-label={t("페이지 이동", "Pagination")}>
                    <button
                      aria-label={t("첫 페이지", "First page")}
                      disabled={page === 1}
                      onClick={() => goToPage(1)}
                    >
                      <ChevronsLeft size={18} />
                    </button>
                    <button
                      aria-label={t("이전 페이지", "Previous page")}
                      disabled={page === 1}
                      onClick={() => goToPage(page - 1)}
                    >
                      <ChevronLeft size={18} />
                    </button>
                    {Array.from({ length: pages }, (_, i) => (
                      <button
                        key={i}
                        aria-current={page === i + 1 ? "page" : undefined}
                        aria-label={t(i + 1 + "페이지", "Page " + (i + 1))}
                        onClick={() => goToPage(i + 1)}
                      >
                        {i + 1}
                      </button>
                    ))}
                    <button
                      aria-label={t("다음 페이지", "Next page")}
                      disabled={page === pages}
                      onClick={() => goToPage(page + 1)}
                    >
                      <ChevronRight size={18} />
                    </button>
                    <button
                      aria-label={t("마지막 페이지", "Last page")}
                      disabled={page === pages}
                      onClick={() => goToPage(pages)}
                    >
                      <ChevronsRight size={18} />
                    </button>
                  </nav>
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
