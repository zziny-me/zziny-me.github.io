import { useState } from "react";
import { ChevronRight } from "lucide-react";
import { useLanguage } from "@/components/language-provider";
import {
  Product,
  brands,
  colors,
  maxStock,
  maxPrice,
  totalStock,
} from "./inventory";
import { OptionEditor } from "./OptionEditor";
import s from "./demo.module.css";

type Props = {
  product: Product;
  categories: string[][];
  hidden: boolean;
  onColor: (color: number) => void;
  onReview: (product: Product) => void;
  onCancel: () => void;
};
const format = (n: number) => n.toLocaleString("ko-KR");
export function ProductEditor({
  product: p,
  categories,
  hidden,
  onColor,
  onReview,
  onCancel,
}: Props) {
  const { language } = useLanguage();
  const t = (ko: string, en: string) => (language === "ko" ? ko : en);
  const [price, setPrice] = useState(String(p.price + p.discount));
  const [discount, setDiscount] = useState(String(p.discount));
  const [color, setColor] = useState(p.color);
  const [stock, setStock] = useState(Math.min(maxStock, p.stock));
  const [enabled, setEnabled] = useState(p.variants.length > 0);
  const [matrix, setMatrix] = useState({
    names: p.optionNames,
    rows: p.variants,
  });
  const [pending, setPending] = useState(false);
  const total = enabled ? totalStock(matrix.rows) : stock;
  const net = Number(price) - Number(discount);
  const quantity = {
    type: "number",
    inputMode: "numeric",
    min: 0,
    required: true,
  } as const;
  const titles = [
    t("기본 정보", "Basic details"),
    t("판매 정보", "Sales"),
    t("옵션 및 재고", "Variants & stock"),
  ];
  return (
    <form
      hidden={hidden}
      onSubmit={(e) => {
        e.preventDefault();
        if (enabled && (pending || !matrix.rows.length)) {
          document.getElementById("create-variants")?.focus();
          return;
        }
        const data = new FormData(e.currentTarget);
        const value = (key: string) => String(data.get(key)).trim();
        onReview({
          ...p,
          ko: value("ko"),
          en: value("en"),
          brand: value("brand"),
          kind: value("kind"),
          displayed: value("displayed") === "shown",
          price: net,
          discount: Number(discount),
          limit: Number(value("limit")),
          color,
          stock: total,
          optionNames: enabled ? matrix.names : [],
          variants: enabled
            ? matrix.rows.map((r) =>
                !r.tracked && !Number.isFinite(r.stock) ? { ...r, stock: 0 } : r
              )
            : [],
        });
      }}
    >
      <div className={s.jump}>
        {["ko", "price", "color"].map((key, i) => (
          <button
            key={key}
            type="button"
            onClick={(e) => {
              const field = e.currentTarget.form?.elements.namedItem(key);
              if (field instanceof HTMLElement) {
                field.focus({ preventScroll: true });
                field.scrollIntoView({ block: "center" });
              }
            }}
          >
            {i === 2 ? t("옵션 · 재고", "Variants") : titles[i]}
          </button>
        ))}
      </div>
      <section className={s.block} aria-label={titles[0]}>
        <h4>
          {titles[0]}
          <small>{p.sku}</small>
        </h4>
        <div className={s.fields}>
          {(["ko", "en"] as const).map((lang) => (
            <label key={lang}>
              <span>
                {lang === "ko"
                  ? t("상품명 (한글)", "Korean name")
                  : t("상품명 (영문)", "English name")}
              </span>
              <input
                name={lang}
                required
                pattern={".*\\S.*"}
                maxLength={60}
                defaultValue={p[lang]}
              />
            </label>
          ))}
          <label>
            <span>{t("카테고리", "Category")}</span>
            <select name="kind" defaultValue={p.kind}>
              {categories.map(([key, name]) => (
                <option key={key} value={key}>
                  {name}
                </option>
              ))}
            </select>
          </label>
          <label>
            <span>{t("브랜드", "Brand")}</span>
            <select name="brand" defaultValue={p.brand}>
              {brands.map((b) => (
                <option key={b}>{b}</option>
              ))}
            </select>
          </label>
          <label>
            <span>{t("진열 상태", "Visibility")}</span>
            <select
              name="displayed"
              defaultValue={p.displayed ? "shown" : "hidden"}
            >
              <option value="shown">{t("진열", "Visible")}</option>
              <option value="hidden">{t("숨김", "Hidden")}</option>
            </select>
          </label>
        </div>
      </section>
      <section className={s.block} aria-label={titles[1]}>
        <h4>
          {titles[1]}
          <small>
            {t("최종 판매가", "Final price")}{" "}
            <b>{net >= 0 ? "₩" + format(net) : "—"}</b>
          </small>
        </h4>
        <div className={s.fields}>
          <label>
            <span>{t("판매가 (원)", "Price (KRW)")}</span>
            <input
              {...quantity}
              name="price"
              max={maxPrice}
              value={price}
              onChange={(e) => setPrice(e.target.value)}
            />
          </label>
          <label>
            <span>{t("할인액 (원)", "Discount (KRW)")}</span>
            <input
              {...quantity}
              name="discount"
              max={Math.max(0, Number(price))}
              value={discount}
              onChange={(e) => setDiscount(e.target.value)}
            />
            <small>
              {net < 0
                ? t("판매가를 초과할 수 없습니다.", "Cannot exceed price.")
                : t("기본 판매가에서 차감", "Deducted from base price")}
            </small>
          </label>
          <label>
            <span>{t("주문당 구매 한도", "Limit per order")}</span>
            <input
              {...quantity}
              name="limit"
              max={999}
              defaultValue={p.limit}
            />
            <small>{t("0 입력 시 제한 없음", "0 for unlimited")}</small>
          </label>
        </div>
      </section>
      <section className={s.block} aria-label={titles[2]}>
        <h4>
          {titles[2]}
          <small aria-live="polite">
            {t("총 재고 ", "Total stock ")}
            <b>
              {format(total)}
              {t("개", " units")}
            </b>
          </small>
        </h4>
        <div className={s.fields}>
          <label>
            <span>{t("표지 색상", "Cover color")}</span>
            <select
              name="color"
              value={color}
              onChange={(e) => {
                setColor(+e.target.value);
                onColor(+e.target.value);
              }}
            >
              {colors.map((c, i) => (
                <option key={c.en} value={i}>
                  {c[language]}
                </option>
              ))}
            </select>
          </label>
          <label>
            <span>{t("옵션 사용 여부", "Use variants")}</span>
            <select
              name="enabled"
              value={enabled ? "yes" : "no"}
              onChange={(e) => {
                if (e.target.value === "no" && matrix.rows.length)
                  setStock(totalStock(matrix.rows));
                setEnabled(e.target.value === "yes");
              }}
            >
              <option value="no">{t("사용 안 함", "Off")}</option>
              <option value="yes">{t("사용함", "On")}</option>
            </select>
            <small>
              {t(
                "판형, 내지 등으로 품목을 구성할 수 있어요.",
                "Create variants by size, paper and more."
              )}
            </small>
          </label>
          {!enabled && (
            <label>
              <span>{t("재고 수량", "Stock")}</span>
              <input
                {...quantity}
                name="stock"
                max={maxStock}
                value={Number.isNaN(stock) ? "" : stock}
                onChange={(e) => setStock(e.target.valueAsNumber)}
              />
            </label>
          )}
        </div>
        <fieldset hidden={!enabled} disabled={!enabled}>
          <OptionEditor
            matrix={matrix}
            update={setMatrix}
            pending={pending}
            setPending={setPending}
            stock={stock}
            net={net}
          />
        </fieldset>
      </section>
      <div className={s.actions}>
        <button type="button" onClick={onCancel}>
          {t("취소", "Cancel")}
        </button>
        <button className={s.primary}>
          {t("변경 내용 확인", "Review changes")}
          <ChevronRight size={16} />
        </button>
      </div>
    </form>
  );
}
