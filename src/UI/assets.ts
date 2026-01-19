// src/ui/assets.ts
// 既存の withBase を流用し、カード種別ごとに安全なパスを返す

// Vite の public 配下を前提に /cards/... を配置している想定
// 例: public/cards/infection/ECOLI.png など
export const MISSING_REL = "cards/_missing.png";
export const BACK_REL    = "cards/_back.png";

// 例: withBase("cards/infection/ECOLI.png") → 正しい BASE_URL 付きに変換
export function withBase(rel: string) {
  const base = import.meta.env.BASE_URL || "/";
  return (base.endsWith("/") ? base : base + "/") + rel.replace(/^\/+/, "");
}

// カード画像の相対パスを返す（存在しない場合は MISSING）
export function cardImagePathByType(card: any): string {
  if (!card) return MISSING_REL;
  const id = String(card.id ?? "").trim();
  const type = String(card.type ?? "").trim();

  // type 優先でディレクトリを振り分け
  if (type === "infection")   return `cards/infection/${id}.png`;
  if (type === "antibiotic")  return `cards/antibiotic/${id}.png`;
  if (type === "assist")      return `cards/assist/${id}.png`;
  if (type === "state") {
    // 重症化/耐性/アレルギーを同じフォルダにまとめる
    const sub = String((card as any).subtype ?? "");
    if (sub === "allergy") return `cards/state/${id}.png`;
    return `cards/state/${id}.png`;
  }
  return MISSING_REL;
}
