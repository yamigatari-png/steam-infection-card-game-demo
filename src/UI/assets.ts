// src/ui/assets.ts

export const MISSING_REL = "cards/_missing.webp";
export const BACK_REL    = "cards/_back.webp";

const ASSET_VER =
  (import.meta as any).env?.VITE_ASSET_VER ??
  "2026-02-01";

export function withBase(rel: string) {
  const base = import.meta.env.BASE_URL || "/";
  return (base.endsWith("/") ? base : base + "/") + rel.replace(/^\/+/, "");
}

function withVer(relOrUrl: string) {
  if (!relOrUrl) return relOrUrl;
  const sep = relOrUrl.includes("?") ? "&" : "?";
  return `${relOrUrl}${sep}v=${encodeURIComponent(String(ASSET_VER))}`;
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

  if (type === "infection")   return `cards/infection/${id}.webp`;
  if (type === "antibiotic")  return `cards/antibiotic/${id}.webp`;
  if (type === "assist")      return `cards/assist/${id}.webp`;
  if (type === "state")       return `cards/state/${id}.webp`;
  return MISSING_REL;
}

// ✅ 従来互換：1本だけ返す（今まで通り使える）
export function cardImagePathByType(card: any): string {
  return withVer(baseRelByType(card));
}

/**
 * ✅ 追加：候補（大小文字・拡張子）を順番に返す
 * これで「ECOLI.webp を探してるけど実体は ecoli.webp」みたいなのを救える
 */
export function cardImageCandidatesByType(card: any): string[] {
  if (!card) return [withVer(MISSING_REL)];

  const id = String(card.id ?? "").trim();
  const type = String(card.type ?? "").trim();

  const dir =
    type === "infection" ? "cards/infection" :
    type === "antibiotic" ? "cards/antibiotic" :
    type === "assist" ? "cards/assist" :
    type === "state" ? "cards/state" :
    "";

  if (!dir) return [withVer(MISSING_REL)];

  const ids = uniq([
    id,
    id.toLowerCase(),
    id.toUpperCase(),
  ]);

  const relsWebp = ids.map(x => `${dir}/${x}.webp`);
  const relsPng  = relsWebp.map(p => swapExt(p, "png"));

  // 優先順：webp(元) → webp(lower) → webp(upper) → png系 → missing
  const rels = uniq([
    ...relsWebp,
    ...relsPng,
    MISSING_REL,
  ]);

  return rels.map(withVer);
}
