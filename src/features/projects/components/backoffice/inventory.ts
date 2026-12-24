export const colors = [
  { ko: "코발트", en: "Cobalt", hex: "#2644e9" },
  { ko: "살구", en: "Apricot", hex: "#ff9169" },
  { ko: "민트", en: "Mint", hex: "#68bfaa" },
  { ko: "라일락", en: "Lilac", hex: "#ad96ec" },
  { ko: "레몬", en: "Lemon", hex: "#f7ca4e" },
  { ko: "차콜", en: "Charcoal", hex: "#394152" },
];
const titles = [
  ["데일리 노트", "Daily notebook"],
  ["포켓 플래너", "Pocket planner"],
  ["그리드 노트", "Grid notebook"],
  ["위클리 플래너", "Weekly planner"],
  ["드로잉 북", "Drawing book"],
  ["독서 노트", "Reading journal"],
  ["스터디 플래너", "Study planner"],
  ["트래블 노트", "Travel journal"],
  ["미니 스케치북", "Mini sketchbook"],
  ["무지 노트", "Blank notebook"],
  ["먼슬리 플래너", "Monthly planner"],
  ["레시피 노트", "Recipe journal"],
];
const originals = titles.map(([ko, en], i) => ({
  ko,
  en,
  kind: [
    "note",
    "planner",
    "note",
    "planner",
    "drawing",
    "note",
    "planner",
    "note",
    "drawing",
    "note",
    "planner",
    "note",
  ][i],
  sku: "NB-" + (1001 + i),
  color: i % colors.length,
  price: [
    8900, 12000, 7400, 16000, 13500, 9500, 8000, 14500, 5400, 6200, 11500,
    10500,
  ][i],
  stock: [24, 0, 7, 16, 0, 31, 0, 18, 6, 0, 0, 13][i],
}));
const editions = [
  { ko: "", en: "", brand: "Leaf Studio" },
  { ko: "소프트", en: "Soft", brand: "Paper Noon" },
  { ko: "클래식", en: "Classic", brand: "Grid Atelier" },
];
export type Variant = {
  values: string[];
  stock: number;
  extra: number;
  shown: boolean;
  selling: boolean;
  tracked: boolean;
};
export const itemLimit = 100;
export const makeVariant = (values: string[], stock = 0): Variant => ({
  values,
  stock,
  extra: 0,
  shown: true,
  selling: true,
  tracked: true,
});
export const totalStock = (rows: Variant[]) =>
  rows.reduce((n, v) => n + (v.tracked ? v.stock : 0), 0);
export const canSell = (p: Product) =>
  p.variants.length
    ? p.variants.some((v) => v.selling && (!v.tracked || v.stock > 0))
    : p.stock > 0;

export const brands = editions.map((e) => e.brand);
export const initial = editions.flatMap((edition, series) =>
  originals.map((p, index) => {
    const id = index + series * originals.length;
    return {
      ...p,
      ko: [edition.ko, p.ko].filter(Boolean).join(" "),
      en: [edition.en, p.en].filter(Boolean).join(" "),
      sku: "NB-" + (1001 + id),
      brand: edition.brand,
      optionNames: [] as string[],
      variants: [] as Variant[],
      discount: 0,
      limit: 0,
      displayed: id % 7 !== 4,
      color: (p.color + series * 2) % colors.length,
      price: p.price + series * 1500,
      stock: series ? (id % 4 === 0 ? 0 : (id * 13) % 53) : p.stock,
    };
  })
);
export type Product = (typeof initial)[number];
export const valid = (n: number, max: number) =>
  Number.isInteger(n) && n >= 0 && n <= max;
export const maxPrice = 99999999;
export const maxStock = 99999;
const key = "zziny:stationery:v1";
export function restore() {
  try {
    const data = JSON.parse(sessionStorage.getItem(key) ?? "null");
    if (!Array.isArray(data)) return initial;
    return initial.map((p, i) => {
      const row = data[i];
      if (
        !row ||
        !valid(row.color, colors.length - 1) ||
        !valid(row.stock, maxStock * itemLimit) ||
        !valid(row.price, maxPrice)
      )
        return p;
      const text = (v: unknown) =>
        typeof v === "string" && v.trim() && v.length <= 30;
      let optionNames: string[] = [];
      let variants: Variant[] = [];
      if (Array.isArray(row.optionNames)) {
        if (
          row.optionNames.length > 5 ||
          !row.optionNames.every(text) ||
          !Array.isArray(row.variants) ||
          row.variants.length > itemLimit
        )
          return p;
        optionNames = row.optionNames;
        variants = row.variants;
        if (Boolean(optionNames.length) !== Boolean(variants.length)) return p;
        if (
          variants.some(
            (v) =>
              !v ||
              !Array.isArray(v.values) ||
              v.values.length !== optionNames.length ||
              !v.values.every(text) ||
              !valid(v.stock, maxStock) ||
              !valid(v.extra, maxPrice) ||
              [v.shown, v.selling, v.tracked].some(
                (flag) => typeof flag !== "boolean"
              )
          )
        )
          return p;
        if (variants.length && totalStock(variants) !== row.stock) return p;
      } else if (Array.isArray(row.variants) && row.variants.length) {
        // Upgrade saved color-only drafts without changing the total stock.
        optionNames = ["색상"];
        let left = row.stock;
        for (const old of row.variants) {
          if (
            !old ||
            !valid(old.color, colors.length - 1) ||
            !valid(old.stock, maxStock) ||
            !valid(old.extra, maxPrice)
          )
            return p;
          variants.push({
            ...makeVariant([colors[old.color].ko], old.stock),
            extra: old.extra,
          });
          left -= old.stock;
        }
        if (!valid(left, maxStock)) return p;
        variants.unshift(makeVariant([colors[row.color].ko], left));
      }
      if (!variants.length && !valid(row.stock, maxStock)) return p;
      const title = (v: unknown, fallback: string) =>
        typeof v === "string" && v.trim() && v.length <= 60
          ? v.trim()
          : fallback;
      return {
        ...p,
        ko: title(row.ko, p.ko),
        en: title(row.en, p.en),
        kind: initial.some((item) => item.kind === row.kind)
          ? row.kind
          : p.kind,
        brand: brands.includes(row.brand) ? row.brand : p.brand,
        displayed:
          typeof row.displayed === "boolean" ? row.displayed : p.displayed,
        color: row.color,
        stock: row.stock,
        price: row.price,
        optionNames,
        variants,
        discount: valid(row.discount, maxPrice - row.price) ? row.discount : 0,
        limit: valid(row.limit, 999) ? row.limit : 0,
      };
    });
  } catch {
    return initial;
  }
}
export function persist(list: Product[]) {
  try {
    if (list === initial) sessionStorage.removeItem(key);
    else sessionStorage.setItem(key, JSON.stringify(list));
    return true;
  } catch {
    return false;
  }
}
