import { useState } from "react";
import { Plus, X } from "lucide-react";
import { useLanguage } from "@/components/language-provider";
import {
  Variant,
  makeVariant,
  maxPrice,
  maxStock,
  itemLimit,
  valid,
} from "./inventory";
import s from "./demo.module.css";

type Matrix = { names: string[]; rows: Variant[] };
type Group = { name: string; values: string[]; input: string };
type Flags = "tracked" | "selling" | "shown";
type Props = {
  matrix: Matrix;
  update: (m: Matrix) => void;
  pending: boolean;
  setPending: (value: boolean) => void;
  stock: number;
  net: number;
};
const blank = (): Group => ({ name: "", values: [], input: "" });
const key = (v: string[]) => JSON.stringify(v.map((x) => x.toLowerCase()));
const flags: Flags[] = ["tracked", "shown", "selling"];

export function OptionEditor({
  matrix,
  update,
  pending,
  setPending,
  stock,
  net,
}: Props) {
  const { language } = useLanguage();
  const t = (ko: string, en: string) => (language === "ko" ? ko : en);
  const { rows, names } = matrix;
  const [groups, setGroups] = useState<Group[]>(() =>
    names.length
      ? names.map((name, i) => ({
          name,
          input: "",
          values: Array.from(new Set(rows.map((v) => v.values[i]))),
        }))
      : [blank()]
  );
  const [selected, select] = useState<number[]>([]);
  const [bulk, setBulk] = useState(false);
  const [changes, patch] = useState<Partial<Variant>>({});
  const [message, say] = useState("");
  const [confirm, ask] = useState<"replace" | "delete" | null>(null);
  const count = groups.reduce((n, g) => n * g.values.length, 1);
  const labels = {
    tracked: t("재고 관리", "Tracking"),
    shown: t("진열", "Display"),
    selling: t("판매", "Sale"),
  };
  const choices = {
    tracked: [t("사용", "On"), t("미사용", "Off")],
    shown: [t("진열", "Shown"), t("숨김", "Hidden")],
    selling: [t("판매", "On"), t("중단", "Off")],
  };
  function edit(next: Group[]) {
    setGroups(next);
    setPending(true);
    say("");
    ask(null);
  }
  function revise(i: number, patch: Partial<Group>) {
    edit(groups.map((g, j) => (i === j ? { ...g, ...patch } : g)));
  }
  function commit(i: number) {
    const g = groups[i],
      value = g.input.trim();
    if (!value) return;
    const duplicate = g.values.some(
      (v) => v.toLowerCase() === value.toLowerCase()
    );
    revise(i, {
      input: "",
      values: duplicate ? g.values : [...g.values, value],
    });
    if (duplicate)
      say(t("중복된 값은 한 번만 사용합니다.", "Duplicate value skipped."));
  }
  function replace(next: Variant[], titles = names) {
    update({ names: titles, rows: next });
    select([]);
    setBulk(false);
    patch({});
    ask(null);
    say("");
  }
  const remainingColumns = groups.map((g) => names.indexOf(g.name.trim()));
  const merging =
    groups.length < names.length && remainingColumns.every((i) => i >= 0);
  function generate() {
    const titles = groups.map((g) => g.name.trim());
    if (titles.some((n) => !n) || !count)
      return say(
        t(
          "각 옵션명과 값을 입력해 주세요.",
          "Enter a name and values for each option."
        )
      );
    if (new Set(titles.map((n) => n.toLowerCase())).size !== titles.length)
      return say(
        t("옵션명은 서로 다르게 입력해 주세요.", "Use distinct option names.")
      );
    if (count > itemLimit)
      return say(
        t(
          "데모에서는 최대 100개 조합까지 지원해요.",
          "The demo supports up to 100 combinations."
        )
      );
    const combos = groups.reduce<string[][]>(
      (sets, g) => sets.flatMap((a) => g.values.map((v) => [...a, v])),
      [[]]
    );
    const old = new Map(rows.map((r) => [key(r.values), r]));
    const fresh = combos.filter((v) => !old.has(key(v)));
    const rebuild = names.length !== groups.length;
    if (!rebuild && rows.length + fresh.length > itemLimit)
      return say(t("품목은 100개까지 등록할 수 있어요.", "Maximum 100 items."));
    if (rebuild && rows.length && confirm !== "replace") {
      ask("replace");
      return;
    }
    if (merging && rows.length) {
      const merged = new Map<string, Variant>();
      for (const row of rows) {
        const values = remainingColumns.map((i) => row.values[i]);
        const id = key(values);
        const prior = merged.get(id);
        const stock = (prior?.stock ?? 0) + (row.tracked ? row.stock : 0);
        if (!valid(stock, maxStock)) {
          ask(null);
          return say(
            t(
              "합산 재고를 99,999개 이하로 조정해 주세요.",
              "Reduce combined stock to 99,999 or fewer."
            )
          );
        }
        merged.set(id, {
          ...(prior ?? row),
          values,
          stock,
          tracked: Boolean(prior?.tracked || row.tracked),
        });
      }
      for (const v of combos)
        if (!merged.has(key(v))) merged.set(key(v), makeVariant(v));
      if (merged.size > itemLimit) {
        ask(null);
        return say(t("품목은 최대 100개입니다.", "Maximum 100 items."));
      }
      replace(Array.from(merged.values()), titles);
      setPending(false);
      return say(
        t(
          "남은 옵션 기준으로 품목을 합쳤어요.",
          "Merged variants by remaining options."
        )
      );
    }
    const next = rebuild ? [] : rows;
    const added = fresh.map((v, i) =>
      makeVariant(
        v,
        !rows.length && i === 0 && valid(stock, maxStock) ? stock : 0
      )
    );
    replace([...next, ...added], titles);
    setPending(false);
    say(
      added.length
        ? t(
            added.length + "개 품목을 추가했어요.",
            added.length + " variants added."
          )
        : t("이미 등록된 조합입니다.", "All combinations already exist.")
    );
  }
  function change(i: number, delta: Partial<Variant>) {
    if (delta.tracked === false && !valid(rows[i].stock, maxStock))
      delta.stock = 0;
    update({
      ...matrix,
      rows: rows.map((r, j) => (j === i ? { ...r, ...delta } : r)),
    });
  }
  function flagField(
    f: Flags,
    v: boolean | undefined,
    apply: (b: boolean | undefined) => void,
    prefix: string
  ) {
    return (
      <label key={f}>
        <span>{labels[f]}</span>
        <select
          aria-label={prefix + " " + labels[f]}
          value={v === undefined ? "" : String(v)}
          onChange={(e) =>
            apply(e.target.value === "" ? undefined : e.target.value === "true")
          }
        >
          {bulk && prefix === bulkTitle && (
            <option value="">{t("유지", "Keep")}</option>
          )}
          <option value="true">{choices[f][0]}</option>
          <option value="false">{choices[f][1]}</option>
        </select>
      </label>
    );
  }
  const bulkTitle = t("일괄 설정", "Bulk edit");
  const all = selected.length === rows.length;
  const applyBulk = () => {
    const delta = Object.fromEntries(
      Object.entries(changes).filter(([, v]) => v !== undefined)
    );
    replace(
      rows.map((r, i) => (selected.includes(i) ? { ...r, ...delta } : r))
    );
    say(
      t(
        selected.length + "개 품목을 수정했어요.",
        selected.length + " items updated."
      )
    );
  };
  return (
    <div className={s.optionEditor}>
      <h5>{t("옵션 정보", "Options")}</h5>
      {groups.map((g, i) => (
        <div className={s.groupLine} key={i}>
          <label>
            {t("옵션명", "Name")} {i + 1}
            <input
              maxLength={20}
              placeholder={i ? t("예) 내지", "Paper") : t("예) 판형", "Size")}
              value={g.name}
              onKeyDown={(e) => {
                if (e.key === "Enter") e.preventDefault();
              }}
              onChange={(e) => revise(i, { name: e.target.value })}
            />
          </label>
          <div>
            {t("옵션값", "Values")} {i + 1}
            <div className={s.chips}>
              {g.values.map((v) => (
                <button
                  key={v}
                  type="button"
                  aria-label={v + t(" 삭제", " remove")}
                  onClick={() =>
                    revise(i, { values: g.values.filter((x) => x !== v) })
                  }
                >
                  {v}
                  <X size={13} />
                </button>
              ))}
              <input
                aria-label={t("옵션값 ", "Values ") + (i + 1)}
                placeholder={t("입력 후 Enter", "Type and press Enter")}
                maxLength={30}
                value={g.input}
                onChange={(e) => revise(i, { input: e.target.value })}
                onBlur={() => commit(i)}
                onKeyDown={(e) => {
                  if (e.nativeEvent.isComposing) return;
                  if (
                    e.key === "Enter" ||
                    (e.key === "Tab" && !e.shiftKey && g.input.trim())
                  ) {
                    e.preventDefault();
                    commit(i);
                  }
                }}
              />
            </div>
          </div>
          {groups.length > 1 && (
            <button
              type="button"
              aria-label={t("옵션 삭제 ", "Remove option ") + (i + 1)}
              onClick={() => edit(groups.filter((_, j) => j !== i))}
            >
              <X size={16} />
            </button>
          )}
        </div>
      ))}
      <div className={s.optionBar}>
        <button
          type="button"
          disabled={groups.length >= 5}
          onClick={() => edit([...groups, blank()])}
        >
          <Plus size={15} />
          {t("옵션 추가", "Add option")} ({groups.length}/5)
        </button>
        <span aria-live="polite">
          {count}
          {t("개 조합", " combinations")}
        </span>
        <button
          id="create-variants"
          type="button"
          className={s.primary}
          onClick={generate}
        >
          {t("옵션 품목 추가", "Add variants")}
        </button>
      </div>
      <small>
        {t(
          "Enter 또는 Tab으로 값을 추가하세요. 이미 등록한 품목은 표에서 선택해 삭제할 수 있어요.",
          "Enter or Tab adds a value. Select existing items below to remove them."
        )}
      </small>
      {pending && (
        <p>
          {t(
            "저장 전에 옵션 품목 추가를 눌러 주세요.",
            "Apply the option changes before saving."
          )}
        </p>
      )}
      <p role="status">{message}</p>
      <h5>
        {t("옵션 품목", "Variants")} · {rows.length}
      </h5>
      {!rows.length ? (
        <p>
          {t(
            "첫 품목에 기존 재고를 배정하고 나머지는 0개로 시작합니다.",
            "The first variant inherits existing stock. Others start at zero."
          )}
        </p>
      ) : (
        <>
          <div className={s.optionBar}>
            <label>
              <input
                type="checkbox"
                checked={all}
                ref={(el) => {
                  if (el) el.indeterminate = selected.length > 0 && !all;
                }}
                onChange={() => {
                  select(all ? [] : rows.map((_, i) => i));
                  ask(null);
                }}
              />
              {t("전체 선택", "Select all")} ({selected.length})
            </label>
            <button
              type="button"
              disabled={!selected.length}
              aria-expanded={bulk}
              onClick={() => {
                setBulk(!bulk);
                ask(null);
                patch({});
              }}
            >
              {bulkTitle}
            </button>
            <button
              type="button"
              disabled={!selected.length}
              onClick={() => {
                ask("delete");
                setBulk(false);
              }}
            >
              {t("선택 삭제", "Delete selected")}
            </button>
          </div>
          {bulk && selected.length > 0 && (
            <div className={s.batch}>
              <div className={s.settings}>
                {flags.map((f) =>
                  flagField(
                    f,
                    changes[f],
                    (value) => patch({ ...changes, [f]: value }),
                    bulkTitle
                  )
                )}
                {(["stock", "extra"] as const).map((k) => (
                  <label key={k}>
                    <span>
                      {k === "stock"
                        ? t("재고 수량", "Stock")
                        : t("추가금액", "Extra")}
                    </span>
                    <input
                      aria-label={
                        bulkTitle +
                        " " +
                        (k === "stock"
                          ? t("재고", "Stock")
                          : t("추가금액", "Extra"))
                      }
                      type="number"
                      min={0}
                      max={k === "stock" ? maxStock : maxPrice}
                      placeholder={t("유지", "Keep")}
                      value={changes[k] ?? ""}
                      onChange={(e) =>
                        patch({
                          ...changes,
                          [k]:
                            e.target.value === "" ? undefined : +e.target.value,
                        })
                      }
                    />
                  </label>
                ))}
              </div>
              <button
                type="button"
                className={s.primary}
                disabled={
                  !Object.values(changes).some((v) => v !== undefined) ||
                  !valid(changes.stock ?? 0, maxStock) ||
                  !valid(changes.extra ?? 0, maxPrice)
                }
                onClick={applyBulk}
              >
                {t("선택 품목에 적용", "Apply to selected")}
              </button>
            </div>
          )}
        </>
      )}
      {confirm && (
        <div className={s.optionBar} role="alert">
          <p>
            {confirm === "delete"
              ? t("선택한 품목을 삭제할까요?", "Remove selected items?")
              : merging
                ? t(
                    "같은 품목의 관리 재고를 합치고 첫 품목의 금액과 진열·판매 설정을 유지할까요?",
                    "Combine tracked stock and keep the first item's price and display and sales settings?"
                  )
                : t(
                    "옵션 수가 달라 기존 품목과 재고 설정이 교체됩니다. 새로 만들까요?",
                    "Replace the current variants and stock settings?"
                  )}
          </p>
          <button type="button" onClick={() => ask(null)}>
            {t("돌아가기", "Back")}
          </button>
          <button
            type="button"
            onClick={() =>
              confirm === "delete"
                ? replace(rows.filter((_, i) => !selected.includes(i)))
                : generate()
            }
          >
            {t("확인", "Confirm")}
          </button>
        </div>
      )}
      {rows.map((v, i) => {
        const title = v.values.join(" / ");
        return (
          <div
            key={key(v.values)}
            className={s.itemLine}
            data-selected={selected.includes(i)}
          >
            <label>
              <input
                type="checkbox"
                aria-label={title}
                checked={selected.includes(i)}
                onChange={(e) => {
                  ask(null);
                  select(
                    e.target.checked
                      ? [...selected, i]
                      : selected.filter((j) => j !== i)
                  );
                }}
              />
              <span>
                {title}
                <small>
                  {padded(i + 1)} · ₩{formatPrice(net + v.extra)}
                </small>
              </span>
            </label>
            <div className={s.settings}>
              {flags.map((f) =>
                flagField(f, v[f], (value) => change(i, { [f]: value }), title)
              )}
              {(["stock", "extra"] as const).map((k) => (
                <label key={k}>
                  <span>
                    {k === "stock"
                      ? t("재고 수량", "Stock")
                      : t("추가금액", "Extra")}
                  </span>
                  <input
                    required
                    type="number"
                    min={0}
                    max={k === "stock" ? maxStock : maxPrice}
                    aria-label={
                      title +
                      " " +
                      (k === "stock"
                        ? t("재고", "Stock")
                        : t("추가금액", "Extra"))
                    }
                    disabled={k === "stock" && !v.tracked}
                    value={Number.isNaN(v[k]) ? "" : v[k]}
                    onChange={(e) => change(i, { [k]: e.target.valueAsNumber })}
                  />
                </label>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
const padded = (n: number) => "#" + String(n).padStart(2, "0");
const formatPrice = (n: number) =>
  Number.isFinite(n) && n >= 0 ? n.toLocaleString("ko-KR") : "—";
