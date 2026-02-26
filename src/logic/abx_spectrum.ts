// src/logic/abx_spectrum.ts
import antibioticCards from "../data/antibiotic_cards.json";
import infectionCards from "../data/infection_cards.json";

// ABX（抗菌薬）側のスペクトラムを id -> spectrum に引き直す
const ABX_MAP = new Map<string, any>();
for (const abx of antibioticCards as any[]) {
  if (abx && abx.id && abx.spectrum) ABX_MAP.set(abx.id, abx.spectrum);
}

// 感染（病原体）カードを id -> カード本体 に引き直す
const INF_MAP = new Map<string, any>();
for (const inf of infectionCards as any[]) {
  if (inf && inf.id) INF_MAP.set(inf.id, inf);
}

/**
 * unless 条件文字列 -> state id 対応表（ここを“同梱”）
 * 例：unless: { "SAUR": ["MRSA"] } なら、SEV_MRSA が場にあれば無効化
 */
const UNLESS_TO_STATE: Record<string, string> = {
  MRSA: "SEV_MRSA",
  "MR-CNS": "SEV_MR_CNS",          // ※ MR-CNSシステム自体を消すなら、states側も作らない/使わない
  ESBL: "SEV_ESBL",
  CRE: "SEV_CARBAPENEMASE",        // あなたの既存IDに合わせる（CRE=カルバペネマーゼ扱い）
  CARB_RESIST: "SEV_CARBAPENEMASE",
  VRE: "SEV_VRE",
  E_faecium: "SEV_E_FAECIUM",
  CNS_INFECTION: "STATE_CNS_INFECTION", // これは感染臓器で判定してるなら使わない想定
  STACK_GE_2: "STACK_GE_2",             // stackはここでは見ない（App側で処理）
  TYPHOID: "STATE_TYPHOID"
};

// ✅ ESBL耐性を「上書きで貫通」できるABX
//   - あなたのゲーム仕様で「ESBLでも効く」扱いにしたいものをここへ
const ESBL_BYPASS_ABX = new Set<string>([
  "CMZ",
  "MEPM",
]);

// ★ SPN（肺炎球菌）の「中枢神経」感染時だけ有効にしたいABX
//   ※ CNS_ALLOWED_ABX には含まれている前提（AMP/CTRX/VCM/MEPM はOK）
const SPN_CNS_EFFECTIVE_ABX = new Set<string>([
  "AMP",
  "SBT_ABPC",
  "CTRX",
  "VCM",
  "MEPM",
]);

// ===============================
// STACK 条件（STACK_GE_2 等）を stackCount で評価
// ===============================
function satisfiesStackCond(condRaw: string, stackCount: number): boolean {
  const cond = String(condRaw ?? "");
  const m = cond.match(/^STACK_(GE|GT|LE|LT|EQ|NE)_(\d+)$/);
  if (!m) return false;

  const op = m[1];
  const n = Number(m[2]);

  switch (op) {
    case "GE": return stackCount >= n;
    case "GT": return stackCount >  n;
    case "LE": return stackCount <= n;
    case "LT": return stackCount <  n;
    case "EQ": return stackCount === n;
    case "NE": return stackCount !== n;
    default: return false;
  }
}

function normalizeTagTokens(rawTags: any[] = []): string[] {
  const out: string[] = [];

  for (const t of rawTags) {
    const s = String(t ?? "");
    if (!s) continue;

    out.push(s);

    const colon = s.indexOf(":");
    if (colon >= 0 && colon < s.length - 1) {
      const lhs = s.slice(0, colon);       // 例: "subtype"
      let rhs = s.slice(colon + 1);        // 例: "TYPHOID"

      // "(+2)" 等を落とす
      rhs = rhs.replace(/\(.+\)$/, "");

      // ✅ subtype / travel / stack_* は「右辺を trait 扱いしない」
      // （stack_2:MRSA は “将来MRSA化しうる” だけで、今MRSAではない）
      if (lhs === "subtype" || lhs === "travel" || lhs.startsWith("stack_")) {
     continue;
     }

      // それ以外は従来通り右辺もトークン化
      out.push(rhs);
    }
  }

  return Array.from(new Set(out));
}

function hasAnyTraitOrState(
  extraStateIds: string[],
  normalizedTags: string[],
  cond: string
): boolean {
  // state で持っている
  const mapped = UNLESS_TO_STATE[String(cond)];
  if (mapped && extraStateIds.includes(mapped)) return true;

  // tag/trait で持っている（TYPHOID など）
  return normalizedTags.includes(String(cond));
}

function hasAnyState(extraStateIds: string[], stateId: string): boolean {
  return extraStateIds.includes(stateId);
}

/**
 * ★ トラップ用：感受性判定（true=効く / false=効かない）
 *   - allow に病原体IDがあれば基本「効く」
 *   - allow に "*" があれば「全てに効く」
 *   - unless の条件は「state id」で判定（UNLESS_TO_STATE 経由）
 */
export function isAbxEffectiveAgainstTrap(
  abxId: string,
  infId: string,
  extraStateIds: string[] = []
): boolean {
  const spec = ABX_MAP.get(abxId);
  const inf = INF_MAP.get(infId);

  if (!spec) return false;
  if (!inf) return false; // 擬似株は廃止

  const allow: string[] = spec.allow ?? [];
  const unless: Record<string, string[] | any> = spec.unless ?? {};
  const require: Record<string, string[] | any> = spec.require ?? {};

  const hasWildcard = allow.includes("*");
  if (!hasWildcard && !allow.includes(infId)) return false;

  const tags = normalizeTagTokens(inf?.tags ?? []);

// require: 条件を満たさないなら false
const reqForThis = require[infId] as string[] | undefined;
if (Array.isArray(reqForThis)) {
  for (const cond of reqForThis) {
    // STACK_* はここでは扱わない（App側で扱う方針ならスキップ）
    if (typeof cond === "string" && cond.startsWith("STACK_")) continue;

    // cond を満たしていないなら無効
    if (!hasAnyTraitOrState(extraStateIds, tags, String(cond))) return false;
  }
}

    const unlessForThis = unless[infId] as string[] | undefined;
  if (Array.isArray(unlessForThis)) {
    for (const cond of unlessForThis) {
      // STACK_* は App.tsx 側で処理（ここでは無視）
      const condStr = String(cond);
      if (condStr.startsWith("STACK_")) {
        // 何もしない（この条件はここでは見ない）
      } else {
        const mapped = UNLESS_TO_STATE[condStr];

        // ✅ ESBLだけは「貫通ABX」なら無効化しない
        const shouldBlockByState =
          !!mapped &&
          hasAnyState(extraStateIds, mapped) &&
          !(mapped === "SEV_ESBL" && ESBL_BYPASS_ABX.has(abxId));

        if (shouldBlockByState) return false;

        // 互換：state運用が無い場合のtag落とし（ESBLだけは同様に貫通）
        const shouldBlockByTag =
          tags.includes(condStr) &&
          !(condStr === "ESBL" && ESBL_BYPASS_ABX.has(abxId));

        if (shouldBlockByTag) return false;
      }
    }
  }
  return true;
}

/**
 * ★ メイン用：通常の感染カードに対する感受性判定
 *   - organ を受け取り、「中枢神経」スロットのホワイトリストを適用
 *   - unless は state 判定（UNLESS_TO_STATE）
 */
export function isAbxEffectiveAgainstInfection(
  abxId: string,
  infId: string,
  organ: string,
  extraStateIds: string[] = [],
  stackCount: number = 1
): boolean {
  const spec = ABX_MAP.get(abxId);
  const inf = INF_MAP.get(infId);
  if (!spec || !inf) return false;

  // =========================
  // ★ SPN（肺炎球菌）× 中枢神経：感受性をここで“確定”させる
  //   - 有効：AMP / CTRX / VCM / MEPM
  //   - それ以外：無効
  //   ※ ここで return するので allow/unless/require は見ない
  // =========================
  if (organ === "中枢神経" && infId === "SPN") {
    return SPN_CNS_EFFECTIVE_ABX.has(abxId);
  }

  // =========================
// Ctrl+F: CNS_HINF_BLOCK_SBT
// HINF（インフルエンザ菌）は中枢神経では SBT/ABPC を効かせない（ゲーム仕様）
// =========================
if (organ === "中枢神経" && infId === "HINF" && abxId === "SBT_ABPC") {
  return false;
}

  // ★★ 中枢神経スロット専用ホワイトリスト（これは残す） ★★
  if (organ === "中枢神経") {
    const CNS_ALLOWED_ABX = [
      "AMP", "SBT_ABPC","CTRX", "CAZ", "CFPM", "MEPM",
      "VCM", "ANTI_TB", "AMPHB", "ST", "MNZ", "FLCZ",
    ];
    if (!CNS_ALLOWED_ABX.includes(abxId)) return false;
  }

  const allow: string[] = spec.allow ?? [];
  const unless: Record<string, string[] | any> = spec.unless ?? {};
  const require: Record<string, string[] | any> = spec.require ?? {};

  const hasWildcard = allow.includes("*");
  if (!hasWildcard && !allow.includes(infId)) return false;

  const tags = normalizeTagTokens(inf?.tags ?? []);

    // require: 条件を満たさないなら false
  const reqForThis = require[infId] as string[] | undefined;
  if (Array.isArray(reqForThis)) {
    for (const cond of reqForThis) {
      const condStr = String(cond ?? "");

      // ✅ STACK_* は stackCount で判定（ここで無視しない）
      if (condStr.startsWith("STACK_")) {
        if (!satisfiesStackCond(condStr, stackCount)) return false;
        continue;
      }

      // それ以外は従来通り（state/tag/trait）
      if (!hasAnyTraitOrState(extraStateIds, tags, condStr)) return false;
    }
  }

    const unlessForThis = unless[infId] as string[] | undefined;
  if (Array.isArray(unlessForThis)) {
    for (const cond of unlessForThis) {
      const condStr = String(cond);
      if (condStr.startsWith("STACK_")) {
        // 何もしない
      } else {
        const mapped = UNLESS_TO_STATE[condStr];

        // ✅ ESBLだけは「貫通ABX」なら無効化しない
        const shouldBlockByState =
          !!mapped &&
          hasAnyState(extraStateIds, mapped) &&
          !(mapped === "SEV_ESBL" && ESBL_BYPASS_ABX.has(abxId));

        if (shouldBlockByState) return false;

        // 互換：tag落とし（ESBLだけは貫通）
        const shouldBlockByTag =
          tags.includes(condStr) &&
          !(condStr === "ESBL" && ESBL_BYPASS_ABX.has(abxId));

        if (shouldBlockByTag) return false;
      }
    }
  }
  return true;
}
