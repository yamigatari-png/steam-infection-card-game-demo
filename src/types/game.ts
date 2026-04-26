// src/types/game.ts

/** ───────────────
 *  基本の列挙
 *  ─────────────── */
export type Organ =
  | "肺・気管支" | "耳・鼻" | "咽頭・頸部" | "中枢神経" | "心臓" | "血液"
  | "骨/関節/筋肉" | "皮膚" | "眼" | "腸管" | "肝胆道" | "尿路" | "生殖器";

/** UI/ロジック両方で使う臓器配列（必要なら App 側で使ってOK） */
export const ORGANS: Organ[] = [
  "中枢神経","肺・気管支","尿路","血液","心臓","腸管",
  "肝胆道","骨/関節/筋肉","眼","耳・鼻","咽頭・頸部","生殖器","皮膚"
];

/** 英語コード <-> 日本語 の対応（App 側の整合に合わせる） */
export const ORG_CODE_TO_JP = {
  CNS: "中枢神経",
  Lung: "肺・気管支",
  Urine: "尿路",
  Blood: "血液",
  Heart: "心臓",
  Abdomen: "腸管",
  BileDuct: "肝胆道",
  Skin: "皮膚",
  BoneJointMuscle: "骨/関節/筋肉",
  Eye: "眼",
  Nose: "耳・鼻",
  PharynxNeck: "咽頭・頸部",
  UterineAdnexa: "生殖器",
} as const;
export type OrgCode = keyof typeof ORG_CODE_TO_JP;
export const ORG_JP_TO_CODE: Record<Organ, OrgCode> =
  Object.fromEntries(Object.entries(ORG_CODE_TO_JP).map(([code, jp]) => [jp, code])) as any;

export type Lang = "ja" | "en";

export function getOrganLabel(org: Organ, lang: Lang): string {
  if (lang === "ja") return org;

  const map: Record<Organ, string> = {
    "肺・気管支": "Lung / Bronchus",
    "耳・鼻": "Ear / Nose",
    "咽頭・頸部": "Pharynx / Neck",
    "中枢神経": "CNS",
    "心臓": "Heart",
    "血液": "Blood",
    "骨/関節/筋肉": "Bone / Joint / Muscle",
    "皮膚": "Skin",
    "眼": "Eye",
    "腸管": "Intestine",
    "肝胆道": "Hepatobiliary",
    "尿路": "Urinary Tract",
    "生殖器": "Genital Organs",
  };

  return map[org] ?? org;
}

/** ───────────────
 *  カード
 *  ─────────────── */
export type CardType = "infection" | "antibiotic" | "state" | "allergy" | "assist" | "other";

/** JSON 由来のカードを吸収できるよう、緩めにしている */
export type Card = {
  id: string;
  name: string;
  name_en?: string;
  type: CardType;
  cost?: number;
  is?: number;                 // 重症化のスコア等
  organs?: (Organ | string)[]; // 旧データの英語コード混在に対応
  face_down?: boolean;
  tags?: string[];             // 多数の *_allows_* / stack_* など
  subtype?: string;            // "severity" | "resistance" など（JSONによる）
  _enteredHandTurn?: number;
};

/** 臓器スロット：感染群と state 群（重症化/耐性/MIXなど） */
export type Slot = { infections: Card[]; states: Card[] };

/** ───────────────
 *  プレイヤー周辺
 *  ─────────────── */
export type PlayerFlags = {
  // 既存・ゲーム内で参照されているフラグ群（optional）
  hasHeartDisease?: boolean;
  hasCVC?: boolean;
  postSurgery?: boolean;
  ateRawFood?: boolean;
  animalBite?: boolean;
  viralRecent?: boolean;
  dentalHistory?: boolean;
  bacteremiaActive?: boolean;
  forbidInfectionThisTurn?: boolean;
  healthcareCollapseStacks?: number;
  steroidPulseActive?: boolean;
  hasOverseasTravel?: boolean;
  immunodeficiency?: boolean;
  HIV?: boolean;
  tbMiliaryUnlocked?: boolean;
  hasSTD?: boolean;
  animalContact?: boolean;
  chlamAnimalLungBonusUsed?: boolean;
  chlamAnimalLungBonus?: number;
  reptileContact?: boolean;
  trauma?: boolean;
  usedHealthcareCollapse?: boolean;
  healthcareCollapseGlobal?: boolean;
  icuTarget?: Organ;
  turnUsedBetaLactam?: boolean;
  everEffectiveAbxFromOpponent: boolean;
  everAbxFromOpponent: boolean;
  initPlaced?: boolean;
  hasAsplenia?: boolean;
  steroidISOffset?: number;
  hcap: boolean;
  lungComboNextTargets?: string[];
  tbMiliaryBonusApplied?: boolean;
  salmTravelBonusApplied: boolean;
  immuneDeficit: boolean,
  comboNextTargets?: string[];
  stringTestKlebBonus?: number;
  everAbxResolvedFromOpponent:boolean;
  fx?: FX;
  drainageISOffset?: number;
  turnNo?: number;
  forbidInfectionUntilTurn?: number;
  aiAbxFailedThisTurn?: boolean;
};

export type Player = {
  name: string;
  IS: number;
  cost: number;
  hand: Card[];
  deck: Card[];
  discard: Card[];
  field: Record<Organ, Slot>;
  facedown: Card[];
  pendingABX: Card[];
  severityZone: Card[];
  rngSeed?: number;
  flags: PlayerFlags;
  isAI?: boolean;
  pendingEffects?: any[];
};

/** 勝敗の形（App 側の実装と一致） */
export type Winner =
  | { type: "IS15"; by: 0 | 1 }
  | { type: "CURE"; by: 0 | 1 }
  | { type: "DECKOUT_WIN"; by: 0 | 1 }
  | { type: "DECKOUT_DRAW" }
  | { type: "HC_DRAW" }  
  | { type: "ASSIST_DR"; by: 0 | 1 }
  | { type: "RETIRE"; by: 1 };

/** 初期感染フェーズの段階 */
export type InitStep = "p0" | "p1" | "done";

/** 遅延トラップ（例：PAE/CDI の臓器選択待ち） */
export type PendingTrap = {
  owner: 0 | 1;       // どちらのプレイヤーのトラップか
  card: Card;         // 伏せられていた感染カード
  options: Organ[];   // 配置可能な候補（空なら不発）
};

export type FX = {
  cleared?: { owner: 0 | 1; organ?: Organ; card?: any | null; ts: number };
  flashCard?: { card?: any; faceDown?: boolean; by?: number; ts: number };
  hitSide?: number;
  abx?: { name: string; ts: number };
  discard?: { text: string; ts: number };
};

/** ───────────────
 *  ゲーム本体
 *  ─────────────── */
export type Game = {
  players: [Player, Player];
  current: 0 | 1;
  phase: "init" | "start" | "main";
  log: string[];
  winner: Winner | null;
  roundDeckout: boolean;

  // 初期感染 UI/ロジック
  didInitPreview?: boolean;
  initStep: InitStep | null;
  initRevealed?: Card[];
  initHit?: Card | null;
  initHitIndex?: number | null;
  initOrgOptions?: Organ[] | null;

  // 遅延解決
  trapQueue: PendingTrap[];

  // 乱数（決定論を維持するために関数型で保持）
  rand: () => number;

  collapseUsed?: boolean;

  // ✅ once_per_game_global の使用済み管理（両プレイヤー共通）
  usedOncePerGameGlobal?: Record<string, boolean>;

  // ✅ 永続グローバル効果
  globalEffects?: {
    healthcareCollapse?: boolean; // 医療崩壊：重症化カードごとに+1
  };

  /** ✅ AI 難易度（1–10, 99=最強など）。未指定時は 5 を既定で使う想定 */
  aiLevel?: number;

    /** ✅ ターン番号（「手札に入ったターンは使えない」等の判定用） */
  turnCounter?: number;
};
