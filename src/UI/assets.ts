// src/ui/assets.ts

export const MISSING_REL = "cards/_missing.webp";
export const BACK_REL    = "cards/_back.webp";

// ✅ DEVでは毎回URLを変えて「404/古い画像キャッシュ」を踏まない
const ASSET_VER =
  import.meta.env.DEV
    ? String(Date.now())
    : ((import.meta as any).env?.VITE_ASSET_VER ?? "2026-02-01");

// 例: withBase("cards/infection/ECOLI.webp") → BASE_URL付きURLへ
export function withBase(rel: string) {
  const base = import.meta.env.BASE_URL || "/";
  return (base.endsWith("/") ? base : base + "/") + rel.replace(/^\/+/, "");
}

function withVer(url: string) {
  if (!url) return url;
  const sep = url.includes("?") ? "&" : "?";
  return `${url}${sep}v=${encodeURIComponent(String(ASSET_VER))}`;
}

// ✅ 他関数からも使うので「export」しておく（←ここが事故りやすい）
export function toUrl(rel: string) {
  // ✅ rel → BASE_URL付き → ver付与（完成URL）
  return withVer(withBase(rel));
}

function swapExt(path: string, ext: "webp" | "png") {
  return path.replace(/\.(webp|png)$/i, `.${ext}`);
}

function uniq(arr: string[]) {
  return Array.from(new Set(arr.filter(Boolean)));
}

function baseRelByType(card: any): string {
  if (!card) return MISSING_REL;

  const id = String(card.id ?? "").trim();
  const type = String(card.type ?? "").trim();

  if (!id || !type) return MISSING_REL;

  if (type === "infection")   return `cards/infection/${id}.webp`;
  if (type === "antibiotic")  return `cards/antibiotic/${id}.webp`;
  if (type === "assist")      return `cards/assist/${id}.webp`;
  if (type === "state")       return `cards/state/${id}.webp`;

  return MISSING_REL;
}

// ✅ 従来互換：1本だけ返す（完成URLを返す）
export function cardImagePathByType(card: any, lang: "ja" | "en"): string {
  const baseRel = baseRelByType(card);

  if (lang === "en") {
    const rel = baseRel.replace(/^cards\//, "cards/en/");
    return toUrl(rel);
  }

  return toUrl(baseRel);
}

/**
 * ✅ 候補を順番に返す（完成URLを返す）
 * - 大小文字違い（ECOLI / ecoli / ECOLI）救済
 * - webpがないならpngも試す
 */
export function cardImageCandidatesByType(card: any, lang: "ja" | "en"): string[] {
  if (!card) return [toUrl(MISSING_REL)];

  const id = String(card.id ?? "").trim();
  const type = String(card.type ?? "").trim();

  const dir =
    type === "infection" ? "cards/infection" :
    type === "antibiotic" ? "cards/antibiotic" :
    type === "assist" ? "cards/assist" :
    type === "state" ? "cards/state" :
    "";

  if (!dir || !id) return [toUrl(MISSING_REL)];

  const ids = uniq([id, id.toLowerCase(), id.toUpperCase()]);

  const relsWebp = ids.map(x => `${dir}/${x}.webp`);
  const relsPng  = relsWebp.map(p => swapExt(p, "png"));

  const rels = uniq([
  ...relsWebp,
  ...relsPng,
  MISSING_REL,
]).map(rel => {
  if (lang === "en") {
    return rel.replace(/^cards\//, "cards/en/");
  }
  return rel;
});

return rels.map(toUrl);
}

/**
 * ✅ 任意アセット（カード以外）も webp→png→missing で救済する
 * 使い方：
 *   assetCandidates("assets/storyavatars/BRIDGE_MONSTER")
 *   assetCandidates("/assets/storyavatars/BRIDGE_MONSTER.webp")
 */
export function assetCandidates(relNoExtOrRel: string): string[] {
  const raw = String(relNoExtOrRel ?? "").trim();
  if (!raw) return [toUrl(MISSING_REL)];

  // 先頭の / は落として rel 扱いに統一
  const rel = raw.replace(/^\/+/, "");

  // 拡張子が付いてても外してベース化
  const base = rel.replace(/\.(webp|png)$/i, "");
  if (!base) return [toUrl(MISSING_REL)];

  // 大文字小文字違い救済（配信がLinuxだと死ぬのを軽減）
  const vars = uniq([base, base.toLowerCase(), base.toUpperCase()]);

  const rels = uniq([
    ...vars.map(x => `${x}.webp`),
    ...vars.map(x => `${x}.png`),
    MISSING_REL,
  ]);

  return rels.map(toUrl);
}
