// src/components/assets.ts

// 画像が無いときの代替（相対パス）
export const MISSING_REL = "cards/_missing.png";
// 裏面画像（相対パス）
export const BACK_REL = "cards/_back.webp";

// 種類 → サブフォルダ
function folderByType(t: string): string {
  switch (t) {
    case "infection":   return "infection";
    case "antibiotic":  return "antibiotic";
    case "state":       return "state";
    case "assist":      return "assist";
    default:            return "misc";
  }
}

/** カード → 相対パス "cards/<folder>/<id or safeName>.webp" を返す */
export function cardImagePathByType(card: any): string {
  if (!card) return MISSING_REL;
  const folder = folderByType(card.type);
  const baseName =
    (card.id ? String(card.id) : String(card.name || "unknown"))
      .replace(/[^\w\-\u3040-\u30FF\u4E00-\u9FFF]+/g, "_"); // 日本語名も許可
  return `cards/${folder}/${baseName}.webp`;
}
