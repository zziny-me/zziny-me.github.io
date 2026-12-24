import { useState } from "react";
import { ChevronRight, Plus, Trash2 } from "lucide-react";
import { useLanguage } from "@/components/language-provider";
import { Product, brands, colors, maxStock, maxPrice } from "./inventory";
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
  const [bulk, setBulk] = useState("");
  const [rows, setRows] = useState(() =>
    [
      {
        color: p.color,
        extra: 0,
        stock: p.stock - p.variants.reduce((sum, v) => sum + v.stock, 0),
      },
      ...p.variants,
    ].map((v) => ({ ...v, stock: String(v.stock), extra: String(v.extra) }))
  );
  const total = rows.reduce((sum, r) => sum + Number(r.stock), 0);
  const net = Number(price) - Number(discount);
  const nextColor = colors.findIndex(
    (_, i) => !rows.some((r) => r.color === i)
  );
  function change(i: number, patch: Partial<(typeof rows)[number]>) {
    setRows(
      rows.map((row, index) => (index === i ? { ...row, ...patch } : row))
    );
    if (i === 0 && patch.color !== undefined) onColor(patch.color);
  }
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
          color: rows[0].color,
          stock: total,
          variants: rows
            .slice(1)
            .map((r) => ({
              color: r.color,
              stock: Number(r.stock),
              extra: Number(r.extra),
            })),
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
        <div className={s.bulk}>
          <button
            type="button"
            disabled={nextColor < 0}
            onClick={() =>
              setRows([...rows, { color: nextColor, stock: "0", extra: "0" }])
            }
          >
            <Plus size={15} />
            {t("옵션 추가", "Add variant")}
          </button>
          {rows.length > 1 && (
            <div>
              <input
                type="number"
                min={0}
                max={maxStock}
                aria-label={t("일괄 재고", "Bulk stock")}
                placeholder={t("재고 수량", "Stock")}
                value={bulk}
                onChange={(e) => setBulk(e.target.value)}
              />
              <button
                type="button"
                disabled={
                  !bulk ||
                  !Number.isInteger(+bulk) ||
                  +bulk < 0 ||
                  +bulk > maxStock
                }
                onClick={() => {
                  setRows(rows.map((r) => ({ ...r, stock: bulk })));
                  setBulk("");
                }}
              >
                {t("일괄 적용", "Apply to all")}
              </button>
            </div>
          )}
        </div>
        {rows.map((r, i) => (
          <div key={i} className={s.variant}>
            <label>
              <span>
                {i === 0
                  ? t("기본 색상", "Base color")
                  : t("추가 색상", "Color") + " " + i}
              </span>
              <select
                name={i ? "color-" + i : "color"}
                value={r.color}
                onChange={(e) => change(i, { color: +e.target.value })}
              >
                {colors.map((c, k) => (
                  <option
                    key={k}
                    value={k}
                    disabled={rows.some(
                      (other, j) => j !== i && other.color === k
                    )}
                  >
                    {c[language]}
                  </option>
                ))}
              </select>
            </label>
            <label>
              <span>
                {t("재고 (개)", "Stock")}
              </span>
              <input
                {...quantity}
                max={maxStock}
                aria-label={colors[r.color][language]+t(" 재고 (개)", " stock")}
                name={i ? "stock-" + i : "stock"}
                value={r.stock}
                onChange={(e) => change(i, { stock: e.target.value })}
              />
            </label>
            <label>
              <span>
                {t("추가금액 (원)", "Extra (KRW)")}
              </span>
              <input
                {...quantity}
                max={maxPrice}
                disabled={!i}
                aria-label={colors[r.color][language]+t(" 추가금액 (원)", " surcharge (KRW)")}
                name={"extra-" + i}
                value={r.extra}
                onChange={(e) => change(i, { extra: e.target.value })}
              />
            </label>
            <div>
              <span>{t("최종 판매가", "Final price")}</span>
              <strong>
                {net >= 0 ? "₩" + format(net + Number(r.extra)) : "—"}
              </strong>
            </div>
            {i > 0 && (
              <button
                type="button"
                aria-label={
                  colors[r.color][language] + t(" 옵션 삭제", " remove variant")
                }
                onClick={() => setRows(rows.filter((_, j) => j !== i))}
              >
                <Trash2 size={15} />
              </button>
            )}
          </div>
        ))}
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
