import React, { useMemo, useState, useEffect, useLayoutEffect, useRef } from "react";
import infectionCards from "./data/infection_cards.json";
import severityCards from "./data/severity_cards.json";
import allergyCards from "./data/allergy_cards.json";
import antibioticCards from "./data/antibiotic_cards.json";
import assistCards from "./data/assist_cards.json";
import {
  isAbxEffectiveAgainstTrap,
  isAbxEffectiveAgainstInfection,
} from "./logic/abx_spectrum";
import type { AssistId, AssistTargetKind, PendingAssist } from "./types/assist.ts";

// 🔹 型だけを import（こちらは type 専用）
import type {
  Organ,Card,CardType,Slot,PlayerFlags,Player,Winner,InitStep,PendingTrap, Game,
} from "./types/game";

import {
  ORGANS,
  ORG_CODE_TO_JP,
  ORG_JP_TO_CODE,
} from "./types/game";

// ✅ UI
import GameBoardWithModals from "./UI/GameBoardWithModals";

import { StoryTestScreen } from "./UI/story/StoryTestScreen";
import { StoryPlayer } from "./UI/story/StoryPlayer";
import type { BattleRequest } from "./logic/story/storyTypes";
import { cardImagePathByType, withBase } from "./UI/assets";
import { getStage } from "./config/stages";
import { getEnemyDeck } from "./config/enemyDecks";
import { DeckBuildScreen } from "./UI/DeckBuildScreen";
import { KartekoScreen } from "./UI/KartekoScreen";
import { loadStoryState, clearStoryState } from "./logic/story/storyStorage";
import type { StoryJumpOptions } from "./logic/story/storyTypes";
import { BGM_MAP } from "./UI/story/soundMap";

const asset = (p: string) => import.meta.env.BASE_URL + p.replace(/^\//, "");

const IMG_BOOT_LOGO  = asset("assets/ui/boot_logo.webp");
const IMG_TITLE_BG   = asset("assets/ui/title_bg.webp");
const IMG_TITLE_LOGO = asset("assets/ui/title_logo.webp");
const BGM_OPENING = asset("assets/bgm/オープニング.mp3");
const SE_UI_TAP   = asset("assets/se/UI_TAP.mp3");
const LS_AUDIO_UNLOCKED = "regulea_audio_unlocked_v1";
const LS_ACTIVE_DECK_INDEX = "icg_active_deck_index_v1";
const IMG_BABEL_BG = asset("assets/ui/babel_bg.webp");
const BABEL_SPECIAL_30 = "ASSIST_MASTER_CORE"; 
const BABEL_SPECIAL_31 = "ASSIST_DR"; 
// 例：import/定数（あなたの実ファイル名に合わせて）
const IMG_BABEL_BG_ENTER = withBase("assets/ui/babel_enter.webp");
const IMG_BABEL_BG_30    = withBase("assets/ui/stage-B2.webp");
const IMG_BABEL_BG_31    = withBase("assets/ui/stage-B3.webp");
const IMG_BABEL_BG_30_back = withBase("assets/ui/stage-B2a.webp");
const IMG_BABEL_BG_31_back = withBase("assets/ui/stage-B3a.webp");
const IMG_BABEL_BG_LIST  = IMG_BABEL_BG_ENTER;

// ===== Babel progress (end content) =====
const LS_BABEL_PROGRESS = "icg_babel_progress_v1";
const MAX_BABEL_FLOORS = 31;

type BabelProgress = {
  maxCleared: number;
  seenIntro: boolean;
  seenOutro: boolean;
  gotSpecial30?: boolean;
  gotSpecial31?: boolean;
};

type AppMode =
  | "BOOT"
  | "TITLE"
  | "NAME"
  | "EASY_PROMPT"
  | "STORY"
  | "TUTORIAL"
  | "DECKBUILD"
  | "BATTLE"
  | "REWARD"
  | "BABEL"
  | "KARTEKO" 
  | "SETTINGS";

//デバック用
const AI_DISABLED = false;

// App.tsx（上の方）に追加
const ALL_CARDS_BY_ID: Record<string, any> = (() => {
  const lists: any[] = [];
  try { lists.push(...(infectionCards as any[])); } catch {}
  try { lists.push(...(severityCards as any[])); } catch {}
  try { lists.push(...(antibioticCards as any[])); } catch {}
  try { lists.push(...(assistCards as any[])); } catch {}
  try { lists.push(...(allergyCards as any[])); } catch {}

  const map: Record<string, any> = {};
  for (const c of lists) {
    const id = String(c?.id ?? "");
    if (!id) continue;
    map[id] = c;
  }
  return map;
})();

// ===== Title / Profile / Loop =====
const LS_PLAYER_NAME = "regulea_player_name_v1";     // string
const LS_EASY_MODE   = "regulea_easy_mode_v1";       // "1" | "0"
const LS_HAS_BOOTED  = "regulea_has_booted_v1";      // "1" = 2回目以降
const LS_LOOP_COUNT  = "regulea_loop_count_v1";      // number(string)

type DifficultyMode = "easy" | "normal" | "hard" | "story";

const LS_DIFFICULTY_MODE = "regulea_difficulty_mode_v1";

// ===== Story save =====
const LS_STORY_W1 = "regulea_story_state_w1_v1";
const LS_STORY_W2 = "regulea_story_state_w2_v1";

// === Collection / NEW persistence  ===
const LS_OWNED = "regulea_owned_v1";
const LS_NEW   = "regulea_new_v1";
const LS_DECKS = "regulea_decks_v1"; 

// ===== Karteko (re-battle unlocks) =====
const LS_KARTEKO_UNLOCKED = "regulea_karteko_unlocked_v1"; // number[]

const LS_LANG = "regulea_lang_v1";
type Lang = "ja" | "en";

function tr(lang: Lang, ja: string, en: string) {
  return lang === "en" ? en : ja;
}

const STARTER_IDS: string[] = [
  // ここに「最初に所持させたいカードID」
  "SPN","SPN","SPN", "HINF", "HINF","HINF","SAUR","SAUR","SAUR","STREP","STREP","STREP","ECOLI","ECOLI","ECOLI","CPERF","CPERF","CPERF","PAE","PAE","PAE","CAND","CAND","CAND",
  "AMP","CEZ","CTRX",
  "SEV_ABSCESS","SEV_ABSCESS","SEV_ABSCESS","SEV_BACTEREMIA_SIMPLE","STATE_MIX","STATE_MIX","immunodeficiency",
  "ASSIST_NEEDLE_STICK","ASSIST_NEEDLE_STICK","ASSIST_NEEDLE_STICK","ASSIST_HAND_WASHING","ASSIST_HAND_WASHING","ASSIST_HAND_WASHING",
];
const DEFAULT_DECK_NAME = "Starter Deck";

// Ctrl+F: STARTER_DECK / initialDeck / createInitialDeck あたりの近くに置く

const STARTER_DECK_COUNTS: Record<string, number> = {
  // === 3枚（重要10菌）===
  SPN: 3,
  SAUR: 3,
  ECOLI: 3,
  CPERF: 3,
  HINF: 3,
  STREP: 3,
  PAE: 3,
  CAND: 3,

  // === 1-2枚（あなたの指定）===
  AMP: 1,
  CEZ: 1,
  CTRX: 1,
  SEV_ABSCESS: 3,
  SEV_BACTEREMIA_SIMPLE: 1,
  STATE_MIX: 2,
  immunodeficiency: 1,

  // === assist ===
  ASSIST_NEEDLE_STICK: 3,
  ASSIST_HAND_WASHING: 3,
};

// 既存の「idからカード実体を作る関数」を使ってOK
// 例: makeCardById(id) / getCardById(id) / createCardFromId(id) 等
function buildStarterDeck(makeCardById: (id: string) => Card): Card[] {
  const deck: Card[] = [];

  for (const [id, n] of Object.entries(STARTER_DECK_COUNTS)) {
    for (let i = 0; i < n; i++) deck.push(makeCardById(id));
  }

  if (deck.length !== 40) {
    throw new Error(`Starter deck must be 40 cards, got ${deck.length}`);
  }

  return deck;
}

function buildStarterDeckSeeded(makeCardById: (id: string) => Card, seed: number): Card[] {
  const deck = buildStarterDeck(makeCardById);
  const rand = makeRand(seed);
  shuffleInPlace(deck, rand);
  return deck;
}

type OwnedMap = Record<string, number>;
type NewMap = Record<string, true>;
type DeckDef = { name: string; ids: string[] };

function safeJsonParse<T>(raw: string | null, fallback: T): T {
  try {
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function loadOwned(): OwnedMap {
  return safeJsonParse<OwnedMap>(localStorage.getItem(LS_OWNED), {});
}
function saveOwned(m: OwnedMap) {
  localStorage.setItem(LS_OWNED, JSON.stringify(m));
}

function loadNewMap(): NewMap {
  return safeJsonParse<NewMap>(localStorage.getItem(LS_NEW), {});
}
function saveNewMap(m: NewMap) {
  localStorage.setItem(LS_NEW, JSON.stringify(m));
}

function loadDecks(): DeckDef[] {
  return safeJsonParse<DeckDef[]>(localStorage.getItem(LS_DECKS), []);
}
function loadActiveDeckIndex(): number {
  const n = Number(localStorage.getItem(LS_ACTIVE_DECK_INDEX) ?? "0");
  return Number.isFinite(n) && n >= 0 ? Math.floor(n) : 0;
}
function saveDecks(list: DeckDef[]) {
  localStorage.setItem(LS_DECKS, JSON.stringify(list));
}

function loadKartekoUnlocked(): number[] {
  return safeJsonParse<number[]>(localStorage.getItem(LS_KARTEKO_UNLOCKED), []);
}
function saveKartekoUnlocked(list: number[]) {
  localStorage.setItem(LS_KARTEKO_UNLOCKED, JSON.stringify(list));
}
function markKartekoUnlocked(stageId: number) {
  const cur = loadKartekoUnlocked();
  if (cur.includes(stageId)) return;
  saveKartekoUnlocked([...cur, stageId]);
}

// Ctrl+F: ensureStarterInitialized
function ensureStarterInitialized() {
  // 1) Owned（所持枚数）
  const owned = (loadOwned() ?? {}) as OwnedMap;

  // ✅ 重要：Owned が空でなくても「スターター分が欠けてたら補完」する
  //    - 既存の獲得枚数は維持（上書きしない）
  //    - 欠けてるIDだけ追加
  let ownedChanged = false;
  for (const [id, n] of Object.entries(STARTER_DECK_COUNTS)) {
    const need = Math.max(0, Number(n) || 0);
    const cur = Math.max(0, Number((owned as any)[id]) || 0);
    if (cur < need) {
      (owned as any)[id] = need; // ★最低保証（スターターより少ない場合のみ底上げ）
      ownedChanged = true;
    }
  }
  if (ownedChanged) {
    saveOwned(owned);
  }

  // 2) NEW（初回だけスターターを new 扱いにしたいなら）
  //    ※「スターターが表示されない」原因が NEW フィルタの可能性もあるので、
  //      “NEWが空なら”だけ立てる（既存のNEWは壊さない）
  const newMap = (loadNewMap?.() ?? {}) as NewMap; // loadNewMap が無い場合はこの行を消してOK
  const newIsEmpty = !newMap || Object.keys(newMap).length === 0;

  if (newIsEmpty) {
    const initNew: NewMap = {};
    for (const id of Object.keys(STARTER_DECK_COUNTS)) {
      initNew[id] = true;
    }
    saveNewMap(initNew);
  }

  // 3) Decks（保存デッキ）も最低限保証する（壊れてたら修復）
  const decks = loadDecks();

  const makeStarterIds = (): string[] => {
    const ids: string[] = [];
    for (const [id, n] of Object.entries(STARTER_DECK_COUNTS)) {
      for (let i = 0; i < (Number(n) || 0); i++) ids.push(id);
    }
    // ★ 40枚固定の前提があるならここでチェック（違ったら STARTER_DECK_COUNTS が壊れてる）
    // if (ids.length !== 40) console.warn("[Starter] ids.length=", ids.length);
    return ids;
  };

  const starterIds = makeStarterIds();

  if (!decks || decks.length === 0) {
    saveDecks([{ name: DEFAULT_DECK_NAME, ids: starterIds }]);
    return;
  }

  const idx = decks.findIndex(d => d?.name === DEFAULT_DECK_NAME);
  if (idx >= 0) {
    const cur = decks[idx];
    const bad = !Array.isArray(cur?.ids) || cur.ids.length === 0;
    if (bad) {
      const next = [...decks];
      next[idx] = { ...cur, name: DEFAULT_DECK_NAME, ids: starterIds };
      saveDecks(next);
    }
    return;
  }

  // Starter Deck が無いなら先頭に追加
  saveDecks([{ name: DEFAULT_DECK_NAME, ids: starterIds }, ...decks]);
}

function addOwnedCard(id: string, add = 1) {
  const owned = loadOwned();

  const prev = Math.max(0, owned[id] ?? 0);
  const next = Math.max(0, prev + add);
  owned[id] = next;
  saveOwned(owned);

  // NEW: 0→>0 になった瞬間だけ立てる
  if (prev === 0 && next > 0) {
    const nw = loadNewMap();
    nw[id] = true;
    saveNewMap(nw);
  }
}

function pickRewardCardId(rand: () => number): string {
  // 例：rewardは infection/antibiotic/assist/severity を混ぜる（allergyは除外）
  const pool = CARD_POOL_ALL.filter((c: any) => {
    const id = String(c?.id ?? "");
    if (!id) return false;
    if (c?.type === "allergy") return false;

    // system hidden を雑に除外（タグ or subtype）
    const tags = c?.tags ?? [];
    if (Array.isArray(tags) && tags.includes("system_hidden")) return false;
    if (c?.subtype === "system") return false;

    return true;
  });

  if (pool.length === 0) return "SPN"; // 最悪の保険

  const idx = Math.floor(rand() * pool.length);
  return String((pool[idx] as any).id);
}

function grantBattleRewardCards(n: number, seed: number) {
  const rand = makeRand(seed);
  for (let i = 0; i < n; i++) {
    const id = pickRewardCardId(rand);
    addOwnedCard(id, 1);
  }
}

function isCardNew(id: string): boolean {
  const nw = loadNewMap();
  return !!nw[id];
}

function clearCardNew(id: string) {
  const nw = loadNewMap();
  if (nw[id]) {
    delete nw[id];
    saveNewMap(nw);
  }
}
function clearAllNew() {
  saveNewMap({});
}

type PlayerIndex = 0 | 1;

function otherPlayer(i: PlayerIndex): PlayerIndex {
  return i === 0 ? 1 : 0;
}

// ==============================
// Ctrl+F: EASY_MODE_DELTA
// ==============================
type AIProfile = {
  greed_infect: number;
  use_severity: number;
  use_state_mix: number;
  abx_aggression: number;
  save_cost_for_abx: number;
  trap_awareness: number;
  denial_weight: number;
  rollout_depth: 0 | 1 | 2;
  randomness: number;
};

function clamp01(x: number): number {
  if (!Number.isFinite(x)) return 0;
  return Math.max(0, Math.min(1, x));
}

function clampInt(x: number, lo: number, hi: number): number {
  if (!Number.isFinite(x)) return lo;
  const n = Math.round(x);
  return Math.max(lo, Math.min(hi, n));
}

// ✅ deltaは拡張しやすい形に（必要なキーだけ足す）
type AIProfileDelta = Partial<Omit<AIProfile, "rollout_depth">> & {
  rollout_depth?: -2 | -1 | 0 | 1 | 2; // 深さは加算式にするならこう
};

const EASY_DELTA: AIProfileDelta = {
  greed_infect: -0.35,
  use_severity: -0.25,
  abx_aggression: -0.35,
  denial_weight: -0.15,

  // ✅ 体感を「素直に弱い」に寄せたいなら入れる（不要なら消してOK）
  save_cost_for_abx: -0.15,
  trap_awareness: -0.10,
  rollout_depth: -1,
};

function applyDelta(base: AIProfile, delta?: AIProfileDelta): AIProfile {
  if (!delta) return base;

  const next: AIProfile = { ...base };

  // number系は clamp01 で統一
  const keys: (keyof Omit<AIProfile, "rollout_depth">)[] = [
    "greed_infect",
    "use_severity",
    "use_state_mix",
    "abx_aggression",
    "save_cost_for_abx",
    "trap_awareness",
    "denial_weight",
    "randomness",
  ];

  for (const k of keys) {
    const d = delta[k];
    if (typeof d === "number") {
      // @ts-ignore
      next[k] = clamp01((next[k] as number) + d);
    }
  }

  // rollout_depth は 0/1/2 に丸め
  if (typeof delta.rollout_depth === "number") {
    const rd = clampInt(next.rollout_depth + delta.rollout_depth, 0, 2) as 0 | 1 | 2;
    next.rollout_depth = rd;
  }

  return next;
}

function applyEasyDelta(base: AIProfile, isEasy: boolean): AIProfile {
  return isEasy ? applyDelta(base, EASY_DELTA) : base;
}

// Ctrl+F: AI_PROFILE_FROM_GAME
function getAIProfileFromGame(g: Game, difficultyMode: DifficultyMode): AIProfile {
  const raw = Number((g as any)?.aiLevel ?? 10);
  const lvl = Number.isFinite(raw) ? raw : 10;

  const level =
    difficultyMode === "hard"
      ? 99
      : Math.round(lvl) === 99
      ? 99
      : clampInt(lvl, 1, 39);

  const base = getAIProfile(level);

  if (difficultyMode === "easy" || difficultyMode === "story") {
    return applyEasyDelta(base, true);
  }

  return base;
}

function getAIProfile(level: number): AIProfile {
  const base: AIProfile = {
    greed_infect: 0.6,
    use_severity: 0.3,
    use_state_mix: 0.2,
    abx_aggression: 0.2,
    save_cost_for_abx: 0.3,
    trap_awareness: 0.1,
    denial_weight: 0.1,
    rollout_depth: 0,
    randomness: 0.2,
  };

  switch (level) {
  case 1:  return { ...base, greed_infect: 0.30, use_severity: 0.10, abx_aggression: 0.05, denial_weight: 0.05, randomness: 0.00 };
  case 2:  return { ...base, greed_infect: 0.35, use_severity: 0.10, abx_aggression: 0.10, denial_weight: 0.05, randomness: 0.00 };
  case 3:  return { ...base, greed_infect: 0.40, use_severity: 0.10, abx_aggression: 0.10, denial_weight: 0.05, randomness: 0.00 };
  case 4:  return { ...base, greed_infect: 0.40, use_severity: 0.10, abx_aggression: 0.10, denial_weight: 0.05, randomness: 0.00 };
  case 5:  return { ...base, greed_infect: 0.40, use_severity: 0.10, abx_aggression: 0.20, denial_weight: 0.05, randomness: 0.00 };
  case 6:  return { ...base, greed_infect: 0.40, use_severity: 0.20, abx_aggression: 0.25, denial_weight: 0.05, randomness: 0.05 };
  case 7:  return { ...base, greed_infect: 0.40, use_severity: 0.20, abx_aggression: 0.30, denial_weight: 0.05, randomness: 0.05 };
  case 8:  return { ...base, greed_infect: 0.45, use_severity: 0.20, abx_aggression: 0.35, denial_weight: 0.05, randomness: 0.10 };
  case 9:  return { ...base, greed_infect: 0.45, use_severity: 0.20, abx_aggression: 0.35, denial_weight: 0.05, randomness: 0.10 };
  case 10: return { ...base, greed_infect: 0.45, use_severity: 0.30, abx_aggression: 0.40, denial_weight: 0.10, randomness: 0.10, rollout_depth: 1 };
  case 11: return { ...base, greed_infect: 0.45, use_severity: 0.30, abx_aggression: 0.40, denial_weight: 0.20, randomness: 0.10, rollout_depth: 1 };
  case 12: return { ...base, greed_infect: 0.50, use_severity: 0.30, abx_aggression: 0.40, denial_weight: 0.20, randomness: 0.10, rollout_depth: 1 };
  case 13: return { ...base, greed_infect: 0.50, use_severity: 0.35, abx_aggression: 0.45, denial_weight: 0.20, randomness: 0.08, rollout_depth: 1 };
  case 14: return { ...base, greed_infect: 0.50, use_severity: 0.35, abx_aggression: 0.45, denial_weight: 0.25, randomness: 0.08, rollout_depth: 1 };
  case 15: return { ...base, greed_infect: 0.50, use_severity: 0.35, abx_aggression: 0.45, denial_weight: 0.25, randomness: 0.08, rollout_depth: 1 };
  case 16: return { ...base, greed_infect: 0.50, use_severity: 0.35, abx_aggression: 0.45, denial_weight: 0.30, randomness: 0.08, rollout_depth: 1 };
  case 17: return { ...base, greed_infect: 0.50, use_severity: 0.40, abx_aggression: 0.50, denial_weight: 0.30, randomness: 0.08, rollout_depth: 1 };
  case 18: return { ...base, greed_infect: 0.55, use_severity: 0.40, abx_aggression: 0.50, denial_weight: 0.30, randomness: 0.05, rollout_depth: 1 };
  case 19: return { ...base, greed_infect: 0.55, use_severity: 0.40, abx_aggression: 0.50, denial_weight: 0.30, randomness: 0.05, rollout_depth: 1 };
  case 20: return { ...base, greed_infect: 0.55, use_severity: 0.40, abx_aggression: 0.50, denial_weight: 0.35, randomness: 0.05, rollout_depth: 1 };
  case 21: return { ...base, greed_infect: 0.55, use_severity: 0.45, abx_aggression: 0.55, denial_weight: 0.35, randomness: 0.05, rollout_depth: 1 };
  case 22: return { ...base, greed_infect: 0.55, use_severity: 0.45, abx_aggression: 0.55, denial_weight: 0.35, randomness: 0.05, rollout_depth: 1 };
  case 23: return { ...base, greed_infect: 0.60, use_severity: 0.45, abx_aggression: 0.55, denial_weight: 0.35, randomness: 0.05, rollout_depth: 1 };
  case 24: return { ...base, greed_infect: 0.60, use_severity: 0.45, abx_aggression: 0.55, denial_weight: 0.35, randomness: 0.05, rollout_depth: 1 };
  case 25: return { ...base, greed_infect: 0.60, use_severity: 0.50, abx_aggression: 0.55, denial_weight: 0.35, randomness: 0.05, rollout_depth: 1 };
  case 26: return { ...base, greed_infect: 0.60, use_severity: 0.50, abx_aggression: 0.60, denial_weight: 0.35, randomness: 0.05, rollout_depth: 1 };
  case 27: return { ...base, greed_infect: 0.60, use_severity: 0.50, abx_aggression: 0.60, denial_weight: 0.35, randomness: 0.05, rollout_depth: 2 };
  case 28: return { ...base, greed_infect: 0.60, use_severity: 0.50, abx_aggression: 0.60, denial_weight: 0.35, randomness: 0.05, rollout_depth: 2 };
  case 29: return { ...base, greed_infect: 0.60, use_severity: 0.50, abx_aggression: 0.60, denial_weight: 0.35, randomness: 0.05, rollout_depth: 2 };
  case 30: return { ...base, greed_infect: 0.60, use_severity: 0.50, abx_aggression: 0.60, denial_weight: 0.35, randomness: 0.05, rollout_depth: 2 };
  case 31: return { ...base, greed_infect: 0.65, use_severity: 0.50, abx_aggression: 0.65, denial_weight: 0.40, randomness: 0.05, rollout_depth: 2 };
  case 32: return { ...base, greed_infect: 0.65, use_severity: 0.50, abx_aggression: 0.65, denial_weight: 0.40, randomness: 0.05, rollout_depth: 2 };
  case 33: return { ...base, greed_infect: 0.65, use_severity: 0.55, abx_aggression: 0.65, denial_weight: 0.40, randomness: 0.05, rollout_depth: 2 };
  case 34: return { ...base, greed_infect: 0.65, use_severity: 0.55, abx_aggression: 0.65, denial_weight: 0.40, randomness: 0.05, rollout_depth: 2 };
  case 35: return { ...base, greed_infect: 0.70, use_severity: 0.55, abx_aggression: 0.65, denial_weight: 0.40, randomness: 0.05, rollout_depth: 2 };
  case 36: return { ...base, greed_infect: 0.70, use_severity: 0.55, abx_aggression: 0.65, denial_weight: 0.45, randomness: 0.00, rollout_depth: 2 };
  case 37: return { ...base, greed_infect: 0.70, use_severity: 0.55, abx_aggression: 0.65, denial_weight: 0.45, randomness: 0.00, rollout_depth: 2 };
  case 38: return { ...base, greed_infect: 0.70, use_severity: 0.55, abx_aggression: 0.65, denial_weight: 0.45, randomness: 0.00, rollout_depth: 2 };
  case 39: return { ...base, greed_infect: 0.70, use_severity: 0.60, abx_aggression: 0.65, denial_weight: 0.45, randomness: 0.00, rollout_depth: 2 };

  case 99: return { ...base, greed_infect: 0.95, use_severity: 0.85, abx_aggression: 0.90, denial_weight: 0.60, randomness: 0.00, rollout_depth: 2 };
  default: return base;
}
}

// --- RNG（決定論） ---
function mulberry32(a: number) {
  return function () {
    let t = (a += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
function makeRand(seed: number): () => number {
  return mulberry32(seed >>> 0);
}
function shuffleInPlace<T>(arr: T[], rand: () => number) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
}
function cloneGame(g: Game): Game {
  const c = JSON.parse(JSON.stringify(g)) as Game;
  c.rand = g.rand;
  return c;
}

// ② organs の文字列が「英/日」どちらで来ても内部コードに正規化
function normalizeOrganString(s: string):
  keyof typeof ORG_CODE_TO_JP | null {
  if (s in ORG_CODE_TO_JP) return s as keyof typeof ORG_CODE_TO_JP;
  const hit = Object.entries(ORG_CODE_TO_JP)
    .find(([_, jp]) => jp === s)?.[0];
  return (hit ?? null) as any;
}

// ③ 日本語の Organ を内部コード配列に変換（比較用）
function toCodeArray(organs: (Organ | string)[] | undefined):
  (keyof typeof ORG_CODE_TO_JP)[] {
  if (!organs) return [];
  const arr = organs
    .map(x => normalizeOrganString(String(x)))
    .filter((v): v is keyof typeof ORG_CODE_TO_JP => !!v);
  return arr;
}

// 《膿瘍化(SEV_ABSCESS)の対象外リスト》
const ABSCESS_EXCLUDED_IDS = new Set<string>([
  "FLU","COVID","DENGUE","CMV","TET","PERT","SYPH","NGON","LEPT","CAMP","CDI",
]);

// 血液スロットに感染が1枚でもあるか
function hasAnyBloodInfection(p: Player): boolean {
  return (p.field["血液"]?.infections?.length ?? 0) > 0;
}

// ✅ 追加：血液に「指定ID」の感染があるか
function hasBloodInfectionOf(p: Player, id: string): boolean {
  return (p.field["血液"]?.infections ?? []).some((c: any) => String(c?.id ?? "") === id);
}

// ✅ 追加：「この菌」に対して血流感染が成立しているか
// - 菌血症カード(bacteremiaActive)があれば全体許可（既存仕様）
// - それ以外は「血液に同じ菌がいる」時だけ
function hasBloodstreamFor(p: Player, cardOrId: Card | string): boolean {
  const id = typeof cardOrId === "string" ? cardOrId : String((cardOrId as any)?.id ?? "");
  if (!id) return false;
  return !!p.flags?.bacteremiaActive || hasBloodInfectionOf(p, id);
}

// === mix capacity helpers ===
function distinctSpeciesCount(slot: Slot): number {
  const ids = new Set(slot.infections.map(ic => ic.id));
  return ids.size;
}

function getMixCapacity(p: Player, organJP: Organ): number {
  const slot = p.field[organJP];

  // ベース：通常は2種まで、肝胆道だけ∞
  let cap: number;
  if (organJP === "肝胆道") {
    cap = Infinity;
  } else {
    cap = 2;
  }

  // ★ 誤嚥性肺炎（SEV_ASPIRATION）があるなら肺の上限を3に
if (organJP === "肺・気管支") {
  const hasAspirationOnOrgan =
    (slot.states ?? []).some((s: any) => String(s?.id ?? "") === "SEV_ASPIRATION");

  const hasAspirationOnZone =
    ((p.severityZone ?? []) as any[]).some((s: any) => String(s?.id ?? "") === "SEV_ASPIRATION");

  if (hasAspirationOnOrgan || hasAspirationOnZone) {
    cap = 3;
  }
}
return cap;
}

// ===== LEGIO 同居ロック（内部state） =====
const LEGIO_LOCK_PREFIX = "STATE_LEGIO_LOCK:";

function getLegioLockId(slot: any): string | null {
  const st = (slot.states ?? []).find((s: any) =>
    typeof s?.id === "string" && s.id.startsWith(LEGIO_LOCK_PREFIX)
  );
  return st?.id ?? null;
}

function setLegioLock(slot: any, allowId: string) {
  const states = (slot.states ??= []);

  // 既存ロックがあれば消す（上書き）
  for (let i = states.length - 1; i >= 0; i--) {
    const id = String(states[i]?.id ?? "");
    if (id.startsWith(LEGIO_LOCK_PREFIX)) states.splice(i, 1);
  }

  // 表示しない「内部state」を注入
  states.push({
    id: `${LEGIO_LOCK_PREFIX}${allowId}`,
    name: "レジオネラ同居ロック",
    type: "state",
    subtype: "system",
    cost: 0,
    is: 0,
    tags: ["system_hidden"],
  } as any);
}

// ★ 溶連菌(STREP)スタックによる追加ISを計算
function extraISFromStrepStacks(p: Player): number {
  let bonus = 0;

  for (const organ of ORGANS) {
    const slot = p.field[organ];
    if (!slot) continue;

    const strepCount =
      (slot.infections ?? []).filter(ic => ic.id === "STREP").length;

    // 同じ臓器に STREP が3枚以上スタックしていれば +2
    if (strepCount >= 3) {
      bonus += 2;
    }
  }

  return bonus;
}

// ★ レプトスピラ2枚スタック → IS +2（Weil 症）
function extraISFromLeptStacks(p: Player): number {
  let extra = 0;
  for (const o of ORGANS) {
    const cnt =
      p.field[o]?.infections?.filter(ic => ic.id === "LEPT").length ?? 0;
    if (cnt >= 2) {
      // 2枚以上あればその臓器で +2（多臓器にあればそのぶん加算）
      extra += 2;
    }
  }
  return extra;
}

// ★ フゾバクテリウム（FUSO）
//    咽頭・頸部での「膿瘍化 + 菌血症」→ Lemierre症候群（IS +3）
function extraISFromFusoLemierre(p: Player): number {
  const organ: Organ = "咽頭・頸部";
  const slot = p.field[organ];
  if (!slot) return 0;

  // ① 咽頭・頸部に FUSO がいる
  const hasFuso =
    (slot.infections ?? []).some(ic => ic.id === "FUSO");

  if (!hasFuso) return 0;

  // ② 同じ臓器に SEV_ABSCESS（膿瘍化）が乗っている
  const hasAbscess =
    (slot.states ?? []).some(st => st.id === "SEV_ABSCESS");

  if (!hasAbscess) return 0;

  // ③ 菌血症あり（フラグ or 血液に感染）
  const hasBacteremia =
    !!p.flags?.bacteremiaActive || hasAnyBloodInfection(p);

  if (!hasBacteremia) return 0;

  // ★ Lemierre 症候群成立
  return 3;
}

// ★ サルモネラ：生もの + 海外渡航歴 + 腸管SALM → IS +2
function extraISFromSalmonellaTravel(p: Player): number {
  // フラグが両方立っていないなら何もしない
  if (!(p.flags?.ateRawFood && p.flags?.hasOverseasTravel)) {
    return 0;
  }

  // 腸管にSALMが1枚以上あるか？
  const hasGutSalmonella =
    p.field["腸管"]?.infections?.some(ic => ic.id === "SALM") ?? false;

  return hasGutSalmonella ? 2 : 0;
}

// ★ サルモネラ：血液にSALM2枚以上スタック → IS +2
function extraISFromSalmonellaBacteremia(p: Player): number {
  const bloodSlot = p.field["血液"];
  if (!bloodSlot) return 0;

  const salmCount =
    bloodSlot.infections?.filter(ic => ic.id === "SALM").length ?? 0;

  // 2枚以上スタックしていたら +2（何枚でも +2 固定）
  return salmCount >= 2 ? 2 : 0;
}

function extraISFromAeroStacks(p: Player): number {
  const skin = p.field?.["皮膚"];
  const infections = skin?.infections ?? [];
  const aeroCount = infections.filter(ic => ic?.id === "AERO").length;

  // 皮膚で3枚以上のときだけ発動
  return aeroCount >= 3 ? 2 : 0;
}

// ★ CPERF 皮膚3枚スタック → IS +2（ガス壊疽）
function extraISFromCperfStacks(p: Player): number {
  const skinSlot = p.field["皮膚"];
  if (!skinSlot) return 0;

  const count =
    (skinSlot.infections ?? []).filter(ic => ic.id === "CPERF").length;

  // 皮膚に CPERF が3枚以上あれば +2
  if (count >= 3) {
    return 2;
  }
  return 0;
}

// ★ プレイヤーの場に出ている KLEB 感染カードの枚数を数える（仕様：id === "KLEB" のみ）
function countKlebOnField(p: Player): number {
  let n = 0;
  const field = (p as any).field ?? {};
  for (const slot of Object.values(field) as any[]) {
    const infs = slot?.infections ?? [];
    for (const ic of infs) {
      if (String(ic?.id ?? "") === "KLEB") n++;
    }
  }
  return n;
}

// ★ String test：設置時にカードへ保存したスナップショット分だけ IS を加算（以後は増減しない）
function extraISFromStringTestSnapshot(p: Player): number {
  let bonus = 0;
  for (const c of (p.severityZone ?? []) as any[]) {
    if (String(c?.id ?? "") !== "SEV_STRING_TEST") continue;
    bonus += Number(c?._stringTestKlebSnap ?? 0) || 0;
  }
  return Math.max(0, bonus);
}

function hasTraitOnFieldOrZone(p: Player, trait: string): boolean {
  // severityZone
  for (const s of (p.severityZone ?? [])) {
    const tr = (s as any)?.applyTraits ?? [];
    if (Array.isArray(tr) && tr.includes(trait)) return true;
  }
  // 各臓器の states
  for (const o of ORGANS) {
    for (const s of (p.field?.[o]?.states ?? [])) {
      const tr = (s as any)?.applyTraits ?? [];
      if (Array.isArray(tr) && tr.includes(trait)) return true;
    }
  }
  return false;
}

function hasImmuneDeficit(p: Player): boolean {
  const flags = (p.flags ??= {} as any);

  // applyTraits（免疫不全カードなど）
  if (hasTraitOnFieldOrZone(p, "immunodeficiency_state")) return true;

  // フラグ互換
  if (flags.immunodeficiency || flags.HIV) return true;
  if (flags.immuneDeficit) return true;

  return false;
}


// ★ 腸管の食中毒5種＋エロモナスをフラグで0化 + HIVで全感染コスト-1
function getEffectiveCostForInfection(
  p: Player,
  card: Card,
  organJP: Organ
): number {
  let cost = card.cost ?? 1;

  // 生もの摂取歴あり + 腸管 + 特定菌なら 0 コスト
  if (p?.flags?.ateRawFood && organJP === "腸管") {
    const id = card.id;
    if (
      id === "CAMP" ||
      id === "ECOLI" ||
      id === "SALM" ||
      id === "SAUR" ||
      id === "BCER" ||
      id === "CPERF" 
    ) {
      cost = 0;
    }
  }

  // ✅ ウイルス直後1回コンボ（臓器非依存）：FLU→SPN/HINF/SAUR、COVID→ASPG
const flags = (p.flags as any) ?? {};
const comboTargets: string[] = flags.comboNextTargets ?? [];
if (comboTargets.includes(card.id)) {
  cost = Math.max(0, cost - 1);
}

  // ★ 粟粒結核/コスト軽減：TB は条件を満たせば cost=1（HIVで0になり得る）
if (card.id === "TB") {
  if (p.flags?.tbMiliaryUnlocked) {
    cost = Math.min(cost, 1);
  } else {
    // ✅ 免疫不全＋菌血症カードのみ
    const bact = !!p.flags?.bacteremiaActive;

    if (hasImmuneDeficit(p) && bact) {
      cost = Math.min(cost, 1);
    }
  }
}

  // ★ 海外渡航歴があると cost=1 で出せる菌
  // return しない（他の補正も効かせる）
  if (card.tags?.includes("travel_cost1") && p.flags?.hasOverseasTravel) {
    cost = Math.min(cost, 1);
  }

  // ✅ 直後1回だけ肺コンボ：pending がある時だけ cost-1
  if (organJP === "肺・気管支") {
    const targets = p.flags?.lungComboNextTargets ?? [];
    if (targets.includes(card.id)) {
      cost = Math.max(0, cost - 1);
    }
  }

  // HIV 基礎疾患が場にある場合：全感染カードのコスト -1（最低0）
  const hasHIVState = (p.severityZone ?? []).some((c) => c.id === "STATE_HIV");
  if (hasHIVState) {
    cost = Math.max(0, cost - 1);
  }

  return cost;
}

/// JSONから読み込んだカードプール
const CARD_POOL_INFECTION: Card[] = infectionCards as unknown as Card[];
const CARD_POOL_SEVERITY:  Card[] = severityCards  as unknown as Card[];
const CARD_POOL_ALLERGY:   Card[] = allergyCards   as unknown as Card[];
const CARD_POOL_ABX:       Card[] = antibioticCards as unknown as Card[]; 
const CARD_POOL_ASSIST:    Card[] = assistCards    as unknown as Card[];

const CARD_POOL_ALL: Card[] = [
  ...CARD_POOL_INFECTION,
  ...CARD_POOL_SEVERITY,
  ...CARD_POOL_ALLERGY,
  ...CARD_POOL_ABX,
  ...CARD_POOL_ASSIST,
];

// ★ アシストカードを一度きりで消費する共通関数
function consumeAssistOnce(p: Player, source: "hand" | "facedown", index: number) {
  let card: Card | undefined;

  if (source === "hand") {
    card = p.hand.splice(index, 1)[0];
  } else {
    card = p.facedown.splice(index, 1)[0];
  }

  if (card) {
    // 効果を使い終わったら必ずメディカルペールへ
    p.discard.push(card);
  }
}

function deepClone<T>(obj: T): T {
  try {
    // @ts-ignore
    if (typeof structuredClone === "function") return structuredClone(obj);
  } catch (_) {}
  return JSON.parse(JSON.stringify(obj));
}

// Ctrl+F: makeCardById
function makeCardById(id: string): Card {
  const src = ALL_CARDS_BY_ID[id];
  if (!src) {
    // ここで落としておくと「どのIDが間違ってるか」即わかる
    throw new Error(`makeCardById: unknown card id '${id}'`);
  }
  return deepClone(src) as Card;
}

function buildDeck(seed: number): Card[] {
  const deck: Card[] = [];
  for (const card of CARD_POOL_ALL) {
    const copies = Math.min((card as any).maxCopies ?? 3, 3);
    for (let i = 0; i < copies; i++) {
      deck.push(deepClone(card));
    }
  }
  const rand = makeRand(seed);
  shuffleInPlace(deck, rand);
  return deck;
}

function buildDeckFromIds(ids: string[], seed: number): Card[] {
  const deck: Card[] = [];
  for (const id of ids) {
    const src = ALL_CARDS_BY_ID[id];
    if (!src) {
      throw new Error(`buildDeckFromIds: unknown card id '${id}'`);
    }
    deck.push(deepClone(src));
  }
  const rand = makeRand(seed);
  shuffleInPlace(deck, rand);
  return deck;
}

function emptyField(): Record<Organ, Slot> {
  const obj: Record<Organ, Slot> = {} as any;
  for (const o of ORGANS) {
    obj[o] = { infections: [], states: [] };
  }
  return obj;
}

// ★ 医療崩壊ボーナス用：「重症化として数える state か？」を判定
function isSeverityStateForCollapse(s: any): boolean {
  if (!s) return false;

  // 混合感染は対象外
  if (s.id === "STATE_MIX") return false;

  const subtype: string | undefined = s.subtype;
  const isResistance = subtype === "resistance";

  // computeIS と同じ判定ロジックに合わせる
  const isSeverityCard =
    subtype === "severity" ||
    s.severity === true ||
    (typeof s.id === "string" && s.id.startsWith("SEV_") && !isResistance);

  if (!isSeverityCard || isResistance) return false;

  return true;
}

// ===============================
// ✅ IS計算はここだけ（純関数）
// ===============================
function computeIS(p: Player): number {
  let sum = 0;

  /// ✅ 医療崩壊：重症化ゾーン(severityZone)のカード枚数ぶん +1（resistance除外）
// ※臓器slot.statesは今後いっさい含めない
const hcCountFromSeverityZone =
  (p.flags?.healthcareCollapseGlobal && Array.isArray(p.severityZone))
    ? p.severityZone.filter((sev: any) => (sev?.subtype !== "resistance")).length
    : 0;

  // ① 各臓器スロットの感染 + 重症化（耐性は0）
  for (const o of ORGANS) {
    const slot = p.field[o];
    if (!slot) continue;

    // --- 感染カード ---
    for (const inf of slot.infections ?? []) {
      const any = inf as any;
      let v = (typeof any.is === "number") ? any.is : 1;
      if (!Number.isFinite(v)) v = 0;
      if (v < 0) v = 0;
      sum += v;
    }

    // --- 臓器に乗っている重症化（耐性は0） ---
    for (const st of slot.states ?? []) {
      const any = st as any;
      const subtype: string | undefined = any.subtype;
      const isResistance = subtype === "resistance";

      const isSeverityCard =
        subtype === "severity" ||
        any.severity === true ||
        (typeof any.id === "string" && any.id.startsWith("SEV_") && !isResistance);

      if (!isSeverityCard || isResistance) continue;

      let add = Number.isFinite(any.is) ? (any.is ?? 0) : 0;

      // ✅ 医療崩壊：重症化カード1枚ごとに +1（ステロイド補正後に上乗せ）
      sum += add;
    }
  }

  // ② 重症化ゾーン（グローバル）
  if (Array.isArray(p.severityZone)) {
    for (const sev of p.severityZone) {
      const any = sev as any;
      const subtype: string | undefined = any.subtype;
      if (subtype === "resistance") continue;

      // SEV_SEPSIS / SEV_PROSTATITIS / SEV_PLEURITIS は
      // 「シナジー加点」側だけで扱う（基礎isは数えない）
      if (any.id === "SEV_SEPSIS" || any.id === "SEV_PROSTATITIS" || any.id === "SEV_PLEURITIS") {
        continue;
      }

      let add = Number.isFinite(any.is) ? (any.is ?? 0) : 0;

      // ✅ 医療崩壊：重症化カード1枚ごとに +1（ステロイド補正後に上乗せ）
      sum += add;
    }

    // ③ シナジー（元のロジック踏襲）
    if (p.severityZone.some(c => c.id === "SEV_SEPSIS")) sum += 1;

    const hasUrineInfx = (p.field["尿路"]?.infections?.length ?? 0) > 0;
    if (hasUrineInfx && p.severityZone.some(c => c.id === "SEV_PROSTATITIS")) sum += 1;

    const hasLungInfx = (p.field["肺・気管支"]?.infections?.length ?? 0) > 0;
    if (hasLungInfx && p.severityZone.some(c => c.id === "SEV_PLEURITIS")) sum += 1;
  }

  // ④ 4臓器以上感染ボーナス
  const infectedOrgans = ORGANS.filter(o => (p.field[o]?.infections?.length ?? 0) > 0).length;
  if (infectedOrgans >= 4) sum += 1;

  // ⑤ 心臓 / 中枢神経に感染があればそれぞれ +1
  const heartInfCount = p.field["心臓"]?.infections?.length ?? 0;
  const cnsInfCount   = p.field["中枢神経"]?.infections?.length ?? 0;
  if (heartInfCount > 0) sum += 1;
  if (cnsInfCount > 0) sum += 1;

  // ★ NTM スタックボーナス
  for (const o of ORGANS) {
    const ntmCount = p.field[o]?.infections?.filter(c => c.id === "NTM").length ?? 0;
    if (ntmCount === 2) sum += 1;
    else if (ntmCount >= 3) sum += 4;
  }

  // ★ アスペルギルス肺スタックボーナス
  {
    const aspCount = p.field["肺・気管支"]?.infections?.filter(ic => ic.id === "ASPG").length ?? 0;
    if (aspCount >= 3) sum += 2;
  }

  // ⑪ HIV 効果：感染臓器ごとに IS を −1
  {
    const hasHIVState = (p.severityZone ?? []).some((c: any) => c.id === "STATE_HIV");
    if (hasHIVState) sum -= infectedOrgans;
  }

  // ★ 追加：同一臓器に同一菌3枚で IS +1（SPN/HINF）
  for (const organ of ORGANS) {
    const infs = p.field[organ]?.infections ?? [];
    if (infs.length === 0) continue;
    const spnCount  = infs.filter(ic => (ic as any)?.id === "SPN").length;
    const hinfCount = infs.filter(ic => (ic as any)?.id === "HINF").length;
    if (spnCount >= 3)  sum += 1;
    if (hinfCount >= 3) sum += 1;
  }

  // ★ 追加ボーナス群（既存ヘルパー）
  sum += extraISFromStrepStacks(p);
  sum += extraISFromLeptStacks(p);
  sum += extraISFromAeroStacks(p);
  sum += extraISFromFusoLemierre(p);
  sum += extraISFromCperfStacks(p);
  sum += extraISFromSalmonellaBacteremia(p);
  sum += extraISFromStringTestSnapshot(p);
  sum += hcCountFromSeverityZone;

// ⑫ ステロイド治療による永続 IS デバフ（スタック可）
{
  const offset = Math.max(0, p.flags?.steroidISOffset ?? 0);
  if (offset > 0) sum -= offset;
}

// ✅ 追加：ドレナージによる永続 IS デバフ（スタック可）
{
  const offset = Math.max(0, p.flags?.drainageISOffset ?? 0);
  if (offset > 0) sum -= offset;
}

  if (sum < 0) sum = 0;
  
  return sum;
}

// 互換：既存呼び出しが effectiveIS(p) のままでも動くようにする
const effectiveIS = computeIS;

// ===============================
// ✅ 盤面由来の永続アンロック更新（副作用OK）
//    ※ IS計算から分離することが目的
// ===============================
function updateUnlocksFromBoard(p: Player, lang: "ja" | "en" = "ja") {
  if (!p.flags) p.flags = {} as any;

  // ✅ bacteremiaActive は「菌血症カード（全体許可）」だけを表す
const bacteremiaNow =
  (p.severityZone ?? []).some((c: any) => c?.id === "SEV_BACTEREMIA_SIMPLE") ||
  ORGANS.some(o => (p.field[o]?.infections ?? []).some(ic => ic?.id === "BACTEREMIA")); // もし「菌血症」感染カードを別途持つ仕様なら残す

p.flags.bacteremiaActive = !!bacteremiaNow;

  // 粟粒結核：TBが場にあり、免疫不全＋菌血症なら「一度だけ」IS+3 し、以後TBはcost1
  const hasTB = ORGANS.some(o => (p.field[o]?.infections ?? []).some(ic => ic.id === "TB"));

  // ✅ 粟粒結核の「菌血症」は“菌血症カード”のみで判定する（他菌の血流感染では発火させない）
  const bact = !!p.flags.bacteremiaActive;

  if (hasTB && hasImmuneDeficit(p) && bact) {
    // 以後TBはcost1（戻さない）
    p.flags.tbMiliaryUnlocked = true;

    // 「一度だけIS+3」＝一度だけ severityZone に +3 重症化を注入
    if (!p.flags.tbMiliaryBonusApplied) {
      p.flags.tbMiliaryBonusApplied = true;

      if (!Array.isArray(p.severityZone)) p.severityZone = [];

      // 既に同等カードがあるなら二重に入れない
      const exists = p.severityZone.some((c: any) => c?.id === "SEV_TB_MILIARY");
      if (!exists) {
        p.severityZone.push({
          id: "SEV_TB_MILIARY",
          name: lang === "en"
  ? "Miliary Tuberculosis"
  : "粟粒結核",
          type: "state",
          subtype: "severity",
          is: 3,
          cost: 0,
        } as any);
      }
    }
  }

  // ★ サルモネラ：生もの + 海外渡航歴 + 腸管SALM → IS +2（1回だけ）
{
  const hasBothFlags = !!p.flags.ateRawFood && !!p.flags.hasOverseasTravel;
  const hasGutSalmonella =
    p.field["腸管"]?.infections?.some((ic: any) => ic.id === "SALM") ?? false;

  // ✅ この条件が「真のときだけ」ボーナスが存在してよい
  const shouldHaveBonus = hasBothFlags && hasGutSalmonella;

  if (!Array.isArray(p.severityZone)) p.severityZone = [];

  const exists = p.severityZone.some((c: any) => c?.id === "SEV_SALM_TRAVEL");

  if (shouldHaveBonus) {
    // ① 条件成立 → まだ無ければ追加（1回だけ）
    if (!p.flags.salmTravelBonusApplied) {
      p.flags.salmTravelBonusApplied = true;
    }

    if (!exists) {
      p.severityZone.push({
        id: "SEV_SALM_TRAVEL",
        name: lang === "en"
  ? "Typhoid / Imported Infection Bonus"
  : "腸チフス/輸入感染症ボーナス",
        type: "state",
        subtype: "severity",
        is: 2,
        cost: 0,
      } as any);
    }
  } else {
    // ② 条件不成立（例：ABXでSALMが全除去）→ ボーナス撤去＆フラグ巻き戻し
    if (exists) {
      p.severityZone = p.severityZone.filter((c: any) => c?.id !== "SEV_SALM_TRAVEL");
    }
    p.flags.salmTravelBonusApplied = false;
  }
}
}

// ✅ “IS更新”は必ずこの関数を通す（統一ポイント）
function recomputeIS(p: Player, lang: "ja" | "en" = "ja") {
  updateUnlocksFromBoard(p, lang);   // ← 副作用はここに隔離
  p.IS = computeIS(p);               // ← 純関数
}

function applySteroidTreatment(p: Player, next: Game, lang: "ja" | "en") {
  const current = Math.max(0, p.flags?.steroidISOffset ?? 0);
  p.flags.steroidISOffset = current + 1;

  recomputeIS(p, lang);

  next.log.push(
  lang === "en"
    ? `Steroid treatment: reduced ${p.name}'s IS by 1 (total −${p.flags.steroidISOffset})`
    : `ステロイド治療：${p.name} の ISを 1 減らした（合計 −${p.flags.steroidISOffset}）`
);
}

function createPlayer(name: string, seed: number): Player {
  const decks = loadDecks();
  const activeIdx = loadActiveDeckIndex();
  const use = decks?.[activeIdx] ?? decks?.[0] ?? null;
  const deckIds = (use?.ids ?? []).filter(Boolean);

  // ✅ 追加：保存デッキが「40枚」でないなら信用しない（旧18枚スターター対策）
  const shouldUseSavedDeck = Array.isArray(deckIds) && deckIds.length === 40;

  const deck: Card[] = shouldUseSavedDeck
    ? buildDeckFromIds(deckIds, seed)
    : buildStarterDeckSeeded(makeCardById, seed);

  return {
    name,
    IS: 0,
    cost: 0,
    hand: [],
    deck,
    discard: [],
    field: emptyField(),
    facedown: [],
    pendingABX: [],
    severityZone: [],
    rngSeed: seed,
    flags: {
      hasHeartDisease: false,
      hasCVC: false,
      postSurgery: false,
      ateRawFood: false,
      animalBite: false,
      viralRecent: false,
      dentalHistory: false,
      bacteremiaActive: false,
      forbidInfectionThisTurn: false,
      turnUsedBetaLactam: false,
      healthcareCollapseStacks: 0,
      steroidPulseActive: false,
      hasOverseasTravel: false,
      immunodeficiency: false,
      everEffectiveAbxFromOpponent: false,
      everAbxFromOpponent: false,
      hasAsplenia: false,
      hasSTD: false,
      hcap: false,
      tbMiliaryUnlocked: false,
      tbMiliaryBonusApplied: false,
      salmTravelBonusApplied: false,
      immuneDeficit: false,
      animalContact: false,
      reptileContact: false,
      comboNextTargets: [],
      lungComboNextTargets: [],
      everAbxResolvedFromOpponent: false,
      drainageISOffset: 0,
    },
    isAI: false,
  };
}

const CHLAM_ID   = "CHLAM"; // 非クラミジアトラコマチス（id が違えばここを修正）
const CANDIDA_ID = "CAND";  // カンジダ（id が違えばここを修正）
const PEPT_ID    = "PEPTO";  // ペプトストレプトコッカス

// ★ CNS で効果を認める ABX の ID 一覧
const CNS_ALLOWED_ABX = new Set<string>([
  "AMP", "SBT_ABPC", "PIPC", "TAZ_PIPC",
  "CTRX", "CAZ", "CFPM",
  "MEPM",
  "VCM",
  "ANTI_TB",
  "AMPHB","FLCZ",
]);

// カンジダ（CAND の ID は実際の JSON に合わせてください）
const CANDIDA_IDS = new Set<string>(["CAND"]);

// カンピロバクター
const CAMPY_IDS = new Set<string>(["CAMP"]);  // JSON の id に合わせる

// 緑膿菌
const PAE_IDS = new Set<string>(["PAE"]);

// ペプトストレプトコッカス
const PEPT_IDS = new Set<string>(["PEPTO"]);

// --- MAC専用：同一菌スタック数チェック
function countSameSpecies(slot: { infections: Card[] }, speciesId: string): number {
  return (slot?.infections ?? []).filter(ic => ic?.id === speciesId).length;
}

// 結核菌（JSON の id に合わせて必要なら中身を書き換えてください）
const TB_IDS = new Set<string>(["TB"]);
const NTM_IDS = new Set<string>(["NTM"]); // 実際の JSON の id に合わせる

// ★ プレイヤー場に結核菌（TB）がいるかどうか
function hasTbOnField(p: Player): boolean {
  for (const organJP of ORGANS) {
    const slot = p.field[organJP];
    if (!slot || !slot.infections) continue;
    if (slot.infections.some(ic => ic.id === "TB")) {
      return true;
    }
  }
  return false;
}

// --- MAC専用：対象菌が「2枚以上スタック」のときはマクロライド無効
function isMacIneffectiveByStack(abxId: string, speciesId: string, stackCount: number): boolean {
  if (abxId !== "MAC") return false;

  // ★「SPN/HINFの耐性化はやめる」ので削除。
  // ★ MYCO だけ「2枚以上でマクロライド耐性」を残す（あなたの方針に合う）
  if (speciesId !== "MYCO") return false;

  return stackCount >= 2;
}

// --- タグ×スタック数での動的耐性判定
function isResistantByStackAndTags(slot: any, inf: any, abxId: string): boolean {
  const tags = (inf.tags ?? []);
  const stack = countSameSpecies(slot, inf.id);

  // 3枚スタック → 全ABXに対して完全耐性
  if (stack >= 3 && tags.includes("stack_3:RESIST_ALL")) return true;

  // 2枚スタック → VCM以外に耐性（従来の RESIST_ALL_EXCEPT_VCM のみ）
  if (stack >= 2 && tags.includes("stack_2:RESIST_ALL_EXCEPT_VCM")) {
    return abxId !== "VCM";
  }

  // ★ MR-CNS の「スタックで耐性化」は廃止（ここに何も書かない）
  return false;
}

// ★ ESBL （共通で使う）
//   ※ ここで定義することで、validateOrganTargetedSeverity と
//      isResistantBySeverityStates の両方から参照できるようにする
const ESBL_TARGETS = new Set<string>(["ECOLI", "KLEB", "SERR", "ENB", "PROT", "CFRE"]);

// ★ ABX クラス（耐性判定用）
//   ペニシリン系 / セフェム系 / カルバペネム系
const ABX_PEN_CLASS  = new Set<string>(["AMP", "SBT_ABPC", "PIPC", "TAZ_PIPC"]);
const ABX_CEPH_CLASS = new Set<string>(["CEZ", "CMZ", "CTRX", "CAZ", "CFPM"]);
const ABX_CARB_CLASS = new Set<string>(["MEPM"]);

// ✅ 追加：βラクタム判定
const isBetaLactamABX = (abx: any) =>
  ABX_PEN_CLASS.has(abx.id) || ABX_CEPH_CLASS.has(abx.id) || ABX_CARB_CLASS.has(abx.id);

// ✅ AG は antibiotic_cards.json の id が "AG"
const ABX_AG_CLASS = new Set<string>(["AG"]);
const isAminoglycosideABX = (abx: any) => ABX_AG_CLASS.has(abx.id);

// ✅ ESBLでも効く扱いにしたいABX（ゲーム仕様）
const ESBL_BYPASS_ABX_LOCAL = new Set<string>([
  "CMZ",
  "MEPM",
]);

function isResistantBySeverityStates(
  slot: { infections: Card[]; states?: Card[] },
  inf: Card,
  abxId: string
): boolean {
  const states = slot.states ?? [];
  const stateIds = new Set(states.map(s => s.id));

  // ESBL: 対象菌
  if (stateIds.has("SEV_ESBL") && ESBL_TARGETS.has(inf.id)) {
    // ✅ ESBL貫通ABXは耐性にしない
    if (ESBL_BYPASS_ABX_LOCAL.has(abxId)) return false;

    // それ以外のペニシリン/セフェム系は耐性
    if (ABX_PEN_CLASS.has(abxId) || ABX_CEPH_CLASS.has(abxId)) {
      return true;
    }
  }

  return false;
}

// ★ AG＋βラクタムコンボ：相手の感染手札を全てメディカルペール
function applyAgBetaComboDiscardAll(next: Game, actorIdx: 0 | 1, lang: "ja" | "en") {
  const targetIdx = (1 - actorIdx) as 0 | 1;
  const target = next.players[targetIdx];
  const hand = target.hand ?? [];

  const kept: Card[] = [];
  const removed: Card[] = [];

  for (const c of hand) {
    if (c?.type === "infection") removed.push(c);
    else kept.push(c);
  }

  if (removed.length === 0) {
    next.log.push(
  lang === "en"
    ? "Aminoglycoside (AG) combo: no infection cards in opponent's hand → no effect"
    : "アミノグリコシド（AG）併用：相手手札に感染カードが無く不発"
);
    target.hand = kept;
    return;
  }

  target.hand = kept;
  target.discard.push(...removed);

  next.log.push(
  lang === "en"
    ? `Aminoglycoside (AG): moved all ${removed.length} infection card(s) from opponent's hand to discard`
    : `アミノグリコシド（AG）：相手の手札の感染カード ${removed.length}枚を全てメディカルペールへ`
);
}

// ✅ ESBL対象（あなたのSEV_ESBLのbyTaxonAnyOfに対応）
const ESBL_TARGET_IDS = new Set<string>([
  "ECOLI", "KLEB", "SERR", "ENB", "PROT",
]);

/**
 * ✅ 感染が消えた結果、臓器ターゲット state が「適応ゼロ」になったら自動除去
 * 対象：
 *  - SEV_ABSCESS：その臓器の感染が0なら除去
 *  - STATE_MIX：その臓器の感染が0なら除去
 *  - SEV_ESBL：その臓器に ESBL対象菌が0なら除去
 *
 * 戻り値：除去した state 枚数
 */
function cleanupOrphanedOrganStates(
  owner: Player,
  organJP: string,
  slot: any,
  log?: string[],
  lang: "ja" | "en" = "ja"
): number {
  const states: any[] = Array.isArray(slot?.states) ? slot.states : [];
  if (states.length === 0) return 0;

  const infections: any[] = Array.isArray(slot?.infections) ? slot.infections : [];
  const infCount = infections.length;

  const hasEsblTarget = infections.some(ic => ESBL_TARGET_IDS.has(String(ic?.id ?? "")));

  const removed: any[] = [];
  const kept: any[] = [];

  for (const st of states) {
    const sid = String(st?.id ?? "");

    // ① 膿瘍化：感染が0なら意味がないので消す
    if (sid === "SEV_ABSCESS") {
      if (infCount === 0) {
        removed.push(st);
        continue;
      }
    }

    // ② 混合感染：感染が0なら意味がないので消す
    if (sid === "STATE_MIX") {
      if (infCount === 0) {
        removed.push(st);
        continue;
      }
    }

    // ③ ESBL：対象菌が0なら消す（感染が0でもここで消える）
    if (sid === "SEV_ESBL") {
      if (!hasEsblTarget) {
        removed.push(st);
        continue;
      }
    }

    kept.push(st);
  }

  if (removed.length > 0) {
    slot.states = kept;
    owner.discard.push(...removed);

    if (log) {
      log.push(
  lang === "en"
    ? `🧹 ${owner.name}'s ${organJP}: removed ${removed
        .map(s => s.name ?? s.id ?? "Unknown")
        .join(" / ")} because no applicable infections remain`
    : `🧹 ${owner.name} の ${organJP}：適応感染が無くなったため ` +
        removed.map(s => s.name ?? s.id ?? "不明").join(" / ") +
        " を除去"
);
    }
  }

  return removed.length;
}

// ★ 抗菌薬効果の本体ロジック
//  - target: 感染している側のプレイヤー（ABXを食らう側）
//  - abx   : 発動したABXカード
//  - log   : ログ配列
function resolveABX(target: Player, abx: Card, log: string[], lang: "ja" | "en") {
  const abxName = abx.name ?? "不明ABX";
  let totalRemoved = 0;

  // ★ 相手がどんなABXでも1回撃ったら必ず立つフラグ（CDI用）
  if (!target.flags) target.flags = {} as any;
  target.flags.everAbxFromOpponent = true;

  // ✅ 追加：相手のABXが「効果処理まで到達」した履歴（不発でも true）
  //    PAEの感染許可で使う
  (target.flags as any).everAbxResolvedFromOpponent = true;

  const isAntiTb  = abx.id === "ANTI_TB";
  const isAntiNtm = abx.id === "ANTI_NTM";

  // ================================
  // ① 抗結核薬 / 抗非結核性抗酸菌薬：TB / NTM を全て除去
  // ================================
  if (isAntiTb || isAntiNtm) {
    for (const organJP of ORGANS) {
      const slot = target.field[organJP];
      if (!slot || !slot.infections || slot.infections.length === 0) continue;

      const survived: Card[] = [];
      const removedThisOrgan: string[] = [];

      for (const inf of slot.infections) {
        const id = inf.id as string;

        const isTbTarget  = isAntiTb  && TB_IDS.has(id);  // TB_IDS = new Set(["TB"])
        const isNtmTarget = isAntiNtm && NTM_IDS.has(id); // NTM_IDS = new Set(["NTM", ...])

        if (isTbTarget || isNtmTarget) {
          removedThisOrgan.push(inf.name ?? id);
          totalRemoved++;
        } else {
          survived.push(inf);
        }
      }

      if (removedThisOrgan.length > 0) {
        slot.infections = survived;

// ✅ 追加：感染が減った臓器の state を掃除
cleanupOrphanedOrganStates(target, organJP, slot, log, lang);

        log.push(
          `💊 ABX『${abxName}』: ${organJP} から ${removedThisOrgan.join(
            " / "
          )} を全て除去`
        );
      }
    }

    if (totalRemoved === 0) {
      log.push(
        `💊 ABX『${abxName}』は有効な結核/NTM感染がなく不発（除去0枚）`
      );
    } else {
      if (!target.flags) target.flags = {} as any;
      target.flags.everEffectiveAbxFromOpponent = true;
    }
    return totalRemoved;
  }

  // ================================
  // ② 通常の ABX：全臓器を走査して、各臓器ごとに
  //    「感受性のある同一菌種を1枚ずつ除去」
  // ================================
  for (const organJP of ORGANS) {
    const slot = target.field[organJP];
    if (!slot || !slot.infections || slot.infections.length === 0) continue;

    const organCode = ORG_JP_TO_CODE[organJP];

    const survived: Card[] = [];
    const removedNames: string[] = [];
    const alreadyRemovedIds = new Set<string>(); // 同じ臓器内では「同一菌種1枚だけ」除去

    for (const inf of slot.infections) {
      const infId = inf.id as string;
      // ✅ この臓器内の同一菌スタック数（require/特殊ルールで使い回す）
const stackCount = countSameSpecies(slot, infId);
      let susceptible = true;

      // 0) CNS は CNS_ALLOWED_ABX 以外は即 NG
      if (organCode === "CNS" && !CNS_ALLOWED_ABX.has(abx.id as string)) {
        susceptible = false;
      }

       // 1) ベースの感受性（※SPN/HINFの擬似耐性化は廃止：speciesKeyは常にinfId）
if (susceptible) {
  const speciesKey = infId;

// この臓器スロットに乗っている state（ESBL）を渡す
const extraStateIds = (slot.states ?? []).map((s: any) => String(s?.id ?? ""));

// ✅ サルモネラ：渡航歴がある時だけ腸チフス相当の状態を ABX 判定に渡す
//   - ここでは「感染している側(target)の渡航歴」を採用
if (infId === "SALM" && !!target.flags?.hasOverseasTravel) {
  if (!extraStateIds.includes("STATE_TYPHOID")) extraStateIds.push("STATE_TYPHOID");
}

// 通常感染カードは “Infection” 用の判定関数を使う
susceptible = isAbxEffectiveAgainstInfection(
  abx.id as string,
  speciesKey,
  organJP,
  extraStateIds,
  stackCount
);
}

      // 2) MAC：同一菌2枚以上スタックでマクロライド無効
      if (susceptible) {
  if (isMacIneffectiveByStack(abx.id as string, infId, stackCount)) {
    susceptible = false;
  }
}
      // 2.5) バクテロイデス・フラジリス：
      //      同一臓器に BFRAG が2枚以上スタックしている場合、
      //      クリンダマイシン(CLDM)は無効
      if (susceptible && abx.id === "CLDM" && infId === "BFRAG") {
  if (stackCount >= 2) {
    susceptible = false;
  }
}

      // 3) 重症化状態（ESBL ）による耐性
      //    ※ファイル上部で定義済みの isResistantBySeverityStates を使う
      if (susceptible) {
        if (isResistantBySeverityStates(slot as any, inf as any, abx.id as string)) {
          susceptible = false;
        }
      }

      // 4) stack タグ（stack_3:RESIST_ALL / stack_2:RESIST_ALL_EXCEPT_VCM）による耐性
      if (susceptible) {
        if (isResistantByStackAndTags(slot, inf, abx.id as string)) {
          susceptible = false;
        }
      }

      // 5) MRSA特殊ルール：
      //    黄色ブドウ球菌（SAUR）が同一臓器で2枚以上スタックしている場合は
      //    「MRSA」とみなし、バンコマイシン(VCM)以外の ABX では効かない
      if (susceptible) {
  if (infId === "SAUR" && stackCount >= 2) {
    if (abx.id !== "VCM") {
      susceptible = false;
    }
  }
}

      // === 最終判定 ===
      if (susceptible && !alreadyRemovedIds.has(infId)) {
        alreadyRemovedIds.add(infId);
        removedNames.push(inf.name ?? String(infId));
        totalRemoved++;
        // この1枚は除去（survived には入れない）
      } else {
        survived.push(inf);
      }
    }

    if (removedNames.length > 0) {
      slot.infections = survived;

// ✅ 追加：感染が減った臓器の state を掃除
cleanupOrphanedOrganStates(target, organJP, slot, log, lang);

      log.push(
  lang === "en"
    ? `💊 ABX "${abxName}": removed 1 each of ${removedNames.join(" / ")} from ${organJP}`
    : `💊 ABX『${abxName}』: ${organJP} から ${removedNames.join(" / ")} を1枚ずつ除去`
);
    }
  }

  if (totalRemoved === 0) {
    log.push(
  lang === "en"
    ? `💊 ABX "${abxName}" had no valid infection targets (0 removed)`
    : `💊 ABX『${abxName}』は有効な感染がなく不発（除去0枚）`
);
  } else {
    if (!target.flags) target.flags = {} as any;
    target.flags.everEffectiveAbxFromOpponent = true;
  }
  return totalRemoved;
}

class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  { hasError: boolean; msg?: string }
> {
  constructor(props: any) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError(err: any) {
    return { hasError: true, msg: err?.message ?? String(err) };
  }
  componentDidCatch(err: any, info: any) {
    console.error("ErrorBoundary caught", err, info);
  }
  render() {
    if (this.state.hasError) {
      return (
        <div className="p-4 border rounded bg-red-50">
          <div className="font-bold text-red-700">画面で例外が発生しました</div>
          <div className="text-sm text-red-700/80 break-all">{this.state.msg}</div>
          <div className="text-xs mt-2">コンソールに詳細を出力しました。</div>
        </div>
      );
    }
    return this.props.children as any;
  }
}

export default function App() {
  // Ctrl+F: ID_SCALED_LAYER
  const BASE_W = 1280;
  const BASE_H = 720;

  // Ctrl+F: PLAYER_NAME_STATE
const [playerName, setPlayerName] = useState<string>(() => {
  return (localStorage.getItem(LS_PLAYER_NAME) ?? "").trim();
});
const [nameError, setNameError] = useState<string>("");

  const [mode, setMode] = useState<AppMode>("BOOT");

    // Ctrl+F: ID_SCALED_LAYER
  const canvasRef = useRef<HTMLDivElement | null>(null);
  const [scale, setScale] = useState(1);

  useLayoutEffect(() => {
    const el = canvasRef.current;
    if (!el) return;

    const recalc = () => {
      const vw = el.clientWidth;
      const vh = el.clientHeight;
      if (!vw || !vh) return;

      const s = Math.min(vw / BASE_W, vh / BASE_H);
      setScale(s);
    };

    recalc();

    // ✅ 初回に 0 サイズを引いた時の保険（次フレームでも計算）
    const raf = requestAnimationFrame(() => recalc());

    window.addEventListener("resize", recalc);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", recalc);
    };
  }, []);

// =========================
// Ctrl+F: MODE_JUMP_TRACER
// TITLE へ“勝手に戻された”瞬間を stack trace で可視化
// =========================
const prevModeRef = useRef<AppMode>("BOOT");

useEffect(() => {
  const prev = prevModeRef.current;

  // ✅ BOOT→TITLE みたいな正規遷移は除外
  const legit =
    (prev === "BOOT" && mode === "TITLE") ||
    (prev === "TITLE" && mode === "TITLE");

  if (!legit && mode === "TITLE" && prev !== "TITLE") {
    console.error("[ModeJump] FORCED TITLE", { prev, mode });
    console.trace("[ModeJump] stack");
  }

  prevModeRef.current = mode;
}, [mode]);

  const openingBgmRef = useRef<HTMLAudioElement | null>(null);
const uiTapRef = useRef<HTMLAudioElement | null>(null);
const [audioUnlocked, setAudioUnlocked] = useState<boolean>(() => {
  return localStorage.getItem(LS_AUDIO_UNLOCKED) === "1";
});

// ==============================
// Ctrl+F: BABEL_BGM_IMPL
// BABEL専用BGM（BGM_MAP.babel）
// ==============================
const babelBgmRef = useRef<HTMLAudioElement | null>(null);
const babelBgmKeyRef = useRef<string | null>(null); // ✅ 追加：今鳴らしてるBABEL BGMキー

function ensureBabelBgm() {
  if (babelBgmRef.current) return babelBgmRef.current;

  // 初期srcはとりあえず babel を入れておく（後で差し替える）
  const src = BGM_MAP["babel"];
  if (!src) {
    console.warn("[BABEL_BGM] missing BGM_MAP['babel']");
    return null;
  }

  const a = new Audio(src);
  a.loop = true;
  (a as any).playsInline = true;
  babelBgmRef.current = a;
  babelBgmKeyRef.current = "babel";
  return a;
}

function playBabelBgmByKey(key: string) {
  // ✅ 競合防止：TITLEのBGMと通常BGMを止める（あなたの方針そのまま）
  try { stopOpeningBgm?.(); } catch {}
  try { stopBgm?.(); } catch {}

  const a = ensureBabelBgm();
  if (!a) return;

  const src = BGM_MAP[key];
  if (!src) {
    console.warn(`[BABEL_BGM] missing BGM_MAP['${key}']`);
    return;
  }

  // ✅ すでに同じキーが鳴ってるなら何もしない（巻き戻り防止）
  if (babelBgmKeyRef.current === key && !a.paused && !a.ended) {
    a.volume = bgmVolume; // 設定反映だけはする
    return;
  }

  // ✅ キーが変わるならsrc差し替え → 再生し直し
  babelBgmKeyRef.current = key;

  try {
    a.pause();
    try { a.currentTime = 0; } catch {}
    // src差し替え（iOS対策で load() も呼ぶ）
    a.src = src;
    try { a.load(); } catch {}
  } catch {}

  a.loop = true;
  a.volume = bgmVolume;
  a.play().catch((e) => console.warn("[BABEL_BGM] play failed:", e));
}

// ✅ 互換：既存呼び出しが残ってても動くように
function playBabelBgm() {
  playBabelBgmByKey("babel");
}

function stopBabelBgm() {
  const a = babelBgmRef.current;
  if (!a) return;
  try {
    a.pause();
    a.currentTime = 0;
  } catch {}
  // キーは維持でもOKだが、止めたらnullにするならこっち
  // babelBgmKeyRef.current = null;
}

// Ctrl+F: MODE_REF
const modeRef = useRef<AppMode>(mode);
useEffect(() => {
  modeRef.current = mode;
}, [mode]);

// Ctrl+F: SET_MODE_TRACE
const setModeTrace = (next: AppMode, reason?: string) => {
  const from = modeRef.current;
  console.log("[setMode]", { from, to: next, reason });

  // ★TITLEへ飛ぶ瞬間はスタックを必ず出す（犯人特定用）
  if (next === "TITLE") {
    console.trace("[TRACE] setMode('TITLE')", { from, reason });
  }

  setMode(next);
};

const [battleSessionId, setBattleSessionId] = useState(0);
// Ctrl+F: BABEL_CUTSCENE_STEP
const [babelCutsceneStep, setBabelCutsceneStep] = useState<number>(0);

// ==============================
// Ctrl+F: BABEL_PROGRESS_SAFELOAD
// ==============================
function clampInt(v: any, min: number, max: number) {
  const n = Number(v);
  if (!Number.isFinite(n)) return min;
  const i = Math.floor(n);
  return Math.min(max, Math.max(min, i));
}

function normalizeBabelProgress(rawObj: any): BabelProgress {
  // ✅ maxCleared は 0..MAX_BABEL_FLOORS に強制
  const maxCleared = clampInt(rawObj?.maxCleared, 0, MAX_BABEL_FLOORS);

  return {
    maxCleared,
    seenIntro: !!rawObj?.seenIntro,
    seenOutro: !!rawObj?.seenOutro,
    gotSpecial30: !!rawObj?.gotSpecial30,
    gotSpecial31: !!rawObj?.gotSpecial31,
  };
}

const [babelProgress, setBabelProgress] = useState<BabelProgress>(() => {
  try {
    const raw = localStorage.getItem(LS_BABEL_PROGRESS);
    if (!raw) {
      return { maxCleared: 0, seenIntro: false, seenOutro: false, gotSpecial30: false, gotSpecial31: false };
    }
    const j = JSON.parse(raw);
    return normalizeBabelProgress(j);
  } catch {
    return { maxCleared: 0, seenIntro: false, seenOutro: false, gotSpecial30: false, gotSpecial31: false };
  }
});

// ==============================
// Ctrl+F: BABEL_PROGRESS_PERSIST_SAFE
// ==============================
useEffect(() => {
  try {
    // ✅ 保存する直前に必ず正規化（壊れた値の永続化を防ぐ）
    const safe = normalizeBabelProgress(babelProgress);
    localStorage.setItem(LS_BABEL_PROGRESS, JSON.stringify(safe));
  } catch {}
}, [babelProgress]);

type BabelDialogKind = null | "INTRO" | "OUTRO";
const [babelDialog, setBabelDialog] = useState<BabelDialogKind>(null);

type BabelCutsceneKind = null | "ENTER" | "PRE_30" | "PRE_31"|"POST_30" | "POST_31";
const [babelCutscene, setBabelCutscene] = useState<BabelCutsceneKind>(null);

// Ctrl+F: AUDIO_SETTINGS_STATE
const [bgmVolume, setBgmVolume] = useState<number>(() => {
  const v = Number(localStorage.getItem("LS_BGM_VOL") ?? "0.8");
  return Number.isFinite(v) ? Math.min(1, Math.max(0, v)) : 0.8;
});
const [seVolume, setSeVolume] = useState<number>(() => {
  const v = Number(localStorage.getItem("LS_SE_VOL") ?? "0.8");
  return Number.isFinite(v) ? Math.min(1, Math.max(0, v)) : 0.8;
});

// ==============================
// Ctrl+F: BABEL_TOAST
// BABELで一文だけ出す通知（特別報酬など）
// ==============================
const [babelToast, setBabelToast] = useState<string | null>(null);

useEffect(() => {
  if (!babelToast) return;
  const t = window.setTimeout(() => setBabelToast(null), 2500);
  return () => window.clearTimeout(t);
}, [babelToast]);

// Ctrl+F: BABEL_BGM_SWITCH
useEffect(() => {
  // BABEL以外に出たらBABEL BGMは止める（好みで）
  if (mode !== "BABEL") {
    stopBabelBgm();
    return;
  }

  // ✅ 30/31カットシーン中だけ別BGM
  // BGM_MAP に "babel_pre_30" / "babel_pre_31" を用意する想定
  if (babelCutscene === "PRE_30") {
    playBabelBgmByKey("babel_pre_30");
    return;
  }
  if (babelCutscene === "PRE_31") {
    playBabelBgmByKey("babel_pre_31");
    return;
  }

  // 通常のBABEL画面
  playBabelBgmByKey("babel");
}, [mode, babelCutscene, bgmVolume]);

// Ctrl+F: TRACE_BABEL_CUTSCENE_SET
const setBabelCutsceneTrace = (v: BabelCutsceneKind, reason?: string) => {
  console.log("[BABEL] setBabelCutscene", { v, reason, mode: modeRef.current });
  console.trace("[BABEL] stack");
  setBabelCutscene(v);
};

function getBabelCutsceneBg(kind: BabelCutsceneKind | null): string {
  switch (kind) {
    case "ENTER":
      return IMG_BABEL_BG_ENTER;
    case "PRE_30":
      return IMG_BABEL_BG_30;
    case "PRE_31":
      return IMG_BABEL_BG_31;

    // ✅ POSTも「背景あり」で出す（同じ背景でOKならこれが一番安全）
    case "POST_30":
      return lang === "en" ? withBase("assets/ui/en/stage-B2a.webp") : IMG_BABEL_BG_30_back;
    case "POST_31":
      return lang === "en" ? withBase("assets/ui/en/stage-B3a.webp") : IMG_BABEL_BG_31_back;

    default:
      return IMG_BABEL_BG_ENTER;
  }
}

// カットシーン後に開始する階（ENTERはnull）
const babelCutsceneNextFloorRef = useRef<number | null>(null);

// 直前に選んだ階と勝敗を保持（REWARD後に使う）
const babelSelectedFloorRef = useRef<number>(1);
const lastDidWinRef = useRef<boolean>(false);

  const [bgmUnlocked, setBgmUnlocked] = useState(false);
  // Ctrl+F: TITLE_REVEALED
  const [titleRevealed, setTitleRevealed] = useState(false);

  // Ctrl+F: STORY_STATE
const [storyId, setStoryId] = useState<"WEEK1" | "WEEK2">("WEEK1");
const [loopCount, setLoopCount] = useState<number>(() => {
  const n = Number(localStorage.getItem(LS_LOOP_COUNT) ?? "0");
  return Number.isFinite(n) ? n : 0;
});

// ==============================
// 確認ダイアログ（はじめから用）
// ==============================
const [confirmOpen, setConfirmOpen] = useState(false);
const [confirmMessage, setConfirmMessage] = useState("");
const confirmYesRef = useRef<null | (() => void)>(null);

function openConfirm(msg: string, onYes: () => void) {
  setConfirmMessage(msg);
  confirmYesRef.current = onYes;
  setConfirmOpen(true);
}
function closeConfirm() {
  setConfirmOpen(false);
  setConfirmMessage("");
  confirmYesRef.current = null;
}

// Ctrl+F: LOOPCOUNT_PERSIST
useEffect(() => {
  try { localStorage.setItem(LS_LOOP_COUNT, String(loopCount ?? 0)); } catch {}
}, [loopCount]);

// Ctrl+F: STORY_RESET_KEY
const [storyResetKey, setStoryResetKey] = useState<number>(0);

// Ctrl+F: ON_JUMP_STORY
const onJumpStory = (to: "WEEK1" | "WEEK2", nodeId: string, opts?: StoryJumpOptions) => {
  // ✅ 追加：最後に遊んでた週を更新（W2→W1分岐の本丸）
  setLastActiveStoryId(to);

  // ① jump情報保存
  try {
    localStorage.setItem(
      "icg_story_jump_v1",
      JSON.stringify({
        to,
        nodeId,
        bumpLoop: !!opts?.bumpLoop,
        carry: (opts as any)?.carry ?? null,
        t: Date.now(),
      })
    );
  } catch {}

  if (opts?.bumpLoop) setLoopCount((v) => v + 1);

  setStoryResetKey((k) => k + 1);
  setStoryId(to);
  setMode("STORY");
};

// ===== Boot / Title flow =====
// 例：show/fade から変更
const [bootPhase, setBootPhase] = useState<"in" | "hold" | "out">("in");
const [titleLogoVisible, setTitleLogoVisible] = useState(false);
const [playerNameDraft, setPlayerNameDraft] = useState("");

// Ctrl+F: EASY_MODE_STATE
const [difficultyMode, setDifficultyMode] = useState<DifficultyMode>(() => {
  const raw = localStorage.getItem(LS_DIFFICULTY_MODE);
  if (raw === "easy" || raw === "normal" || raw === "hard" || raw === "story") {
    return raw;
  }
  return localStorage.getItem(LS_EASY_MODE) === "1" ? "easy" : "normal";
});

const [lang, setLang] = useState<Lang>(() => {
  const saved = localStorage.getItem(LS_LANG);
  return saved === "en" ? "en" : "ja";
});

useEffect(() => {
  localStorage.setItem(LS_LANG, lang);
}, [lang]);

// 既存コード互換用
const isEasyModeOn = difficultyMode === "easy" || difficultyMode === "story";

const getIsLimit = (mode: DifficultyMode): number => {
  return mode === "story" ? 5 : 15;
};

const isLimit = difficultyMode === "story" ? 5 : 15;

// 2週目判定（loopCount宣言より後に置いたのでts(2448)は消える）
const isLoop2 =
  localStorage.getItem("LS_W1_COMPLETED") === "1";

useEffect(() => {
  if (mode !== "TITLE") setTitleRevealed(false);
}, [mode]);

const LS_LAST_ACTIVE_STORY = "icg_last_active_story_v1"; // "WEEK1" | "WEEK2"

function setLastActiveStoryId(sid: "WEEK1" | "WEEK2") {
  try { localStorage.setItem(LS_LAST_ACTIVE_STORY, sid); } catch {}
}
function getLastActiveStoryId(): "WEEK1" | "WEEK2" {
  try {
    const v = localStorage.getItem(LS_LAST_ACTIVE_STORY);
    return v === "WEEK2" ? "WEEK2" : "WEEK1";
  } catch {
    return "WEEK1";
  }
}

// =========================
// Ctrl+F: TITLE_LOGO_VISIBLE_EFFECT
// =========================
useEffect(() => {
  if (mode !== "TITLE") {
    setTitleLogoVisible(false);
    return;
  }

  setTitleLogoVisible(false);
  const t = window.setTimeout(() => setTitleLogoVisible(true), 30);

  return () => window.clearTimeout(t);
}, [mode]);

// Ctrl+F: TITLE_ANY_TAP_UNLOCK
function handleAnyTitleTapUnlock() {
  if (modeRef.current !== "TITLE") return;
  if (audioUnlocked) return; // もう解禁済みなら何もしない
  unlockAudioByUserGesture(); // これが「ユーザー操作の中」で呼ばれるのが重要
}

// Ctrl+F: BATTLE_BGM_GUARD
useEffect(() => {
  const inBattleAudioZone = (mode === "BATTLE" || mode === "REWARD");

  if (inBattleAudioZone) {
    // ✅ 競合防止：TITLE/BABEL の音は必ず止める
    stopOpeningBgm();
    stopBabelBgm();
    return;
  }

  // ✅ バトル系ゾーンを抜けた時だけ止める（報酬中は止めない）
  stopBgm();
  battleBgmStartedKeyRef.current = null;
}, [mode]);


// ✅ 表示用：現在バトルで使っている stageId（ref じゃなく state で持つ）
const [activeStageId, setActiveStageId] = useState<number>(0);

// Ctrl+F: ACTIVE_STAGE_ID_REF_FOR_BGM
const activeStageIdRef = React.useRef<number>(0);
useEffect(() => {
  activeStageIdRef.current = activeStageId;
}, [activeStageId]);

// ✅ バトルごとの強制再マウント用
const [battleMountKey, setBattleMountKey] = useState<number>(0);

// Ctrl+F: BABEL_LEAVE_CLEANUP
useEffect(() => {
  if (mode === "BABEL") return;

  // ✅ BABEL以外にいる間は、BABEL系UI残骸を全消し（戦闘/デッキ構築/報酬で再表示事故を防ぐ）
  setBabelCutscene(null);
  setBabelCutsceneStep(0);
  setBabelDialog(null);
}, [mode]);

// Ctrl+F: BABEL_ENTER_ALWAYS
useEffect(() => {
  if (mode !== "BABEL") return;

  // ✅ TITLE→BABEL のときだけ ENTER（毎回）
  if (!babelEnterFromTitleRef.current) return;

  setBabelCutsceneStep(0);
  setBabelCutscene("ENTER");

  // ✅ ここで必ず消費（次のBABEL復帰で誤爆させない）
  babelEnterFromTitleRef.current = false;
}, [mode]);

/// Ctrl+F: TITLE_BGM
useEffect(() => {
  if (mode !== "TITLE") {
    stopOpeningBgm();
    return;
  }

  // ✅ TITLEに入った瞬間に「自然再生」を試みる（audioUnlocked済みなら通る）
  if (audioUnlocked) {
    playOpeningBgm();
    setBgmUnlocked(true);
  } else {
    // 未解禁なら「まだ鳴らせない」だけ（初回は後述のBOOTタップ等で解禁させる）
    setBgmUnlocked(false);
  }
}, [mode, audioUnlocked]);

// Ctrl+F: TITLE_BGM_AUTOFIRE_REF
const titleBgmAutofiredRef = useRef<boolean>(false);

// ✅ 音量変更を即反映（TITLE滞在中）
useEffect(() => {
  if (mode !== "TITLE") return;
  if (!openingBgmRef.current) return;
  openingBgmRef.current.volume = bgmVolume;
}, [bgmVolume, mode]);

// ✅ 音量変更を即反映（BABEL滞在中）
useEffect(() => {
  if (mode !== "BABEL") return;
  if (!babelBgmRef.current) return;
  babelBgmRef.current.volume = bgmVolume;
}, [bgmVolume, mode]);

// Ctrl+F: BOOT_FLOW
useEffect(() => {
  if (mode !== "BOOT") return;

  // ✅ BOOT開始時点で、過去のBOOTタイマーを全殺し＆無効化
  clearBootTimers();

  // ✅ 今回のBOOTセッション用トークン（これ以外は発火させない）
  const token = bootTokenRef.current;

  // 初期化
  setBootPhase("in");

  const FADE_IN_MS  = 500;
  const HOLD_MS     = 1500;
  const FADE_OUT_MS = 700;

  const guard = (fn: () => void) => {
  // ✅ 1) token が違えば無視
  if (bootTokenRef.current !== token) return;

  // ✅ 2) 「いま実際に BOOT 中」じゃなければ無視（幽霊タイマー完全封殺）
  if (modeRef.current !== "BOOT") return;

  fn();
};

  const t1 = window.setTimeout(() => guard(() => setBootPhase("hold")), FADE_IN_MS);
  const t2 = window.setTimeout(() => guard(() => setBootPhase("out")),  FADE_IN_MS + HOLD_MS);
  const t3 = window.setTimeout(
  () => guard(() => setModeTrace("TITLE", "BOOT_FLOW t3")),
  FADE_IN_MS + HOLD_MS + FADE_OUT_MS
);

  bootTimersRef.current = [t1, t2, t3];

  return () => clearBootTimers();
}, [mode]);

const bootTimersRef = useRef<number[]>([]);

// Ctrl+F: BOOT_TOKEN_REF
const bootTokenRef = useRef(0);

// Ctrl+F: CLEAR_BOOT_TIMERS
function clearBootTimers() {
  // ✅ これが本丸：過去のBOOTで作られたタイマーを“論理的に全無効化”
  bootTokenRef.current++;

  // ✅ 追跡できているIDも物理的に止める
  for (const t of bootTimersRef.current) window.clearTimeout(t);
  bootTimersRef.current = [];
}

function skipBootToTitle() {
  // ✅ 先に幽霊タイマーを全殺し（この順番が重要）
  clearBootTimers();

  playUiTap(seVolume);

  if (!audioUnlocked) {
    localStorage.setItem(LS_AUDIO_UNLOCKED, "1");
    setAudioUnlocked(true);
  }

  try {
    const a = ensureOpeningBgm();
    a.volume = bgmVolume;
    a.play().catch(() => {});
  } catch {}

  setBootPhase("out");
  setModeTrace("TITLE", "skipBootToTitle()");
}

useEffect(() => {
  ensureStarterInitialized();
}, []);

// セーブ有無（唯一の真実：storyStorage）
const [hasSaveW1, setHasSaveW1] = useState<boolean>(() => !!loadStoryState("WEEK1"));
const [hasSaveW2, setHasSaveW2] = useState<boolean>(() => !!loadStoryState("WEEK2"));

function refreshSaveFlags() {
  setHasSaveW1(!!loadStoryState("WEEK1"));
  setHasSaveW2(!!loadStoryState("WEEK2"));
}

// ✅ TITLEに入った瞬間：描画前にセーブ有無を確定
useLayoutEffect(() => {
  if (mode !== "TITLE") return;
  refreshSaveFlags();
}, [mode]);

// ✅ ロゴ演出後に表示を切り替える場合も：描画前に確定
useLayoutEffect(() => {
  if (mode !== "TITLE") return;
  if (!titleRevealed) return;
  refreshSaveFlags();
}, [mode, titleRevealed]);

function markBooted() {
  localStorage.setItem(LS_HAS_BOOTED, "1");
}

// ===== Title actions =====
function startNewWeek1() {
  clearBootTimers(); // ★追加：BOOT残骸でTITLEへ戻される事故防止
  clearStoryState("WEEK1");
  setHasSaveW1(false);
  setStoryResetKey(k => k + 1);
  setStoryId("WEEK1");
  setLastActiveStoryId("WEEK1");
  setMode("STORY");
}

function startNewWeek2() {
  clearBootTimers(); // ★追加
  clearStoryState("WEEK2");
  setHasSaveW2(false);
  setStoryResetKey(k => k + 1);
  setStoryId("WEEK2");
  setLastActiveStoryId("WEEK2");
  setMode("STORY");
}

function continueWeek(sid: "WEEK1" | "WEEK2") {
  clearBootTimers(); // ★追加：押してもTITLEのまま対策（残骸タイマーkill）
  const saved = loadStoryState(sid);
  refreshSaveFlags();

  if (!saved) {
    if (sid === "WEEK1") startNewWeek1();
    else startNewWeek2();
    return;
  }

  setStoryId(sid);
  setLastActiveStoryId(sid);
  setStoryResetKey(k => k + 1);
  setMode("STORY");
}

function getBabelStageId(floor: number): number {
  // ★ここはあなたの stage 設計に合わせて決める必要がある。
  // まずは「2001〜2031」をバベル用ステージIDにする、という仮置きで動かす。
  return 2000 + floor;
}

function startBattleFromBabel(floor: number) {
  if (isInputBlockedNow()) return;
  if (pendingBattle) return;

  const f = Math.max(1, Math.min(MAX_BABEL_FLOORS, floor));

  // ✅ 30F/31F は戦闘前カットシーン（入口だけで処理）
  if (f === 30) {
    babelCutsceneNextFloorRef.current = 30;
    setBabelCutscene("PRE_30");
    setBabelCutsceneStep(0);
    return;
  }
  if (f === 31) {
    babelCutsceneNextFloorRef.current = 31;
    setBabelCutscene("PRE_31");
    setBabelCutsceneStep(0);
    return;
  }

  // ✅ 通常階は本体へ
  startBattleFromBabelCore(f);
}

function startBattleFromBabelCore(floor: number) {
  if (isInputBlockedNow()) return;
  // ✅ 返り先は必ずBABEL
  rewardReturnRef.current = "BABEL";

  // ✅ 残骸掃除
  setBabelCutscene(null);
  setBabelCutsceneStep(0);
  setBabelDialog(null);

  const f = Math.max(1, Math.min(MAX_BABEL_FLOORS, floor));
  const maxUnlock = (babelProgress.maxCleared ?? 0) + 1;

  if (f > maxUnlock) {
    playUiTap(seVolume);
    return;
  }

  babelSelectedFloorRef.current = f;

  const stageId = getBabelStageId(f);

  const st = getStage(stageId);
  const enemyId = String(st.enemyDeckId ?? "").trim();
  if (!enemyId) {
    console.warn("[BABEL] missing enemyDeckId for stage:", stageId, st);
    playUiTap(seVolume);
    return;
  }

  const req: BattleRequest = { enemyId, stageId, convo: "babel" } as any;

  battleOriginRef.current = "BABEL";
  battleResultCbRef.current = null;
  storyBattleResultCbRef.current = null;
  activeBattleReqRef.current = req;

  setIntroBanner(`{lang === "en" ? "Tower of Babel" : "バベルの塔"} ${f}F`);
  setActiveStageId(stageId);
  setBattleMountKey(k => k + 1);

  deckbuildReturnRef.current = "BABEL";
  setPendingBattle(req);
  queuedBattleRef.current = null;

  setMode("DECKBUILD");
}

function startBattleFromKarteko(stageId: number) {
  if (isInputBlockedNow()) return;
  if (isKartekoInputBlockedNow()) return;
  if (pendingBattle) return;

  const st = getStage(stageId);
  const enemyId = String(st.enemyDeckId ?? "").trim();
  if (!enemyId) {
    console.warn("[KARTEKO] missing enemyDeckId for stage:", stageId);
    return;
  }

  const req: BattleRequest = {
    enemyId,
    stageId,
    convo: "karteko",
  } as any;

  battleOriginRef.current = "KARTEKO";
  rewardReturnRef.current = "KARTEKO";
  battleResultCbRef.current = null;
  storyBattleResultCbRef.current = null;
  activeBattleReqRef.current = req;

  // ★ Babel導線と揃える
  // introBanner は「文字内容」ではなく「事前演出トリガー」として使う
  setIntroBanner(`KARTEKO:${stageId}`);
  setActiveStageId(stageId);
  setBattleMountKey(k => k + 1);

  deckbuildReturnRef.current = "KARTEKO";
  setPendingBattle(req);
  queuedBattleRef.current = null;
  setMode("DECKBUILD");
}

useEffect(() => { localStorage.setItem("LS_BGM_VOL", String(bgmVolume)); }, [bgmVolume]);
useEffect(() => { localStorage.setItem("LS_SE_VOL", String(seVolume)); }, [seVolume]);

function onPressStartFromTitle() {
  if (!playerName) {
    setPlayerNameDraft("");
    setMode("NAME");
    return;
  }
  if (isLoop2) startNewWeek2();
  else startNewWeek1();
}

function onSubmitName() {
  const nm = (playerNameDraft ?? "").trim();

  if (!nm) {
    setNameError(
  tr(lang, "名前を入力してください（15文字以内）", "Please enter a name (15 characters or less).")
);
    return;
  }

  // ✅ 文字数制限（15文字）
  if (nm.length > 15) {
    setNameError("名前は15文字以内で入力してください。");
    return;
  }

  if (nm === "イッチ") {
    setNameError("「イッチ」は使用できません。別の名前にしてください。");
    return;
  }

  setNameError("");

  // ✅ 保存
  localStorage.setItem(LS_PLAYER_NAME, nm);
  setPlayerName(nm);
  setMode("EASY_PROMPT");
}

function setDifficultyOnly(mode: DifficultyMode) {
  localStorage.setItem(LS_DIFFICULTY_MODE, mode);
  setDifficultyMode(mode);

  // 既存保存との互換
  localStorage.setItem(
    LS_EASY_MODE,
    mode === "easy" || mode === "story" ? "1" : "0"
  );
}

function onChooseDifficulty(mode: DifficultyMode) {
  setDifficultyOnly(mode);
  startNewWeek1();
}

// Ctrl+F: BATTLE_BRIDGE
const battleResultCbRef = useRef<((didWin: boolean) => void) | null>(null);
const battleResolvedRef = useRef<boolean>(false);

// ✅ 追加：ストーリー導線専用（こっちは報酬まで保持して絶対落とさない）
const storyBattleResultCbRef = useRef<((didWin: boolean) => void) | null>(null);

// ★ 追加：開始した戦闘リクエストを保持（pendingBattle は開始時に null になるため）
const activeBattleReqRef = useRef<BattleRequest | null>(null);

// Ctrl+F: BATTLE_ORIGIN_REF
// ✅ 「どこから開始したバトルか」を識別（DeckBuild/Storyなど）
const battleOriginRef = useRef<"STORY" | "DECKBUILD" | "KARTEKO" | "BABEL" | null>(null);

// ✅ DECKBUILDをどこから開いたか（戻り先制御）
const deckbuildReturnRef = useRef<AppMode>("STORY");

// ✅ TITLEからBABELに入った時だけ導入(ENTER)を挟む
const babelEnterFromTitleRef = useRef<boolean>(false);

// ★ 追加：勝敗確定時に表示する結果モーダル用
const [battleResultWinner, setBattleResultWinner] = useState<Winner | null>(null);

// Ctrl+F: REWARD_WINNER_REF
const rewardWinnerRef = useRef<Winner | null>(null);

// ✅ 報酬画面が終わるまで「どこへ戻るか」を保持
type RewardReturn = "KARTEKO" | "STORY" | "BABEL";
const rewardReturnRef = useRef<RewardReturn>("STORY");

// ✅ ストーリー導線の「勝敗」を報酬後に確実に返すためのバッファ
const pendingStoryBattleOutcomeRef = useRef<{ didWin: boolean } | null>(null);

// Ctrl+F: STEP6_GUARD_REF
const lastWinnerSigRef = useRef<string>("");

// =========================
// Ctrl+F: TAP_ONCE_GUARD
// =========================
const tapOnceTsByScopeRef = useRef<Record<string, number>>({});

function tapOnce(fn: () => void, scope: string = "global", windowMs: number = 350) {
  const now = Date.now();
  const last = tapOnceTsByScopeRef.current[scope] ?? 0;
  if (now - last < windowMs) return;
  tapOnceTsByScopeRef.current[scope] = now;
  fn();
}

// =========================
// Ctrl+F: INPUT_ARM_GUARD
// 画面遷移直後の“余韻タップ”が次画面に刺さるのを防ぐ
// =========================
const inputBlockUntilRef = useRef<number>(0);
const [inputShieldVisible, setInputShieldVisible] = useState(false);
const inputShieldTimerRef = useRef<number | null>(null);

function clearInputShieldTimer() {
  if (inputShieldTimerRef.current != null) {
    window.clearTimeout(inputShieldTimerRef.current);
    inputShieldTimerRef.current = null;
  }
}

// =========================
// Ctrl+F: SELECTION_SCREEN_SHIELD
// 選択画面に入った直後だけ、1タップで消える透明シールドを置く
// =========================
const [kartekoSelectionShield, setKartekoSelectionShield] = useState(false);
const [babelSelectionShield, setBabelSelectionShield] = useState(false);

function openKartekoWithShield() {
  setMode("KARTEKO");
}

function openBabelWithShield() {
  setBabelSelectionShield(false);
  setMode("BABEL");
}

function dismissKartekoSelectionShield(e?: any) {
  if (e) {
    markTouch(e);
    e.preventDefault?.();
    e.stopPropagation?.();
  }
  setKartekoSelectionShield(false);
}

function dismissBabelSelectionShield(e?: any) {
  if (e) {
    markTouch(e);
    e.preventDefault?.();
    e.stopPropagation?.();
  }
  setBabelSelectionShield(false);
}

// =========================
// Ctrl+F: KARTEKO_ARM_GUARD
// カルテ庫へ戻った直後だけ、相手選択UIを無効化する
// =========================
const kartekoArmUntilRef = useRef<number>(0);

function armKartekoInput(ms: number = 900) {
  kartekoArmUntilRef.current = Date.now() + ms;
}

function isKartekoInputBlockedNow() {
  return modeRef.current === "KARTEKO" && Date.now() < kartekoArmUntilRef.current;
}

function blockInputFor(ms: number) {
  const until = Date.now() + ms;
  inputBlockUntilRef.current = until;
  setInputShieldVisible(true);

  clearInputShieldTimer();
  inputShieldTimerRef.current = window.setTimeout(() => {
    if (Date.now() >= inputBlockUntilRef.current) {
      setInputShieldVisible(false);
    }
  }, ms + 30);
}

function isInputBlockedNow() {
  return Date.now() < inputBlockUntilRef.current;
}

function swallowBlockedInput(e: React.SyntheticEvent) {
  if (!isInputBlockedNow()) return;
  e.preventDefault();
  e.stopPropagation();
}

useEffect(() => {
  return () => {
    clearInputShieldTimer();
  };
}, []);

// =========================
// Ctrl+F: ON_TITLE_TAP
// =========================
const onTitleTapOnce = () => {
  // ✅ メニュー出現直後の“同一タップの離し”がボタンに刺さるのを防ぐ
  titleMenuArmUntilRef.current = Date.now() + TITLE_MENU_ARM_DELAY_MS;

  setTitleRevealed(true);
  playUiTap(seVolume);
  unlockAudioByUserGesture();
};

  // Story側から要求される“次に開始すべきバトル”
const [pendingBattle, setPendingBattle] = useState<BattleRequest | null>(null);

// ✅ DECKBUILDなどで握り潰さないためのキュー
const queuedBattleRef = useRef<{
  req: BattleRequest;
  onResult: (didWin: boolean) => void;
} | null>(null);

const bgmRef = useRef<HTMLAudioElement | null>(null);
// Ctrl+F: BGM_SUPPRESS_REF
const bgmSuppressedRef = useRef<boolean>(false);
const bgmKeyRef = useRef<string | null>(null);
const lastBgmStartRef = useRef<{ key: string; t: number } | null>(null);

function playBgmOnce(src: string, key: string) {
  const now = Date.now();

  // ✅ 150ms以内の同一key連打は無視（マウント/エフェクト多重対策）
  const last = lastBgmStartRef.current;
  if (last && last.key === key && (now - last.t) < 150) return;
  lastBgmStartRef.current = { key, t: now };

    // ★追加：復帰用に「最後に鳴らすべきBGM」を必ず記録
  {
    const m = modeRef.current;
    const rec = { src: String(src), key: String(key) };
    if (m === "BATTLE" || m === "REWARD") lastBattleBgmRef.current = rec;
    else lastNormalBgmRef.current = rec;
  }

  // 同じBGMを二重起動しない
  if (bgmKeyRef.current === key && bgmRef.current && !bgmRef.current.paused) return;

  // 前のBGMを必ず止める
  if (bgmRef.current) {
    bgmRef.current.pause();
    try { bgmRef.current.currentTime = 0; } catch {}
  }

  const a = new Audio(src);
  a.loop = true;
  a.volume = bgmVolume; // ← ついでに設定画面と一致させる
  (a as any).playsInline = true;

  bgmRef.current = a;
  bgmKeyRef.current = key;

  a.play().catch(() => {});
}

function stopBgm() {
  const a = bgmRef.current;
  if (!a) return;

  // ✅ 止めるだけ。参照は捨てない（復帰のため）
  try { a.pause(); } catch {}

  // ✅ currentTime=0 は好み。ただし復帰したいなら 0 にしない方が自然
  // try { a.currentTime = 0; } catch {}

  // ❌ これをやるから復帰不能になる（絶対に消す）
  // bgmRef.current = null;
  // bgmKeyRef.current = null;
}

function playUiTap(vol?: number) {
  // vol 未指定なら最新 seVolume を使う
  const v = Math.min(1, Math.max(0, Number.isFinite(vol as any) ? (vol as number) : seVolume));

  if (!uiTapRef.current) {
    const a = new Audio(SE_UI_TAP);
    a.volume = v;
    (a as any).playsInline = true;
    uiTapRef.current = a;
  }

  const a = uiTapRef.current!;
  a.volume = v;
  try { a.currentTime = 0; } catch {}
  a.play().catch(() => {});
}

// =========================
// Ctrl+F: SETTINGS_SE_PREVIEW_WEBAUDIO
// 設定画面のSEプレビュー（確実に鳴るやつ）
// =========================
const seCtxRef = useRef<AudioContext | null>(null);
const seLastPreviewAtRef = useRef(0);

function ensureSeAudioContext(): AudioContext | null {
  try {
    const Ctx = (window.AudioContext || (window as any).webkitAudioContext) as any;
    if (!Ctx) return null;
    if (!seCtxRef.current) seCtxRef.current = new Ctx();
    return seCtxRef.current;
  } catch {
    return null;
  }
}

// ✅ “ユーザー操作”の瞬間に呼ぶ（ここが重要）
function resumeSeAudioContextByGesture() {
  const ctx = ensureSeAudioContext();
  if (!ctx) return;
  if (ctx.state === "suspended") {
    ctx.resume().catch(() => {});
  }
}

// ✅ スライダー操作のたびに鳴らす（間引きあり）
function playSePreviewBeep(vol: number) {
  const ctx = ensureSeAudioContext();
  if (!ctx) return;

  // 間引き（連続発火で音が潰れるのを防ぐ）
  const now = Date.now();
  if (now - seLastPreviewAtRef.current < 90) return;
  seLastPreviewAtRef.current = now;

  // suspended のままなら鳴らないので、可能なら起こす
  if (ctx.state === "suspended") {
    // gesture外だとresumeできない環境もあるので、ここは失敗してもOK
    ctx.resume().catch(() => {});
  }

  try {
    const g = ctx.createGain();
    g.gain.value = Math.min(1, Math.max(0, vol)) * 0.6; // ちょい控えめ

    const o = ctx.createOscillator();
    o.type = "sine";
    o.frequency.value = 880; // ピッ

    o.connect(g);
    g.connect(ctx.destination);

    const t0 = ctx.currentTime;
    o.start(t0);
    o.stop(t0 + 0.06); // 60ms

    // 後始末
    o.onended = () => {
      try { o.disconnect(); } catch {}
      try { g.disconnect(); } catch {}
    };
  } catch {}
}

// ✅ タイトルBGM（opening）
function ensureOpeningBgm() {
  if (!openingBgmRef.current) {
    const a = new Audio(BGM_OPENING);
    a.loop = true;
    a.volume = bgmVolume;
    (a as any).playsInline = true;
    openingBgmRef.current = a;
  }
  return openingBgmRef.current!;
}

function playOpeningBgm() {
  if (bgmSuppressedRef.current) {
  console.log("[BGM] playOpeningBgm suppressed");
  return;
}
  const a = ensureOpeningBgm();
  a.volume = bgmVolume;

  // ✅ すでに再生中なら何もしない（タップで巻き戻らない）
  if (!a.paused && !a.ended) return;

  a.play().catch(() => {});
}

function stopOpeningBgm() {
  const a = openingBgmRef.current;
  if (!a) return;
  a.pause();
  try { a.currentTime = 0; } catch {}
}

// =========================
// Ctrl+F: RESOLVE_STAGE_BGM_SRC
// stageからBGM src を確実に引く（key方式も吸収）
// =========================
function resolveStageBgmSrc(stageId: number): string | null {
  try {
    const st = getStage(stageId) as any;

    // 直src or キー候補
    const raw: unknown = st?.bgmSrc ?? st?.bgmPath ?? st?.bgm ?? null;
    if (!raw) return null;

    const s = String(raw);

    // 1) すでにパス/URL/拡張子つき（= 直src）ならそのまま
    // ※ data: や http(s): も許可
    if (
      s.startsWith("http://") ||
      s.startsWith("https://") ||
      s.startsWith("data:audio/") ||
      s.includes("/") ||
      /\.(mp3|wav|ogg|m4a)$/i.test(s)
    ) {
      return encodeURI(s);
    }

    // 2) キー方式（例: "BGM_10" など）なら BGM_MAP から引く
    // BGM_MAP がこのスコープに無いなら import して同名で置くこと
    try {
      const mapped = (BGM_MAP as any)?.[s];
      if (mapped) return encodeURI(String(mapped));
    } catch {
      // ignore
    }

    // 3) ここまで来たら解決できない
    return null;
  } catch {
    return null;
  }
}

// ==============================
// Ctrl+F: BACKGROUND_STOP_BGM
// スマホで「他アプリへ移動 / 画面OFF / タブ裏 / PWAバックグラウンド」になったらBGM停止
// ＋ visible復帰時に戦闘BGMを確実に復帰（iOSの一瞬hidden対策）
// ==============================
useEffect(() => {
  const stopAllBgm = (why?: string) => {
    console.log("[BGM] stopAllBgm", why, {
      hidden: document.hidden,
      vis: document.visibilityState,
      t: Date.now(),
    });

    // stopAllBgm の stopBgm() の直前に追加
{
  const a = bgmRef.current;
  const key = bgmKeyRef.current;
  if (a?.src && key) {
    const rec = { src: String(a.src), key: String(key) };
    lastBattleBgmRef.current = rec; // BATTLE中ならbattleに寄せてもOK
    if (key.startsWith("BATTLE:")) battleBgmSrcRef.current = rec;
  }
}

bgmSuppressedRef.current = true; // ✅ 裏の間は絶対に鳴らさない

stopOpeningBgm();
stopBabelBgm();   // ✅ 念のため（バベル残骸で鳴る事故を潰す）
stopBgm();

    // ★重要：バトル中に stop された場合、同一バトルでも復帰できるように「開始ガード」を解除
    const m = modeRef.current;
    if (m === "BATTLE" || m === "REWARD") {
      battleBgmStartedKeyRef.current = null;
      lastBgmStartRef.current = null;
    }
  };

    // ★差し替え：visible復帰時に「今のmodeで鳴るべきBGM」を起こす（STORY含む）
  const resumeBgmIfNeeded = (why?: string) => {
  const hidden = document.hidden;
  const vis = document.visibilityState;
  const m = modeRef.current;

  const hasAudioUnlocked = !!audioUnlocked;
  const lastBattle = (typeof lastBattleBgmRef !== "undefined") ? lastBattleBgmRef.current : null;
  const lastNormal = (typeof lastNormalBgmRef !== "undefined") ? lastNormalBgmRef.current : null;
  const hasBgmEl = !!bgmRef.current;

  console.log("[BGM] resumeBgmIfNeeded", why, {
    hidden,
    vis,
    mode: m,
    audioUnlocked: hasAudioUnlocked,
    hasLastBattle: !!lastBattle,
    hasLastNormal: !!lastNormal,
    hasBgmEl,
    bgmKey: bgmKeyRef.current,
    t: Date.now(),
  });

  // ✅ 保険：いま鳴っている/または src を持つBGM要素があるなら
//    現在modeに合わせて last* を同期して「復帰材料」を確保する
{
  const a = bgmRef.current;
  const key = bgmKeyRef.current;
  const src = a?.src;
  if (src && key) {
    const rec = { src: String(src), key: String(key) };
    if (m === "BATTLE" || m === "REWARD") lastBattleBgmRef.current = rec;
    else lastNormalBgmRef.current = rec;
  }
}

  if (!hasAudioUnlocked) {
    console.warn("[BGM] resume abort: audioLocked");
    return;
  }
  if (hidden || vis !== "visible") {
    console.warn("[BGM] resume abort: not visible", { hidden, vis });
    return;
  }

      // ✅ 表に戻って visible が確定したので再生禁止を解除
bgmSuppressedRef.current = false;

  // TITLEだけはopening
  if (m === "TITLE") {
    window.setTimeout(() => {
      console.log("[BGM] resume: playOpeningBgm");
      playOpeningBgm();
    }, 0);
    return;
  }

      // ✅ 最優先：戦闘BGMの確定ソース（stageIdに依存しない）
    if ((m === "BATTLE" || m === "REWARD") && battleBgmSrcRef.current) {
      const rec = battleBgmSrcRef.current;

      // ガード解除（復帰は通す）
      battleBgmStartedKeyRef.current = null;
      lastBgmStartRef.current = null;

      // lastBattleも同期して次回材料を確保
      lastBattleBgmRef.current = { src: rec.src, key: rec.key };

      console.log("[BGM] resume: battleBgmSrcRef", { key: rec.key, mode: m });
      playBgmOnce(rec.src, rec.key);
      return;
    }

  // ✅ BATTLE/REWARD なのに lastBattle が無いことがある（mode更新タイミングのズレ）
//    → lastNormal をフォールバックとして使う
const last =
  (m === "BATTLE" || m === "REWARD")
    ? (lastBattle ?? lastNormal)
    : (lastNormal ?? lastBattle);

  window.setTimeout(() => {
    // まず last があればそれを再生成で確実に鳴らす
    if (last) {
      // ガード解除
      battleBgmStartedKeyRef.current = null;
      lastBgmStartRef.current = null;

      console.log("[BGM] resume: playBgmOnce", { key: last.key, mode: m });
      playBgmOnce(last.src, last.key);
      return;
    }

    // last が無いなら、既存要素があれば叩き起こす
    const a = bgmRef.current;
    if (a) {
      a.volume = bgmVolume;
      a.loop = true;
      console.log("[BGM] resume: play existing element", { key: bgmKeyRef.current, mode: m });
      a.play().catch((e) => console.warn("[BGM] existing element play failed", e));
      return;
    }

    // ============================
// Ctrl+F: BGM_BATTLE_HARD_FALLBACK
// lastもbgm要素も無いのにBATTLE中 → stageIdからBGMを復元して必ず材料を作る
// ============================
if ((m === "BATTLE" || m === "REWARD")) {
  try {
    const sid = activeStageIdRef.current;
    const src = resolveStageBgmSrc(sid); // ✅ ここを必ず使う（BGM_MAPも吸収）

    if (src) {
      const key = `BATTLE:stage:${String(sid)}`;

      // ✅ 復帰材料を必ず作る（これが無いと hasLastBattle:false になる）
      battleBgmSrcRef.current = { src, key };
      lastBattleBgmRef.current = { src, key };

      // ガード解除
      battleBgmStartedKeyRef.current = null;
      lastBgmStartRef.current = null;

      console.log("[BGM] hard-fallback: play battle bgm from stage", { sid, key });
      playBgmOnce(src, key);
      return;
    }
  } catch (e) {
    console.warn("[BGM] hard-fallback failed", e);
  }
}
    console.warn("[BGM] resume skipped: no last and no element", { mode: m });
  }, 0);
};

    let visStopTimer: number | null = null;
  const cancelVisStop = () => {
    if (visStopTimer != null) {
      window.clearTimeout(visStopTimer);
      visStopTimer = null;
    }
  };

  // 1) 標準：タブ裏 / 画面OFF
const onVisibilityChange = () => {
  const hidden = document.hidden;
  const vis = document.visibilityState;

  // ✅ 本当に裏（hidden）に行ったら即停止（タイマー凍結に負けない）
  if (hidden) {
    cancelVisStop();
    stopAllBgm("visibilitychange(hidden:immediate)");
    return;
  }

  // ✅ hidden ではないが visible でもない（iOSの一瞬揺れ等）だけ遅延停止
  if (vis !== "visible") {
    cancelVisStop();
    visStopTimer = window.setTimeout(() => {
      stopAllBgm("visibilitychange(non-visible:delayed)");
    }, 1200);
    return;
  }

  // ✅ visible復帰
  cancelVisStop();
  resumeBgmIfNeeded("visibilitychange->visible");
};

  // 2) iOS系：webkit（保険）
const onWebkitVisibilityChange = () => {
  const hidden = (document as any).webkitHidden;
  const vis = (document as any).webkitVisibilityState;

  // ✅ hidden は即停止
  if (hidden) {
    cancelVisStop();
    stopAllBgm("webkitvisibilitychange(hidden:immediate)");
    return;
  }

  // ✅ non-visible は遅延停止
  if (vis && vis !== "visible") {
    cancelVisStop();
    visStopTimer = window.setTimeout(() => {
      stopAllBgm("webkitvisibilitychange(non-visible:delayed)");
    }, 1200);
    return;
  }

  // ✅ visible復帰
  cancelVisStop();
  resumeBgmIfNeeded("webkitvisibilitychange->visible");
};

  // 3) iOS Safari / BFCache / PWA保険：裏へ回る時に来る
  const onPageHide = () => stopAllBgm("pagehide");

  // 4) 端末操作で別アプリへ：blur が入ることがある（保険）
// ✅ バトル中に blur が来た = 実質「裏」扱いにして即停止する
const onWindowBlur = () => {
  const m = modeRef.current;
  const hidden = document.hidden;
  const vis = document.visibilityState;

  console.log("[BGM] window blur", { hidden, vis, mode: m });

  // ✅ BATTLE/REWARD中は blur を「裏」確定として扱う（hiddenが立たない環境があるため）
  if (m === "BATTLE" || m === "REWARD") {
    stopAllBgm("blur(force-stop-in-battle)");
    return;
  }

  // 通常は従来通り：本当に裏なら止める
  if (hidden || vis !== "visible") {
    stopAllBgm("blur(hidden)");
    return;
  }

  // ✅ visibleのまま blur される環境では「止めない」（TITLE/STORY等）
  console.log("[BGM] blur ignored (still visible, non-battle)");
};

  // 5) Chrome系Page Lifecycle（効く環境だけ）
  const onFreeze = () => stopAllBgm("freeze");

  // 6) BFCache復帰（iOS Safariで音が死んだまま戻る保険）
  const onPageShow = (e: any) => {
    // visibleなら復帰を試みる
    resumeBgmIfNeeded(e?.persisted ? "pageshow(bfcache)" : "pageshow");
  };

  // ============================
// Ctrl+F: NATIVE_PAUSE_STOP_BGM
// import不要：Capacitor/Cordova の pause相当で確実に止める
// ============================

// Cordova pause/resume（Capacitorでも互換レイヤがある場合がある）
const onCordovaPause = () => stopAllBgm("cordova:pause");
const onCordovaResume = () => resumeBgmIfNeeded("cordova:resume");

// Capacitor AppState（Plugins.App.addListener があれば使う）
// ※型エラー回避のため any で取る
let capRemove: null | (() => void) = null;

const attachCapacitorAppState = () => {
  try {
    const w = window as any;
    const Cap = w?.Capacitor;
    const Plugins = Cap?.Plugins;

    // 1) Capacitor v2/v3系でよくある形：Capacitor.Plugins.App
    const AppPlugin = Plugins?.App;

    // 2) もし別の場所に居ても拾う（保険）
    const AppAlt = w?.App;

    const App = AppPlugin ?? AppAlt;
    const addListener = App?.addListener;

    if (typeof addListener !== "function") return;

    const sub = addListener.call(App, "appStateChange", (st: any) => {
      // isActive=false => 裏へ
      if (!st?.isActive) stopAllBgm("cap:appStateChange(inactive)");
      else resumeBgmIfNeeded("cap:appStateChange(active)");
    });

    // removeハンドラ（形式差を吸収）
    capRemove = () => {
      try { sub?.remove?.(); } catch {}
      try { sub?.removeAllListeners?.(); } catch {}
    };
  } catch {}
};

  document.addEventListener("visibilitychange", onVisibilityChange);
  document.addEventListener("webkitvisibilitychange", onWebkitVisibilityChange as any);

  window.addEventListener("pagehide", onPageHide);
  window.addEventListener("blur", onWindowBlur);
  window.addEventListener("freeze", onFreeze as any);
  window.addEventListener("pageshow", onPageShow);

  // ✅ Cordova pause/resume
document.addEventListener("pause", onCordovaPause as any, false);
document.addEventListener("resume", onCordovaResume as any, false);

// ✅ Capacitor appStateChange（あれば拾う：依存ゼロ）
attachCapacitorAppState();

  return () => {
    document.removeEventListener("visibilitychange", onVisibilityChange);
    document.removeEventListener("webkitvisibilitychange", onWebkitVisibilityChange as any);

    window.removeEventListener("pagehide", onPageHide);
    window.removeEventListener("blur", onWindowBlur);
    window.removeEventListener("freeze", onFreeze as any);
    window.removeEventListener("pageshow", onPageShow);

    try {
  document.removeEventListener("pause", onCordovaPause as any, false);
  document.removeEventListener("resume", onCordovaResume as any, false);
} catch {}

try { capRemove?.(); } catch {}
  };
  // eslint-disable-next-line react-hooks/exhaustive-deps
}, []);

// ✅ “ユーザー操作”として呼ばれる想定：音を解禁する
// ✅ “ユーザー操作”として呼ばれる：音を解禁して、その場でTITLE BGMを鳴らす
// ==============================
// ✅ iOS向け：awaitを挟まず “同一ジェスチャー内” で即playを投げる
// Ctrl+F: UNLOCK_AUDIO_BY_GESTURE_IOS
// ==============================
function unlockAudioByUserGesture() {
  try {
    // ① unlock用の無音（awaitしない）
    const u = new Audio("data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=");
    u.volume = 0;
    (u as any).playsInline = true;
    u.play().catch(() => {});

    // ② フラグ更新（永続化）
    if (!audioUnlocked) {
      try { localStorage.setItem(LS_AUDIO_UNLOCKED, "1"); } catch {}
      setAudioUnlocked(true);
    }

    // ③ ★本丸：同じジェスチャー内で opening を即play（awaitしない）
    const a = ensureOpeningBgm();
    a.volume = bgmVolume;
    a.play().catch(() => {});
    setBgmUnlocked(true);

  } catch (e) {
    console.warn("[Audio] unlockAudioByUserGesture failed:", e);
  }
}

// Ctrl+F: BATTLE_AUDIO_GESTURE_BRIDGE
function onBattleUserGestureForAudio() {
  // ① iOS対策：ジェスチャー内で unlock + play を投げる
  unlockAudioByUserGesture();

  // ② 抑止解除（visible復帰直後などの保険）
  bgmSuppressedRef.current = false;

  // ③ いま戦闘中なら「戦闘BGM」を確実に確定して鳴らす
  const m = modeRef.current;
  if (!(m === "BATTLE" || m === "REWARD")) return;

  const sid = activeStageIdRef.current;
  const src = resolveStageBgmSrc(sid); // ★ここが null だと hasLastBattle:false になる
  if (!src) {
    console.warn("[BGM] battle gesture: cannot resolve stage bgm", { sid, stage: getStage(sid) });
    return;
  }

  const key = `BATTLE:stage:${String(sid)}`;

  // 復帰材料を必ず作る（ログの hasLastBattle:false を潰す）
  battleBgmSrcRef.current = { src, key };
  lastBattleBgmRef.current = { src, key };

  // ガード解除して確実に通す
  battleBgmStartedKeyRef.current = null;
  lastBgmStartRef.current = null;

  stopOpeningBgm();
  stopBgm();
  playBgmOnce(src, key);
}

// ==============================
// ★ REWARD_STATE（★ここが正解）
// ==============================
type RewardCard = {
  id: string;
  card: Card;
  isNew: boolean;
};

const [rewardCards, setRewardCards] = useState<RewardCard[] | null>(null);

function makeFixedReward(cardId: string): RewardCard[] {
  const owned = loadOwned();
  const card = (ALL_CARDS_BY_ID as any)[cardId];
  if (!card) {
    console.warn("[Reward] card not found:", cardId);
    return [];
  }
  return [{
    id: String(card.id),
    card,
    isNew: (owned[String(card.id)] ?? 0) === 0,
  }];
}

// ==============================
// ✅ STORY_SPECIAL_REWARD -> REWARD 画面へ
// （StoryPlayer から呼ばれる）
// ==============================
const onStoryReward = (r: { kind: "SPECIAL_CARD"; cardId: string; once?: boolean }) => {
  console.log("[App] onStoryReward", r);

  // once: 既に持ってるなら今回は出さない
  if (r.once) {
    const owned = loadOwned();
    if ((owned[r.cardId] ?? 0) > 0) {
      console.log("[App] onStoryReward: already owned, skip", r.cardId);
      return;
    }
  }

  // ✅ ここが重要：先に Owned を確実に加算して永続化
  try {
    const owned = loadOwned();
    owned[r.cardId] = (owned[r.cardId] ?? 0) + 1;
    saveOwned(owned); // ※あなたの既存実装に合わせて必ず存在させる
  } catch (e) {
    console.warn("[App] onStoryReward: owned save failed", e);
  }

  // REWARD 画面に載せる
  const cards = makeFixedReward(r.cardId);
  setRewardCards(cards);

  rewardReturnRef.current = "STORY";
  setMode("REWARD");
};

// ==============================
// ④ REWARD_LOGIC
// ==============================
const EXCLUDED_REWARD_IDS = new Set([
  "SPN","HINF","SAUR","STREP","ECOLI","CPERF","PAE","CAND",
  "AMP","CEZ","CTRX",
  "SEV_ABSCESS","SEV_BACTEREMIA_SIMPLE","STATE_MIX","immunodeficiency",
  "ASSIST_NEEDLE_STICK","ASSIST_HAND_WASHING","ASSIST_TBCAT",
  "ASSIST_MASTER_CORE","ASSIST_DR","ASSIST_REVIVE",
]);

function generateBattleRewards(count: number): RewardCard[] {
  const owned = loadOwned(); 

  const poolRaw = Object.values(ALL_CARDS_BY_ID).filter((c: any) =>
  c && !EXCLUDED_REWARD_IDS.has(String(c.id))
);

// id でユニーク化（Setで安全に）
const seen = new Set<string>();
const pool: any[] = [];
for (const c of poolRaw) {
  const id = String(c.id);
  if (!id) continue;
  if (seen.has(id)) continue;
  seen.add(id);
  pool.push(c);
}

const shuffled = [...pool].sort(() => Math.random() - 0.5);
const picked = shuffled.slice(0, count);

return picked.map((card: any) => ({
  id: String(card.id),
  card,
  isNew: (owned[String(card.id)] ?? 0) === 0,
}));
}

// ==============================
// ⑥ APPLY_REWARD（差し替え：BABEL復帰100% / 特別報酬は一文通知のみ）
// ==============================
function applyRewardsAndContinue() {
  console.log("[Reward] rr=", rewardReturnRef.current, "mode=", modeRef.current);

  const rr: RewardReturn = rewardReturnRef.current;

  // ✅ didWin を確定（refから安全に復元）
  let didWin: boolean | null = null;
  if (pendingStoryBattleOutcomeRef.current) {
    didWin = pendingStoryBattleOutcomeRef.current.didWin;
  } else if (rewardWinnerRef.current) {
    didWin = didPlayer0Win(rewardWinnerRef.current);
  } else {
    // 最後の保険：battle終了時に保存した値
    didWin = lastDidWinRef.current === true;
  }

  // ✅ まず通常報酬を付与（あれば）
  if (rewardCards && rewardCards.length > 0) {
    for (const r of rewardCards) addOwnedCard(r.id, 1);
  }
  setRewardCards(null);

  // =========================
  // STORY導線：cbを返す（返せた時だけ掃除）
  // =========================
  if (rr === "STORY") {
    const cb = storyBattleResultCbRef.current ?? battleResultCbRef.current;

    if (cb && didWin !== null) {
      try {
        cb(didWin);
      } finally {
        pendingStoryBattleOutcomeRef.current = null;
        rewardWinnerRef.current = null;

        storyBattleResultCbRef.current = null;
        battleResultCbRef.current = null;
        battleResolvedRef.current = true;
      }
    } else {
      console.warn("[Reward] STORY: cb or didWin missing; keep cb to avoid deadlock", {
        hasCb: !!cb,
        didWin,
        hasWinnerRef: !!rewardWinnerRef.current,
      });
      // ✅ 呼べないのに掃除しない
    }

    // 後始末
    rewardReturnRef.current = "STORY";
    battleOriginRef.current = null;
    activeBattleReqRef.current = null;

    // BABEL残骸掃除（念のため）
    setBabelCutscene(null);
    setBabelCutsceneStep(0);
    setBabelDialog(null);

    setMode("STORY");
    return;
  }

  // =========================
  // KARTEKO導線：そのまま戻る
  // =========================
    if (rr === "KARTEKO") {
    pendingStoryBattleOutcomeRef.current = null;
    rewardWinnerRef.current = null;
    storyBattleResultCbRef.current = null;
    battleResultCbRef.current = null;
    battleResolvedRef.current = true;

    rewardReturnRef.current = "STORY";
    battleOriginRef.current = null;
    activeBattleReqRef.current = null;

    // BABEL残骸掃除（念のため）
    setBabelCutscene(null);
    setBabelCutsceneStep(0);
    setBabelDialog(null);
    openKartekoWithShield();
    return;
  }

    // =========================
  // BABEL導線：必ず階選択へ戻す + 30/31勝利時は毎回POST表示
  // =========================
  {
    const floor = babelSelectedFloorRef.current;
    const win = didWin === true;

    // ✅ BABEL系残骸は掃除（ただし勝利なら直後にPOSTを入れ直す）
    setBabelCutscene(null);
    setBabelCutsceneStep(0);
    setBabelDialog(null);

    if (win) {
      // ✅ 勝利なら進捗更新
      setBabelProgress(prev => {
        const nextMax = Math.max(prev.maxCleared ?? 0, floor);
        return { ...prev, maxCleared: nextMax };
      });

      // ✅ 30/31の特別カード付与（初回だけ）は既存通り
      if (floor === 30) {
        setBabelProgress(prev => {
          if (prev.gotSpecial30) return prev;
          addOwnedCard(String(BABEL_SPECIAL_30), 1);
          return { ...prev, gotSpecial30: true };
        });

        // ✅ ここが本丸：30F勝利なら毎回POST_30を出す
        setBabelCutsceneStep(0);
        setBabelCutscene("POST_30");
      }

      if (floor === 31) {
        setBabelProgress(prev => {
          if (prev.gotSpecial31) return prev;
          addOwnedCard(String(BABEL_SPECIAL_31), 1);
          return { ...prev, gotSpecial31: true };
        });

        // ✅ ここが本丸：31F勝利なら毎回POST_31を出す
        setBabelCutsceneStep(0);
        setBabelCutscene("POST_31");
      }
    }

    // ✅ Story cb等はBABELでは不要なので掃除
    pendingStoryBattleOutcomeRef.current = null;
    rewardWinnerRef.current = null;
    storyBattleResultCbRef.current = null;
    battleResultCbRef.current = null;
    battleResolvedRef.current = true;

    rewardReturnRef.current = "STORY";
    battleOriginRef.current = null;
    activeBattleReqRef.current = null;

    // ✅ 入口ENTERを誤爆させない
    babelEnterFromTitleRef.current = false;

    openBabelWithShield();
    return;
  }
}

// Ctrl+F: onStartBattleFromStory
const onStartBattleFromStory = (req: BattleRequest, onResult: (didWin: boolean) => void) => {
  // ✅ 二重発火ガード（setStateの遅延でpendingBattleでは防げない）
  if (mode === "BATTLE") return;
  if (pendingBattle) return;

  console.log("[App] onStartBattleFromStory", { mode, pendingBattle: !!pendingBattle, req });

  setBattleSessionId(v => v + 1);

  battleOriginRef.current = "STORY";
  rewardReturnRef.current = "STORY";
  battleResultCbRef.current = onResult;
  storyBattleResultCbRef.current = onResult;
  activeBattleReqRef.current = req;

  setActiveStageId(resolveStageId(req));
  setPendingBattle(req);
  setMode("BATTLE");
};

// Ctrl+F: RESOLVE_STAGE_ID
function resolveStageId(req: any): number {
  const v = req?.stageId ?? req?.stageIndex ?? 0;
  const n = Number(v);
  return Number.isFinite(n) ? n : 0;
}

// Ctrl+F: START_BATTLE_FROM_REQUEST
function startBattleFromRequest(_prev: Game, req: BattleRequest): Game {
  // ✅ 新バトル開始：前回の勝敗UI/報酬状態を必ずリセット
setBattleResultWinner(null);
setRewardCards(null);
rewardWinnerRef.current = null;
pendingStoryBattleOutcomeRef.current = null;
battleResolvedRef.current = false;
lastWinnerSigRef.current = "";

  baseSeedRef.current = ((baseSeedRef.current + 0x9e3779b9) >>> 0);
  const base = baseSeedRef.current;

  const p0 = createPlayer("イッチ", (base ^ 0xA11CE) >>> 0);
  const p1 = createPlayer("後攻", (base ^ 0xB07B07) >>> 0);
  p1.isAI = true;

  // ✅ ここに入れる（Ctrl+F: START_BATTLE_FROM_REQUEST の中）
(p0.flags ??= {} as any).initPlaced = false;
(p1.flags ??= {} as any).initPlaced = false;

// ついでにinit関連の残骸も初期化（保険）
(p0.flags as any).forbidInfectionThisTurn = false;
(p1.flags as any).forbidInfectionThisTurn = false;

  // ✅ 敵デッキ適用
  const enemyDeck = getEnemyDeck(req.enemyId);
  if (enemyDeck) {
    p1.deck = buildDeckFromIds(enemyDeck.ids, (base ^ 0xB07B07) >>> 0);
  }

  // ✅ stage から aiLevel
const stageId = resolveStageId(req);
const stage = getStage(stageId);
const stageAiLevel = Number.isFinite(stage.aiLevel) ? (stage.aiLevel as number) : 10;

  const next = {
    players: [p0, p1],
    current: 0,
    phase: "init",
    turnCounter: 1,
    aiLevel: stageAiLevel,
    log: [`⚔️ Battle start vs ${req.enemyId}`],
    winner: null,
    roundDeckout: false,

    initStep: "p0",
    initRevealed: undefined,
    initHit: undefined,
    didInitPreview: false,

    usedOncePerGameGlobal: {},
    globalEffects: { healthcareCollapse: false },
    trapQueue: [],
    rand: makeRand(base),
    sessionId: battleSessionId,
  } as Game;

  next.players.forEach((pl: any) => recomputeIS(pl));
  return next;
}

/// ★ 二重開始防止（同じ battleReq を何回も処理しない）
const startedBattleKeyRef = useRef<string | null>(null);
const battleBgmStartedKeyRef = useRef<string | null>(null);

// Ctrl+F: LAST_BATTLE_BGM_MEM
const lastBattleBgmRef = useRef<{ src: string; key: string } | null>(null);

// Ctrl+F: BATTLE_BGM_SRC_REF
const battleBgmSrcRef = useRef<{ src: string; key: string } | null>(null);

// Ctrl+F: LAST_NORMAL_BGM_MEM
const lastNormalBgmRef = useRef<{ src: string; key: string } | null>(null);

useEffect(() => {
  // BATTLEを抜けたらキーをリセット（次の戦闘が始まらない事故防止）
  if (mode !== "BATTLE") {
    startedBattleKeyRef.current = null;
    return;
  }
  if (!pendingBattle) return;

  // =========================
// Ctrl+F: BATTLE_UI_CLEAN_BEFORE_START
// =========================
setBattleResultWinner(null);
rewardWinnerRef.current = null;
pendingStoryBattleOutcomeRef.current = null;
setRewardCards(null);
battleResolvedRef.current = false;
lastWinnerSigRef.current = "";

  // Ctrl+F: RESOLVE_STAGE_ID が既にある前提
const stageId = resolveStageId(pendingBattle);
setActiveStageId(stageId);

const key = [
  String(battleSessionId),
  String(pendingBattle.enemyId ?? ""),
  String(stageId),
  String(pendingBattle.convo ?? ""),
  String(pendingBattle.winGoto ?? ""),
  String(pendingBattle.loseGoto ?? ""),
].join("|");

  if (startedBattleKeyRef.current === key) return;
  startedBattleKeyRef.current = key;

  console.log("[App] entering battle with pendingBattle =", pendingBattle);
  setBattleMountKey(k => k + 1);

// Ctrl+F: BATTLE_UI_RESET_ON_START
// ✅ 戦闘開始のたびに「Battle UI state」を必ず巻き戻す（前回の残骸で詰むのを防ぐ）
setSelectedHandIndex(null);
setSelectedFacedownIndex(null);
setForceHandIndex(null);
setIntroBanner(null);
introShownRef.current = false;
// ✅ 追加：演出/バナー/強制ハンド選択も完全リセット（前回の残骸で別カードが出るのを防ぐ）
setFx({});
setTurnBanner(null);
setForceHandIndex(null);

battleResolvedRef.current = false; // ✅ 新バトル開始

  // ✅ ここが本体：戦闘用ゲームを新規生成して init から開始
  setGame(prev => startBattleFromRequest(prev, pendingBattle));

  // ✅ 追加：BGMは「このバトル開始キーにつき1回だけ」鳴らす
// ✅ 戦闘BGMは「絶対に」srcを確定させる
const src = resolveStageBgmSrc(stageId);
const bgmKey = `BATTLE:${key}`;

// ✅ playする/しないに関係なく「復帰材料」を毎回残す
if (src) {
  battleBgmSrcRef.current = { src, key: bgmKey };
  lastBattleBgmRef.current = { src, key: bgmKey };
} else {
  // srcが取れないステージがあるなら、ここでログを出して潰す
  console.warn("[BGM] stage has no bgm src/key mapping", { stageId, stage: getStage(stageId) });
}

// ✅ srcが取れた時だけ鳴らす（取れないなら“鳴らせない”ので原因をログで確定させる）
if (src && battleBgmStartedKeyRef.current !== bgmKey) {
  battleBgmStartedKeyRef.current = bgmKey;
  stopOpeningBgm();
  stopBgm();
  playBgmOnce(src, bgmKey);
}

  // ✅ 開始処理を走らせたので消す
  setPendingBattle(null);
}, [mode, pendingBattle, battleSessionId]);

  // Ctrl+F: MODE_DEBUG_LOG
useEffect(() => {
  (globalThis as any).__icg_mode = mode;
  console.log("[App] mode =", mode, "pendingBattle =", pendingBattle);
}, [mode, pendingBattle]);

  // === UI連携用 state ===
  const [forceHandIndex, setForceHandIndex] = useState<number | null>(null);
  const aiBusyRef = React.useRef(false);
  
  // ▼ UI に渡す canXXX ラッパ
    const ui_canPlaceInfection = (p:any, c:any, o: Organ, opt?:{ignoreCost?:boolean}) => {
    try {
      const r = canPlaceInfection(p, c, o as any, opt);
      return { ok: r.ok, reason: r.reason };
    } catch (e:any) {
      return { ok:false, reason:e?.message||"不可" };
    }
  };

  const ui_canPlaceStateMix = (p:any, c:any, o: Organ) => {
    try {
      const r = canPlaceStateMix(p, c, o as any);
      return { ok: r.ok, reason: r.reason };
    } catch (e:any) {
      return { ok:false, reason:e?.message||"不可" };
    }
  };

  const ui_canPlaceSeverity = (p:any, c:any, o: Organ) => {
    try {
      const r = canPlaceSeverity(p, c, o as any);
      return { ok: r.ok, reason: r.reason };
    } catch (e:any) {
      return { ok:false, reason:e?.message||"不可" };
    }
  };

  const ui_canPlaceSeverityGlobal = (p:any, c:any) => {
    try {
      const r = canPlaceSeverityGlobal(p, c);
      return { ok: r.ok, reason: r.reason };
    } catch (e:any) {
      return { ok:false, reason:e?.message||"不可" };
    }
  };

  const ui_isSeverity = (c: any) => isSeverity(c);
  const ui_isOrganTargetedSeverity = (c: any) => isOrganTargetedSeverity(c);

  // ★ ゲームごとに変わる乱数シード
  const baseSeedRef = React.useRef<number>(((Math.random() * 0xffffffff) >>> 0));

  // ゲーム本体 state
  const [game, setGame] = useState<Game>(() => {
    const base = baseSeedRef.current;

    const p0 = createPlayer("イッチ", (base ^ 0xA11CE) >>> 0);
    const p1 = createPlayer("後攻", (base ^ 0xB07B07) >>> 0);
    p1.isAI = true;

    p0.flags = { ...(p0.flags ?? {}), initPlaced: false };
    p1.flags = { ...(p1.flags ?? {}), initPlaced: false };

    return {
      players: [p0, p1],
      current: 0,
      phase: "init",
      turnCounter: 1,
      aiLevel: 5,
      log: [],
      winner: null,
      roundDeckout: false,

      initStep: "p0",
      initRevealed: undefined,
      initHit: undefined,
      didInitPreview: false,

      usedOncePerGameGlobal: {},
      globalEffects: { healthcareCollapse: false },

      sessionId: battleSessionId,

      trapQueue: [],
      rand: makeRand(base),
    } as Game;
  });

  // Ctrl+F: FORCE_HAND_TO_SELECTED
// ✅ init中に forceHandIndex が来たら、必ず「選択中の手札」に反映して開かせる
useEffect(() => {
  if (mode !== "BATTLE") return;
  if (game.phase !== "init") return;
  if (forceHandIndex == null) return;

  setSelectedHandIndex(forceHandIndex);
  setForceHandIndex(null); // 使い捨て（次にズレないように）
}, [forceHandIndex, mode, game.phase]);

 // Ctrl+F: BATTLE_WIN_TO_REWARD
useEffect(() => {
  // ✅ 前回バトルの winner が残っていても無視する（勝利BGM暴発を止める）
if ((game as any).sessionId !== battleSessionId) return;

// ✅ まだ「今回のバトル開始処理」を通ってないなら無視（保険）
if (!startedBattleKeyRef.current) return;

  if (mode !== "BATTLE") return;
  if (!game?.winner) return;

  // 既に勝敗タップ待ち状態なら二重に入らない
  if (battleResultWinner) return;

  // Winner を保存（タップ後の分岐で使う）
  setBattleResultWinner(game.winner);

  // ✅ 追加：REWARD側で「didWin」を復元できるよう、winnerをrefに退避（敗北でpendingが欠けても戻せる）
  rewardWinnerRef.current = game.winner;

  // 勝者判定
  const by = (game.winner as any)?.by;
  const didP0Win = (typeof by === "number") ? (by === 0) : false;

  // ✅ 追加：REWARD後に参照できるよう保存
lastDidWinRef.current = didP0Win;

  // ✅ 報酬カード準備（勝利だけ/敗北はなし）
  if (didP0Win) {
     // ✅ バベルで倒した敵はカルテ庫解放しない
  if (battleOriginRef.current !== "BABEL") {
    markKartekoUnlocked(activeStageId);
  }
    const rewards = generateBattleRewards(3);
    setRewardCards(rewards);
  } else {
    setRewardCards(null);
  }

  // ✅ 追加：ストーリー導線なら勝敗を必ず保存（勝利でも敗北でも）
// これが無いと敗北時にStoryが結果待ちのまま「戦闘準備中…」になる
if (battleOriginRef.current === "STORY") {
  pendingStoryBattleOutcomeRef.current = { didWin: didP0Win };
} else {
  pendingStoryBattleOutcomeRef.current = null;
}

  // ✅ ここでは battleResolvedRef / cb / origin を触らない（REWARDで確定処理する）
}, [mode, game?.winner, battleResultWinner]);

// ✅ Winner から「あなた(0)の勝ちか？」を安全に判定
function didPlayer0Win(w: Winner): boolean {
  return (
    typeof w === "object" &&
    w !== null &&
    "by" in w &&
    (w as any).by === 0
  );
}

// Ctrl+F: onTapBattleResult
function onTapBattleResult() {
  const w = battleResultWinner;
  if (!w) return;

  const didWin = didPlayer0Win(w);

  // ✅ 敗北：報酬なし、REWARDに行かず、即帰る（cbもここで確実に解決）
  if (!didWin) {
    setRewardCards(null);          // 念押し：報酬ゼロ
    setBattleResultWinner(null);   // タップ層消す

    // ✅ STORY/BABEL/KARTEKO の後処理＆戻り先決定を共通関数でやる
    applyRewardsAndContinue();
    return;
  }

  // ✅ 勝利：従来通り REWARD
  setMode("REWARD");
  setBattleResultWinner(null);
}

// mode === "BATTLE" のときは、この下の「バトルUI」を表示させる
// （いまのあなたの既存バトル画面の return をここに置く）
    const HOTSEAT = true; // ★ AI停止時に「手番の人が操作」モード（デバック用）
    const controllerIdx: 0 | 1 = HOTSEAT
  ? (game.current as 0 | 1)
  : 0; // 通常はあなた(0)固定  
  
 // === 演出用ステート ===
const [fx, setFx] = useState<any>({});

// ★ ターンバナー表示用 ("you" | "opp" | null)
const [turnBanner, setTurnBanner] = useState<"you" | "opp" | null>(null);

// ★ 戦闘開始テロップ用
const [introBanner, setIntroBanner] = useState<string | null>(null);
const introShownRef = React.useRef(false);

// ★ 初期感染 AI ディレイ（ミリ秒）
const AI_INIT_DELAY_MS = 3000;

//** 相手カードを2秒フラッシュ表示する */
const triggerFlashCard = (
  card: any | null,
  by: 0 | 1,
  faceDown?: boolean
) => {

  const payload = {
  card,
  by,
  faceDown: !!faceDown,
  visible: true,
  ts: Date.now(),   // ← これが絶対必要！！
};

  // 即座に表示させる
  setFx((prev: any) => ({
    ...prev,
    flashCard: payload,
  }));
};

/** 感染ダメージ演出: side=0(自分), 1(相手) */
const triggerHitSide = (side: 0 | 1) => {
  // 一度 null にしてから同じ side を入れ直して、
  // 「毎回 state が変わった」と認識させる
  setFx((prev: any) => ({
    ...prev,
    hitSide: null,
  }));
  setTimeout(() => {
    setFx((prev: any) => ({
      ...prev,
      hitSide: side,
    }));
  }, 0);
};

/** 除菌演出: owner=0(自分側の場), 1(相手側の場) */
const triggerClearFX = (owner: 0 | 1, cardName?: string) => {
  setFx((prev: any) => ({
    ...prev,
    cleared: {
      owner,
      cardName: cardName ?? "",
      ts: Date.now(), // 毎回新規イベントとして扱う
    },
  }));
};

  function triggerAbxFX(name: string) {
    setFx((prev: any) => ({
      ...prev,
      abx: {
        name,
        ts: Date.now(),
      },
    }));
  }

  // ★ 手札をメディカルペールに捨てたときの中央表示用
function triggerDiscardFX(text: string) {
  setFx((prev: any) => ({
    ...prev,
    discard: {
      text,
      ts: Date.now(),
    },
  }));
}

  // RNGを外へ
  useEffect(() => {
    (globalThis as any).__gameRand = game.rand;
  }, [game.rand]);

  // === 自動ターン開始フック ===
  useEffect(() => {
    if (game.winner) return;
    if (game.phase !== "start") return;
    const tid = setTimeout(() => {
      startPhase();
    }, 0);
    return () => clearTimeout(tid);
  }, [game.phase, game.winner]);

// ==============================
// ✅ init フェーズ自動進行（battle専用）
// ==============================
useEffect(() => {
  if (mode !== "BATTLE") return;
  if (game.phase !== "init") return;
  if (game.winner) return;

  const t = setTimeout(() => {
    setGame(prev => {
      if (prev.phase !== "init") return prev;

      const next = cloneGame(prev) as Game;

      // initStep が null/不正なら保険で抜ける
      if (next.initStep !== "p0" && next.initStep !== "p1") return next;

      const p0Done = !!next.players[0].flags?.initPlaced;
      const p1Done = !!next.players[1].flags?.initPlaced;

      // 片方だけ終わっているなら、もう片方へ回す
      if (p0Done && !p1Done) {
        next.initStep = "p1";
        next.current = 1;
        return next;
      }

      if (!p0Done && p1Done) {
        next.initStep = "p0";
        next.current = 0;
        return next;
      }

      // 両方終わったら「ターン開始」へ
if (p0Done && p1Done) {
  next.phase = "start";
  next.initStep = null;

  // hard だけ相手先攻、他は従来どおり自分先攻
  next.current = difficultyMode === "hard" ? 1 : 0;
  return next;
}

      // まだ誰も置いていないなら何もしない
      return next;
    });
  }, 300);

  return () => clearTimeout(t);
}, [mode, game.phase, game.initStep, game.winner, difficultyMode]);

  // === AI自動行動（mainで1アクション）。一本化版 ===
useEffect(() => {
  if (AI_DISABLED) return;

  const me = game.players[game.current];
  if (!me?.isAI) return;
  if (game.phase !== "main") return;
  if (game.winner) return;

  const t = setTimeout(() => {
    const acted = aiDoOneAction_profiled(game);

    // ✅ acted=false のときだけターン終了
    if (!acted) {
      endTurn();
    }
  }, 1800);

  return () => clearTimeout(t);
}, [
  game.phase,
  game.current,
  game.winner,
  game.aiLevel,

  // ✅ これがないと「AIが行動しても次のAIが動かない」
  //    ＝ acted=true で止まってターン終了もしない地獄になる
  game.log?.length,
]);

 // ★ 戦闘開始テロップ → 自プレイヤー初期感染開始
useEffect(() => {
  // ✅ mode が BATTLE じゃないなら、必ず巻き戻す（次回バトルで詰まらない）
  if (mode !== "BATTLE") {
    setIntroBanner(null);
    introShownRef.current = false;
    return;
  }

  // init以外では表示が残らないように保険で消す
  if (game.phase !== "init") {
    setIntroBanner(null);
    introShownRef.current = false;
    return;
  }

  if (introShownRef.current) return;
  if (game.winner) return;

  const you = game.players[0];
  const enemy = game.players[1];
  if (!you || !enemy) return;

  introShownRef.current = true;
  setIntroBanner(
  lang === "en"
    ? `${enemy.name} appeared!`
    : `${enemy.name} が現れた！`
);

  const timer = setTimeout(() => {
  setIntroBanner(null);

  setGame(prev => {
    const next = cloneGame(prev) as Game;

    const first = next.players[0];

    if (first.flags?.initPlaced) return next;

    // ★ 初感染の順番は常に従来どおり「自分 → 相手」
    resolveInitialInfectionFor_mut(next, 0, (handIdx: number) => {
      setForceHandIndex(handIdx);
    });

    first.flags = { ...(first.flags ?? {}), initPlaced: true };
    next.current = 0;
    next.initStep = "p1";

    return next;
  });
}, 1500);

  return () => {
    clearTimeout(timer);
    introShownRef.current = false;
    setIntroBanner(null);
  };
}, [mode, game.phase, game.winner]); // ← ✅ mode を依存配列に追加

// === 初期感染フェーズの人間側自動処理（hardで相手先手の次に必要） ===
useEffect(() => {
  const me = game.players[game.current];

  // 人間のターンじゃない／勝敗ついてる／initじゃない → 何もしない
  if (!me || me.isAI) return;
  if (game.phase !== "init") return;
  if (game.winner) return;

  // すでにこの人間が初期感染を置き終わっているなら何もしない
  if (me.flags?.initPlaced) return;

  const timer = setTimeout(() => {
    setGame(prev => {
      const next = cloneGame(prev) as Game;
      const idx = next.current as 0 | 1;
      const p = next.players[idx];

      // 発火時点でまだ「init中の人間番」じゃなければ何もしない
      if (!p || p.isAI) return next;
      if (next.phase !== "init") return next;
      if (p.flags?.initPlaced) return next;

      // ★ 人間側の初期感染を実行
      resolveInitialInfectionFor_mut(next, idx, (handIdx: number) => {
        setForceHandIndex(handIdx);
      });

      p.flags = { ...(p.flags ?? {}), initPlaced: true };
      return next;
    });
  }, 300);

  return () => {
    clearTimeout(timer);
  };
}, [
  game.phase,
  game.current,
  game.winner,
  game.players[0]?.flags?.initPlaced,
  game.players[1]?.flags?.initPlaced,
]);

  // 後攻AIフラグ（冪等）
  useEffect(() => {
    setGame(prev => {
      const next = cloneGame(prev);
      next.players[1].isAI = true;
      return next;
    });
  }, []);

  // 手札/伏せ 選択 state
  const [selectedHandIndex, setSelectedHandIndex] = useState<number | null>(null);
  const [selectedFacedownIndex, setSelectedFacedownIndex] = useState<number | null>(null);

  // Ctrl+F: FORCE_HANDINDEX_TO_SELECTED
useEffect(() => {
  if (mode !== "BATTLE") return;
  if (game.phase !== "init") return;
  if (forceHandIndex == null) return;

  setSelectedHandIndex(forceHandIndex);

  // 使い切り（次のクリックで変なカードを開かない）
  setForceHandIndex(null);
}, [forceHandIndex, mode, game.phase]);

  // 配置モード（感染 or 混合 or 重症化）自動切替
  const [placeMode, setPlaceMode] = useState<"infection"|"state_mix"|"severity">("infection");
  useEffect(() => {
    const me = game.players[game.current];
    const c = selectedHandIndex != null ? me.hand[selectedHandIndex] : null;
    const nextMode: typeof placeMode =
      c && isSeverity(c) ? "severity" :
      c && c.id === "STATE_MIX" ? "state_mix" :
      "infection";
    if (placeMode !== nextMode) setPlaceMode(nextMode);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedHandIndex, game.current]);

  // --- Assist ターゲット選択用 ---
    const [pendingAssist, setPendingAssist] = useState<PendingAssist | null>(null);

  useEffect(() => {
    if (!pendingAssist) return;
    setGame(prev => {
      const next = cloneGame(prev) as Game;
      next.log.push(
  lang === "en"
    ? `Assist ready: ${pendingAssist.id} / target=${pendingAssist.kind} (actor=${pendingAssist.actor})`
    : `Assist準備: ${pendingAssist.id} / 対象=${pendingAssist.kind}（actor=${pendingAssist.actor}）`
);
      return next;
    });
  }, [pendingAssist, setGame]);

    // ★ TB系ABXなどの「自分の手札から1枚捨てる」ペナルティ要求
  const [selfDiscardRequest, setSelfDiscardRequest] = useState<{
    player: 0 | 1;
  } | null>(null);

    // ★ AI / human の感染行動を検知して演出を出すための「前回ゲーム状態」
  const prevGameRef = React.useRef<Game | null>(null);

  useEffect(() => {
    const prev = prevGameRef.current;
    prevGameRef.current = game;

    if (!prev) return;

    const aiIdx: 0 | 1 = 1;
    const humanIdx: 0 | 1 = 0;

    const prevAI = prev.players[aiIdx];
    const nextAI = game.players[aiIdx];

    // === ① AI が新しく感染カードを置いたとき（従来どおり） ===
    for (const organ of ORGANS) {
      const pSlot = prevAI.field[organ];
      const nSlot = nextAI.field[organ];

      const pLen = pSlot?.infections?.length ?? 0;
      const nLen = nSlot?.infections?.length ?? 0;

      if (nLen > pLen) {
        const placed = nSlot!.infections[nLen - 1];

        // ダメージ演出（人間側が食らう）
        triggerHitSide(humanIdx);

        // 相手使用カードのフラッシュ
        triggerFlashCard(placed, aiIdx, false);

        break;
      }
    }

    // === ② human 初期感染時だけ、相手側モーション＋SE を出す ===
    // phase が init のときに human 側の infections が増えたら、
    // 「human → AI に一発入った」とみなして相手側を揺らす。
    if (prev.phase === "init" && game.phase === "init") {
      const prevHuman = prev.players[humanIdx];
      const nextHuman = game.players[humanIdx];

      for (const organ of ORGANS) {
        const pSlot = prevHuman.field[organ];
        const nSlot = nextHuman.field[organ];

        const pLen = pSlot?.infections?.length ?? 0;
        const nLen = nSlot?.infections?.length ?? 0;

        if (nLen > pLen) {
          const placed = nSlot!.infections[nLen - 1];

          // AI 側にダメージ演出
          triggerHitSide(aiIdx);

          // human 使用カードをフラッシュ（by=humanIdx）
          triggerFlashCard(placed, humanIdx, false);

          break;
        }
      }
    }
  }, [game]);

// === 初期感染（山札トップからヒットを探して配置） ===
// human なら UI に選ばせ、AI なら自動配置。
// setForceHandIndexFn は「そのカードを強制選択させる」ためだけに使う。
function resolveInitialInfectionFor_mut(
  next: Game,
  playerIdx: 0 | 1,
  setForceHandIndexFn?: (n: number) => void
): number | null {
  const pl = next.players[playerIdx];
  if (!pl.flags) pl.flags = {} as any;
  if (pl.flags.initPlaced) return null;

  // 山札の上から「今置ける感染」が出るまでめくる（めくった分はちゃんと山から抜く）
  const { revealed, hit } = peekUntilPlaceableInfection(pl);

  // 山からめくった分を全部取り除く
  for (const c of revealed) {
    const idx = pl.deck.indexOf(c);
    if (idx >= 0) pl.deck.splice(idx, 1);
  }

  // ヒットなし：めくったカードは全部捨て札
  if (!hit) {
    if (revealed.length > 0) pl.discard.push(...revealed);
    next.log.push(
  lang === "en"
    ? `⚠️ Initial infection: ${pl.name} no hit (deck exhausted or conditions not met)`
    : `⚠️ 初期感染：${pl.name} はヒット無し（山札枯渇 or 条件不一致）`
);
    pl.flags.initPlaced = true;
    return null;
  }

  // ヒットあり：ヒット以外は捨て札へ
  const others = revealed.filter(c => c !== hit);
  if (others.length > 0) {
    pl.discard.push(...others);
  }

  // AI はその場で自動配置
  if (pl.isAI) {
    // 置ける臓器を1つ選ぶ
    const placeables: Organ[] = ORGANS.filter(o => {
      const intent = canPlaceInfection(pl, hit, o, { ignoreCost: true });
      return !!intent?.ok;
    });

    if (placeables.length === 0) {
      next.log.push(
  lang === "en"
    ? `Initial infection: ${pl.name} has no valid organ to place → failed`
    : `初期感染：${pl.name} は配置可能臓器なく、不発`
);
      pl.flags.initPlaced = true;
      // ヒットも捨て札へ
      pl.discard.push(hit);
      return null;
    }

    const organ = placeables[0];
    pl.field[organ].infections.push(hit);
    recomputeIS(pl);
    if (hit.id === "FLU" || hit.id === "COVID") pl.flags.viralRecent = true;
    next.log.push(
  lang === "en"
    ? `Initial infection: ${pl.name} infected ${organ} with "${hit.name}"`
    : `初期感染：${pl.name} が『${hit.name}』を ${organ} に感染`
);
    pl.flags.initPlaced = true;
    return null;
  }

  // human：ヒットカードを手札に加えて、UI 側で臓器選択させる
  pl.hand.push(hit);
  const handIndex = pl.hand.length - 1;
  setForceHandIndexFn?.(handIndex);
  next.log.push(
  lang === "en"
    ? `Initial infection: ${pl.name} drew "${hit.name}"`
    : `初期感染：${pl.name} は『${hit.name}』を引いた`
);
  return handIndex;
}

function startPhase() {
  if (game.winner) return;

  setGame(prev => {
    const next = cloneGame(prev) as Game;

    // ★ ターン開始ごとに βラクタム使用フラグをリセット
    next.players.forEach(pl => {
      pl.flags = pl.flags ?? ({} as any);
      (pl.flags as any).turnUsedBetaLactam = false;
      (pl.flags as any).turnUsedAG = false;
      (pl.flags as any).agBetaComboUsedThisTurn = false;
    });

    const p = next.players[next.current];

// ✅ turnNoは startPhase が呼ばれた回数＝そのプレイヤーの自ターン数
p.flags = p.flags ?? ({} as any);
(p.flags as any).turnNo = ((p.flags as any).turnNo ?? 0) + 1;

    // ✅ 常に2枚「引く」。手札上限を超えたら addToHandWithLimit が discard へ落とす
    const drawn: Card[] = [];
    const drawN = 2;
    for (let i = 0; i < drawN; i++) {
      if (p.deck.length > 0) drawn.push(p.deck.shift()!);
    }

    // ✅ ここが本体：上限超過はメディカルペールへ
    addToHandWithLimit(p, drawn, next, "通常ドロー");

    p.cost = 3;
    recomputeIS(p);
    next.phase = "main";

    next.log.push(
  lang === "en"
    ? `${p.name} start: drew ${drawN} / cost = 3`
    : `${p.name} 開始：ドロー${drawN}枚/ コスト=3`
);

    return next;
  });
}

function checkConditionalAllows(
  p: Player,
  card: Card,
  organJP: Organ
): { ok: boolean; reason?: string } {
  // ✅ flags を必ず初期化（ここが最重要）
  const flags = (p.flags ??= {} as any);

  const tags = (card as any).tags as string[] | undefined;
  const organCode = ORG_JP_TO_CODE[organJP];

  // ★ BCER（バチルス）例外：BCERはここで全ルールを確定して必ずreturnする
if (String(card.id) === "BCER") {
  // 眼は無条件OK
  if (organCode === "Eye") return { ok: true };

  // 血液は CVC or 免疫不全が必須
  if (organCode === "Blood") {
    if (!(flags.hasCVC || hasImmuneDeficit(p))) {
      reason: lang === "en"
  ? "⚠️ Bacillus bloodstream infection requires either Intravascular catheter or immunodeficiency"
  : "⚠️ バチルスの血流感染には血管内カテーテルまたは 免疫不全が必要です"
    }
    return { ok: true };
  }

  // 腸管（Abdomen）は 生もの摂取が必須（食中毒）
  if (organCode === "Abdomen") {
    if (!flags.ateRawFood) {
      reason: lang === "en"
  ? "⚠️ Bacillus intestinal infection (food poisoning) requires raw food consumption history"
  : "⚠️ 生もの摂取歴がないとバチルスの腸管感染（食中毒）は起こりません"
    }
    return { ok: true };
  }

  // それ以外はBCERでは出せない（ここで確定）
  reason: lang === "en"
  ? "⚠️ Bacillus can only be placed in eye, blood, or abdomen"
  : "⚠️ バチルスは 眼 / 血液 / 腸管 以外には配置できません"
}

// ★ LIST（リステリア）：腸管は生もの摂取歴で解禁
if (String(card.id) === "LIST") {
  if (organCode === "Abdomen") {
    if (!flags.ateRawFood) {
      reason: lang === "en"
  ? "⚠️ Listeria intestinal infection requires raw food consumption history"
  : "⚠️ 生もの摂取歴がないとリステリアの腸管感染は起こりません"
    }
    return { ok: true };
  }
}

  // ✅ 血流感染の一般ゲートは「その菌」に対してのみ成立
if (hasBloodstreamFor(p, card)) {
  if (organCode === "Heart" || organCode === "CNS" || organCode === "BoneJointMuscle") {
    return { ok: true };
  }
}

    // ★ PAST  ：動物接触を要求
if (card.id === "PAST") {
  if (!p.flags.animalContact) {
    reason: lang === "en"
  ? "⚠️ Animal contact flag is required"
  : "⚠️ 動物接触歴フラグが必要です"
  }
}

    const tset = new Set(tags ?? []);

    const needsImmune =
  [...tset].some(t =>
    t === "immune_deficit_required" ||
    t === "immunodeficiency_required" ||
    t === "immune_deficit" ||
    t === "immunodeficiency"
  );

if (needsImmune && !hasImmuneDeficit(p)) {
  reason: lang === "en"
  ? "⚠️ Immunodeficiency is required"
  : "⚠️ 免疫不全状態が必要です"
}

    if (tset.has("immune_deficit_or_CVC_required") || tset.has("CVC_or_immune_deficit_required")) {
      if (!(hasImmuneDeficit(p) || p.flags.hasCVC)) {
        reason: lang === "en"
  ? "⚠️ Either immunodeficiency or Intravascular catheter is required"
  : "⚠️ 免疫不全 または 血管内カテーテルが必要です"
      }
    }

    // CMV：免疫不全が必須（タグ immune_deficit_required と同じ判定に統一）
    if (card.id === "CMV") {
      if (!hasImmuneDeficit(p)) {
        reason: lang === "en"
  ? "⚠️ Immunodeficiency is required"
  : "⚠️ 免疫不全状態が必要です"
      }
    }

    // サルモネラ：腸管・血液・骨関節筋肉の条件
    if (card.id === "SALM") {
      // ① 腸管（Abdomen）感染には「生もの摂取歴」が必須
      if (organCode === "Abdomen") {
        if (!p.flags.ateRawFood) {
          return {
            ok: false,
            reason: lang === "en"
  ? "⚠️ Salmonella intestinal infection requires raw food consumption history"
  : "⚠️ 生もの摂取歴がないとサルモネラ腸管感染は起こりません"
          };
        }
      }

      // ② 血液は「動物接触歴」が必須（咬傷は不要）
      if (organCode === "Blood") {
        if (!p.flags.animalContact) {
          return {
            ok: false,
            reason: lang === "en"
  ? "⚠️ Salmonella bloodstream infection requires animal contact history"
  : "⚠️ サルモネラの血流には動物接触歴が必要です"
          };
        }
      }
    }

// ★ ペプトストレプトコッカス（PEPTO）特例
if (card.id === "PEPTO") {
  // ✅ 皮膚だけ「動物接触歴」で解禁
  const organCode = ORG_JP_TO_CODE[organJP];
  if (organCode === "Skin") {
    if (!flags.animalContact) {
      reason: lang === "en"
  ? "⚠️ Skin infection with Peptostreptococcus requires animal contact history"
  : "⚠️ 皮膚のペプトストレプトコッカス感染には動物接触歴が必要です"
    }
    return { ok: true };
  }

  // ✅ 肺・気管支／咽頭・頸部（その他）は無条件OK
  return { ok: true };
}

    if (card.id === "DENGUE") {
      if (!p.flags.hasOverseasTravel) {
        reason: lang === "en"
  ? "⚠️ Overseas travel history is required"
  : "⚠️ 海外渡航歴が必要です"
      }
    }

    if (!tags || tags.length === 0) return { ok: true };
    const need = (cond: boolean, msg: string) => (cond ? { ok: true } : { ok: false, reason: msg });

  // ★ 外科手術が必要な臓器（post_surgery_allows_ / surgery_allows_ 系）
const surgeryTags = tags.filter(t =>
  t.startsWith("surgery_allows_") || t.startsWith("post_surgery_allows_")
);

if (surgeryTags.length > 0) {
  const list = surgeryTags.flatMap(t => {
    // 例: "post_surgery_allows_Skin|Abdomen|CNS"
    const rhs = t.split("_allows_")[1] ?? "";
    return rhs.split("|").map(c => c.trim()).filter(Boolean);
  });

  // この organCode が「手術前提リスト」に入っていて、かつ postSurgery フラグがないなら NG
  if (list.includes(organCode) && !p.flags.postSurgery) {
    reason: lang === "en"
  ? "⚠️ Surgery flag is required"
  : "⚠️ 外科手術フラグが必要です"
  }
}

    const rawTag = tags.find(t => t.startsWith("raw_food_allows_"));
    if (rawTag) {
      const target = rawTag.split("_allows_")[1] ?? "";
      if (organCode === target && !p.flags.ateRawFood) {
        return need(false, lang === "en"
  ? "⚠️ Raw food flag is required"
  : "⚠️ 生もの摂取フラグが必要です");
      }
    }

    const biteTag = tags.find(t => t.startsWith("animal_bite_allows_"));
    if (biteTag) {
      const target = biteTag.split("_allows_")[1] ?? "";
      if (organCode === target && !p.flags.animalBite) {
        return need(false, lang === "en"
  ? "⚠️ Animal bite flag is required"
  : "⚠️ 動物咬傷フラグが必要です");
      }
    }

    const postBactTags = tags.filter(t => t.startsWith("post_bacteremia_allows_"));
    if (postBactTags.length > 0) {
      const allowedOrgCodes = new Set<string>();
      for (const t of postBactTags) {
        const rhs = t.split("_allows_")[1] ?? "";
        for (const code of rhs.split("|")) {
          const c = code.trim();
          if (c) allowedOrgCodes.add(c);
        }
      }
      if (allowedOrgCodes.has(organCode) && !hasBloodstreamFor(p, card)) {
  return need(false, lang === "en"
  ? "⚠️ Prior bloodstream infection with the same pathogen is required"
  : "⚠️ 先に同菌の血流感染が必要です");
}
    }

    if (tags.includes("post_viral_lung_ok") && organCode === "Lung" && !p.flags.viralRecent) {
      return need(false, lang === "en"
  ? "⚠️ Influenza or COVID-19 infection must already be on the field"
  : "⚠️ 先にインフル/コロナ感染が場に必要です");
    }

    if (card.id === "SALM" && organJP === "血液" && (p.flags.reptileContact ?? false)) {
      return { ok: true };
    }

    if (hasTag(card, "post_surgery_allows_Skin|Abdomen|CNS")) {
      const okOrg = organJP === "皮膚" || organJP === "腸管" || organJP === "中枢神経";
      if (okOrg && p.flags.postSurgery) return { ok: true };
    }

    if (hasTag(card, "surgery_allows_Skin") && organJP === "皮膚" && p.flags.postSurgery) {
      return { ok: true };
    }

    if (tags.some(t => t.startsWith("CVC_allows_"))) {
  if (organCode === "Blood" && !p.flags.hasCVC && card.id !== CANDIDA_ID) {
    return need(false, lang === "en"
  ? "⚠️ This infection cannot be placed in blood without Intravascular catheter"
  : "⚠️ この感染は血管内カテーテルが無いと血液に置けません");
  }
}
    return { ok: true };
  }

// 心臓感染を「血流」で許可する菌
const HEART_FROM_BLOOD_ONLY_IDS = new Set<string>([
  "SAUR",    // 黄色ブドウ球菌
  "ENTERO",  // エンテロコッカス
  "CONS",
]);

// 心臓ルールで meta タグを無効化したい場合のスイッチ（現状は false のまま）
const blockMetaTagsForHeart = false;

/// === 心臓（心臓感染）ルール === 
// 心臓固有ルール
function checkHeartRule(p: Player, card: Card): { ok: boolean; reason?: string } {
  const flags = (p.flags ??= {} as any);

  // ✅ 梅毒：STDカードがあれば心臓感染を許可（心内膜炎ルール等の一般ゲートを回避）
  if (String(card.id) === "SYPH") {
    if (!flags.hasSTD) {
      return {
  ok: false,
  reason: lang === "en"
    ? "⚠️ A STI card is required to infect the heart with syphilis"
    : "⚠️ 梅毒を心臓に感染させるにはSTDカードが必要です",
};
    }
    // いちおう共通の条件タグ判定は通す（STD_required など）
    const cond = checkConditionalAllows(p, card, "心臓");
    if (!cond.ok) return { ok: false, reason: cond.reason };
    return { ok: true };
  }
  const tags = card.tags ?? [];

  const hasHeartDisease  = !!flags.hasHeartDisease;
  const hasCVC           = !!flags.hasCVC;
  const hasDentalHistory = !!flags.dentalHistory;

  const bloodHasSame =
    p.field?.["血液"]?.infections?.some(c => c.id === card.id) ?? false;

  // ✅ 修正：血流感染は「同菌が血液にいる」時だけ（または菌血症カード）
  const hasBacteremiaNow =
    !!flags.bacteremiaActive || bloodHasSame;

  // ★ カンジダ（CAND）：心臓は「カンジダ血症 or 菌血症カード」で OK
  if (card.id === CANDIDA_ID) {
    const hasCandidaInBlood =
      p.field["血液"]?.infections?.some(ic => ic.id === CANDIDA_ID) ?? false;
    const hasBacteremiaCard = !!p.flags.bacteremiaActive;

    if (hasCandidaInBlood || hasBacteremiaCard) {
      return { ok: true };
    }
    return {
      ok: false,
      reason: lang === "en"
  ? "⚠️ Candida endocarditis requires either candidemia or a bacteremia card"
  : "⚠️ カンジダ心内膜炎にはカンジダ血症か菌血症カードのどちらかが必要です",
    };
  }

  // ★ SAUR / ENTERO ：
  //    - 血流がある か
  //    - 歯科治療歴フラグ（dentalHistory）がある
  //    のどちらかで心臓OK（心疾患/CVC 不要）
  if (HEART_FROM_BLOOD_ONLY_IDS.has(card.id)) {
    if (!(hasBacteremiaNow || hasDentalHistory)) {
      return {
        ok: false,
        reason: lang === "en"
  ? "⚠️ Heart infection with this pathogen requires bloodstream infection, or a bacteremia card"
  : "⚠️ この菌の心臓感染には、血流感染、または菌血症カードが必要です",
      };
    }
    return { ok: true };
  }

  // 例外：タグで心臓に direct に行けるもの
  const bypassByTag =
    tags.includes("heart_direct") || tags.includes("native_heart_pathogen");
  if (bypassByTag) return { ok: true };

  // 心疾患/CVC を使った従来ルール
  if (tags.includes("heart_disease_allows_Heart") && hasHeartDisease) return { ok: true };
  if (tags.includes("CVC_allows_Heart")           && hasCVC)          return { ok: true };

  // 菌血症 or 血流感染タグによる心臓OK（汎用 meta タグ）
  if (!blockMetaTagsForHeart && tags.includes("bacteremia_allows_Heart") && hasBacteremiaNow) {
    return { ok: true };
  }
  if (!blockMetaTagsForHeart && tags.includes("blood_presence_allows_Heart") && bloodHasSame) {
    return { ok: true };
  }

  return {
    ok: false,
    reason: lang === "en"
  ? "⚠️ Heart infection requires conditions such as bacteremia, Intravascular catheter, or bloodstream infection"
  : "⚠️ 心臓感染には菌血症・血管内カテーテル・血流感染などの条件が必要です",
};
}

  function hasTag(card: any, needle: string): boolean {
    const tags = (card as any)?.tags as string[] | undefined;
    return !!tags?.some(t => t === needle || t.startsWith(needle));
  }

function hasHCAP(p: Player): boolean {
  if (hasTraitOnFieldOrZone(p, "HCAP_state")) return true;
  return !!(p.flags as any)?.hcap;
}

// Ctrl+F: INFECTION_FORBID_HELPER
function isInfectionForbiddenThisTurn(pl: any): boolean {
  const flags = pl?.flags ?? {};
  const turnNo = Math.max(1, Number(flags.turnNo ?? 1));

  if (flags.forbidInfectionThisTurn) return true;

  const until = Number(flags.forbidInfectionUntilTurn ?? 0);
  if (Number.isFinite(until) && until === turnNo) return true;

  return false;
}

// === 置ける/置けない（感染）— コストはここでは減らさない（判定のみ） ===
function canPlaceInfection(
  p: Player,
  chosen: Card | null,
  organJP: Organ,
  opts?: { ignoreCost?: boolean }
): { ok: boolean; reason?: string } {
  // Ctrl+F: CAN_PLACE_INFECTION_FORBID
  if (isInfectionForbiddenThisTurn(p)) {
    return {
  ok: false,
  reason: lang === "en"
    ? "Infection cards cannot be played this turn due to Infection Control Month"
    : "感染制御強化月間のため、このターンは感染カードを出せません",
};
  }

  if (!chosen) {
  return {
    ok: false,
    reason: lang === "en"
      ? "Please select an infection card from your hand"
      : "手札から感染カードを選んでください",
  };
}
  if (chosen.type !== "infection") {
  return {
    ok: false,
    reason: lang === "en"
      ? "Please select an infection card"
      : "感染カードを選んでください",
  };
}

  const tags = (chosen.tags ?? []) as string[];

  // ★ raw_food_required：生もの摂取歴が必須（CAMP など）
  //   organs が腸管以外でも将来拡張しやすいように、基本はタグ優先で止める
  if (tags.includes("raw_food_required")) {
    if (!p.flags?.ateRawFood) {
      return {
  ok: false,
  reason: lang === "en"
    ? "⚠️ Raw food consumption history is required"
    : "⚠️ 生もの摂取歴が必要です",
};
    }
  }

  // ★ 「場に1枚まで」系
  if (hasTag(chosen, "unique_on_board:1")) {
    const exists = ORGANS.some(o =>
      (p.field[o]?.infections ?? []).some(ic => ic?.id === chosen.id)
    );
    if (exists) {
  return {
    ok: false,
    reason: lang === "en"
      ? "Only one copy of the same card can be on the field"
      : "同一カードは場に1枚までです",
  };
}
  }

  // ✅ CHLAM：性感染症（hasSTD）がないと「置けない」
if (String(chosen?.id ?? "") === "CHLAM") {
  if (!p.flags?.hasSTD) {
    return {
  ok: false,
  reason: lang === "en"
    ? "⚠️ Chlamydia requires an STI card"
    : "⚠️ クラミジア：性感染症カード（STD）が必要です",
};
  }
  // ✅ 追加：肺・気管支には感染しない
  if (organJP === "肺・気管支") {
    return {
  ok: false,
  reason: lang === "en"
    ? "⚠️ Chlamydia cannot infect the lung/bronchus"
    : "⚠️ クラミジアは肺・気管支には感染しません",
};
  }
}

  // ★ SAUR 血液・皮膚・眼 / カンジダ血流の特例フラグ
  const isSaurSimple =
    chosen.id === "SAUR" &&
    (organJP === "血液" || organJP === "皮膚" || organJP === "眼");

  const isCandidaBlood =
    chosen.id === CANDIDA_ID && organJP === "血液";

  // ★ SAUR 血液・皮膚・眼 & カンジダ血流 では
  //     これらのリスク要因チェックは無視する
  if (!isSaurSimple && !isCandidaBlood) {
    // ★ 動物関連のリスク要因
    if (hasTag(chosen, "animal_contact_required") && !p.flags.animalContact) {
      return {
  ok: false,
  reason: lang === "en"
    ? "Animal contact history is required"
    : "動物接触歴が必要です",
};
    }
    if (hasTag(chosen, "animal_bite_required") && !p.flags.animalBite) {
      return {
  ok: false,
  reason: lang === "en"
    ? "Animal bite history is required"
    : "動物咬傷歴が必要です",
};
    }
    if (hasTag(chosen, "reptile_contact_required") && !p.flags.reptileContact) {
      return {
  ok: false,
  reason: lang === "en"
    ? "Reptile contact history is required"
    : "爬虫類接触歴が必要です",
};
    }
    // ★ 旅行 / STD 
    if (hasTag(chosen, "travel_required") && !p.flags.hasOverseasTravel) {
      return {
  ok: false,
  reason: lang === "en"
    ? "Overseas travel history is required"
    : "海外渡航歴が必要です",
};
    }
    if (hasTag(chosen, "STD_required") && !p.flags.hasSTD) {
      return {
  ok: false,
  reason: lang === "en"
    ? "An STD card is required"
    : "STIカードが必要です",
};
    }
  }

// ★ コアグラーゼ陰性ブドウ球菌（CONS）専用ルール
if (chosen.id === "CONS") {
  // ✅ 眼は無条件でOK（あなたの仕様）
  if (organJP === "眼") {
    return { ok: true };
  }

  // ② 血液に出すときは CVC 必須（tags: CVC_allows_Blood）
  if (organJP === "血液" && !p.flags.hasCVC) {
    return {
  ok: false,
  reason: lang === "en"
    ? "⚠️ A Intravascular catheter card is required to infect blood with Coagulase-negative staphylococcus"
    : "⚠️ コアグラーゼ陰性ブドウ球菌を血液に感染させるには血管内カテーテルカードが必要です",
};
  }

  // ③ 皮膚に出すときは 外科手術カード（術後フラグ）必須（tags: surgery_allows_Skin）
  if (organJP === "皮膚" && !p.flags.postSurgery) {
    return {
  ok: false,
  reason: lang === "en"
    ? "⚠️ A surgery card is required to infect skin with Coagulase-negative staphylococcus"
    : "⚠️ コアグラーゼ陰性ブドウ球菌を皮膚に感染させるには外科手術カードが必要です",
};
  }

  // ✅ それ以外の部位（心臓など）は、後段の organAllowed / heartRule / cnsRule に任せる
}

  // ★ カンジダ：心臓・眼・骨関節筋肉は
  //   「菌血症カードあり」または「血液にカンジダ1枚以上」で解禁
  if (chosen.id === CANDIDA_ID) {
    const organCode = ORG_JP_TO_CODE[organJP];

    if (
      organCode === "Heart" ||
      organCode === "Eye" ||
      organCode === "BoneJointMuscle"
    ) {
      const hasCandidaInBlood =
        p.field["血液"]?.infections?.some(ic => ic.id === CANDIDA_ID) ?? false;
      const hasBacteremiaCard = !!p.flags.bacteremiaActive;

      if (!(hasCandidaInBlood || hasBacteremiaCard)) {
        return {
          ok: false,
          reason: lang === "en"
  ? '⚠️ Candida infection of heart/eye/bone-joint requires a "bacteremia card" or "candidemia"'
  : "⚠️ カンジダ心臓/眼/骨関節感染には「菌血症カード」または「カンジダ血症」が必要です",
        };
      }
    }
  }

  // ★ マイコプラズマ：生殖器は外科手術カード（術後フラグ）必須
  if (chosen.id === "MYCO" && organJP === "生殖器" && !p.flags.postSurgery) {
    return {
      ok: false,
      reason: lang === "en"
  ? "⚠️ A surgery card is required to infect the genital tract with Mycoplasma"
  : "⚠️ マイコプラズマを生殖器に感染させるには外科手術カードが必要です",
    };
  }

  // ★ 免疫不全要求（タグで一括管理）
  const requiresImmuneDeficit =
    tags.some(t =>
      t.includes("immune_deficit_required") ||
      t.includes("immunodeficiency_required") ||
      t === "immune_deficit" ||
      t === "immunodeficiency"
    );

  if (requiresImmuneDeficit && !hasImmuneDeficit(p)) {
    return {
  ok: false,
  reason: lang === "en"
    ? "Immunodeficiency is required"
    : "免疫不全状態が必要です",
};
  }

  // ★ コリネバクテリウム（CORNY）：免疫不全 または CVC が必須
  if (tags.includes("immune_deficit_or_CVC_required")) {
    const hasImmune = hasImmuneDeficit(p);
    const hasCVC = !!p.flags?.hasCVC;
    if (!(hasImmune || hasCVC)) {
      return {
        ok: false,
        reason: lang === "en"
  ? "⚠️ Corynebacterium bloodstream infection requires either immunodeficiency or a Intravascular catheter card"
  : "⚠️ コリネバクテリウム血流感染には免疫不全状態かC血管内カテーテルカードのどちらかが必要です",
      };
    }
  }

  const isCandidaSpecialOrg =
    chosen.id === CANDIDA_ID &&
    (organJP === "血液" || organJP === "心臓" || organJP === "眼" || organJP === "骨/関節/筋肉");

  // ★ SAUR 血液/皮膚/眼 & カンジダ（血液/心臓/眼/骨関節）では
  //    これらのリスク要因チェックは無視する（専用ルールに委ねる）
  if (!isSaurSimple && !isCandidaSpecialOrg) {
    const cond = checkConditionalAllows(p, chosen, organJP);
    if (!cond.ok) return { ok: false, reason: cond.reason };
  }

 // ★ 緑膿菌（PAE）専用ルール
if (chosen.id === "PAE") {
  // ① 高リスク臓器（肺/尿路/血液/眼/耳鼻）
  const highRiskOrgans = new Set<Organ>([
    "肺・気管支",
    "尿路",
    "血液",
    "耳・鼻",
    "眼",
  ]);

  // 条件：免疫不全 or 相手ABXが「効果処理まで到達」(不発でもOK)
  const immDef = hasImmuneDeficit(p);
  const everAbxResolved = !!(p.flags as any)?.everAbxResolvedFromOpponent;

  // 条件：HCAP（肺のみ救済）
  const hcapOkForLungOnly = (organJP === "肺・気管支") && hasHCAP(p);

  if (highRiskOrgans.has(organJP)) {
    // 肺： immDef / everAbxResolved / HCAP のどれでもOK
    // 肺以外： immDef / everAbxResolved のどちらか必須（HCAPは効かせない）
    if (organJP === "肺・気管支") {
      if (!immDef && !everAbxResolved && !hcapOkForLungOnly) {
        return {
          ok: false,
          reason: lang === "en"
  ? '⚠️ P.aeruginosa (lung) requires "immunodeficiency", or "after opponent ABX resolution", or "healthcare-associated pneumonia (HCAP)"'
  : "⚠️ 緑膿菌（肺）は『免疫不全』または『相手ABX処理後（不発含む）』または『医療ケア関連肺炎(HCAP)』が必要です",
        };
      }
    } else {
      if (!immDef && !everAbxResolved) {
        return {
          ok: false,
         reason: lang === "en"
  ? '⚠️ P.aeruginosa can occur only after "immunodeficiency" or "after opponent ABX resolution "'
  : "⚠️ 緑膿菌は『免疫不全』または『相手ABX処理後（不発含む）』の後にのみ発症します",
        };
      }
    }
  }

  // ② 皮膚・腸管・中枢神経は「外科手術後のみ」
  if (
    (organJP === "皮膚" || organJP === "腸管" || organJP === "中枢神経") &&
    !(p.flags as any)?.postSurgery
  ) {
    return {
      ok: false,
      reason: lang === "en"
  ? "⚠️ Infection of this site with P.aeruginosa requires a surgery card"
  : "⚠️ 緑膿菌のこの部位感染には外科手術カードが必要です",
    };
  }
}

  // ★ コスト判定（ignoreCost 指定時はスキップ）
  if (!opts?.ignoreCost) {
    let need = getEffectiveCostForInfection(p, chosen!, organJP);

    // ★ 粟粒結核解禁後は、結核菌の実効コストを 1 に固定
    if (chosen.id === "TB" && p.flags?.tbMiliaryUnlocked) {
      need = 1;
    }

    if ((p.cost ?? 0) < need) {
      return {
  ok: false,
  reason: lang === "en"
    ? `Not enough cost (Required: ${need})`
    : `コスト不足（必要:${need}）`,
};
    }
  }

  // ===== CDI 専用ゲート（canPlaceInfection内）=====
if (chosen?.id === "CDI") {
  // ① 腸管だけ（JSONで縛ってても二重で安全）
  if (organJP !== "腸管") {
    return {
  ok: false,
  reason: lang === "en"
    ? "⛔ Clostridioides (CDI) can infect only the intestine"
    : "⛔ クロストリジオイデス（CDI）は腸管にしか感染できません",
};
  }

  // ② 相手ABXの“効果処理”後（不発含む）だけ
  const ok = !!(p as any)?.flags?.everAbxResolvedFromOpponent;
  if (!ok) {
    return {
      ok: false,
      reason: lang === "en"
  ? "⛔ Clostridioides (CDI) can infect only after the opponent's antibiotic effect has been resolved"
  : "⛔ クロストリジオイデス（CDI）は相手の抗菌薬の効果処理後にのみ感染可能です",
    };
  }
}

  // ===== ここから臓器対応チェック（ABAU / CPERF / AERO 等含む） =====
  const organCode = ORG_JP_TO_CODE[organJP];
  const cardOrgCodes = toCodeArray(chosen.organs);

  // ★ このカードが「元々許可されている臓器かどうか」
let organAllowed = cardOrgCodes.length === 0 || cardOrgCodes.includes(organCode);

// ================================
// ✅ 個別菌の「腸管/血液」条件ゲート（ここで確定）
// ================================

// ---- AERO（エロモナス）----
// 腸管は「生もの摂取歴あり」でのみ許可
if (chosen.id === "AERO" && organJP === "腸管") {
  const needs = tags.includes("raw_fish_history_allows_Abdomen");
  if (needs && !p.flags?.ateRawFood) {
    return {
  ok: false,
  reason: lang === "en"
    ? '⚠️ Aeromonas: intestinal infection requires "raw food consumption history"'
    : "⚠️ エロモナス：腸管感染には『生もの摂取歴あり』が必要です",
};
  }
}

// ---- LIST（リステリア）----
// 腸管は「生もの摂取歴あり」でのみ許可（=無条件で腸管に置けない）
if (chosen.id === "LIST" && organJP === "腸管") {
  if (!p.flags?.ateRawFood) {
    return {
  ok: false,
  reason: lang === "en"
    ? '⚠️ Listeria: intestinal infection requires "raw food consumption history"'
    : "⚠️ リステリア：腸管感染には『生もの摂取歴あり』が必要です",
};
  }
}

// ---- BCER（バチルス）----
// 要件：
//  - 血液：CVC または 免疫不全 で許可
//  - 腸管：生もの摂取カード（= ateRawFood）で食中毒許可
if (chosen.id === "BCER") {
  if (organJP === "血液") {
    if (!(p.flags?.hasCVC || hasImmuneDeficit(p))) {
      return {
  ok: false,
  reason: lang === "en"
    ? '⚠️ Bacillus: bloodstream infection requires "Intravascular catheter" or "immunodeficiency"'
    : "⚠️ バチルス：血流感染には『血管内カテーテル』または『免疫不全』が必要です",
};
    }
  }
  if (organJP === "腸管") {
    if (!p.flags?.ateRawFood) {
      return {
  ok: false,
  reason: lang === "en"
    ? '⚠️ Bacillus: intestinal food poisoning requires "raw food consumption"'
    : "⚠️ バチルス：腸管食中毒には『生もの摂取』が必要です",
};
    }
  }
}

// ✅ HCAPゲート（肺のみ）
//   肺・気管支に PAE / ABAU / SERR / ENB を置くには、攻撃側(p)が HCAP 状態である必要
const HCAP_PATHOGENS = new Set(["ABAU", "SERR", "ENB", "CFRE"]);

if (organJP === "肺・気管支" && HCAP_PATHOGENS.has(String(chosen.id))) {
  const attackerHasHCAP = hasHCAP(p);

  if (!attackerHasHCAP) {
    // canPlaceInfection は最終的に {ok:false, reason:"..."} を返せるので、ここで即returnが一番安全
    return {
      ok: false,
      reason: lang === "en"
  ? "🏥 This pathogen cannot cause pneumonia without HCAP (healthcare-associated pneumonia card)"
  : "🏥 HCAPがないため、この菌で肺炎は発症できません（医療ケア関連肺炎カードが必要）",
    };
  }
}

  // ★ カンジダ：organs に Blood がなくても血液に置くことを許可
  const isCandidaBloodSpecial = isCandidaBlood;
  if (isCandidaBloodSpecial) {
    organAllowed = true;
  }

  // A. 生もの系: raw_food_allows_Abdomen（例: CPERF, AERO）
  if (!organAllowed) {
    const rawTag = tags.find(t => t.startsWith("raw_food_allows_"));
    if (rawTag) {
      const target = rawTag.split("_allows_")[1] ?? "";
      if (organCode === target) {
        if (!p.flags.ateRawFood) {
          return {
  ok: false,
  reason: lang === "en"
    ? "⚠️ Raw food consumption history is required"
    : "⚠️ 生もの摂取歴が必要です",
};
        }
        organAllowed = true;
      }
    }
  }

  // B. 外科手術系: surgery_allows_Skin（例: ABAU）
  if (!organAllowed) {
    const surgTag = tags.find(t => t.startsWith("surgery_allows_"));
    if (surgTag) {
      const target = surgTag.split("_allows_")[1] ?? "";
      if (organCode === target) {
        if (!p.flags.postSurgery) {
          return {
  ok: false,
  reason: lang === "en"
    ? "⚠️ A surgery card is required"
    : "⚠️ 外科手術カードが必要です",
};
        }
        organAllowed = true;
      }
    }
  }

  // C. 一般的な *_allows_* タグ & STD_trachomatis_cost0 による解禁
  let allowByTag = false;
  let allowByStdTrachomatis = false;

  if (!organAllowed) {
    allowByTag = tags.some(t => {
      if (!t.includes("_allows_")) return false;
      const rhs = t.split("_allows_")[1] ?? "";
      return rhs.split("|").some(code => code.trim() === organCode);
    });

    allowByStdTrachomatis = tags.some(t => {
      if (!t.startsWith("STD_trachomatis_cost0:")) return false;
      if (!p.flags.hasSTD) return false;
      const rhs = t.split(":")[1] ?? "";
      const codes = rhs.split("|").map(s => s.trim());
      return codes.includes(organCode);
    });

    if (isSaurSimple) {
      organAllowed = true; // SAUR 血液/皮膚/眼は特例で通す
    } else if (allowByTag || allowByStdTrachomatis) {
      organAllowed = true;
    }
  }

  if (!organAllowed) {
    return {
  ok: false,
  reason: lang === "en"
    ? "This card cannot be placed on that organ"
    : "その臓器には配置できません",
};
  }

  // ★ 自陣での枚数制限（unique_on_board:n）
  const limitTag = tags.find(t => t.startsWith("unique_on_board:"));
  if (limitTag) {
    const lim = Number(limitTag.split(":")[1] ?? "1");
    const owned = ORGANS.reduce(
      (acc, o) =>
        acc + (p.field[o]?.infections ?? []).filter(ic => ic.id === chosen.id).length,
      0
    );
    if (owned >= lim) {
      return {
  ok: false,
  reason: lang === "en"
    ? `You can have at most ${lim} copies of this card on your field`
    : `同カードは自陣で最大${lim}枚までです`,
};
    }
  }

  // ★ CNS / 心臓は追加ルール
  if (organJP === "中枢神経") {
    const cns = checkCnsRule(p, chosen);
    if (!cns.ok) return cns;
  } else if (organJP === "心臓") {
    const h = checkHeartRule(p, chosen);
    if (!h.ok) return h;
  }

  // ===== ここから混合感染ルール =====
  const slot = p.field[organJP];
  const hasMix = slot.states.some(s => s.id === "STATE_MIX");
  const sameSpeciesOnly = slot.infections.every(ic => ic.id === chosen.id);
  const allowDefaultMixInBile = organJP === "肝胆道";

  // ★ ウイルス判定（重複感染を許可するために使う）
const isVirus = (card: Card | undefined | null): boolean => {
  if (!card) return false;
  const any = card as any;

  const id = String(any.id ?? "").toUpperCase();
  const cat = String(any.category ?? "").toLowerCase();

  // ✅ category が日本語/英語どっちでも拾う（ただし "viral" を category に入れる運用なら残す）
  if (cat.includes("ウイルス") || cat.includes("virus")) return true;

  // ✅ id は拡張（あなたのデータ揺れに強くする）
  const VIRUS_IDS = new Set([
    "FLU", "INF", "INFL", "INFLUENZA",
    "COVID", "SARS2", "SARS-COV-2",
    "RSV", "HMPV",
    "ADENO", "ADV",
    "RHI", "RHINO", "RV",
    "PARA", "PIV",
    "CMV", "EBV", "HSV", "VZV",
    "DENGUE",
  ]);
  if (VIRUS_IDS.has(id)) return true;

  // ✅ id のパターンでも拾う（命名規則があるなら強い）
  if (id.includes("VIRUS") || id.endsWith("_V") || id.startsWith("V_")) return true;

  // ✅ tags は「明示タグ」だけ許可（部分一致禁止）
  const tags = Array.isArray(any.tags) ? any.tags.map((t:any)=>String(t)) : [];
  if (tags.includes("is_virus")) return true;

  return false;
};

  const allowVirusMix = isVirus(chosen) || slot.infections.some(ic => isVirus(ic));

  const hasPontiacTag = tags.includes("pontiac_non_specific_if_lung_coinfected");
  const allowPontiacCoinfect =
    organJP === "肺・気管支" &&
    hasPontiacTag &&
    (slot.infections?.length ?? 0) > 0 &&
    (slot.infections ?? []).some(ic => ic.id !== chosen.id);

   // ★ 誤嚥性肺炎（SEV_ASPIRATION）があるなら肺での混合感染を許可（スロットorゾーン）
  const hasAspiration =
  ((slot.states ?? []) as any[]).some((s: any) => String(s?.id ?? "") === "SEV_ASPIRATION") ||
  ((p.severityZone ?? []) as any[]).some((s: any) => String(s?.id ?? "") === "SEV_ASPIRATION");

  const allowAspirationLungMix =
  organJP === "肺・気管支" && hasAspiration;

  // ★ カード側のタグで「混合可」を明示するもの（CDI など）
  const allowTagMix = tags.includes("mix_allowed");

   // ===== LEGIO ロック：肺にLEGIOがいる場合、同居できる相手を1種類に限定 =====
const hasLegio = organJP === "肺・気管支" && (slot.infections ?? []).some((ic: any) => ic.id === "LEGIO");

// lockId は "STATE_LEGIO_LOCK:<A_ID>" の形
const lock = hasLegio ? getLegioLockId(slot) : null;
const allowedAId = lock ? lock.slice(LEGIO_LOCK_PREFIX.length) : null;

// 「例外的に混在OK」になる条件：
// - 肺で
// - LEGIOがいる
// - lock があり
// - 置こうとしている菌が allowId か LEGIO 自身
const allowLegioLockedCoinfect =
  organJP === "肺・気管支" &&
  hasLegio &&
  !!allowedAId &&
  (chosen.id === "LEGIO" || chosen.id === allowedAId);

  const mixingAllowed =
  hasMix ||
  allowDefaultMixInBile ||
  allowVirusMix ||
  allowPontiacCoinfect ||
  allowAspirationLungMix ||
  allowTagMix ||
  allowLegioLockedCoinfect;

  if (slot.infections.length > 0 && !(mixingAllowed || sameSpeciesOnly)) {
    return {
  ok: false,
  reason: lang === "en"
    ? `"Mixed Infection" is required for a different pathogen (except hepatobiliary/virus cases)`
    : "別菌は『混合感染』が必要（肝胆道/ウイルスは例外）",
};
  }

  // ================================
// ✅ 緑膿菌(PAE) は「混合感染カード等が無い限り」1臓器1菌
//   - 既に別菌がいる臓器へ PAE を新規追加するのを禁止
//   - 同菌スタック（既にPAEがいる臓器へPAEを重ねる）はOK
// ================================
if (chosen.id === "PAE") {
  const hasAny = (slot.infections?.length ?? 0) > 0;
  const alreadyHasPAE = (slot.infections ?? []).some((ic: any) => ic?.id === "PAE");
  const hasOtherSpecies = (slot.infections ?? []).some((ic: any) => ic?.id !== "PAE");

  // 「PAEを新規菌種として追加」しようとしている
  const addingAsNewSpecies = hasAny && !alreadyHasPAE;

  // 明示的に混合を許可する条件だけを採用（＝ "など"）
  // ※ ここはあなたの仕様に合わせて増減してOK
  const explicitMixOk =
    hasMix ||                     // 混合感染カード
    allowDefaultMixInBile ||       // 肝胆道デフォルト混合
    allowAspirationLungMix;        // 誤嚥性肺炎での混合（肺のみ）

  // 既に別菌がいる臓器へ「新規でPAEを足す」のは explicitMixOk が無い限り禁止
  if (addingAsNewSpecies && hasOtherSpecies && !explicitMixOk) {
    return {
      ok: false,
      reason: lang === "en"
  ? "⚠️ P.aeruginosa cannot be added to an organ with a different pathogen unless mixing is explicitly allowed"
  : "⚠️ 緑膿菌は混合感染（例：混合感染カード/肝胆道/誤嚥）なしでは別菌のいる臓器に追加できません",
    };
  }
}

  // 既にこの菌がいるか？（= 重ね置きか？）
const alreadyHasChosen = slot.infections.some(ic => ic.id === chosen.id);

if (slot.infections.length > 0 && !sameSpeciesOnly) {
  // ★ 重要：新規菌種を追加する時だけ cap を見る
  if (!alreadyHasChosen) {
    const cap = getMixCapacity(p, organJP);
    const now = distinctSpeciesCount(slot);
    if (now >= cap) {
      const capText = cap === Infinity ? "∞" : String(cap);
      return {
  ok: false,
  reason: lang === "en"
    ? `The simultaneous pathogen limit (${capText}) has been reached`
    : `同時菌種の上限(${capText})に達しています`,
};
    }
  }
}

const isNewSpecies = !slot.infections.some(ic => ic.id === chosen.id);

if (slot.infections.length > 0 && isNewSpecies && !(mixingAllowed || sameSpeciesOnly)) {
  return {
  ok: false,
  reason: lang === "en"
    ? `"Mixed Infection" is required for a different pathogen (except hepatobiliary/virus cases)`
    : "別菌は『混合感染』が必要（肝胆道/ウイルスは例外）",
};
}

  return { ok: true };
}

// 例外的に血流感染が無くても CNS に行ける病原体
// クリプトコッカス, リステリア, インフルエンザ, COVID, 結核菌, 髄膜炎菌など
const CNS_UNCONDITIONAL_IDS = new Set<string>([
  "CRYP",   // クリプトコッカス
  "LIST",     // リステリア
  "FLU",      // インフルエンザ
  "COVID",    // COVID-19
  "TB",      // 結核菌
  "NMEN",     // 髄膜炎菌
  "SYPH",   // ★ 梅毒
]);

// 中枢神経固有ルール
function checkCnsRule(p: Player, card: Card): { ok: boolean; reason?: string } {
  const flags = (p.flags ??= {} as any);

  // 例外：血流なしでもCNSに行ける
  if (CNS_UNCONDITIONAL_IDS.has(card.id) || !!flags.postSurgery) {
    const cond = checkConditionalAllows(p, card, "中枢神経");
    if (!cond.ok) return { ok: false, reason: cond.reason };
    return { ok: true };
  }

  const hasBacteremiaCard = !!flags.bacteremiaActive;
  const hasSameInBlood = hasBloodInfectionOf(p, card.id);

  // SPN/HINF/NOC は「同菌の血液感染」or「菌血症カード」
  if (card.id === "SPN" || card.id === "HINF" || card.id === "NOC") {
    if (!(hasSameInBlood || hasBacteremiaCard)) {
      return {
        ok: false,
        reason: lang === "en"
  ? `⚠️ Infection of the CNS with ${card.name ?? card.id} requires bloodstream infection (same pathogen in blood) or a bacteremia card`
  : `⚠️ 中枢神経の${card.name ?? card.id}感染には血流感染（同菌の血液感染）か菌血症カードが必要です`,
      };
    }
  } else {
    if (!(hasSameInBlood || hasBacteremiaCard)) {
      return {
        ok: false,
        reason: lang === "en"
  ? "⚠️ CNS infection generally requires prior bloodstream infection (same pathogen in blood) or a bacteremia card"
  : "⚠️ 中枢神経感染は基本的に血流感染後（同菌の血液感染）か菌血症カードが必要です",
      };
    }
  }

  const cond = checkConditionalAllows(p, card, "中枢神経");
  if (!cond.ok) return { ok: false, reason: cond.reason };
  return { ok: true };
}

function tryResolvePendingAssistOnOrgan(organ: Organ): boolean {
  if (!pendingAssist) return false;

  // organ クリックで解決すべき種類だけ通す
  const pid = String((pendingAssist as any).id ?? "").trim();

  // ICU は臓器選択で確定
  if (pid === "ASSIST_ICU") {
    applyAssistTarget(pendingAssist, { organ, index: -1 });
    return true; // 「感染配置」などを止める
  }

  // 死菌は「感染カード1枚選択」が正仕様なので臓器クリックでは解決しない
  if (pid === "ASSIST_HAND_WASHING") {
  setGame(prev => {
    const next = cloneGame(prev) as Game;
    return next;
  });
  setPendingAssist(null);
  return true; // 誤爆防止で通常動作も止める
}

  // それ以外の pending は organ クリックでは処理しない（通常の感染/重症化を優先させたいなら false）
  return false;
}

  // === IS の状況をログに出すだけのヘルパー（勝敗は endTurn でだけ判定） ===
function maybeCheckIS15(g: Game) {
  const p0 = g.players[0];
  const p1 = g.players[1];

  recomputeIS(p0);
  recomputeIS(p1);

  // 必要ならログを残す（うるさければこの push は消してOK）
  // g.log.push(`ℹ️ IS状況: 先攻 ${is0} / 後攻 ${is1}（最終判定はターン終了時）`);
}

function playInfection(organ: Organ, opts?: { ignoreCost?: boolean }) {
    // Assist のターゲット選択中ならそっち優先
    if (tryResolvePendingAssistOnOrgan(organ)) return;
    if (game.winner) return;

    setGame(prev => {
    const next = cloneGame(prev) as Game;
    const p = next.players[next.current];
    const actorIndex = next.current as PlayerIndex;
    const allowIgnoreCost = (next.phase === "init") || !!opts?.ignoreCost;

  // ★ 感染禁止（ターン番号で管理）
const flags = (p.flags ??= {} as any);
const nowTurnNo = Math.max(1, Number(flags.turnNo ?? 1)); // 念のため

// forbidInfectionUntilTurn === nowTurnNo の間だけ感染禁止（= そのターン限定）
if (Number(flags.forbidInfectionUntilTurn ?? 0) === nowTurnNo && !allowIgnoreCost) {
  next.log.push(
  lang === "en"
    ? "⛔ Infection is prohibited this turn (Infection Control Month)"
    : "⛔ このターンは感染禁止（感染制御強化月間）"
);
  return next;
}

      // ★ 初期感染フェーズ中は forceHandIndex を優先
      const effectiveIndex =
        (next.phase === "init" && forceHandIndex !== null)
          ? forceHandIndex
          : selectedHandIndex;

      const chosen =
        effectiveIndex !== null && effectiveIndex !== undefined
          ? p.hand[effectiveIndex]
          : null;

      const intent = canPlaceInfection(p, chosen, organ, { ignoreCost: allowIgnoreCost });
if (!intent.ok) {
  next.log.push(
  lang === "en"
    ? `⛔ Cannot place infection: ${intent.reason ?? "Unknown reason"}`
    : `⛔ 感染不可：${intent.reason ?? "理由不明"}`
);
  return next;
}

// コストチェック（ignoreCost は init フェーズでのみ有効）
if (!allowIgnoreCost) {
  let need = getEffectiveCostForInfection(p, chosen!, organ);

  // ✅ FLU/COVID直後「次の1回だけ」判定（臓器非依存）
  //  - 次の感染が対象なら cost-1 & 消費
  //  - 次の感染が対象外なら、その時点で予約を破棄（以後通常コスト）
  //  - コスト不足で失敗した場合は予約を破棄しない
  const f = (p.flags ??= {} as any);
  const targets: string[] = Array.isArray(f.comboNextTargets) ? f.comboNextTargets : [];

  const isComboArmed = targets.length > 0;
  const isComboTarget = isComboArmed && targets.includes(chosen!.id);

  // 「対象なら割引」はここで計算（ただし消費は支払い成功後）
  if (isComboTarget) {
    need = Math.max(0, need - 1);
  }

  if ((p.cost ?? 0) < need) {
    next.log.push(
  lang === "en"
    ? `⛔ Not enough cost (Required: ${need})`
    : `⛔ コスト不足（必要:${need}）`
);
    return next;
  }

  // 支払い確定
  p.cost -= need;

  // ✅ ここで “直後1回” を確定消費/破棄
  if (isComboTarget) {
    f.comboNextTargets = [];
    next.log.push(
  lang === "en"
    ? "Combo activated: cost -1 (one time only)"
    : "コンボ発動：１回のみcost-1"
);
  } else if (isComboArmed) {
    // 次が対象外だった＝直後ではないので予約破棄
    f.comboNextTargets = [];
  }
}

    // 手札から実際に取り出す
    const placed = p.hand.splice(effectiveIndex!, 1)[0];

    // ★ ワクチン / 病原体隔離トラップ判定
    //   初期感染フェーズや ignoreCost(true) のときは発動させない
    const isInitPhase = allowIgnoreCost;
    if (!isInitPhase) {
      const attackerIdx = actorIndex;
      if (
        tryConsumeOpponentVaccineForInfection(next, attackerIdx, placed) ||
        tryConsumeOpponentIsolationForInfection(next, attackerIdx, placed)
      ) {
        // 対象感染カードは場に出さず、自分の捨て札へ
        p.discard.push(placed);
        recomputeIS(p);
        maybeCheckIS15(next);
        return next;
      }
    }
    
      // 実際に配置
p.field[organ].infections.push(placed);

// ===== LEGIO：置いた瞬間に “同居可能な相手(A)” を固定 =====
if (organ === "肺・気管支" && placed.id === "LEGIO") {
  const slot = p.field[organ];

  // LEGIO 以外で既にいた感染（＝カードA候補）
  // ※この時点で slot.infections には “今置いたLEGIO” も入っているので除外する
  const existing = (slot.infections ?? []).filter((ic: any) => ic?.id !== "LEGIO");

  // 仕様：最初にいた1種を A として固定
  if (existing.length > 0) {
    setLegioLock(slot as any, String(existing[0].id));
  }
}

// ✅ 直後1回だけコンボの予約（臓器非依存）
{
  const f = (p.flags ??= {} as any);

  if (placed.id === "COVID") {
    f.comboNextTargets = ["ASPG"];
    next.log.push(
  lang === "en"
    ? "The next Aspergillus costs -1 (one time only)"
    : "次にアスペルギルスを出すと cost-1（1回のみ）"
);
  }

  if (placed.id === "FLU") {
    f.comboNextTargets = ["SPN", "HINF", "SAUR"];
    next.log.push(
  lang === "en"
    ? "The next S.pneumoniae, H.influenzae, or S.aureus costs -1 (one time only)"
    : "次に肺炎球菌、インフルエンザ菌、黄色ブドウ球菌を出すと cost-1（1回のみ）"
);
  }
}

recomputeIS(p);

    if (placed.id === "FLU" || placed.id === "COVID") {
      p.flags.viralRecent = true;
    }

    next.log.push(
  p.field[organ].infections.filter(ic => ic.id === placed.id).length > 1
    ? (
        lang === "en"
          ? `${p.name}: stacked "${placed.name}" on ${organ}`
          : `${p.name}: 『${placed.name}』を ${organ} に重ね置き`
      )
    : (
        lang === "en"
          ? `${p.name}: infected ${organ} with "${placed.name}"`
          : `${p.name}: 『${placed.name}』を ${organ} に感染`
      )
);

    // ★ 相手が置いた重症化は画面に表示（中身は見せてOK）
if (next.current === 1) {
  triggerFlashCard(placed, actorIndex, false);
}

    maybeCheckIS15(next);

    // ======== ここから演出 ========
      // ① ダメージ演出: 「攻撃を受けた側」のキャラを揺らす
      const damageSide = (actorIndex === 0 ? 1 : 0) as 0 | 1;
      triggerHitSide(damageSide);

      // ② 相手プレイヤー（ここでは actorIndex === 1 を想定）が感染カードを使ったときは
      //    カードを2秒フラッシュ表示（※効果は即時で、演出はオーバーレイ）
      if (actorIndex === 1) {
        triggerFlashCard(placed, actorIndex, false);
      }

      // ======== ここまで演出 ========

      // === 初期感染フェーズ専用の後処理 ===
      if (next.phase === "init") {
        if (!p.flags) p.flags = {} as any;
        p.flags.initPlaced = true;

        const p0Done = !!next.players[0].flags?.initPlaced;
        const p1Done = !!next.players[1].flags?.initPlaced;

        if (!p0Done || !p1Done) {
          const targetIdx = (!p0Done ? 0 : 1) as 0 | 1;
          if (!next.players[targetIdx].flags?.initPlaced) {
            next.current = targetIdx;
            resolveInitialInfectionFor_mut(next, targetIdx, n => setForceHandIndex(n));
          }
        }

        const done0 = !!next.players[0].flags?.initPlaced;
        const done1 = !!next.players[1].flags?.initPlaced;

        if (done0 && done1) {
  for (const idx of [0, 1] as const) {
    const pl = next.players[idx];
    shuffleInPlace(pl.deck, next.rand ?? (() => Math.random()));

    while (pl.hand.length < 4 && pl.deck.length > 0) {
      pl.hand.push(pl.deck.shift()!);
    }
  }

  next.phase = "start";
  next.current = difficultyMode === "hard" ? 1 : 0;

  next.log.push(
  difficultyMode === "hard"
    ? (
        lang === "en"
          ? "Initial infection completed for both players. Shuffled decks and dealt 4 cards → The opponent's turn begins"
          : "初期感染が両者完了。山をシャッフルして4枚配布 → ハードコアのため相手先攻で開始"
      )
    : (
        lang === "en"
          ? "Initial infection completed for both players. Shuffled decks and dealt 4 cards → First player's turn begins"
          : "初期感染が両者完了。山をシャッフルして4枚配布 → 先攻ターン開始"
      )
);
}
        return next;
      }

      return next;
    });

    setSelectedHandIndex(null);
    if (forceHandIndex !== null) setForceHandIndex(null);
  }

function canPlaceStateMix(
    p: Player,
    chosen: Card | null,
    organJP: Organ
  ): { ok: boolean; reason?: string } {
    if (!chosen) {
  return {
    ok: false,
    reason: lang === "en"
      ? 'Please select "Mixed Infection" from your hand'
      : "手札から『混合感染』を選んでください",
  };
}
    if (chosen.id !== "STATE_MIX") {
  return {
    ok: false,
    reason: lang === "en"
      ? 'Please select a "Mixed Infection" card'
      : "『混合感染』カードを選んでください",
  };
}
    if (p.cost < 1) {
  return {
    ok: false,
    reason: lang === "en" ? "Not enough cost" : "コスト不足",
  };
}

    const slot = p.field[organJP];
    if (!slot || slot.infections.length === 0) {
      return {
  ok: false,
  reason: lang === "en"
    ? "Please place at least one infection card first"
    : "先に感染カードを1枚以上配置してください",
};
    }

    return { ok: true };
  }

  function canPlaceSeverity(
  p: Player,
  chosen: Card | null,
  organJP: Organ
): { ok: boolean; reason?: string } {
  if (!chosen) {
    return {
  ok: false,
  reason: lang === "en"
    ? "Please select a severity card from your hand"
    : "手札から重症化カードを選んでください",
};
  }

  const targeted = isOrganTargetedSeverity(chosen);
  const severityLike = isSeverity(chosen);

  // ★「臓器ターゲットの耐性(SEV_ESBL)」は、
  //    severityLike=false でも通すようにする
  if (!targeted && !severityLike) {
    return {
  ok: false,
  reason: lang === "en"
    ? "This is not a severity card"
    : "重症化カードではありません",
};
  }

  const need = (chosen as any).cost ?? 1;
  if (p.cost < need) {
    return {
  ok: false,
  reason: lang === "en"
    ? `Not enough cost (Required: ${need})`
    : `コスト不足（必要:${need}）`,
};
  }

  const slot = p.field[organJP];
  if ((slot.infections ?? []).length === 0) {
    return {
  ok: false,
  reason: lang === "en"
    ? "Please place an infection card first"
    : "先に感染カードを置いてください",
};
  }

  // ★ ここから先は今までと同じロジックでOK
  if (targeted) {
    const result = validateOrganTargetedSeverity(p, organJP, chosen);
    if (!result.ok) {
      return {
  ok: false,
  reason: result.reason ?? (lang === "en"
    ? "Organ placement conditions are not satisfied"
    : "臓器配置条件を満たしていません"),
};
    }
    return { ok: true };
  }

  // ここに来るのは「臓器ターゲットでない純粋な重症化カード」
  const organCode = ORG_JP_TO_CODE[organJP];
  const cardOrgCodes = toCodeArray(chosen.organs);
  if (cardOrgCodes.length > 0 && !cardOrgCodes.includes(organCode)) {
    return {
  ok: false,
  reason: lang === "en"
    ? "This card cannot be placed on this organ"
    : "この臓器には置けません",
};
  }

  return { ok: true };
}

function isSeverity(card: Card | null | undefined): boolean {
  if (!card) return false;

  const any = card as any;
  const id = String(any.id ?? "");
  const subtype: string | undefined = any.subtype;
  const tags = (any.tags as string[] | undefined) ?? [];
  const flag = any.severity === true;

  // 混合感染は重症化扱いしない
  if (id === "STATE_MIX") return false;

  // ESBL は特別扱い
  if (id === "SEV_ESBL") {
    return true;
  }

  // アレルギー subtype は重症化扱いしない
  if (subtype === "allergy") return false;

  // 一般の耐性 subtype は重症化扱いしない
  if (subtype === "resistance") return false;

  // ここから下は「基礎疾患/状態などの state や普通の SEV_ 系」を拾う

  // subtype が severity なら重症化
  if (subtype === "severity") return true;

  // severity フラグまたは severity タグが付いていれば重症化
  if (flag) return true;
  if (tags.includes("severity")) return true;

  // id が SEV_ または STATE_ で始まる state は重症化扱い
  if (id.startsWith("SEV_")) return true;
  if (id.startsWith("STATE_")) return true;

  return false;
}

  function isOrganTargetedSeverity(card: Card | null | undefined): boolean {
  if (!card) return false;
  const id = (card as any).id as string | undefined;
  if (!id) return false;

  // ✅ 臓器設置扱い（ESBL / Carbapenemase / Abscess）
  return id === "SEV_ESBL" || id === "SEV_ABSCESS";
}

  function validateOrganTargetedSeverity(
  p: Player,
  organJP: Organ,
  chosen: Card
): { ok: boolean; reason?: string } {
  const slot = p.field[organJP];
  const idsInOrgan = new Set((slot.infections ?? []).map(ic => ic.id));

  const isESBL = chosen.id === "SEV_ESBL";
  const isAbscess = chosen.id === "SEV_ABSCESS";

    // ✅ 臓器ターゲット重症化は「同一臓器に同一カードIDは1枚まで」
  if (isESBL) {
    const already = (slot.states ?? []).some(st => st.id === "SEV_ESBL");
    if (already) return {
  ok: false,
  reason: lang === "en"
    ? "⚠️ Only one ESBL card can be placed on the same organ"
    : "⚠️ ESBL産生は同一臓器に1枚までです",
};
  }
  
  if (isESBL) {
    const ok = [...idsInOrgan].some(id => ESBL_TARGETS.has(id));
    if (!ok) {
      return {
  ok:false,
  reason: lang === "en"
    ? "⚠️ ESBL: No Enterobacteriaceae present in this organ"
    : "⚠️ ESBL産生：この臓器に対象となる腸内細菌科がいません",
};
    }
  }

  if (isAbscess) {
    // ✅ 1) 同一臓器に1枚まで
    const already = (slot.states ?? []).some(st => st.id === "SEV_ABSCESS");
    if (already) {
      return {
  ok:false,
  reason: lang === "en"
    ? "⚠️ Only one Abscess card can be placed on the same organ"
    : "⚠️ 膿瘍化は同一臓器に1枚までです",
};
    }

    // ✅ 2) 禁忌病原体しかいないなら置けない
    const hasEligible = (slot.infections ?? []).some(ic => !ABSCESS_EXCLUDED_IDS.has(ic.id));
    if (!hasEligible) {
      return {
        ok:false,
        reason: lang === "en"
  ? "This organ's infection is not eligible for Abscess (e.g., viruses, pertussis, syphilis, gonorrhea, leptospira, campylobacter, CDI)"
  : "この臓器の感染は膿瘍化の対象外（ウイルス/百日咳/梅毒/淋菌/レプトスピラ/カンピロバクター/CDI など）です"
      };
    }
  }

  return { ok:true };
}

  // 山札の上から「今置ける感染カード」が出るまでめくる（プレイヤー状態込み）
function peekUntilPlaceableInfection(
  pl: Player
): { revealed: Card[]; hit: Card | null } {
  const revealed: Card[] = [];

  for (let i = 0; i < pl.deck.length; i++) {
    const c = pl.deck[i];
    revealed.push(c);

    // 感染カード以外はスキップ
    if (c.type !== "infection") continue;

    // どこか1つでも置ける臓器があるか？（初期感染なので cost 無視）
    const placeable = ORGANS.some((o) => {
      try {
        const r = canPlaceInfection(pl, c, o as Organ, { ignoreCost: true });
        return !!r.ok;
      } catch {
        return false;
      }
    });
    if (placeable) {
      return { revealed, hit: c };}
  }

  // 最後まで見てもヒット無し
  return { revealed, hit: null };
}

  // 伏せトラップ関係
const TRAP_INFECTION_IDS = new Set<string>([]);

// FQクラスだけここで新規定義（他のクラス/ターゲットは上の共通定義を使う）
const ABX_FQ_CLASS   = new Set(["LVFX", "CPFX"]);

  const ALLERGY_PEN_ID  = "ALLERGY_PCN";
  const ALLERGY_CEPH_ID = "ALLERGY_CEPH";
  const ALLERGY_CARB_ID = "ALLERGY_CARB";
  const ALLERGY_FQ_ID   = "ALLERGY_FQ";

  function allergyIdForAntibiotic(abx: Card): string | null {
    const id = abx.id;
    if (ABX_PEN_CLASS.has(id))  return ALLERGY_PEN_ID;
    if (ABX_CEPH_CLASS.has(id)) return ALLERGY_CEPH_ID;
    if (ABX_CARB_CLASS.has(id)) return ALLERGY_CARB_ID;
    if (ABX_FQ_CLASS.has(id))   return ALLERGY_FQ_ID;
    return null;
  }

  function tryConsumeAllergyForAbxOnResolution(
  next: Game,
  targetIdx: PlayerIndex, // ABX効果を受ける側（=解決される側）
  abx: Card
): boolean {
  const target = next.players[targetIdx];

  const need = allergyIdForAntibiotic(abx);
  if (!need) return false;

  target.facedown = target.facedown ?? [];
  target.discard = target.discard ?? [];

  const idx = target.facedown.findIndex((c: any) => {
    return (
      c?.type === "state" &&
      c?.subtype === "allergy" &&
      String(c?.id ?? "") === need
    );
  });
  if (idx < 0) return false;

  const used = target.facedown.splice(idx, 1)[0];
  target.discard.push(used);

  // ★「効果発現した瞬間」にフラッシュ（防御側のカード）
  triggerFlashCard(used, targetIdx as 0 | 1, false);

  next.log.push(
  lang === "en"
    ? `🚫 Allergy Reaction: ${target.name} negated ABX "${abx.name}" using "${used.name}"`
    : `🚫 アレルギー反応：『${target.name}』が『${used.name}』でABX『${abx.name}』を無効化`
);

  return true;
}

  function tryConsumeOpponentAllergyForAbx(next: Game, abx: Card): boolean {
  const opponentIdx = otherPlayer(next.current as PlayerIndex);
  const opponent = next.players[opponentIdx];

  const need = allergyIdForAntibiotic(abx);
  if (!need) return false;

  // ✅ facedown/discard の安全化
  opponent.facedown = opponent.facedown ?? [];
  opponent.discard = opponent.discard ?? [];

  const idx = opponent.facedown.findIndex((c: any) => {
    return (
      c?.type === "state" &&
      c?.subtype === "allergy" &&
      String(c?.id ?? "") === need
    );
  });
  if (idx < 0) return false;

  // ✅ 自動発動：確認なしで即消費
  const used = opponent.facedown.splice(idx, 1)[0];
  opponent.discard.push(used); // ★ 消費（重要）

  // ★ 伏せが発動した瞬間：カード表を表示
  triggerFlashCard(used, opponentIdx as 0 | 1, false);

  next.log.push(
  lang === "en"
    ? `🚫 Allergy Reaction: ${opponent.name} negated opponent's ABX "${abx.name}" using "${used.name}"`
    : `🚫 アレルギー反応：『${opponent.name}』が『${used.name}』で相手のABX『${abx.name}』を無効化`
);

  return true;
}

// ★ ワクチン系：相手が対象の感染カードを出したときに自動で1回だけ無効化
function tryConsumeOpponentVaccineForInfection(
  next: Game,
  attackerIdx: PlayerIndex,
  card: Card
): boolean {
  // 対応表：感染カードID → 使うワクチンID
  const vaccineMap: Record<string, string> = {
    SPN: "VACCINE_SPN",
    FLU: "VACCINE_FLU",
    COVID: "VACCINE_COVID",
  };

  const vaccineId = vaccineMap[card.id];
  if (!vaccineId) return false; // 対象外の感染カード

  const defenderIdx = otherPlayer(attackerIdx);
  const defender = next.players[defenderIdx];

  const facedown = defender.facedown ?? [];
  const idx = facedown.findIndex(c => c.id === vaccineId);
  if (idx < 0) return false; // 伏せワクチン無し

  const vaccine = facedown.splice(idx, 1)[0];
  
  // ★ 伏せが発動した瞬間：カード表を表示
triggerFlashCard(vaccine, defenderIdx as 0 | 1, false);
  defender.discard.push(vaccine);

  const pathogenName =
    card.name ??
    (card.id === "SPN"
      ? "肺炎球菌"
      : card.id === "FLU"
      ? "インフルエンザ"
      : card.id === "COVID"
      ? "COVID-19"
      : card.id);

  next.log.push(
  lang === "en"
    ? `🚫 Vaccine Effect: ${defender.name} negated the infection of "${pathogenName}" once using face-down "${vaccine.name ?? vaccine.id}"`
    : `🚫 ワクチン効果：${defender.name} が伏せていた『${vaccine.name ?? vaccine.id}』で『${pathogenName}』の感染を一度だけ無効化した`
);

  return true;
}

// ★ 病原体隔離：相手の「次の感染カード」を1回だけ無効化
function tryConsumeOpponentIsolationForInfection(
  next: Game,
  attackerIdx: PlayerIndex,
  card: Card
): boolean {
  const defenderIdx = otherPlayer(attackerIdx);
  const defender = next.players[defenderIdx];

  const facedown = defender.facedown ?? [];
  const idx = facedown.findIndex(c => c.id === "ASSIST_ISOLATION");
  if (idx < 0) return false;

  const iso = facedown.splice(idx, 1)[0];

// ✅ 効果が発現した瞬間だけ「表」をフラッシュ（defender側のカード）
triggerFlashCard(iso, defenderIdx as 0 | 1, false);

defender.discard.push(iso);

next.log.push(
  lang === "en"
    ? `Pathogen Isolation: ${defender.name} negated the infection of "${card.name ?? card.id}" once using face-down "${iso.name ?? iso.id}"`
    : `病原体隔離：${defender.name} が伏せていた『${iso.name ?? iso.id}』で『${card.name ?? card.id}』の感染を1度だけ無効化した`
);

return true;
}

  function listTrapPlacementOptions(p: Player, trap: Card): Organ[] {
    const options: Organ[] = [];
    const targets = (trap.organs ?? []) as Organ[];
    for (const organ of targets) {
      const ok = canPlaceInfection(p, trap, organ, { ignoreCost: true });
      if (ok.ok) options.push(organ);
    }
    return options;
  }

  function triggerOpponentTrapInfectionsOnAbx(next: Game, abx: Card) {
  const opponentIx = otherPlayer(next.current as PlayerIndex);
  const opponent = next.players[opponentIx];

  let i = 0;
  while (i < opponent.facedown.length) {
    const c = opponent.facedown[i];

    if (!(c.type === "infection" && TRAP_INFECTION_IDS.has(c.id))) {
      i++;
      continue;
    }

    const eff = isAbxEffectiveAgainstTrap(abx.id, c.id);
    if (eff !== false) {
      i++;
      continue;
    }

    if (c.id !== "PAE") {
      const need = c.cost ?? 0;
      if ((opponent.cost ?? 0) < need) {
        i++;
        continue;
      }
      opponent.cost -= need;
    }

    const trap = opponent.facedown.splice(i, 1)[0];
    // ★ 伏せが発動した瞬間：カード表を表示
triggerFlashCard(trap, opponentIx as 0 | 1, false);
    const options = listTrapPlacementOptions(opponent, trap);

    if (options.length === 0) {
      opponent.discard.push(trap);
      next.log.push(
  lang === "en"
    ? `Trap "${trap.name}": No valid placement → sent to medical pail`
    : `トラップ『${trap.name}』：置き場なし → メディカルペールへ`
);
      continue;
    }

    next.trapQueue.push({ owner: opponentIx, card: trap, options });
    next.log.push(
  lang === "en"
    ? `Trap activated: ${opponent.name}, choose a target organ for "${trap.name}" (options: ${options.join(", ")})`
    : `トラップ発動：『${opponent.name}』は『${trap.name}』の配置先臓器を選んでください（候補: ${options.join(", ")}）`
);
  }
}

  function placeStateMix(organ: Organ){
    if (tryResolvePendingAssistOnOrgan(organ)) return;
    if (game.winner) return;

    setGame(prev=>{
      const next = cloneGame(prev) as Game;
      const p = next.players[next.current];

      const chosen = (selectedHandIndex !== null) ? p.hand[selectedHandIndex] : null;
      const intent = canPlaceStateMix(p, chosen, organ);
      if (!intent.ok) {
        return next;
      }

      p.cost -= 1;
      p.hand.splice(selectedHandIndex!,1);
      p.field[organ].states.push(chosen!);
      next.log.push(
  lang === "en"
    ? `${p.name}: placed "Mixed Infection" on ${organ} (one additional infection allowed on this organ)`
    : `${p.name}: 『混合感染』を ${organ} に設置（この臓器のみ１菌種が追加で感染可）`
);
      return next;
    });
    setSelectedHandIndex(null);
  }

// ===============================
// String test 用：場のKLEB枚数を数える（ORGANS依存しない）
// ★ 置けない問題の主因は「ORGANS と field の実キーがズレる」なので、field を総なめで数える
// ===============================
function countKlebOnField(p: Player): number {
  const field = (p as any).field ?? {};
  return Object.keys(field).reduce((sum, organ) => {
    const infections = field[organ]?.infections ?? [];
    const cnt = infections.filter((ic: any) => String(ic?.id ?? "") === "KLEB").length;
    return sum + cnt;
  }, 0);
}

// === 重症化（グローバル / severityZone）を置けるか判定 ===
function canPlaceSeverityGlobal(
  p: Player,
  c: Card | null
): { ok: boolean; reason?: string } {
  if (!c) {
  return {
    ok: false,
    reason: lang === "en" ? "Please select a severity card" : "重症化カードを選択してください",
  };
}
  if (c.type !== "state") {
    return {
  ok: false,
  reason: lang === "en"
    ? "Only severity cards (state) can be placed here"
    : "重症化カード（state）以外はここには置けません",
};
  }

    const any = c as any;
  const subtype: string | undefined = any.subtype;

  // アレルギー subtype はゾーン禁止
  if (subtype === "allergy") {
    return {
  ok: false,
  reason: lang === "en"
    ? "Allergy cards cannot be placed in the severity zone"
    : "アレルギーカードは重症化ゾーンには置けません",
};
  }

  // 一般の耐性 subtype はゾーン禁止
  if (subtype === "resistance" && any.id !== "SEV_ESBL" && any.id !== "SEV_CARBAPENEMASE") {
    return {
  ok: false,
  reason: lang === "en"
    ? "Resistance cards cannot be placed in the severity zone"
    : "耐性カードは重症化ゾーンには置けません",
};
  }

  const conds: string[] = Array.isArray(any.conditions)
    ? any.conditions
    : [];

  const zone = p.severityZone ?? [];

// ✅ field_limit_1：フィールド（自陣）に1枚まで
//   - severityZone と 各臓器slot.states の両方をチェック
if (conds.includes("field_limit_1")) {
  const targetId = String((c as any).id ?? "");

  const alreadyOnZone = (p.severityZone ?? []).some(
    (z: any) => String(z?.id ?? "") === targetId
  );

  const alreadyOnAnyOrgan = ORGANS.some(o =>
    (p.field[o]?.states ?? []).some((st: any) => String(st?.id ?? "") === targetId)
  );

  if (alreadyOnZone || alreadyOnAnyOrgan) {
    return {
  ok: false,
  reason: lang === "en"
    ? "⚠️ Only 1 copy of this card can be placed on the field"
    : "⚠️ このカードはフィールドに1枚までです",
};
  }
}

// ② 重症化ゾーン：同一カードIDは常に1枚まで（併存はOK）
const id = String((c as any).id ?? "");
if (id) {
  const alreadySameIdOnZone = (p.severityZone ?? []).some(
    (z: any) => String((z as any).id ?? "") === id
  );
  if (alreadySameIdOnZone) {
    return {
  ok: false,
  reason: lang === "en"
    ? "⚠️ Only 1 copy of the same card can be on the field"
    : "⚠️ 同じカードは場に1枚までです",
};
  }
}

  // ② requires_STD_on_field: STDカードが場にないと出せない
  if (conds.includes("requires_STD_on_field")) {
    if (!p.flags?.hasSTD) {
      return {
        ok: false,
        reason: lang === "en"
  ? "⚠️ HIV cannot be used unless an STI card is on the field"
  : "⚠️ 性感染症カードが場にないとHIVは使用できません",
      };
    }
  }

// ★ 腹膜炎：腸管に感染がないと出せない（グローバル配置）
if (c.id === "SEV_PERITONITIS") {
  const gutInfCount = p.field?.["腸管"]?.infections?.length ?? 0;

  if (gutInfCount < 1) {
    return {
      ok: false,
      reason: lang === "en"
  ? "⚠️ Peritonitis cannot be used unless there is an intestinal infection"
  : "⚠️ 腸管に感染がないと腹膜炎は出せません",
    };
  }
}

  // ★ 胸膜炎：肺・気管支に感染がないと出せない
if (c.id === "SEV_PLEURITIS") {
  const hasLungInf = (p.field["肺・気管支"]?.infections?.length ?? 0) > 0;
  if (!hasLungInf) {
    return {
  ok: false,
  reason: lang === "en"
    ? "Pleuritis cannot be used unless there is an infection in the lung/bronchus"
    : "肺・気管支に感染がないと胸膜炎は出せません",
};
  }
}

// ★ 前立腺炎：尿路に感染がないと出せない（グローバル配置）
if ((c as any).id === "SEV_PROSTATITIS") {
  const urinaryInfected = (p.field?.["尿路"]?.infections?.length ?? 0) > 0;
  if (!urinaryInfected) {
    return {
  ok: false,
  reason: lang === "en"
    ? "⚠️ Prostatitis cannot be used unless there is no urinary tract infection"
    : "⚠️ 尿路感染がないため前立腺炎は置けません",
};
  }
}

// ★ 脾臓摘出歴：SPN / HINF / NMEN が場にないと出せない
if (c.id === "SEV_ASPLENIA") {
  const hasTarget = ORGANS.some(o =>
    (p.field[o]?.infections ?? []).some(ic =>
      ic.id === "SPN" || ic.id === "HINF" || ic.id === "NMEN"
    )
  );

  if (!hasTarget) {
    return {
      ok: false,
      reason: lang === "en"
  ? "⚠️ Asplenia can only be used when there is an infection with S.pneumoniae, H.influenzae, or N.meningitidis"
  : "⚠️ 脾臓摘出歴は肺炎球菌・インフルエンザ菌・髄膜炎菌感染がある場合のみ使用できます",
    };
  }
}

  // ★ String test：クレブシエラ感染がないと出せない（KLEB無しなら置けない）
  const cardId = String((any?.id ?? (c as any)?.id ?? ""));
  if (cardId === "SEV_STRING_TEST") {
    const klebCount = countKlebOnField(p);
    if (klebCount <= 0) {
      return {
        ok: false,
        reason: lang === "en"
  ? "⚠️ String test cannot be used unless there is a Klebsiella infection"
  : "⚠️ クレブシエラ感染がないとString testは使用できません",
      };
    }
  }

  // ★ 膿瘍化は臓器設置のみ（ゾーン禁止）
  if (String((c as any).id ?? "") === "SEV_ABSCESS") {
    return {
  ok: false,
  reason: lang === "en"
    ? "Abscess is a severity card that must be placed on an organ"
    : "膿瘍化は臓器に設置する重症化です",
};
  }

  return { ok: true };
}

  function placeSeverity(organ?: Organ) {
    if (game.winner) return;
    setGame(prev => {
      const next = cloneGame(prev) as Game;
      const p = next.players[next.current];

      const actorIndex = next.current as 0 | 1;

      const chosen = (selectedHandIndex !== null) ? p.hand[selectedHandIndex] : null;
      if (!chosen) {
  next.log.push(
    lang === "en"
      ? "⚠️ Please select a severity card from your hand"
      : "⚠️ 手札から重症化カードを選んでください"
  );
  return next;
}
      if (!isSeverity(chosen)) {
  next.log.push(
    lang === "en"
      ? "⚠️ This is not a severity card"
      : "⚠️ 重症化カードではありません"
  );
  return next;
}

      if (isOrganTargetedSeverity(chosen)) {
  const intent = canPlaceSeverity(p, chosen, organ!);
  if (!intent.ok) return next;

  const card = p.hand.splice(selectedHandIndex!, 1)[0];
  const need = (card as any).cost ?? 1;
  if ((p.cost ?? 0) < need) {
    next.log.push(
  lang === "en"
    ? `⚠️ Not enough cost (Required: ${need})`
    : `⚠️ コスト不足（必要:${need}）`
);
    p.hand.splice(selectedHandIndex!, 0, card);
    return next;
  }

  p.cost -= need;

  // ✅ zone ではなく臓器スロットへ
  p.field[organ!].states.push(card);

  recomputeIS(p);
  next.log.push(
  lang === "en"
    ? `${p.name}: placed "${card.name}" on ${organ}`
    : `${p.name}: 『${card.name}』を ${organ} に設置`
);

  if (actorIndex === 1) triggerFlashCard(card, actorIndex, false);
  maybeCheckIS15(next);
  return next;
}

      const g = canPlaceSeverityGlobal(p, chosen);
if (!g.ok) return next;

const card = p.hand.splice(selectedHandIndex!, 1)[0];
const need = (card as any).cost ?? 1;

// ✅ コスト不足チェック（不足なら手札に戻して終了）
if ((p.cost ?? 0) < need) {
  next.log.push(
  lang === "en"
    ? `⚠️ Not enough cost (Required: ${need})`
    : `⚠️ コスト不足（必要:${need}）`
);
  p.hand.splice(selectedHandIndex!, 0, card);
  return next;
}

p.cost -= need;

// ✅ String test：設置時点の KLEB 枚数をカードにスナップショット保存（以後は影響しない）
// ※ push より前で固定する（設置処理の順序を統一）
if (String((card as any)?.id ?? "") === "SEV_STRING_TEST") {
  (card as any)._stringTestKlebSnap = countKlebOnField(p);

  next.log.push(
  lang === "en"
    ? `String test: Klebsiella ${(card as any)._stringTestKlebSnap} → IS +${(card as any)._stringTestKlebSnap}`
    : `String test：クレブシエラ ${(card as any)._stringTestKlebSnap}枚 → IS +${(card as any)._stringTestKlebSnap}`
);
}

// ✅ 先にゾーンへ置く
p.severityZone.push(card);

// ✅ String test：設置時点の KLEB 枚数をカードにスナップショット保存（以後は影響しない）
if (String((card as any)?.id ?? "") === "SEV_STRING_TEST") {
  (card as any)._stringTestKlebSnap = countKlebOnField(p);
  next.log.push(
  lang === "en"
    ? `String test: Klebsiella ${(card as any)._stringTestKlebSnap} → IS +${(card as any)._stringTestKlebSnap}`
    : `String test：クレブシエラ ${ (card as any)._stringTestKlebSnap }枚 → IS +${ (card as any)._stringTestKlebSnap }`
);
}

      // ★ 相手(=1)が置いた重症化は表でフラッシュ表示
if (actorIndex === 1) {
  triggerFlashCard(card, actorIndex, false);
}

      const tags = (card as any).tags as string[] | undefined;
      const traits = (card as any).applyTraits as string[] | undefined;

      // ========= 旧 tags ベースのフラグ（古いカード互換） =========
      if (tags?.includes("sets_flag:hasHeartDisease")) {
        p.flags.hasHeartDisease = true;
        next.log.push(
  lang === "en"
    ? "Heart disease: cardiac infection (IE) is now always possible"
    : "心疾患：以後いつでも心臓感染（IE）が可能"
);
      }
      if (tags?.includes("sets_flag:bacteremiaActive")) {
  p.flags.bacteremiaActive = true;
  next.log.push(
  lang === "en"
    ? "Bacteremia: infection to heart/CNS is now possible"
    : "菌血症：心臓/中枢神経への感染が可能となった"
);
}

// ========= 互換：菌血症カードの自動検出（旧データ/名前ベース） =========
// tags に sets_flag:bacteremiaActive が無い旧カードでも、
// 「菌血症」系カードならこのターンの心臓/CNS/骨関節感染を解禁する
const nm = String((card as any).name ?? "");
const hasBactTag =
  Array.isArray(tags) &&
  tags.some(t => typeof t === "string" && (t.includes("bacteremia") || t.includes("bloodstream")));

if (!p.flags.bacteremiaActive && (nm.includes("菌血症") || hasBactTag)) {
  p.flags.bacteremiaActive = true;
  next.log.push(
  lang === "en"
    ? "Bacteremia: Infection to heart/CNS is now possible"
    : "菌血症：心臓/中枢神経への感染が可能となった"
);
}

      if (tags?.includes("sets_flag:ateRawFood")) {
        p.flags.ateRawFood = true;
        next.log.push(
  lang === "en"
    ? "Raw food consumption history applied"
    : "生もの摂取歴が付与されました"
);
      }
      if (tags?.includes("sets_flag:hasOverseasTravel")) {
        p.flags.hasOverseasTravel = true;
        next.log.push(
  lang === "en"
    ? "Overseas travel history applied"
    : "海外渡航歴が付与されました"
);
      }
      if (tags?.includes("sets_flag:immunodeficiency")) {
        p.flags.immunodeficiency = true;
        next.log.push(
  lang === "en"
    ? "Immunodeficiency applied"
    : "免疫不全が付与されました"
);
      }
      if (tags?.includes("sets_flag:hasSTD")) {
        p.flags.hasSTD = true;
        next.log.push(
  lang === "en"
    ? "Sexually transmitted infection history applied"
    : "性感染症が付与されました"
);
      }
      if (tags?.includes("sets_flag:animalContact")) {
        p.flags.animalContact = true;
        next.log.push(
  lang === "en"
    ? "Animal contact history applied"
    : "動物接触歴が付与されました"
);
      }
      if (tags?.includes("sets_flag:postSurgery")) {
        p.flags.postSurgery = true;
        next.log.push(
  lang === "en"
    ? "Post-surgical history applied"
    : "外科手術歴が付与されました"
);
      }
      if (traits?.includes("enable_food_poisoning_zero_cost_CAMP_ECOLI_SALM_SAUR_VIBR")) {
        p.flags.ateRawFood = true;
        next.log.push(
  lang === "en"
    ? "Raw food consumption history applied"
    : "生もの摂取歴が付与されました"
);
      }
      if (traits?.includes("CVC_allows_Blood") || traits?.includes("CVC_allows_Heart")) {
        p.flags.hasCVC = true;
        next.log.push(
  lang === "en"
    ? "Intravascular catheter inserted"
    : "血管内カテーテルが挿入されました"
);
      }
      if (traits?.includes("enable_post_op_infections")) {
        p.flags.postSurgery = true;
        next.log.push(
  lang === "en"
    ? "Post-operative infections unlocked"
    : "外科手術歴：術後感染が解禁されます"
);
      }
      if (traits?.includes("enable_imported_infections")) {
        p.flags.hasOverseasTravel = true;
        next.log.push(
  lang === "en"
    ? "Imported infections unlocked"
    : "海外渡航歴：輸入感染症が解禁されます"
);
      }
      if (traits?.includes("enable_std_infections")) {
        p.flags.hasSTD = true;
        next.log.push(
  lang === "en"
    ? "STD-related infections unlocked"
    : "性感染症カード：性感染症関連の感染が解禁されます"
);
      }
      if (traits?.some(t => t.startsWith("enable_pasteurella") || t.startsWith("enable_bartonella") || t.startsWith("enable_leptospira") || t.startsWith("enable_salmonella_bloodstream"))) {
        // 動物接触歴でまとめて Animal 系フラグをONにしておく
        p.flags.animalContact = true;
        next.log.push(
  lang === "en"
    ? "Animal-related infections unlocked (Pasteurella / Salmonella bloodstream etc.)"
    : "動物接触歴：パスツレラ / サルモネラ血流感染などが解禁されます"
);
      }
      if (traits?.includes("is_plus1_if_spn_or_hinf")) {
  // 名前はお好みで。わかりやすく hasAsplenia にしておく
  p.flags.hasAsplenia = true;
  next.log.push(
  lang === "en"
    ? "Asplenia applied"
    : "脾臓摘出歴が付与されました"
);
}
if (traits?.includes("HCAP_state")) {
  (p.flags ??= {} as any).hcap = true;
  next.log.push(
  lang === "en"
    ? "Healthcare-associated pneumonia (HCAP) enabled"
    : "医療ケア関連肺炎（HCAP）が可能になりました"
);
}
      // === HIV 専用：免疫不全 + 特殊フラグ ===
      if (card.id === "STATE_HIV") {
        p.flags.immunodeficiency = true;
        next.log.push(
  lang === "en"
    ? "HIV positive"
    : "HIVが陽性になりました"
);
      }

      recomputeIS(p);

      next.log.push(
  lang === "en"
    ? `${p.name}: placed "${card.name} (Severity)" in the severity zone`
    : `${p.name}: 『${card.name}（重症化/基礎疾患）』を重症化ゾーンに配置`
);
      maybeCheckIS15(next);
      return next;
    });
    setSelectedHandIndex(null);
  }

  function setFaceDownABX() {
  if (game.winner) return;

  setGame(prev => {
    const next = cloneGame(prev) as Game;
    const p = next.players[next.current];

    // 伏せはメインフェーズ中だけ
    if (next.phase !== "main") return next;

    const hand = p.hand as Card[];

    // ★ 伏せ候補かどうか判定するヘルパー
    const isFaceDownCandidate = (c: Card | undefined | null): boolean => {
      if (!c) return false;

      // 抗菌薬カード
      if (c.type === "antibiotic") return true;

      // 「伏せ専用」アシスト（face_down フラグ付き）
      if (c.type === "assist" && (c as any).face_down) return true;

      // アレルギーカード（state subtype: "allergy" or ID が ALLERGY_ で始まる）
      if (
        c.type === "state" &&
        (
          (c as any).subtype === "allergy" ||
          String((c as any).id ?? "").startsWith("ALLERGY_")
        )
      ) {
        return true;
      }

      return false;
    };

    // まず「今選択している手札」が伏せ候補ならそれを優先
    let idx =
      selectedHandIndex != null && isFaceDownCandidate(hand[selectedHandIndex])
        ? selectedHandIndex
        : hand.findIndex(isFaceDownCandidate);

        if (idx < 0) {
      next.log.push(
  lang === "en"
    ? "⚠️ No cards in hand can be set face-down"
    : "⚠️ 伏せ可能なカードが手札にありません"
);
      return next;
    }

    // ✅ 追加：伏せカード配置にはコスト1が必須
    if ((p.cost ?? 0) < 1) {
      next.log.push(
  lang === "en"
    ? "⚠️ Setting a face-down card requires 1 cost"
    : "⚠️ 伏せカードの配置にはコスト1が必要です"
);
      return next;
    }

    const card = hand.splice(idx, 1)[0];

    // ★ 伏せカードを出すときにコスト1支払い（0未満にはしない）
    p.cost = Math.max(0, (p.cost ?? 0) - 1);

    p.facedown.push(card);

    const actorIndex = next.current as 0 | 1;

        // 置いた本人には見えるが、相手側ログは不明にする
if (actorIndex === 1) {
  next.log.push(
  lang === "en"
    ? "Opponent set a face-down card"
    : "相手：伏せカードを配置"
);
} else {
  next.log.push(
  lang === "en"
    ? `${p.name}: set "${card.name ?? "Unknown"}" face-down`
    : `${p.name}: 『${card.name ?? "不明"}』を伏せカードとして配置`
);
}

    // ★ 相手プレイヤーが伏せたときだけ、カード裏面を2秒フラッシュ
    if (actorIndex === 1) {
      triggerFlashCard(card, actorIndex, true);
    }

    return next;
  });

  setSelectedHandIndex(null);
}

function applyAssistTarget(
  pending: PendingAssist,
  target: { organ?: Organ; index: number }
) {
  if (!pending) return;

  // id が "ASSIST_ICU " みたいに汚れても落ちないようにする
  const pid = String((pending as any).id ?? "").trim();

  let didResolve = false;

  setGame(prev => {
    const next = cloneGame(prev) as Game;

    const actorIdx = pending.actor as PlayerIndex;
    const actor = next.players[actorIdx];
    const oppIdx = otherPlayer(actorIdx);
    const opp = next.players[oppIdx];

    switch (pid) {
      // =========================
      // ICU：自分の指定臓器の「感染」と「臓器上の重症化(states)」を全除去
      // =========================
      case "ASSIST_ICU": {
  const organ = target.organ as Organ | undefined;
  if (!organ) {
    next.log.push(
  lang === "en"
    ? "⚠️ ICU Admission: No organ selected"
    : "⚠️ ICU入室：臓器が選択されませんでした"
);
    didResolve = false;
    break;
  }

  const slot = opp.field?.[organ];
if (!slot) {
  // ログも要らないなら消してOK
  didResolve = false;   // ← 重要：握りつぶさない
  break;
}

  const infs = Array.isArray(slot.infections) ? slot.infections : [];
  const sevs = Array.isArray(slot.states) ? slot.states : [];

  const removedInf = [...infs];
  const removedSev = [...sevs];

  // ✅ 重要：配列参照を変える
  slot.infections = [];
  slot.states = [];

  (opp.discard ??= []).push(...removedInf, ...removedSev);

  recomputeIS(actor);
  recomputeIS(opp);
  maybeCheckIS15(next);

  next.log.push(
  lang === "en"
    ? `ICU Admission: Removed ${removedInf.length} infection(s) / ${removedSev.length} severity(ies) from ${organ} of ${actor.name}`
    : `ICU入室：${actor.name} の ${organ} から感染${removedInf.length}枚/重症化${removedSev.length}枚を除去`
);

  didResolve = true;
  break;
}

      // =========================
      // 死菌：相手の場の感染1枚を選んで除去
      // =========================
      case "ASSIST_KILLED_GERM": {
  const organ = target.organ as Organ | undefined;
  const idx = target.index;

  if (idx == null || idx < 0) {
    next.log.push(
  lang === "en"
    ? "⚠️ Nonviable bacteria: Invalid selection (index)"
    : "⚠️ 死菌：選択情報が不正です（インデックス）"
);
    didResolve = false;
    break;
  }

  // 1) まず「臓器内 index」として処理（UIが正しく渡してくる場合）
  if (organ) {
    const slot = opp.field?.[organ];
    const infs = Array.isArray(slot?.infections) ? slot!.infections : [];

    if (slot && idx < infs.length) {
      const removed = infs[idx];

      // ✅ 参照差し替え（UI確実更新）
      slot.infections = infs.filter((_, i) => i !== idx);

      (opp.discard ??= []).push(removed);
      recomputeIS(opp);
      maybeCheckIS15(next);

      next.log.push(
  lang === "en"
    ? `Nonviable bacteria: Removed "${removed.name}" from ${organ} of ${opp.name}`
    : `死菌：${opp.name} の ${organ} から『${removed.name}』を除去`
);
      triggerClearFX(oppIdx as 0 | 1, removed?.name ?? "");

      didResolve = true;
      break;
    }
  }

  // 2) ここに来たら「臓器内 index では辻褄が合ってない」
  //    → 相手の全感染をフラット化した “通し番号 index” で再解決する
  const flat: Array<{ organ: Organ; localIdx: number; card: any }> = [];
  for (const o of ORGANS as Organ[]) {
    const s = opp.field?.[o];
    const infs = Array.isArray(s?.infections) ? s!.infections : [];
    for (let i = 0; i < infs.length; i++) {
      flat.push({ organ: o, localIdx: i, card: infs[i] });
    }
  }

  if (idx >= flat.length) {
    next.log.push(
      `⚠️ 死菌：選択対象が見つかりませんでした（idx=${idx}, total=${flat.length}）`
    );
    didResolve = false;
    break;
  }

  const pick = flat[idx];
  const slot2 = opp.field?.[pick.organ];
  const infs2 = Array.isArray(slot2?.infections) ? slot2!.infections : [];

  if (!slot2 || pick.localIdx >= infs2.length) {
    next.log.push(
  lang === "en"
    ? "⚠️ Nonviable bacteria: No valid target found"
    : "⚠️ 死菌：選択対象が見つかりませんでした"
);
    didResolve = false;
    break;
  }

  const removed2 = infs2[pick.localIdx];

  // ✅ 参照差し替え（UI確実更新）
  slot2.infections = infs2.filter((_, i) => i !== pick.localIdx);

  (opp.discard ??= []).push(removed2);
  recomputeIS(opp);
  maybeCheckIS15(next);

  next.log.push(
  lang === "en"
    ? `Nonviable bacteria: Removed "${removed2.name}" from ${organ} of ${opp.name}`
    : `死菌：${opp.name} の ${organ} から『${removed2.name}』を除去`
);
  triggerClearFX(oppIdx as 0 | 1, removed2?.name ?? "");

  didResolve = true;
  break;
}

      // =========================
      // アルコール：相手手札公開→感染1枚除去
      // =========================
      case "ASSIST_ALCOHOL": {
        const idx = target.index;
        const hand = opp.hand ?? [];

        if (idx < 0 || idx >= hand.length) {
          next.log.push(
  lang === "en"
    ? "Alcohol Disinfection: Invalid selection"
    : "アルコール消毒: 選択が不正です（選び直し）"
);
          didResolve = false;
          break;
        }

        const chosen = hand[idx];
        if (!chosen || chosen.type !== "infection") {
          next.log.push(
  lang === "en"
    ? "Alcohol Disinfection: Please select an infection card"
    : "アルコール消毒: 感染カードを選んでください（選び直し）"
);
          didResolve = false;
          break;
        }

        if (hasTag(chosen, "not_removed_by_alcohol")) {
  next.log.push(
  lang === "en"
    ? `Alcohol Disinfection: "${chosen.name}" cannot be removed`
    : `アルコール消毒: 除去不可『${chosen.name}』（選び直し）`
);
  didResolve = false;
  break;
}

const removed = hand.splice(idx, 1)[0];
(opp.discard ??= []).push(removed);

next.log.push(
  lang === "en"
    ? `Alcohol Disinfection: Removed "${removed.name}" from ${opp.name}'s hand`
    : `アルコール消毒: ${opp.name} の手札から感染『${removed.name}』を1枚除去`
);

didResolve = true;
break;
      }

      default: {
        next.log.push(
  lang === "en"
    ? `ℹ️ Assist: ${pid} target handling is not implemented`
    : `ℹ️ Assist: ${pid} のターゲット処理は未実装です`
);
        didResolve = true; 
        break;
      }
    }

    return next;
  });

  // setGame の外で閉じる（UIを戻す）
  if (didResolve) {
    setPendingAssist(null);
  }
}

// ==============================
// ✅ AI用：pendingAssist を即時解決
// ==============================
function resolvePendingAssistForAI(next: any) {
  const pa = next.pendingAssist;
  if (!pa) return;

  const actor = pa.actor;
  const oppIndex = otherPlayer(actor);
  const opp = next.players[oppIndex];

  switch (pa.kind) {
        case "infection": {
      // ✅ ASSIST_KILLED_GERM（AI）：相手の「場の感染」を1枚選んで除去
      const actorIdx = pa.actor as PlayerIndex;
      const oppIdx = otherPlayer(actorIdx);
      const oppPl = next.players[oppIdx];

      // 相手の感染をフラット化
      const flat: Array<{
        organ: Organ;
        localIdx: number;
        card: any;
      }> = [];

      for (const o of ORGANS as Organ[]) {
        const slot = oppPl.field?.[o];
        const infs = Array.isArray(slot?.infections) ? slot!.infections : [];
        for (let i = 0; i < infs.length; i++) {
          flat.push({ organ: o, localIdx: i, card: infs[i] });
        }
      }

      if (flat.length === 0) {
        next.log.push("死菌相手の場に感染が無く不発");
        next.pendingAssist = null;
        return;
      }

      // 選び方： (cost + is) が最大の感染を除去（最小実装の評価関数）
      let best = flat[0];
      const score = (x: any) => (x?.cost ?? 0) + (x?.is ?? 0);
      for (const f of flat) {
        if (score(f.card) > score(best.card)) best = f;
      }

      const slot2 = oppPl.field?.[best.organ];
      const infs2 = Array.isArray(slot2?.infections) ? slot2!.infections : [];

      if (!slot2 || best.localIdx < 0 || best.localIdx >= infs2.length) {
        next.log.push("⚠️ 死菌：除去に失敗（同期ズレ）");
        next.pendingAssist = null;
        return;
      }

      const removed = infs2[best.localIdx];

      // ✅ 参照差し替え（UI確実更新）
      slot2.infections = infs2.filter((_: any, i: number) => i !== best.localIdx);

      (oppPl.discard ??= []).push(removed);

      // IS反映（あなたの方針：computeIS / recomputeIS / maybeCheckIS15 の流儀に合わせる）
      recomputeIS(oppPl);
      recomputeIS(next.players[actorIdx]);
      maybeCheckIS15(next);

      next.log.push(
        `死菌：${oppPl.name} の ${best.organ} から『${removed.name }』を除去`
      );

      // ※ あなたの環境に triggerClearFX があるなら演出も入れてOK（無ければ消す）
      if (typeof triggerClearFX === "function") {
        triggerClearFX(oppIdx as 0 | 1, removed?.name ?? "");
      }

      next.pendingAssist = null;
      return;
    }

    case "opp_hand_reveal_infection": {
      // ASSIST_ALCOHOL：相手手札から「除去可能な感染」を1枚選んで捨て札へ
      const candidates = (opp.hand ?? []).filter(
        (x: any) => x?.type === "infection" && !hasTag(x, "not_removed_by_alcohol")
      );

      if (candidates.length === 0) {
        next.log.push("アルコール消毒：除去可能な感染が無く不発");
        next.pendingAssist = null;
        return;
      }

      // 選び方（最小）：costが高い/ISが高い/手札先頭など好みでOK
      // ここは「強いAI」にしたいなら評価関数に差し替え可
      let best = candidates[0];
      for (const c of candidates) {
        const bc = (best.cost ?? 0) + (best.is ?? 0);
        const cc = (c.cost ?? 0) + (c.is ?? 0);
        if (cc > bc) best = c;
      }

      // 手札から remove
      const idx = (opp.hand ?? []).findIndex((x: any) => x === best);
      const removed = idx >= 0 ? opp.hand.splice(idx, 1)[0] : null;

      if (removed) {
        opp.discard.push(removed);
        next.log.push(
          `アルコール消毒：相手手札の感染『${removed.name}』をメディカルペールへ`
        );
      } else {
        next.log.push("⚠️ アルコール消毒：除去に失敗（手札同期ズレ）");
      }

      next.pendingAssist = null;
      return;
    }

      case "organ_infected": {
  // ✅ ASSIST_ICU（AI）：pa.actor が選ぶ「感染臓器」を自動で1つ選んで全除去
  // 重要：ここでのターゲットが「actor側」か「opp側」かは、あなたの設計に合わせる
  // 今の applyAssistTarget(ICU) が opp.field を削る設計なので、それに揃えて opp側を削る

  const actorIdx = pa.actor as PlayerIndex;
  const oppIdx = otherPlayer(actorIdx);
  const targetPl = next.players[oppIdx]; // ← ICUで削る側（applyAssistTargetに合わせて opp）

  const candidates = (ORGANS as Organ[]).filter(
    o => (targetPl.field?.[o]?.infections?.length ?? 0) > 0
  );

  if (candidates.length === 0) {
    next.log.push("ICU入室：対象となる感染臓器がなく不発");
    next.pendingAssist = null;
    return;
  }

  // 選び方：感染枚数が最大の臓器
  let best = candidates[0];
  for (const o of candidates) {
    const a = targetPl.field?.[best]?.infections?.length ?? 0;
    const b = targetPl.field?.[o]?.infections?.length ?? 0;
    if (b > a) best = o;
  }

  const slot = targetPl.field?.[best];
  const infs = Array.isArray(slot?.infections) ? slot!.infections : [];
  const sevs = Array.isArray(slot?.states) ? slot!.states : [];

  const removedInf = [...infs];
  const removedSev = [...sevs];

  slot!.infections = [];
  slot!.states = [];

  (targetPl.discard ??= []).push(...removedInf, ...removedSev);

  recomputeIS(next.players[actorIdx]);
  recomputeIS(targetPl);
  maybeCheckIS15(next);

  next.log.push(
  lang === "en"
    ? `ICU Admission: Removed ${removedInf.length} infection(s) / ${removedSev.length} severity(ies) from ${best} of ${targetPl.name}`
    : `ICU入室：${targetPl.name} の ${best} から感染${removedInf.length}枚/重症化${removedSev.length}枚を除去`
);

  next.pendingAssist = null;
  return;
}

    default: {
      // ✅ ここで「未実装」ログを出すなら、AIでも進行できるように必ず解除
      next.log.push(`⚠️ AI pendingAssist 未実装 kind=${String(pa.kind)}（安全のため解除）`);
      next.pendingAssist = null;
      return;
    }
  }
}

  const HAND_LIMIT = 8;

function addToHandWithLimit(pl: Player, cards: Card[], next: Game, reason: string) {
  for (const card of cards) {
    if (!card) continue;

    if ((pl.hand?.length ?? 0) < HAND_LIMIT) {
      // ✅ 手札に入ったターンを刻印（同ターン使用禁止に使う）
pl.flags = pl.flags ?? ({} as any);
const nowTurnNo = (pl.flags as any).turnNo ?? 0;

// - "初期手札"：両プレイヤーとも「自ターン1」で入った扱いにする → 2ターン目から可
// - それ以外：入手した時点の自ターン番号を刻印（同ターン使用禁止）
const entered = (reason === "初期手札") ? 1 : nowTurnNo;

(card as any)._enteredHandTurn = entered;

pl.hand.push(card);

    } else {
      pl.discard.push(card);
      next.log.push(
  lang === "en"
    ? `Hand limit: "${card.name}" was sent to the medical pail (${reason})`
    : `手札上限：『${card.name}』をメディカルペールへ（${reason}）`
);
    }
  }
}

// ==============================
// ✅ Assist効果本体（人間/AI 共通）
// - 人間: UIに渡す必要があるものは setPendingAssist（React）
// - AI  : next.pendingAssist を立てて resolvePendingAssistForAI で即解決
// ==============================
function applyAssistEffectCore(
  next: Game,
  actorIndex: PlayerIndex,
  c: Card,
  opts: { isAI: boolean; setPendingAssist?: (pa: any) => void }
) {
  const p = next.players[actorIndex];
  const oppIdx = otherPlayer(actorIndex);
  const opp = next.players[oppIdx];

  const setPA = (pa: any) => {
    if (opts.isAI) {
      (next as any).pendingAssist = pa;
    } else {
      // 人間UI用（呼び出し側から渡す）
      opts.setPendingAssist?.(pa);
    }
  };

  // ✅ ID汚れ（末尾スペース等）対策：switchの入力を必ず正規化
const aid = String((c as any)?.id ?? "").trim();

switch (aid) {
  
case "ASSIST_DRAINAGE": {
  const self = opp;

  const hasAbscess = ORGANS.some(o =>
    ((self.field?.[o]?.states ?? []) as any[]).some(s => s?.id === "SEV_ABSCESS")
  );

  const hasCholangitis =
    ((self.field?.["肝胆道"]?.infections ?? []) as any[]).length > 0;

  const skinInfs = (self.field?.["皮膚"]?.infections ?? []) as any[];
  const cperfCount = skinInfs.filter(ic => ic?.id === "CPERF").length;
  const aeroCount  = skinInfs.filter(ic => ic?.id === "AERO").length;
  const hasGasGangrene = (cperfCount >= 3) || (aeroCount >= 3);

  if (hasAbscess || hasCholangitis || hasGasGangrene) {
    const before = self.IS ?? 0;

    self.flags = self.flags ?? ({} as any);
    self.flags.drainageISOffset = Math.max(0, self.flags.drainageISOffset ?? 0) + 2;

    recomputeIS(self);
    const after = self.IS ?? 0;

    next.log.push(
  lang === "en"
    ? `Drainage: IS -2 (${before} → ${after})`
    : `ドレナージ：IS -2（${before}→${after}）`
);
  } else {
    next.log.push(
  lang === "en"
    ? "Drainage: No abscess / hepatobiliary infection / gas gangrene → no IS change"
    : "ドレナージ：膿瘍化／肝胆道感染／ガス壊疽がないため、ISは変化しない"
);
  }

  // ② 胸膜炎/腹膜炎を捨てる
  const kept: Card[] = [];
  let removedCount = 0;

  for (const sev of (self.severityZone ?? []) as Card[]) {
    if (sev.id === "SEV_PLEURITIS" || sev.id === "SEV_PERITONITIS") {
      self.discard.push(sev);
      removedCount++;
    } else {
      kept.push(sev);
    }
  }
  self.severityZone = kept;

  if (removedCount > 0) {
    next.log.push(
  lang === "en"
    ? `Drainage: Sent ${removedCount} pleuritis/peritonitis card(s) to the medical pail`
    : `ドレナージ：胸膜炎/腹膜炎 のカードを ${removedCount} 枚メディカルペールへ移した`
);
  }

  // 反映
  recomputeIS(p);
  recomputeIS(opp);
  maybeCheckIS15(next);
  break;
}

  case "ASSIST_ALCOHOL": {
      const candidates = (opp.hand ?? []).filter(
        (x: any) => x?.type === "infection" && !hasTag(x, "not_removed_by_alcohol")
      );
      if (candidates.length === 0) {
        next.log.push(
  lang === "en"
    ? "Alcohol Disinfection: No removable infection cards in opponent's hand"
    : "アルコール消毒：相手手札に除去可能な感染カードがなく不発"
);
        break;
      }
      setPA({ id: "ASSIST_ALCOHOL", actor: actorIndex, kind: "opp_hand_reveal_infection" });
      next.log.push(
  lang === "en"
    ? "Alcohol Disinfection: Select 1 infection card to remove from opponent's hand"
    : "アルコール消毒：相手の手札から除去する感染カードを1枚選んでください"
);
      break;
    }

    case "ASSIST_KILLED_GERM": {
      const anyInfected = ORGANS.some(o => (opp.field[o]?.infections?.length ?? 0) > 0);
      if (!anyInfected) {
        next.log.push(
  lang === "en"
    ? "Nonviable bacteria: No infection on opponent's field"
    : "死菌：相手の場に感染が無く効果なし"
);
        break;
      }
      setPA({ id: "ASSIST_KILLED_GERM", actor: actorIndex, kind: "infection" });
      next.log.push(
  lang === "en"
    ? "Nonviable bacteria: Select 1 infection card on opponent's field"
    : "死菌：相手の場の感染カードを1枚選択してください"
);
      break;
    }

    case "ASSIST_ICU": {
  // ✅ 実際に削る先（applyAssistTargetの ICU）が opp.field なので、候補も opp.field で判定する
  const self = opp;

  const hasAnyTarget = ORGANS.some(o => (self.field?.[o]?.infections?.length ?? 0) > 0);
  if (!hasAnyTarget) {
    next.log.push(
  lang === "en"
    ? "ICU Admission: No valid infected organ target"
    : "ICU入室：対象となる感染臓器がなく不発"
);
    break;
  }

  setPA({ id: "ASSIST_ICU", actor: actorIndex, kind: "organ_infected" });
  next.log.push(
  lang === "en"
    ? "ICU Admission: Select 1 infected organ to cure"
    : "ICU入室：治癒したい感染臓器を1つ選んでください"
);
  break;
}

    // ✅ ターゲット不要（その場で完結するやつ）
    case "ASSIST_PROLONGED_HOSP": {
      const n1 = opp.deck.shift(); if (n1) opp.discard.push(n1);
      const n2 = opp.deck.shift(); if (n2) opp.discard.push(n2);
      next.log.push(
  lang === "en"
    ? "Prolonged Hospitalization: Discarded top 2 cards of opponent's deck"
    : "入院延長：相手の山上2枚を捨て札へ"
);
      break;
    }

    case "ASSIST_INFECTION_CONTROL_MONTH": {
  opp.flags = opp.flags ?? ({} as any);

  const oppTurnNo = Math.max(1, Number(opp.flags.turnNo ?? 1));
  opp.flags.forbidInfectionUntilTurn = oppTurnNo + 1;

  next.log.push(
  lang === "en"
    ? "Infection Control Month: Opponent cannot play infection cards on their next turn"
    : "感染制御強化月間：相手は次のターンのみ感染不可"
);
  break;
}

    case "ASSIST_MASTER_CORE": {
      const clearZone = (pl: Player): number => {
        const zone = pl.severityZone ?? [];
        if (zone.length === 0) return 0;
        pl.discard.push(...zone);
        pl.severityZone = [];
        return zone.length;
      };
      const selfCount = clearZone(p);
      const oppCount  = clearZone(opp);
      if (selfCount === 0 && oppCount === 0) {
        next.log.push(
  lang === "en"
    ? "Master Core: No cards in either severity zone"
    : "老師の魔素核：互いの重症化ゾーンにカードが無く、効果なし"
);
      } else {
        next.log.push(
  lang === "en"
    ? `Master Core: Cleared ${selfCount} (self) / ${oppCount} (opponent) severity cards`
    : `老師の魔素核：プレイヤー側${selfCount}枚 / 相手側${oppCount}枚をリセットしメディカルペールへ`
);
      }
      break;
    }

    case "ASSIST_HOSPITAL_INFECTION_CONTROL": {
      const toss = (pl: Player) => {
        const keep: Card[] = [];
        for (const card of pl.hand ?? []) {
          if (card.id === "SAUR" || card.id === "CDI") pl.discard.push(card);
          else keep.push(card);
        }
        pl.hand = keep;
      };
      toss(p); toss(opp);
      next.log.push(
  lang === "en"
    ? "Hospital Infection Control: Discarded Staphylococcus aureus / Clostridioides (CDI) cards from both hands"
    : "院内感染対策：互いの手札にある黄色ブドウ球菌/クロストリジオイデス（CDI）カードをメディカルペールへ"
);
      break;
    }

    case "ASSIST_HAND_WASHING": {
      const len = opp.facedown?.length ?? 0;
      if (len === 0) {
        next.log.push(
  lang === "en"
    ? "Hand Washing: No face-down cards on opponent"
    : "手洗い：相手の伏せカードが無く、効果なし"
);
        break;
      }
      const rndFunc = (next.rand ?? Math.random) as () => number;
      const r0 = rndFunc();
      const r = Math.max(0, Math.min(0.999999999, r0));
      const idx = Math.floor(r * len);
      const removed = opp.facedown.splice(idx, 1)[0];
      if (!removed) {
        next.log.push(
  lang === "en"
    ? `⚠️ Hand Washing failed (r0=${r0} idx=${idx} len=${len})`
    : `⚠️ 手洗い：除去に失敗（r0=${r0} idx=${idx} len=${len}）`
);
        break;
      }
      opp.discard.push(removed);
      next.log.push(
  lang === "en"
    ? `Hand Washing: Removed "${removed.name}" from opponent`
    : `手洗い：相手の伏せカード『${removed.name}』を1枚メディカルペールへ`
);
      break;
    }

    case "ASSIST_CONFERENCE": {
      const drawn: Card[] = [];
      for (let i = 0; i < 2; i++) {
        const x = p.deck.shift();
        if (x) drawn.push(x);
      }
      if (p.deck.length === 0) next.roundDeckout = true;
      addToHandWithLimit(p, drawn, next, "カンファレンス2ドロー");

      p.flags = p.flags ?? ({} as any);
      p.flags.forbidInfectionThisTurn = true;
      next.log.push(
  lang === "en"
    ? "Conference: Draw 2 cards. Cannot play infection this turn"
    : "🗒️ カンファレンス：2ドロー。このターンは感染を出せない"
);
      break;
    }

    case "ASSIST_NEEDLE_STICK": {
      const n = p.hand.length;
      p.discard.push(...p.hand.splice(0));
      for (let i = 0; i < n; i++) if (p.deck.length > 0) p.hand.push(p.deck.shift()!);
      if (p.deck.length === 0) next.roundDeckout = true;
      next.log.push(
  lang === "en"
    ? `Needlestick Injury: Discarded ${n} and drew ${n}`
    : `針刺し事故：手札${n}枚を捨てて${n}枚ドロー`
);
      break;
    }

    case "ASSIST_CULTURE": {
      const peek: Card[] = [];
      for (let i = 0; i < 3; i++) if (p.deck.length > 0) peek.push(p.deck.shift()!);

      const pickIdx = peek.findIndex(x => x.type === "infection");
      if (pickIdx >= 0) {
        const pick = peek.splice(pickIdx, 1)[0];
        addToHandWithLimit(p, [pick], next, "培養検査");
        next.log.push(
  lang === "en"
    ? `Culture Test: Gained "${pick.name}"`
    : `培養検査：『${pick.name}』を獲得`
);
      } else {
        next.log.push(
  lang === "en"
    ? "Culture Test: No infection card found"
    : "培養検査：感染カードなし（不発）"
);
      }
      p.deck.unshift(...peek);
      shuffleInPlace(p.deck, next.rand ?? (() => Math.random()));
      break;
    }

    case "ASSIST_ANTIBIOGRAM": {
      const drawn: Card[] = [];
      for (let i = 0; i < 5; i++) if (p.deck.length > 0) drawn.push(p.deck.shift()!);

      const keeps = drawn.filter(
        d => d.type === "infection" && ((d as any).category === "細菌" || (d as any).category === "ウイルス")
      );
      const rest = drawn.filter(d => !keeps.includes(d));

      addToHandWithLimit(p, keeps, next, "アンチバイオグラム");
      p.deck.unshift(...rest);
      shuffleInPlace(p.deck, next.rand ?? (() => Math.random()));

      if (keeps.length === 0) 
        next.log.push(
  lang === "en"
    ? "Antibiogram: No bacteria/fungi/virus cards"
    : "アンチバイオグラム：細菌/真菌/ウイルスカードなし（不発）"
);
      else next.log.push(
  lang === "en"
    ? `Antibiogram: ${keeps.length} valid card(s)`
    : `アンチバイオグラム：細菌/真菌/ウイルス ${keeps.length}枚`
);
      break;
    }

    case "ASSIST_ABX_STEWARDSHIP": {
      const rnd = (next.rand ?? Math.random) as () => number;

      const drawOneAbxFromDeck = (pl: Player): { ok: boolean; drawn?: Card } => {
        const deck = (pl.deck ?? []) as Card[];
        if (!Array.isArray(deck) || deck.length === 0) return { ok: false };

        const abxIdxs: number[] = [];
        for (let i = 0; i < deck.length; i++) if ((deck[i] as any)?.type === "antibiotic") abxIdxs.push(i);
        if (abxIdxs.length === 0) return { ok: false };

        const pickIdx = abxIdxs[Math.floor(rnd() * abxIdxs.length)];
        const [drawn] = deck.splice(pickIdx, 1);
        return { ok: true, drawn };
      };

      const selfRes = drawOneAbxFromDeck(p);
      const oppRes  = drawOneAbxFromDeck(opp);

      if (!selfRes.ok && !oppRes.ok) {
        next.log.push(
  lang === "en"
    ? "Antibiotic Stewardship: No antibiotic cards in either deck"
    : "抗菌薬適正使用：互いの山札に抗菌薬カードが無く、効果なし"
);
      } else {
        if (selfRes.ok) {
          addToHandWithLimit(p, [selfRes.drawn!], next, "抗菌薬適正使用");
          next.log.push(
  lang === "en"
    ? `${p.name} gained "${selfRes.drawn?.name ?? "Antibiotic"}"`
    : `抗菌薬適正使用：${p.name} は山札から『${selfRes.drawn?.name ?? "抗菌薬"}』を獲得`
);
        } else {
          next.log.push(
  lang === "en"
    ? `${p.name} has no antibiotic cards in deck`
    : `抗菌薬適正使用：${p.name} の山札に抗菌薬カードがありません`
);
        }
        if (oppRes.ok) addToHandWithLimit(opp, [oppRes.drawn!], next, "抗菌薬適正使用");
      }
      break;
    }

    case "ASSIST_HEALTHCARE_COLLAPSE": {
      if (!(next as any).usedOncePerGameGlobal) (next as any).usedOncePerGameGlobal = {};
      if ((next as any).usedOncePerGameGlobal["ASSIST_HEALTHCARE_COLLAPSE"]) {
        next.log.push(
  lang === "en"
    ? `"Healthcare Collapse" already used (once per game)`
    : "『医療崩壊』は既に使用されています（1ゲームに1回のみ）"
);
        break;
      }
      (next as any).usedOncePerGameGlobal["ASSIST_HEALTHCARE_COLLAPSE"] = true;

      (next as any).globalEffects = (next as any).globalEffects ?? {};
      (next as any).globalEffects.healthcareCollapse = true;

      next.players[0].flags = next.players[0].flags ?? ({} as any);
      next.players[1].flags = next.players[1].flags ?? ({} as any);
      (next.players[0].flags as any).healthcareCollapseGlobal = true;
      (next.players[1].flags as any).healthcareCollapseGlobal = true;

      next.log.push(
  lang === "en"
    ? `"Healthcare Collapse" activated: IS +1 per severity card`
    : "『医療崩壊』発動：全プレイヤーの重症化カード1枚につきIS+1"
);
      recomputeIS(next.players[0]);
      recomputeIS(next.players[1]);
      break;
    }

    case "ASSIST_STEROID_PULSE": {
  // ✅ 仕様：相手のISを恒久的に -1（スタック可）
  opp.flags = opp.flags ?? ({} as any);
  opp.flags.steroidISOffset = Math.max(0, opp.flags.steroidISOffset ?? 0) + 1;

  recomputeIS(opp);
  recomputeIS(p);
  maybeCheckIS15(next);

  next.log.push(
  lang === "en"
    ? `Steroid Therapy: ${opp.name} IS -1 (total -${opp.flags.steroidISOffset})`
    : `ステロイド治療：${opp.name}のIS -1（累計-${opp.flags.steroidISOffset}）`
);
  break;
}

    case "ASSIST_HOSPITAL_CLUSTER": {
      const removeFaceDownAbx = (pl: Player): number => {
        const keep: Card[] = [];
        let removed = 0;
        for (const fd of pl.facedown ?? []) {
          if (fd.type === "antibiotic") { pl.discard.push(fd); removed++; }
          else keep.push(fd);
        }
        pl.facedown = keep;
        return removed;
      };
      const selfRemoved = removeFaceDownAbx(p);
      const oppRemoved  = removeFaceDownAbx(opp);

      if (selfRemoved === 0 && oppRemoved === 0) next.log.push(
  lang === "en"
    ? "Nosocomial Cluster: No face-down ABX cards"
    : "院内クラスター：伏せられた抗菌薬カードがなかったため、効果なし"
);
      else next.log.push(
  lang === "en"
    ? `Nosocomial Cluster: Removed ${selfRemoved} (self) / ${oppRemoved} (opp)`
    : `院内クラスター：あなたの伏せABX${selfRemoved}枚 / 相手の伏せABX${oppRemoved}枚をメディカルペールへ`
);
      break;
    }

    case "ASSIST_REVIVE": {
      next.log.push(
  lang === "en"
    ? "Revive: Nothing happened..."
    : "死者蘇生：何も起きなかった……"
);
      break;
    }

    case "ASSIST_DR": {
      const realWinner: 0 | 1 = 1;
      next.winner = { type: "ASSIST_DR", by: realWinner };
      next.log.push(
  lang === "en"
    ? `👨‍⚕️ "Back to work!" activated: Battle decided.`
    : "👨‍⚕️『遊んでないで仕事しなさい！』発動：決着しました。"
);
      recomputeIS(next.players[0]);
      recomputeIS(next.players[1]);
      break;
    }

    case "ASSIST_TBCAT": {
      next.log.push("てべ猫：観賞用です");
      break;
    }

    default: {
      next.log.push(`⚠️ 未実装アシストID: ${String((c as any).id)}（name=${(c as any).name ?? "?"}）`);
      break;
    }
  }

  // ✅ AIならここで pendingAssist を即時解決
  if (opts.isAI && (next as any).pendingAssist) {
    resolvePendingAssistForAI(next);
  }
}

function debugVerifyAssistCoverage() {
  const must = [
    ...Array.from(ASSIST_ALWAYS_USE),
    ...Array.from(ASSIST_BLOCK_IDS),
    ...Array.from(ASSIST_WIPE_IDS),
    ...Array.from(ASSIST_SELF_CLEAN_IDS),
  ];
  // 重複除去
  const ids = Array.from(new Set(must));

  // applyAssistEffectCore の default が出ないことを保証するのは難しいので、
  // ここでは「想定IDリスト」をログに出して、抜けが出たら気づけるようにする。
  console.log("[assist] AI may use:", ids);
}

// ==============================
// ✅ AI/人間 共通：手札index指定でアシスト発動
// - useAssist() の中身をほぼ移植
// - AIはこの関数を呼ぶだけで「未実装」にならない
// ==============================
function useAssistByHandIndex(handIndex: number, isAI: boolean) {
  if (game.winner) return;

  setGame(prev => {
    const next = cloneGame(prev) as Game;
    const actorIndex = next.current as PlayerIndex;
    const p = next.players[actorIndex];
    const oppIdx = otherPlayer(actorIndex);
    const opp = next.players[oppIdx];

    if (handIndex < 0 || handIndex >= (p.hand?.length ?? 0)) {
      next.log.push("⚠️ アシスト発動：手札indexが不正です");
      return next;
    }

    const c = p.hand[handIndex];
    const rawId = String((c as any)?.id ?? "").trim();
    if (!c || c.type !== "assist" || c.face_down) {
      next.log.push("⚠️ アシスト発動できるのは『表向き使用のアシスト』のみです");
      return next;
    }

    // ICU/死菌：同ターン使用禁止
if (rawId === "ASSIST_KILLED_GERM" || rawId === "ASSIST_ICU") {
  p.flags = p.flags ?? ({} as any);
  const nowTurnNoRaw = (p.flags as any).turnNo ?? 0;
  const nowTurnNo = Math.max(1, nowTurnNoRaw);
  const entered = (c as any)._enteredHandTurn ?? 1;

  if (entered === nowTurnNo) {
    // ✅ 人間だけログを出す。AIは黙って不使用
    if (!isAI) {
      next.log.push(
  lang === "en"
    ? "⛔ ICU Admission / Nonviable bacteria cannot be used on the turn they are added to your hand (available from the next turn)"
    : "⛔ ICU入室/死菌 は手札に加わったターンは使用できません（次のターンから使用可）"
);
    }
    return next;
  }
}

    if (rawId === "ASSIST_TBCAT") {
      next.log.push("てべ猫：観賞用です");
      return next;
    }

    const need = c.cost ?? 0;
    if ((p.cost ?? 0) < need) {
      next.log.push(
  lang === "en"
    ? `⚠️ Not enough cost (Required: ${need})`
    : `⚠️ コスト不足（必要:${need}）`
);
      return next;
    }

    // コスト消費＆メディカルペールへ
    p.cost -= need;
    p.hand.splice(handIndex, 1);
    p.discard.push(c);

    applyAssistEffectCore(next, actorIndex, c, { isAI, setPendingAssist });

    // ✅★★ ここが「AIがassistを使った直後に呼ぶ」場所 ★★
    if (isAI && (next as any).pendingAssist) {
      resolvePendingAssistForAI(next);
    }

    // IS再計算（あなたの処理踏襲）
    p.IS = computeIS(p);
    opp.IS = computeIS(opp);
    maybeCheckIS15(next);

    if (actorIndex === 1) {
      triggerFlashCard(c, actorIndex, false);
    }

    return next;
  });
}

  function useAssist() {
  if (game.winner) return;

  setGame(prev => {
    const next = cloneGame(prev) as Game;
    const p = next.players[next.current];
    const oppIdx = otherPlayer(next.current as PlayerIndex);
    const opp = next.players[oppIdx];
    const actorIndex = next.current as PlayerIndex;

    if (selectedHandIndex === null) {
      next.log.push(
  lang === "en"
    ? "⚠️ Please select an assist card from your hand"
    : "⚠️ 手札からアシストを選んでください"
);
      return next;
    }

    const c = p.hand[selectedHandIndex];
    if (!c || c.type !== "assist" || c.face_down) {

      next.log.push(
  lang === "en"
    ? `⚠️ Only face-up assist cards can be activated (face-down types must be set with the face-down button)`
    : "⚠️ アシスト発動できるのは『表向き使用のアシスト』のみです（伏せ系は伏せボタンへ）"
);
      return next;
    }
    const aid = String((c as any)?.id ?? "").trim();

if (aid === "ASSIST_KILLED_GERM" || aid === "ASSIST_ICU") {
  p.flags = p.flags ?? ({} as any);
  const nowTurnNoRaw = (p.flags as any).turnNo ?? 0;
  const nowTurnNo = Math.max(1, nowTurnNoRaw); // ✅ 保険：0なら1扱い
  const entered = (c as any)._enteredHandTurn ?? 1; // ✅ これも保険

  if (entered === nowTurnNo) {
    next.log.push("⛔ ICU入室/死菌 は手札に加わったターンは使用できません（次のターンから使用可）");
    return next;
  }
}

    // ✅ 追加：てべ猫は発動不可（観賞用）
if (aid === "ASSIST_TBCAT") {
  next.log.push("てべ猫：観賞用です");
  return next; // ← コストも捨て札も絶対動かさない
}

    const need = c.cost ?? 0;
    if ((p.cost ?? 0) < need) {
      next.log.push(
  lang === "en"
    ? `⚠️ Not enough cost (Required: ${need})`
    : `⚠️ コスト不足（必要:${need}）`
);
      return next;
    }

    // コスト消費＆メディカルペールへ
    p.cost -= need;
    p.hand.splice(selectedHandIndex!, 1);
    p.discard.push(c);


switch (aid) {
  case "ASSIST_DRAINAGE": {

  const self = opp; 

  const hasAbscess = ORGANS.some(o =>
    ((self.field?.[o]?.states ?? []) as any[]).some(s => s?.id === "SEV_ABSCESS")
  );

  const hasCholangitis =
    ((self.field?.["肝胆道"]?.infections ?? []) as any[]).length > 0;

  const skinInfs = (self.field?.["皮膚"]?.infections ?? []) as any[];
  const cperfCount = skinInfs.filter(ic => ic?.id === "CPERF").length;
  const aeroCount  = skinInfs.filter(ic => ic?.id === "AERO").length;
  const hasGasGangrene = (cperfCount >= 3) || (aeroCount >= 3);

  if (hasAbscess || hasCholangitis || hasGasGangrene) {
    const before = self.IS ?? 0;

    // ✅ 永続デバフとして積む
    if (!self.flags) self.flags = {} as any;
    self.flags.drainageISOffset = Math.max(0, self.flags.drainageISOffset ?? 0) + 2;

    // ✅ 再計算で表示に反映させる
    recomputeIS(self);
    const after = self.IS ?? 0;

    next.log.push(
  lang === "en"
    ? `Drainage: IS -2 (${before} → ${after})`
    : `ドレナージ：IS -2（${before}→${after}）`
);
  } else {
    next.log.push(
  lang === "en"
    ? "Drainage: No abscess, hepatobiliary infection, or gas gangrene, so IS does not change"
    : "ドレナージ：膿瘍化／肝胆道感染／ガス壊疽がないため、ISは変化しない"
);
  }

  // ② 胸膜炎/腹膜炎を捨てる（ここはそのまま）
  const kept: Card[] = [];
  let removedCount = 0;

  for (const sev of (self.severityZone ?? []) as Card[]) {
    if (sev.id === "SEV_PLEURITIS" || sev.id === "SEV_PERITONITIS") {
      self.discard.push(sev);
      removedCount++;
    } else {
      kept.push(sev);
    }
  }
  self.severityZone = kept;

  if (removedCount > 0) {
    next.log.push(
  lang === "en"
    ? `Drainage: Moved ${removedCount} pleuritis/peritonitis card(s) to the medical pail`
    : `ドレナージ：胸膜炎/腹膜炎 のカードを ${removedCount} 枚メディカルペールへ移した`
);
  }

  break;
}

      case "ASSIST_HOSPITAL_INFECTION_CONTROL": {
  const toss = (pl: Player) => {
    const keepHand: Card[] = [];

    for (const card of pl.hand) {
      if (card.id === "SAUR" || card.id === "CDI") {
        // ブドウ球菌カード / CDI カードだけメディカルペールへ
        pl.discard.push(card);
      } else {
        keepHand.push(card);
      }
    }

    pl.hand = keepHand;
    // 伏せカードや場の感染は一切さわらない
  };

  toss(p);    // 自分
  toss(opp);  // 相手

  next.log.push(
  lang === "en"
    ? "Hospital Infection Control: Discarded all Staphylococcus aureus / Clostridioides (CDI) cards from both players' hands to the medical pail"
    : "院内感染対策：互いの手札にある黄色ブドウ球菌/クロストリジオイデス（CDI）カードをメディカルペールへ捨てた"
);
  break;
}

      case "ASSIST_NEEDLE_STICK": {
        const n = p.hand.length;
        p.discard.push(...p.hand.splice(0));
        for (let i = 0; i < n; i++) if (p.deck.length > 0) p.hand.push(p.deck.shift()!);
        if (p.deck.length === 0) next.roundDeckout = true;
        next.log.push(
  lang === "en"
    ? `Needlestick injury: Discarded ${n} card(s) from hand and drew ${n}`
    : `針刺し事故：手札${n}枚を捨てて${n}枚ドロー`
);
        break;
      }

      case "ASSIST_ANTIBIOGRAM": {
  const drawn: Card[] = [];
  for (let i = 0; i < 5; i++) if (p.deck.length > 0) drawn.push(p.deck.shift()!);

  const keeps = drawn.filter(
    d =>
      d.type === "infection" &&
      ((d as any).category === "細菌" || (d as any).category === "ウイルス")
  );
  const rest = drawn.filter(d => !keeps.includes(d));

  // ✅ 手札上限付きで獲得（溢れた分は discard へ）
  addToHandWithLimit(p, keeps, next, "アンチバイオグラム");

  // 残りは山に戻してシャッフル（既存踏襲）
  p.deck.unshift(...rest);
  shuffleInPlace(p.deck, next.rand ?? (() => Math.random()));

  if (keeps.length === 0) {
    next.log.push(
  lang === "en"
    ? "Antibiogram: No bacteria/fungi/virus cards found (no effect)"
    : "アンチバイオグラム：細菌/真菌/ウイルスカードなし（不発）"
);
  } else {
    next.log.push(
  lang === "en"
    ? `Antibiogram: Gained ${keeps.length} bacteria/fungi/virus card(s)`
    : `アンチバイオグラム：細菌/真菌/ウイルス ${keeps.length}枚`
);
  }
  break;
}

    case "ASSIST_KILLED_GERM": {
  const actorIdx = next.current as PlayerIndex;
  const oppIdx = otherPlayer(actorIdx);
  const opp = next.players[oppIdx];

  const anyInfected = ORGANS.some(o => (opp.field[o]?.infections?.length ?? 0) > 0);

  if (!anyInfected) {
    next.log.push(
  lang === "en"
    ? "Nonviable bacteria: No infection on the opponent's field, so no effect"
    : "死菌：相手の場に感染が無く、効果なし"
);
  } else {
    setPendingAssist({
      id: "ASSIST_KILLED_GERM",
      actor: actorIdx, 
      kind: "infection", // ← UI側が必要ならこの文字列で分岐させる
    });
    next.log.push(
  lang === "en"
    ? "Nonviable bacteria: Please select 1 infection card on the opponent's field"
    : "死菌：相手の場の感染カードを1枚選択してください"
);
  }
  break;
}

case "ASSIST_HAND_WASHING": {
  // ✅ useAssist() 冒頭で固定した actorIndex を必ず使う（next.current に依存しない）
  const actor = actorIndex;
  const oppIndex = otherPlayer(actor);
  const oppPlayer = next.players[oppIndex];

  const len = oppPlayer.facedown.length;
  next.log.push(
  lang === "en"
    ? `Hand Washing: Start check (actor=${actor} → opp=${oppIndex} / opponent facedown=${len})`
    : `手洗い：判定開始（actor=${actor} → opp=${oppIndex} / 相手伏せ=${len}）`
);

  if (len === 0) {
    next.log.push(
  lang === "en"
    ? "Hand Washing: Opponent has no face-down cards, so no effect"
    : "手洗い：相手の伏せカードが無く、効果なし"
);
    break;
  }

  const rndFunc = (next.rand ?? Math.random) as () => number;

  // ✅ next.rand が 1.0 を返す実装でも壊れないようにガード
  const r0 = rndFunc();
  const r = Math.max(0, Math.min(0.999999999, r0));
  const idx = Math.floor(r * len);

  const removed = oppPlayer.facedown.splice(idx, 1)[0];
  if (!removed) {
    next.log.push(
  lang === "en"
    ? `⚠️ Hand Washing: Removal failed (r0=${r0} r=${r} idx=${idx} len=${len})`
    : `⚠️ 手洗い：除去に失敗（r0=${r0} r=${r} idx=${idx} len=${len}）`
);
    break;
  }

  oppPlayer.discard.push(removed);

  next.log.push(
  lang === "en"
    ? `Hand Washing: Randomly sent opponent's face-down card "${removed.name}" to the medical pail`
    : `手洗い：相手の伏せカード『${removed.name}』をランダムに1枚メディカルペールへ`
);
  break;
}

case "ASSIST_ALCOHOL": {
  // 相手手札に「除去可能な感染」が1枚も無いなら不発で終了
  const candidates = (opp.hand ?? []).filter(
    (x: any) => x?.type === "infection" && !hasTag(x, "not_removed_by_alcohol")
  );

  if (candidates.length === 0) {
    next.log.push(
  lang === "en"
    ? "Alcohol Disinfection: There are no removable infection cards in the opponent's hand (no effect)"
    : "アルコール消毒：相手手札に除去可能な感染カードがありません（不発）"
);
    break;
  }

  setPendingAssist({
    id: "ASSIST_ALCOHOL",
    actor: actorIndex,
    kind: "opp_hand_reveal_infection", // ★ UIがこのkindを見て「相手手札公開モード」に入る
  });

  next.log.push(
  lang === "en"
    ? "Alcohol Disinfection: Opponent's hand is revealed. Please select 1 infection card to remove"
    : "アルコール消毒：相手の手札を公開。除去する感染カードを1枚選んでください"
);
  break;
}

    case "ASSIST_ICU": {
      const self = opp; 

      // 自分のどこかの臓器に感染がないと使えない
      const hasAnyTarget = ORGANS.some(o => {
        const slot = self.field[o];
        return (slot?.infections?.length ?? 0) > 0;
      });

      if (!hasAnyTarget) {
        next.log.push(
  lang === "en"
    ? "ICU Admission: You have no infected organs, so no effect"
    : "ICU入室：自分の感染している臓器がありません（効果なし）"
);
        break;
      }

      // 自分の感染臓器から1つ選ばせる
      setPendingAssist({
        id: "ASSIST_ICU",
        actor: actorIndex,
        kind: "organ_infected",
      });

      next.log.push(
  lang === "en"
    ? "ICU Admission: Please select 1 of your infected organs to cure"
    : "ICU入室：治癒したい自分の感染臓器を1つ選んでください"
);
      break;
    }

      case "ASSIST_CULTURE": {
  const peek: Card[] = [];
  for (let i = 0; i < 3; i++) {
    if (p.deck.length > 0) peek.push(p.deck.shift()!);
  }

  const pickIdx = peek.findIndex(x => x.type === "infection");
  if (pickIdx >= 0) {
    const pick = peek.splice(pickIdx, 1)[0];

    // ✅ 上限付きで手札へ（溢れたら discard）
    addToHandWithLimit(p, [pick], next, "培養検査");

    next.log.push(
  lang === "en"
    ? `Culture Test: Gained "${pick.name}"`
    : `培養検査：『${pick.name}』を獲得`
);
  } else {
    next.log.push(
  lang === "en"
    ? "Culture Test: No infection card found, so no effect"
    : "培養検査：感染なく、効果なし"
);
  }

  // 残りを山の上に戻してからシャッフル
  p.deck.unshift(...peek);
  shuffleInPlace(p.deck, next.rand ?? (() => Math.random()));

  break;
}

      case "ASSIST_PROLONGED_HOSP": {
        const n1 = opp.deck.shift();
        if (n1) opp.discard.push(n1);
        const n2 = opp.deck.shift();
        if (n2) opp.discard.push(n2);
        next.log.push(
  lang === "en"
    ? "Prolonged Hospitalization: Sent the top 2 cards of the opponent's deck to discard"
    : "入院延長：相手の山上2枚を捨て札へ"
);
        break;
      }

      case "ASSIST_INFECTION_CONTROL_MONTH": {
  opp.flags = opp.flags ?? ({} as any);

  const oppTurnNo = Math.max(1, Number(opp.flags.turnNo ?? 1));
  opp.flags.forbidInfectionUntilTurn = oppTurnNo + 1;

  next.log.push(
  lang === "en"
    ? "Infection Control Month: Opponent cannot play infection cards on their next turn only"
    : "感染制御強化月間：相手は次のターンのみ感染不可"
);
  break;
}

      case "ASSIST_ABX_STEWARDSHIP": {
  const rnd = (next.rand ?? Math.random) as () => number;

  // 山札から「抗菌薬カード」だけ抽出して 1 枚引く（引いたら山札から除去して返すだけ）
  const drawOneAbxFromDeck = (pl: Player): { ok: boolean; drawn?: Card } => {
    const deck = (pl.deck ?? []) as Card[];
    if (!Array.isArray(deck) || deck.length === 0) return { ok: false };

    const abxIdxs: number[] = [];
    for (let i = 0; i < deck.length; i++) {
      const c = deck[i] as any;
      if (c?.type === "antibiotic") abxIdxs.push(i);
    }
    if (abxIdxs.length === 0) return { ok: false };

    const pickIdx = abxIdxs[Math.floor(rnd() * abxIdxs.length)];
    const [drawn] = deck.splice(pickIdx, 1);

    // ❌ ここで hand に入れない（上限処理を必ず通す）
    return { ok: true, drawn };
  };

  const selfRes = drawOneAbxFromDeck(p);
  const oppRes  = drawOneAbxFromDeck(opp);

  if (!selfRes.ok && !oppRes.ok) {
    next.log.push(
  lang === "en"
    ? "Antibiotic Stewardship: No antibiotic cards in either deck, so no effect"
    : "抗菌薬適正使用：互いの山札に抗菌薬カードが無く、効果なし"
);
  } else {
    if (selfRes.ok) {
      addToHandWithLimit(p, [selfRes.drawn!], next, "抗菌薬適正使用");
      next.log.push(
  lang === "en"
    ? `Antibiotic Stewardship: ${p.name} gained "${selfRes.drawn?.name ?? "Antibiotic"}" from the deck`
    : `抗菌薬適正使用：${p.name} は山札から『${selfRes.drawn?.name ?? "抗菌薬"}』を獲得`
);
    } else {
      next.log.push(
  lang === "en"
    ? `Antibiotic Stewardship: There are no antibiotic cards in ${p.name}'s deck`
    : `抗菌薬適正使用：${p.name} の山札に抗菌薬カードがありません`
);
    }

    if (oppRes.ok) {
      addToHandWithLimit(opp, [oppRes.drawn!], next, "抗菌薬適正使用");
    } else {
    }
  }
  break;
}

case "ASSIST_HEALTHCARE_COLLAPSE": {
  // ✅ 1ゲームに1回（両プレイヤー共通）※必ず next を触る
  if (!next.usedOncePerGameGlobal) next.usedOncePerGameGlobal = {};
  if (next.usedOncePerGameGlobal["ASSIST_HEALTHCARE_COLLAPSE"]) {
    next.log.push(
  lang === "en"
    ? `"Healthcare Collapse" has already been used (once per game only)`
    : "『医療崩壊』は既に使用されています（1ゲームに1回のみ）"
);
    break;
  }
  next.usedOncePerGameGlobal["ASSIST_HEALTHCARE_COLLAPSE"] = true;

  // ✅ 永続効果ON（Game側にも持つ）
  if (!next.globalEffects) next.globalEffects = {};
  next.globalEffects.healthcareCollapse = true;

  // ✅ 両プレイヤーに永続フラグを立てる（computeISがgameを受け取らない設計のため）
  next.players[0].flags = next.players[0].flags ?? ({} as any);
  next.players[1].flags = next.players[1].flags ?? ({} as any);
  (next.players[0].flags as any).healthcareCollapseGlobal = true;
  (next.players[1].flags as any).healthcareCollapseGlobal = true;

  next.log.push(
  lang === "en"
    ? `"Healthcare Collapse" activated: IS+1 for each severity card of all players`
    : "『医療崩壊』発動：全プレイヤーの重症化カード1枚につきIS+1"
);

  // ✅ すぐ反映（両プレイヤー）
  recomputeIS(next.players[0]);
  recomputeIS(next.players[1]);
  break;
}

case "ASSIST_STEROID_PULSE": {
  // ✅ 仕様：相手のISを恒久的に -1（スタック可）
  opp.flags = opp.flags ?? ({} as any);
  opp.flags.steroidISOffset = Math.max(0, opp.flags.steroidISOffset ?? 0) + 1;

  recomputeIS(opp);
  recomputeIS(p);
  maybeCheckIS15(next);

  next.log.push(
  lang === "en"
    ? `Steroid Therapy: ${opp.name}'s IS -1 (total -${opp.flags.steroidISOffset})`
    : `ステロイド治療：${opp.name} の IS -1（累計-${opp.flags.steroidISOffset}）`
);
  break;
}

            case "ASSIST_HOSPITAL_CLUSTER": {
        // 両プレイヤーの「伏せ抗菌薬カード」をすべてメディカルペールへ

        const removeFaceDownAbx = (pl: Player): number => {
          const keep: Card[] = [];
          let removed = 0;

          for (const fd of pl.facedown) {
            if (fd.type === "antibiotic") {
              pl.discard.push(fd);  // メディカルペールへ
              removed++;
            } else {
              keep.push(fd);        // 抗菌薬以外は残す（ワクチン・アレルギー・トラップなど）
            }
          }

          pl.facedown = keep;
          return removed;
        };

        const selfRemoved = removeFaceDownAbx(p);
        const oppRemoved  = removeFaceDownAbx(opp);

        if (selfRemoved === 0 && oppRemoved === 0) {
          next.log.push(
  lang === "en"
    ? "Nosocomial cluster: There were no face-down antibiotic cards, so no effect"
    : "院内クラスター：伏せられた抗菌薬カードがなかったため、効果なし"
);
        } else {
          next.log.push(
  lang === "en"
    ? `Nosocomial cluster: Sent your ${selfRemoved} face-down ABX and opponent's ${oppRemoved} face-down ABX to the medical pail`
    : `院内クラスター：あなたの伏せABX${selfRemoved}枚 / 相手の伏せABX${oppRemoved}枚をメディカルペールへ捨てた`
);
        }

        break;
      }

        case "ASSIST_REVIVE": {
        // 死者蘇生（ロマンカード）：何も起こらない
        next.log.push(
  lang === "en"
    ? "Revive: Nothing happened..."
    : "死者蘇生：何も起きなかった……"
);
        break;
      }

        case "ASSIST_MASTER_CORE": {
        // 老師の魔素核：互いの重症化ゾーンを全リセット
        const clearZone = (pl: Player): number => {
          const zone = pl.severityZone ?? [];
          if (zone.length === 0) return 0;

          // 重症化ゾーンのカードをすべてメディカルペールへ
          pl.discard.push(...zone);

          // ゾーンを空にする
          pl.severityZone = [];

          return zone.length;
        };

        const selfCount = clearZone(p);
        const oppCount  = clearZone(opp);

        if (selfCount === 0 && oppCount === 0) {
          next.log.push(
  lang === "en"
    ? "Master Core: There were no cards in either severity zone, so no effect"
    : "老師の魔素核：互いの重症化ゾーンにカードが無く、効果なし"
);
        } else {
          next.log.push(
  lang === "en"
    ? `Master Core: Reset your ${selfCount} severity-zone card(s) and opponent's ${oppCount} card(s), then sent them to the medical pail`
    : `老師の魔素核：あなた側の重症化ゾーン${selfCount}枚、相手側${oppCount}枚をリセットしメディカルペールへ`
);
        }

        break;
      }

      case "ASSIST_CONFERENCE": {
  const drawn: Card[] = [];
  for (let i = 0; i < 2; i++) {
    const x = p.deck.shift();
    if (x) drawn.push(x);
  }
  if (p.deck.length === 0) next.roundDeckout = true;

  addToHandWithLimit(p, drawn, next, "カンファレンス2ドロー");

  p.flags.forbidInfectionThisTurn = true;
  next.log.push(
  lang === "en"
    ? "Conference: Drew 2 cards. Infection cards cannot be played this turn"
    : "カンファレンス：カード2枚をドロー。このターンは感染を出せない"
);
  break;
}

case "ASSIST_DR": {
  // 仕様：ASSIST_DR は「players[1] が勝者」
  const realWinner: 0 | 1 = 1;

  next.winner = { type: "ASSIST_DR", by: realWinner };
  next.log.push(
  lang === "en"
    ? `👨‍⚕️ "Back to work!" activated: The battle has been decided.`
    : "👨‍⚕️『遊んでないで仕事しなさい！』発動：決着しました。"
);

  recomputeIS(next.players[0]);
  recomputeIS(next.players[1]);
  return next;
}

      default: {
  next.log.push(`⚠️ 未実装アシストID: ${String(c.id)}（name=${c.name ?? "?"}）`);
  break;
}
    }
    
// IS を再計算（各プレイヤー自身のフラグを参照して計算）
p.IS = computeIS(p);
opp.IS = computeIS(opp);

maybeCheckIS15(next);

if (actorIndex === 1) {
  triggerFlashCard(c, actorIndex, false);
}
return next;
  });

  setSelectedHandIndex(null);
}

function activateABX(index?: number) {
  if (game.winner) return;

  setGame(prev => {
    const next = cloneGame(prev) as Game;
    const p = next.players[next.current];

    const useIdx = (typeof index === "number" ? index : selectedFacedownIndex);

     const markAiAbxFailThisTurn = () => {
  if (typeof index === "number") {
    p.flags ??= {} as any;
    (p.flags as any).aiAbxFailedThisTurn = true;
  }
};

    if (p.facedown.length === 0) {
  markAiAbxFailThisTurn(); // ✅ 追加
  if (typeof index === "number") return next;
  next.log.push(
  lang === "en"
    ? "⚠️ There are no face-down cards that can be activated"
    : "⚠️ 起動できる伏せカードがありません"
);
  return next;
}

    if (useIdx === null || useIdx === undefined || useIdx < 0 || useIdx >= p.facedown.length) {
  markAiAbxFailThisTurn(); // ✅ 追加
  if (typeof index === "number") return next;
  next.log.push(
  lang === "en"
    ? "⚠️ Please select a face-down card to activate"
    : "⚠️ 発動する伏せカードを選んでください"
);
  return next;
}

    // 対象の伏せカード
    const card = p.facedown[useIdx];

// ★ ABXボタンで起動できるのは「抗菌薬カード」だけ
if (card.type !== "antibiotic") {
  markAiAbxFailThisTurn(); // ✅ 追加（AIが同じ非ABXを連打するのを止める）
  if (typeof index === "number") return next;
  return next;
}

// ✅ flags 初期化
if (!p.flags) p.flags = {} as any;

// ここではまだ伏せを剥がさず、コスト判定に使うだけ
const need = (card.cost ?? 0);

// ✅ AGは「このターンβラクタム使用済み」がないと発動不可（支払い前に止める）
if (isAminoglycosideABX(card)) {
  const flags = (p.flags ??= {} as any);

  if (!flags.turnUsedBetaLactam) {
    markAiAbxFailThisTurn(); // ✅ 追加：これが無いせいで無限再試行してた
    next.log.push(
  lang === "en"
    ? `⛔ Aminoglycoside "${card.name ?? card.id}" requires combination with a beta-lactam`
    : `⛔ アミノグリコシド『${card.name ?? card.id}』はβラクタム薬との併用が必要です`
);
    return next; // コストもカードも消費しない
  }
}

if ((p.cost ?? 0) < need) {
  markAiAbxFailThisTurn(); // ✅ 統一
  next.log.push(
  lang === "en"
    ? `⚠️ Not enough activation cost (Required: ${need} / Current: ${p.cost ?? 0})`
    : `⚠️ 発動コスト不足（必要:${need} / 現在:${p.cost ?? 0}）`
);
  return next;
}

// ✅ コスト支払ってから伏せから取り除く（discard にも移す）
p.cost -= need;
const [abx] = p.facedown.splice(useIdx, 1); // ← abx はここで確定
p.discard.push(abx);

// ✅ AG / βラクタム 同一ターンコンボ判定用フラグを初期化
p.flags = p.flags ?? ({} as any);
(p.flags as any).turnUsedAG = !!(p.flags as any).turnUsedAG;
(p.flags as any).agBetaComboUsedThisTurn = !!(p.flags as any).agBetaComboUsedThisTurn;

// ✅ 今回使ったABXがどっちか判定
const usedBeta = isBetaLactamABX(abx);
const usedAG = isAminoglycosideABX(abx);

// ✅ 使用フラグを立てる（順序が重要）
if (usedBeta) (p.flags as any).turnUsedBetaLactam = true;
if (usedAG) (p.flags as any).turnUsedAG = true;

// ✅ 同一ターンに両方使ったら、1回だけコンボ発動
if (
  (p.flags as any).turnUsedBetaLactam &&
  (p.flags as any).turnUsedAG &&
  !(p.flags as any).agBetaComboUsedThisTurn
) {
  (p.flags as any).agBetaComboUsedThisTurn = true;

  (p.pendingEffects ??= []).push({ kind: "AG_BETA_COMBO" });
  next.log.push(
  lang === "en"
    ? `${p.name}: Activated Aminoglycoside + Beta-lactam combo effect (will resolve at the end of the next opponent turn)`
    : `${p.name}: アミノグリコシド＋βラクタム併用効果を発動（次の相手ターン終了時に効果発現）`
);
}

if (isAminoglycosideABX(abx)) {
  (abx as any)._agCombo = true;
}

// ✅ AGは「このターンβラクタム使用済み」がないと発動不可（コスト支払い前に止める）
//    ※ここに置くと既にコスト払ってしまうので、AG条件は "支払い前" にやる必要がある
//    → なので、AG判定だけは "card" を使って先に実行する
// ただし、abx を確定した後にフラグを付けるのはOK

// 遅延解決キューに積む
(p.pendingABX ??= []).push(abx);
next.log.push(
  lang === "en"
    ? `${p.name}: Activated antibiotic "${abx.name}" (will resolve at the end of the next opponent turn)`
    : `${p.name}: 抗菌薬『${abx.name}』発動（次の相手ターン終了時に効果発現）`
);

// ★ PAE / CDI などのトラップ感染を判定してキューへ
triggerOpponentTrapInfectionsOnAbx(next, abx);

return next;
  });

  // 明示指定でなければ、選択中インデックスはクリア
  if (typeof index !== "number") setSelectedFacedownIndex(null);
}

function resolveTrapPlacement(indexInQueue: number, organ: Organ | null, setGameFn: React.Dispatch<React.SetStateAction<Game>>) {
    setGameFn(prev => {
      const next = cloneGame(prev) as Game;
      if (indexInQueue < 0 || indexInQueue >= next.trapQueue.length) return next;

      const item = next.trapQueue.splice(indexInQueue, 1)[0];
      const owner = next.players[item.owner];

      if (organ && item.options.includes(organ)) {
        owner.field[organ].infections.push(JSON.parse(JSON.stringify(item.card)));
        owner.IS = effectiveIS(owner);
        next.log.push(
  lang === "en"
    ? `${owner.name} was infected with "${item.card.name}" in ${organ}`
    : `『${owner.name}』が『${item.card.name}』を ${organ} に感染`
);
      } else {
        owner.discard.push(item.card);
        next.log.push(
  lang === "en"
    ? `Trap card "${item.card.name}" was sent to the medical pail`
    : `トラップカード『${item.card.name}』はメディカルペールへ`
);}

      return next;
    });}

// ★ アレルギーカードで「この解決タイミングのABX列」を1回だけ無効化する
// - abxs: 今回まとめて処理するABX列（相手がこのターン使った全ABX）
function tryConsumeAllergyForAbxBatch(
  target: Player,
  abxs: Card[],
  log: string[]
): boolean {
  const facedown = target.facedown ?? [];
  if (abxs.length === 0) return false;

  // ✅ 今回のABX列に含まれるID集合
  const abxIds = new Set<string>(abxs.map(a => String(a?.id ?? "")));

  // ✅ 対象のアレルギー（subtype=allergy かつ cancel_abx が今回の列のどれかにヒット）
  const idx = facedown.findIndex((c: any) => {
    if (!c) return false;
    if (c.subtype !== "allergy") return false;

    const cancelList = (c as any).cancel_abx as string[] | undefined;
    if (!Array.isArray(cancelList) || cancelList.length === 0) return false;

    return cancelList.some(x => abxIds.has(String(x)));
  });

  if (idx === -1) return false;

  const allergy = facedown.splice(idx, 1)[0];
  target.discard.push(allergy);

  // ✅ ログ：今回無効化されたABX名も出す（わかりやすい）
  const blockedNames = abxs.map(a => a?.name ?? a?.id ?? "不明ABX").join(" / ");
  log.push(
  lang === "en"
    ? `⚠️ Allergy card "${allergy.name ?? allergy.id}" negated this batch of ABX (${blockedNames})`
    : `⚠️ アレルギーカード『${allergy.name ?? allergy.id}』により、今回のABX（${blockedNames}）はまとめて無効化された`
);
  return true;
}

  function resolveEndOfOpponentTurnABX(next: Game, endedIdx: PlayerIndex) {
  const controllerIdx = otherPlayer(endedIdx);
  const controller = next.players[controllerIdx];
  const target = next.players[endedIdx];

  if (controller.pendingABX.length > 0) {
    const abxs = [...controller.pendingABX];
    controller.pendingABX = [];

    // ✅ 相手ABXが「解決処理に到達」したフラグ（不発でもOK）
    target.flags ??= {} as any;
    (target.flags as any).everAbxResolvedFromOpponent = true;

    

    for (const abx of abxs) {
      // ★ LVFX / CPFX / LSFX 使用時の「結核が場にいるとき」ペナルティ
      // （あなたの仕様次第：アレルギーで無効化されても副作用が出るならここは残す。
      //  無効化なら副作用も無しにしたいなら、以下を batchBlockedByAllergy の後ろに回す）
      if (abx.id === "LVFX" || abx.id === "CPFX") {
        if (hasTbOnField(target) && controller.hand && controller.hand.length > 0) {
          const rndFunc = (globalThis as any).__gameRand as (() => number) | undefined;
          const r = typeof rndFunc === "function" ? rndFunc() : Math.random();

          const idx = Math.floor(r * controller.hand.length);
          const removed = controller.hand.splice(idx, 1)[0];
          controller.discard.push(removed);

          const removedName = removed?.name ?? "不明カード";
          const msg =
  lang === "en"
    ? `Because tuberculosis is present, the side effect of "${abx.name}" discarded "${removedName}" from ${controller.name}'s hand`
    : `結核菌が感染しているため、『${abx.name}』の副作用で${controller.name}の手札から『${removedName}』を捨て札にした`;

          next.log.push(msg);
          triggerDiscardFX(
  lang === "en"
    ? `Discarded "${removedName}" to the medical pail`
    : `『${removedName}』をメディカルペールに捨てた`
);
        }
      }

      // ✅ ★ここを追加：解決時に「クラス別アレルギー」で単体キャンセル
  // target = next.players[endedIdx] なので、endedIdx を渡す
  if (tryConsumeAllergyForAbxOnResolution(next, endedIdx, abx)) {
    // このABXは無効化されたので解決しない
    continue;
  }

      // ✅ AGコンボは「場を除菌」しない。相手手札の感染カードを捨てる
      if (isAminoglycosideABX(abx) && (abx as any)._agCombo) {
        applyAgBetaComboDiscardAll(next, controllerIdx, lang);
        triggerAbxFX(abx.name);
        continue;
      }

      resolveABX(target, abx, next.log, lang);
      triggerAbxFX(abx.name);
    }

    target.IS = effectiveIS(target);
    controller.IS = effectiveIS(controller);
  }
}

function endTurn() {
  if (game.winner) return;
  setPendingAssist(null);

  setGame((prev) => {
    const next = cloneGame(prev) as Game;
    const endedIdx = next.current as PlayerIndex; // このターンを終えたプレイヤー（0 or 1）

    // ★ 相手ターン終了時に遅延ABXを解決
    resolveEndOfOpponentTurnABX(next, endedIdx);

    // ==== 0. IS を先に更新（このあと勝敗判定に使う）====
    const you = next.players[0]; // ← あなた
    const opp = next.players[1]; // ← 相手

    recomputeIS(you);
    recomputeIS(opp);


    // ==== ② デッキアウト（山札切れ）による敗北 ====
    const youDeckEmpty = you.deck.length === 0;
    const oppDeckEmpty = opp.deck.length === 0;

    if (youDeckEmpty || oppDeckEmpty) {
      if (youDeckEmpty && !oppDeckEmpty) {
        // あなたの山札だけが空 → 相手の勝ち
        next.winner = { type: "DECKOUT_WIN", by: 1 };
        next.log.push(
  lang === "en"
    ? `🏁 Deck-out: ${you.name} ran out of cards, so ${opp.name} wins`
    : `🏁 山札切れ：${you.name} が山札を引き切ったため、${opp.name} の勝利`
);
      } else if (oppDeckEmpty && !youDeckEmpty) {
        // 相手の山札だけが空 → あなたの勝ち
        next.winner = { type: "DECKOUT_WIN", by: 0 };
        next.log.push(
  lang === "en"
    ? `🏁 Deck-out: ${opp.name} ran out of cards, so ${you.name} wins`
    : `🏁 山札切れ：${opp.name} が山札を引き切ったため、${you.name} の勝利`
);
      } else {
        // 両方とも山札ゼロなら引き分け
        next.winner = { type: "DECKOUT_DRAW" };
        next.log.push(
  lang === "en"
    ? "Both players ran out of cards, so the game is a draw"
    : "両者とも山札を引き切ったため、引き分け"
);
      }
      return next;
    }

    // ==== ① 治癒勝利判定（自分 or 相手の感染ゼロ）====
    const youAllClear = ORGANS.every(
      (o) => opp.field[o].infections.length === 0
    );
    const oppAllClear = ORGANS.every(
      (o) => you.field[o].infections.length === 0
    );

    if (youAllClear || oppAllClear) {
      if (youAllClear && !oppAllClear) {
        next.winner = { type: "CURE", by: 0 };
        next.log.push(
  lang === "en"
    ? `🏁 ${you.name} wins by cure!`
    : `🏁 ${you.name} の治癒勝利！`
);
        return next;
      }
      if (oppAllClear && !youAllClear) {
        next.winner = { type: "CURE", by: 1 };
        next.log.push(
  lang === "en"
    ? `🏁 ${opp.name} wins by cure!`
    : `🏁 ${opp.name} の治癒勝利！`
);
        return next;
      }
      next.winner = { type: "DECKOUT_DRAW" };
      next.log.push(
  lang === "en"
    ? "Both players were cured: draw"
    : "両者治癒：引き分け"
);
      return next;
    }

        // ✅ 医療崩壊による特殊ドロー判定
    const healthcareCollapseOn =
      !!(next.globalEffects?.healthcareCollapse) ||
      !!(you.flags as any)?.healthcareCollapseGlobal ||
      !!(opp.flags as any)?.healthcareCollapseGlobal;

    const youWinByIS = (you.IS ?? effectiveIS(you)) >= isLimit;
    const oppWinByIS = (opp.IS ?? effectiveIS(opp)) >= isLimit;

    // ✅ このカードが有効な状態で「両者とも到達ライン以上」のときだけドロー
    if (healthcareCollapseOn && youWinByIS && oppWinByIS) {
      next.winner = { type: "HC_DRAW" } as any;
      next.log.push(
  lang === "en"
    ? `🏁 Healthcare collapse: both players reached IS ${isLimit} or more, resulting in a draw`
    : `🏁 医療崩壊により両者の IS が ${isLimit} 以上となったためドロー`
);
      return next;
    }

   // ==== ② IS勝利ロジック（ターン終了時点で即確定） ====
    const youIS = Number.isFinite(you.IS) ? you.IS : effectiveIS(you);
    const oppIS = Number.isFinite(opp.IS) ? opp.IS : effectiveIS(opp);

    if (healthcareCollapseOn && youIS >= isLimit && oppIS >= isLimit) {
      next.winner = { type: "HC_DRAW" };
      next.log.push(
  lang === "en"
    ? `🏁 Healthcare collapse: both players have IS ${isLimit} or more, so the game is a draw`
    : `🏁 医療崩壊：両者の IS が ${isLimit} 以上のため、引き分け`
);
      return next;
    }

    // ==== ⑤ IS勝利判定 ====
        // ✅ 通常の IS 勝敗判定
    if (youWinByIS && !oppWinByIS) {
      next.winner = { type: "IS15", by: 0 };
      next.log.push(
  lang === "en"
    ? `🏁 ${you.name} wins by reaching the IS threshold!`
    : `🏁 ${you.name} の勝利！ IS 到達`
);
      return next;
    }

    if (oppWinByIS && !youWinByIS) {
      next.winner = { type: "IS15", by: 1 };
      next.log.push(
  lang === "en"
    ? `🏁 ${opp.name} wins by reaching the IS threshold!`
    : `🏁 ${opp.name} の勝利！ IS 到達`
);
      return next;
    }

    if (next.winner) return next;

    next.players[endedIdx].flags = next.players[endedIdx].flags ?? ({} as any);

    // ==== ③ 各種フラグリセット ==== 
    next.players[endedIdx].flags.bacteremiaActive = false;
    next.players[endedIdx].flags.forbidInfectionThisTurn = false;
// ✅ 追加：⑤ βラクタム使用済み（ターン限定）をリセット
(next.players[endedIdx].flags as any).turnUsedBetaLactam = false;

    // ==== ④ ターン交代 ====
    const nextIdx: PlayerIndex = endedIdx === 0 ? 1 : 0;
    next.current = nextIdx;
    next.phase = "start";

    // ✅ ターン切替時：ABX失敗フラグは毎ターンリセット
for (const pl of next.players) {
  (pl.flags ??= {} as any).aiAbxFailedThisTurn = false;
}

    // Ctrl+F: TURNNO_INCREMENT_ON_START
const starter = next.players[nextIdx];
starter.flags = starter.flags ?? ({} as any);
starter.flags.turnNo = Math.max(0, Number(starter.flags.turnNo ?? 0)) + 1;

// ==============================
// ✅ 感染制御強化月間：forbidInfectionUntilTurn を「このターン禁止」に昇格
// - ASSIST_INFECTION_CONTROL_MONTH がセットするのは forbidInfectionUntilTurn
// - 実際の禁止判定は forbidInfectionThisTurn を使う（既存の会議と整合）
// ==============================
const until = Number((starter.flags as any).forbidInfectionUntilTurn ?? 0);
if (until > 0 && until === Number(starter.flags.turnNo ?? 0)) {
  (starter.flags as any).forbidInfectionThisTurn = true;  // ← ここが効く
  (starter.flags as any).forbidInfectionUntilTurn = 0;    // ← 予約を消す（次ターンに残さない）
  next.log.push(
  lang === "en"
    ? "🚫 Infection Control Month: infection cards cannot be played this turn"
    : "🚫 感染制御強化月間：このターンは感染カードを出せない"
);
}

// （任意）AIの同ターン失敗フラグをターン開始で戻す
(starter.flags as any).aiAbxFailedThisTurn = false;

    // ✅ ラウンドカウンタ：HUMAN(0) のターン開始に合わせて進める
if (next.current === 0) {
  next.turnCounter = (next.turnCounter ?? 0) + 1;
}

    // ★ 最後に必ず Game を返す
    return next;
  });
}

function retireBattle() {
  if (game.winner) return;
  setPendingAssist(null);

  setGame((prev) => {
    const next = cloneGame(prev) as Game;
    next.winner = { type: "RETIRE", by: 1 };
    next.log = [
  ...(next.log ?? []),
  lang === "en"
    ? "🏳️ OP retired."
    : "🏳️ イッチはリタイアした。",
];
    return next;
  });
}

// Ctrl+F: BABEL_POST_REWARD_REF
const babelPostRewardRef = useRef<null | "POST_30" | "POST_31">(null);

// Ctrl+F: STEP6_HANDLE_BATTLE_RESULT
function handleBattleResult_STEP6(w: Winner) {
  const didWin = didPlayer0Win(w);

  lastDidWinRef.current = didWin;

 // ✅ BABEL導線なら、ここで「通常報酬だけ」REWARDへ（特別報酬は内部付与→BABEL復帰後にPOST表示）
if (rewardReturnRef.current === "BABEL") {
  const floor = babelSelectedFloorRef.current;

  // 通常報酬（例：3枚）※枚数は好きに
  const normal = generateBattleRewards(3);

  // ✅ 特別報酬（勝利時・各1回だけ）は「内部付与」だけして、REWARDには載せない
  if (didWin) {
    if (floor === 30 && !babelProgress.gotSpecial30) {
      addOwnedCard(BABEL_SPECIAL_30, 1); // ✅ 内部付与
      setBabelProgress(p => ({ ...p, gotSpecial30: true }));
      babelPostRewardRef.current = "POST_30"; // ✅ BABEL復帰後に背景＋一文
    }

    if (floor === 31 && !babelProgress.gotSpecial31) {
      addOwnedCard(BABEL_SPECIAL_31, 1);
      setBabelProgress(p => ({ ...p, gotSpecial31: true }));
      babelPostRewardRef.current = "POST_31";
    }
  }

  // ✅ REWARD画面には通常報酬だけ出す（要望どおり“特別”は出さない）
  setRewardCards(normal);

  setMode("REWARD");
  return;
}
  // ① Story 側へ結果を返す（必ず一度だけ）
  const cb = battleResultCbRef.current;
  battleResultCbRef.current = null;
  if (cb) {
    try {
      cb(didWin);
    } catch {}
  }

  // ★ この戦闘の req（報酬/遷移情報）
  const req = activeBattleReqRef.current;

  // 勝ち：報酬生成 → REWARDへ
  if (didWin) {
    const rewardN = req?.reward?.cards ?? 0;

    if (rewardN > 0) {
      const rewards = generateBattleRewards(rewardN);
      setRewardCards(rewards);
    } else {
      setRewardCards(null);
    }

    // 戦闘終了：req破棄
    activeBattleReqRef.current = null;

    setMode("REWARD");
    return;
  }

  // 負け：req破棄 → TITLEへ（あなたの設計どおり）
  activeBattleReqRef.current = null;
  setRewardCards(null);
  setModeTrace("TITLE", "handleBattleResult_STEP6 lose");

}

// ==============================
// AI: assist分類（IDベース）
// ==============================
const ASSIST_ALWAYS_USE = new Set([
  "ASSIST_DR", // 手札にあったら最優先で使う（即負けを確定させる）
]);

// 相手の勝ち筋を止める/遅らせる（BLOCK系）
const ASSIST_BLOCK_IDS = new Set([
  "ASSIST_INFECTION_CONTROL_MONTH",      // 次ターン感染禁止（強い妨害）
  "ASSIST_MASTER_CORE",                  // 重症化ゾーン全リセット（IS伸び抑制）
  "ASSIST_HOSPITAL_INFECTION_CONTROL",   // 手札の特定カード破棄（刺さると強い）
]);

// 感染/ISを下げる・盤面を掃除する（WIPE/LOWER系）
// ※ ICU/死菌は「自分の感染を治癒/捨てる」なので、基本は守り・調整用
const ASSIST_WIPE_IDS = new Set([
  "ASSIST_DRAINAGE", // 条件付きでISを2下げる + 胸膜炎/腹膜炎破棄（相手のISに効くなら強い）
]);

const ASSIST_SELF_CLEAN_IDS = new Set([
  "ASSIST_ICU",        // 自分の任意の感染臓器1つを治癒（守り）
  "ASSIST_KILLED_GERM" // 自分の場の感染を1枚捨てる（守り/調整）
]);

// ステロイドは「自身のISを-1」なので、通常は“勝ちに逆行”。
// 例外的に何かの条件回避に使うなら別だが、基本はAIは打たない推奨。
// とはいえ要望に合わせて “BLOCK時にだけ” 使うならここで管理。
const ASSIST_STEROID_ID = "ASSIST_STEROID_PULSE";

function isAssistCard(c: any) {
  return c?.type === "assist";
}

// === AI ===
function aiDoOneAction_profiled(g: Game): boolean {
  // ✅ 重要：busy中は「false」を返すと endTurn() されるので true を返す
  if (aiBusyRef.current) return true;
  aiBusyRef.current = true;

  // ✅ setGame の “外” で効果を発火するための予約
  let pendingAssistHandIndex: number | null = null;

  // ✅ 追加：AIがABXを発動する予約（setGame外でactivateABXを呼ぶ）
  let pendingAbxActivate: { facedownIndex: number; target?: any } | null = null;

  // ✅ setGame内で「ターン終了したい」を立て、setGame外で endTurn する
  let wantsEndTurn = false;

  try {
    const level = Number((g as any)?.aiLevel ?? 10);
    const baseProfile = getAIProfile(Number.isFinite(level) ? level : 10);

    const easy = !!(g as any)?.isEasyModeOn;
    const profile = applyEasyDelta(baseProfile, easy);

    let acted = false;

    // ==============================
    // assist target 自動選択（最小）
    // ==============================
    function pickAssistTargetForAI(next: Game, me: any, card: any) {
      // ここは「applyAssistTarget(card, target)」の target 仕様に依存する
      // ただしあなたは applyAssistTarget={applyAssistTarget} を使っているので、
      // 多くの場合 target は “臓器名” か “undefined” で動く作りになっているはず。
      // （もし違っていたら、この関数だけをあなたの target 型に合わせて修正する）

      // ターゲット不要
      if (
        card.id === "ASSIST_DR" ||
        card.id === "ASSIST_INFECTION_CONTROL_MONTH" ||
        card.id === "ASSIST_MASTER_CORE" ||
        card.id === "ASSIST_HOSPITAL_INFECTION_CONTROL" ||
        card.id === "ASSIST_STEROID_PULSE" ||
        card.id === "ASSIST_DRAINAGE"
      ) {
        return undefined;
      }

      // ICU：自分の感染臓器1つ治癒 → 感染がある臓器
      if (card.id === "ASSIST_ICU") {
        for (const o of ORGANS) {
          const inf = me.field?.[o]?.infections ?? [];
          if (inf.length > 0) return o;
        }
        return undefined;
      }

      // 死菌：自分の場の感染カード1枚を捨てる → 感染がある臓器
      if (card.id === "ASSIST_KILLED_GERM") {
        for (const o of ORGANS) {
          const inf = me.field?.[o]?.infections ?? [];
          if (inf.length > 0) return o;
        }
        return undefined;
      }

      return undefined;
    }

  function pickAbxActivationForAI(next: Game, me: any) {
  const facedown = Array.isArray(me.facedown) ? me.facedown : [];
  const idx = facedown.findIndex((c: any) => c && c.type === "antibiotic");
  if (idx < 0) return null;

  const meIdx = next.current as PlayerIndex;
  const oppIdx = (meIdx === 0 ? 1 : 0) as PlayerIndex;

  const baseSim = cloneGame(next);
  baseSim.current = oppIdx; // ★追加
  simulateOpponentWorstReply(baseSim);
  const baseScore = evaluateGameForAI(baseSim, meIdx);

  const sim = cloneGame(next);
  sim.current = oppIdx; // ★追加
  const opp = sim.players[oppIdx];

  for (const o of ORGANS) {
    const inf = opp.field?.[o]?.infections ?? [];
    if (inf.length > 0) {
      opp.field[o].infections = [];
      break;
    }
  }
  opp.IS = effectiveIS(opp);

  simulateOpponentWorstReply(sim);
  const abxScore = evaluateGameForAI(sim, meIdx);

  if (abxScore > baseScore) return { facedownIndex: idx };
  return null;
}

function getAbxActivateCostFromFacedown(me: any, facedownIndex: number): number {
  const fd = Array.isArray(me.facedown) ? me.facedown[facedownIndex] : null;

  // ✅ activateABX と同じロジック：cost を使う（ここが本丸）
  const need = Number((fd as any)?.cost ?? 0);

  // cost が変でも落とさない
  return Number.isFinite(need) ? Math.max(0, Math.floor(need)) : 0;
}

function canActivateAbx(me: any, facedownIndex: number): boolean {
  if (!Array.isArray(me.facedown)) return false;

  const fd = me.facedown[facedownIndex];
  if (!fd || fd.type !== "antibiotic") return false;

  const need = getAbxActivateCostFromFacedown(me, facedownIndex);
  return (me.cost ?? 0) >= need;
}

function hasAbxFacedown(me: any): boolean {
  const fd = Array.isArray(me?.facedown) ? me.facedown : [];
  // ✅ 伏せの中に「抗菌薬」が1枚でもあるか
  return fd.some((c: any) => c && c.type === "antibiotic");
}

function firstAbxFacedownIndex(me: any): number {
  const fd = Array.isArray(me?.facedown) ? me.facedown : [];
  return fd.findIndex((c: any) => c && c.type === "antibiotic");
}

function shouldActivateAbx2Ply(g: Game, meIdx: PlayerIndex): boolean {
  const me = g.players[meIdx];
  if (!me) return false;

  const idx = firstAbxFacedownIndex(me);
  if (idx < 0) return false; // ✅ 抗菌薬が無いなら検討しない

  // --- 撃たない ---
  const scoreNo = evaluate2Ply(g, meIdx);

  // --- 撃つ（超簡易仮定：相手ISを-2）---
  const sim = cloneGame(g);
  const oppIdx = meIdx === 0 ? 1 : 0;
  const opp = sim.players[oppIdx];
  opp.IS = Math.max(0, effectiveIS(opp) - 2);

  const scoreYes = evaluate2Ply(sim, meIdx);
  return scoreYes > scoreNo;
}

function willHaveSpareCost(me: any): boolean {
  const cost = me.cost ?? 0;
  if (cost <= 0) return false;

  let maxSpend = 0;
  for (const c of me.hand ?? []) {
    if (c.type === "infection") maxSpend = Math.max(maxSpend, c.cost ?? 1);
    if (c.type === "state" && isSeverity(c)) maxSpend = Math.max(maxSpend, c.cost ?? 1);
    if (c.type === "assist") maxSpend = Math.max(maxSpend, c.cost ?? 1);
    if (c.type === "antibiotic") maxSpend = Math.max(maxSpend, c.cost ?? 1); // 伏せコスト想定
  }

  return cost > maxSpend;
}

function opponentLikelyHasAbx(opp: any): boolean {
  const hand = Array.isArray(opp?.hand) ? opp.hand : [];
  const facedown = Array.isArray(opp?.facedown) ? opp.facedown : [];

  const handHasAbx = hand.some((c: any) => c?.type === "antibiotic");
  const facedownHasAbx = facedown.some((c: any) => c?.type === "antibiotic");

  return handHasAbx || facedownHasAbx;
}

    // ==============================
// 予約だけする（pendingAssist は使わない）
// ==============================
function scheduleAssistEffect(next: Game, me: any, card: any) {
  const idx = (me.hand ?? []).findIndex((c: any) => c === card);
  if (idx < 0) return;
  pendingAssistHandIndex = idx; // ✅ これだけ
}

    // ==============================
    // assist を使う（ID指定）
    // ==============================
    function tryPlayAssistById(next: Game, me: any, id: string): boolean {
  const idx = (me.hand ?? []).findIndex(
    (c: any) => isAssistCard(c) && c.id === id && !c.face_down
  );
  if (idx < 0) return false;

  const card = me.hand[idx];
  const need = (card as any).cost ?? 0;
  if ((me.cost ?? 0) < need) return false;

  // ✅ setGame内では何もしない（カードを消さない / コストも払わない）
  // ✅ 外で useAssistByHandIndex(idx, true) が “本体” をやる
  pendingAssistHandIndex = idx;
  acted = true;
  return true;
}

    // ==============================
    // WIN_NOW 判定用：感染/重症化を「実際に置けるか」を試す
    // ==============================
    function tryPlaceInfectionOnce(next: Game, me: any): boolean {
      const playable = me.hand.filter((c: any) => c.type === "infection");
      for (const c of playable) {
        for (const o of ORGANS) {
          const ok = canPlaceInfection(me, c, o);
          if (!ok.ok) continue;

          const need = getEffectiveCostForInfection(me, c, o);
          if ((me.cost ?? 0) < need) continue;

          // コスト先払い
          me.cost -= need;

          // 手札から取り出す
          const handIdx = me.hand.indexOf(c);
          const placed = me.hand.splice(handIdx, 1)[0];

          const attackerIdx = next.current as PlayerIndex;

          // ワクチン/隔離で無効化されるなら捨て札へ
          if (
            tryConsumeOpponentVaccineForInfection(next as Game, attackerIdx, placed) ||
            tryConsumeOpponentIsolationForInfection(next as Game, attackerIdx, placed)
          ) {
            me.discard.push(placed);
            me.IS = effectiveIS(me);
            next.log.push(
  lang === "en"
    ? `${me.name}: "${placed.name}" was negated`
    : `${me.name}: 『${placed.name}』は無効化された`
);
            acted = true;
            return true;
          }

          // 通常感染処理
          me.field[o].infections.push(placed);
          me.IS = effectiveIS(me);

          if (placed.id === "FLU" || placed.id === "COVID") {
            me.flags.viralRecent = true;
          }

          next.log.push(
  me.field[o].infections.filter((ic: any) => ic.id === placed.id).length > 1
    ? (
        lang === "en"
          ? `${me.name}: stacked "${placed.name}" on ▶[${o}]`
          : `${me.name}: 『${placed.name}』を ▶【${o}】 に重ね置き`
      )
    : (
        lang === "en"
          ? `${me.name}: placed "${placed.name}" on ▶[${o}]`
          : `${me.name}: 『${placed.name}』を ▶【${o}】 に感染`
      )
);

          acted = true;
          return true;
        }
      }
      return false;
    }

    function tryPlaceSeverityOnce(next: Game, me: any): boolean {
      // 臓器対象重症化
      const sevOrgan = me.hand.find((c: any) => c.type === "state" && isOrganTargetedSeverity(c));
      if (sevOrgan) {
        for (const o of ORGANS) {
          const intent = canPlaceSeverity(me, sevOrgan, o);
          if (!intent.ok) continue;

          const need = (sevOrgan as any).cost ?? 1;
          if ((me.cost ?? 0) < need) continue;

          me.cost -= need;
          me.hand = me.hand.filter((x: any) => x !== sevOrgan);
          me.field[o].states.push(sevOrgan);
          me.IS = effectiveIS(me);

          next.log.push(
  lang === "en"
    ? `${me.name}: placed "${sevOrgan.name} (Severity)" on ${o}`
    : `${me.name}: 『${sevOrgan.name}（重症化）』を ${o} に設置`
);
          acted = true;
          return true;
        }
      }

      // グローバル重症化（severityZone）
      const sevGlobal = me.hand.find(
        (c: any) => c.type === "state" && isSeverity(c) && !isOrganTargetedSeverity(c)
      );
      if (sevGlobal) {
        const need = (sevGlobal as any).cost ?? 1;
        const gIntent = canPlaceSeverityGlobal(me, sevGlobal);

        if (gIntent.ok && (me.cost ?? 0) >= need) {
          me.cost -= need;
          me.hand = me.hand.filter((x: any) => x !== sevGlobal);

        if (String(sevGlobal?.id ?? "") === "SEV_STRING_TEST") {
          (sevGlobal as any)._stringTestKlebSnap = countKlebOnField(me);
        }

          me.severityZone.push(sevGlobal);
          me.IS = effectiveIS(me);

          next.log.push(
  lang === "en"
    ? `${me.name}: placed "${sevGlobal.name} (Severity)" in the zone`
    : `${me.name}: 『${sevGlobal.name}（重症化）』をゾーンへ`
);
          acted = true;
          return true;
        }
      }

      return false;
    }

    function tryPlaceAbxFacedownOnce(next: Game, me: any): boolean {
  const abx = me.hand.find((c: any) => c.type === "antibiotic");
  if (!abx) return false;

  // ✅ 仕様：伏せコストは一律 1
  const NEED_FACEDOWN = 1;

  if ((me.cost ?? 0) < NEED_FACEDOWN) return false;

  me.cost -= NEED_FACEDOWN;
  me.facedown.push(abx);
  me.hand = me.hand.filter((x: any) => x !== abx);

  next.log.push(
  lang === "en"
    ? `${me.name} placed a face-down card`
    : `${me.name} は伏せカードを配置した`
);
  acted = true;
  return true;
}

function tryPlaceAllergyFacedownOnce(next: Game, me: any, opp: any): boolean {
  const oppAbxIds = new Set(
    (Array.isArray(opp?.hand) ? opp.hand : [])
      .filter((c: any) => c?.type === "antibiotic")
      .map((c: any) => String(c.id))
  );

  const allergy = (me.hand ?? []).find((c: any) => {
    if (!(c && c.type === "state" && c.subtype === "allergy" && c.face_down === true)) {
      return false;
    }
    const cancel = Array.isArray(c.cancel_abx) ? c.cancel_abx.map(String) : [];
    return cancel.some((id: string) => oppAbxIds.has(id));
  });

  if (!allergy) return false;

  const need = Number((allergy as any).cost ?? 0);
  if ((me.cost ?? 0) < need) return false;

  me.cost -= need;
  me.facedown.push(allergy);
  me.hand = me.hand.filter((x: any) => x !== allergy);

  next.log.push(`${me.name} はアレルギーカードを伏せた`);
  acted = true;
  return true;
}

    // ==============================
    // setGame 本体（ここはこの1つだけ）
    // ==============================
    setGame(prev => {
  const next = cloneGame(prev);

  // ✅ 毎回リセット（重要）
  wantsEndTurn = false;

  if (next.winner || next.phase !== "main") return next;

      const me = next.players[next.current];
      if (!me?.isAI) return next;

      // ✅ 追加：同ターンに「AIがABX発動コスト不足で失敗」していたら、再挑戦しない
if ((me.flags as any)?.aiAbxFailedThisTurn) {
  wantsEndTurn = true;
  return next;
}

      // ✅ 変更5：コスト0なら行動不能 → acted=false のまま戻して endTurn に流す
// ※ 抗菌薬は「伏せたあと後で発動できる」ので、無理に撃たない（撃てない）
if ((me.cost ?? 0) <= 0) {
  wantsEndTurn = true; // ✅ ログ不要ならこれだけ
  return next;
}

      const rnd = next.rand ?? Math.random;

      // ======= AI優先順位（あなたの仕様） =======
      const WIN_IS = 15;
      const opp = next.players[(next.current === 0 ? 1 : 0) as PlayerIndex];

      const myIS  = effectiveIS(me);
      const oppIS = effectiveIS(opp);

      // ① 相手がIS10以上なら妨害へ
      const oppThreat = oppIS >= 10;

      // ② 自分が先にIS15を狙えるならそれを優先（WIN_NOW）
      //    “狙える”の定義：手札に感染/重症化があり、コストもあり、置ける可能性がある
      const hasAnyInfect   = me.hand.some((c: any) => c.type === "infection");
      const hasAnySeverity = me.hand.some((c: any) => c.type === "state" && isSeverity(c));

      type AIMode = "WIN_NOW" | "BLOCK" | "RACE" | "NORMAL";
      let mode: AIMode = "NORMAL";

      if (myIS >= WIN_IS) {
        mode = "NORMAL";
      } else if (hasAnySeverity || hasAnyInfect) {
        // 後段の tryPlace で “本当に置けるか” を試す
        mode = "WIN_NOW";
      }

      if (mode !== "WIN_NOW") {
        mode = oppThreat ? "BLOCK" : "RACE";
      }

      // ===== 0) ASSIST_DR 最優先 =====
if (!acted) {
  if (tryPlayAssistById(next, me, "ASSIST_DR")) return next;
}

// ---- アレルギー伏せ ----
const allergyRate = mode === "BLOCK" ? 0.35 : 0.12;

if (!acted && opponentLikelyHasAbx(opp) && (rnd() < allergyRate)) {
  if (tryPlaceAllergyFacedownOnce(next, me, opp)) return next;
}

// ===== 0.5) 余剰コストが出そうなら ABX を伏せる =====
// コストは持ち越せない（Max3）ので、余るなら伏せに変換して価値を残す
if (!acted && willHaveSpareCost(me)) {
  if (tryPlaceAbxFacedownOnce(next, me)) return next;
}

// ===== 0.75) ABX 2手読み発動判断 =====
if (!acted && hasAbxFacedown(me)) {
  const meIdx = next.current as PlayerIndex;

  if (shouldActivateAbx2Ply(next, meIdx)) {
    const idx0 = firstAbxFacedownIndex(me);
    if (idx0 >= 0 && canActivateAbx(me, idx0)) {
      pendingAbxActivate = { facedownIndex: idx0 };
      acted = true;
      return next;
    }
    // ✅ 伏せが無い/撃てないなら「ログ出して詰まる」原因になるので何もしない
  }
}

// ✅ 追加：ABX発動（伏せてあるだけ問題の解決）
if (!acted && hasAbxFacedown(me)) {
  const pick = pickAbxActivationForAI(next, me);

  if (pick) {
    // ✅ 念のため「そのindexに抗菌薬がいる」ことも確認
    const fd = Array.isArray(me.facedown) ? me.facedown : [];
    const card = fd[pick.facedownIndex];
    const is伏せ抗菌薬 = !!card && card.type === "antibiotic";

    if (is伏せ抗菌薬 && canActivateAbx(me, pick.facedownIndex)) {
      pendingAbxActivate = pick;
      acted = true;
      return next;
    }
    // ✅ 無い/撃てないなら黙ってスルー（ログ流れ防止）
  }
}

// ===== 事前2手読み：置くと死ぬなら我慢 =====
if (!acted && (myIS >= 12)) {
  const meIdx = next.current as PlayerIndex;

  const scoreNow = evaluate2Ply(next, meIdx);

  // 仮に「次に最大IS行動を取った」と仮定
  const sim = cloneGame(next);
  simulateMyBestReply(sim, meIdx);
  const scoreAfter = evaluate2Ply(sim, meIdx);

  if (scoreAfter < scoreNow) {
    // 👉 置くと未来が悪化する
    // 何もしないで次の判断へ（ABX/妨害に回す）
  } else {
    // 置いてOK → 下の WIN_NOW に流す
  }
}

      // ===== WIN_NOW: “置けるなら置く” だが、レベル（profile）で発動率を変える =====
if (!acted && mode === "WIN_NOW") {
  // 重症化は use_severity でゲート
  if (!acted && (rnd() < profile.use_severity)) {
    if (tryPlaceSeverityOnce(next, me)) return next;
  }
  // 感染は greed_infect でゲート
  if (!acted && (rnd() < profile.greed_infect) && me.cost > 0) {
    if (tryPlaceInfectionOnce(next, me)) return next;
  }
}

      // ===== BLOCK: 妨害を “常時” ではなく denial_weight でコントロール =====
if (!acted && mode === "BLOCK") {
  // 妨害アシストは denial_weight でゲート（低レベルほど発動しにくい）
  if (!acted && (rnd() < profile.denial_weight)) {
    if (tryPlayAssistById(next, me, "ASSIST_INFECTION_CONTROL_MONTH")) return next;
    if (tryPlayAssistById(next, me, "ASSIST_MASTER_CORE")) return next;
    if (tryPlayAssistById(next, me, "ASSIST_HOSPITAL_INFECTION_CONTROL")) return next;

    // 相手ISを下げ得る（条件付き）
    if (tryPlayAssistById(next, me, "ASSIST_DRAINAGE")) return next;
  }

  // ABX伏せ（妨害準備）は abx_aggression でゲート
  if (!acted && (rnd() < profile.abx_aggression)) {
    if (tryPlaceAbxFacedownOnce(next, me)) return next;
  }
}
      // ===== RACE: “置けるなら置く” だが、レベル（profile）で発動率を変える =====
if (!acted && mode === "RACE") {
  if (!acted && (rnd() < profile.use_severity)) {
    if (tryPlaceSeverityOnce(next, me)) return next;
  }
  if (!acted && (rnd() < profile.greed_infect) && me.cost > 0) {
    if (tryPlaceInfectionOnce(next, me)) return next;
  }
}

      // ===== NORMAL（いつも通り）：あなたの旧ロジックを “そのまま” 実行 =====
      // ここから下は「あなたが貼っていた元の順番」を維持する（最小改造）。
      // ただし assist の場合は「discardに入れるだけ」にならないように、
      // tryPlayAssistById を使う（＝scheduleAssistEffect が走る）形にする。

      // ---- 感染（旧：rnd() < profile.greed_infect） ----
      if (!acted && (rnd() < profile.greed_infect) && me.cost > 0) {
        if (tryPlaceInfectionOnce(next, me)) return next;
      }

      // ---- 重症化（旧：rnd() < profile.use_severity） ----
      if (!acted && (rnd() < profile.use_severity)) {
        if (tryPlaceSeverityOnce(next, me)) return next;
      }

      // ---- ABX伏せ（旧：rnd() < profile.abx_aggression） ----
      if (!acted && (rnd() < profile.abx_aggression)) {
        if (tryPlaceAbxFacedownOnce(next, me)) return next;
      }

      // ---- アシスト（旧：rnd() < profile.denial_weight） ----
      // 旧コードは「discardに入れるだけ」で効果が出ない問題があるので、
      // ここは tryPlayAssistById に寄せて、最低限 “使えるアシストを使う” にする。
      if (!acted && (rnd() < profile.denial_weight)) {
        // BLOCK/SELF_CLEAN/WIPE の中で打てそうなのを優先（あなたの意図に寄せる）
        // ただし ASSIST_TBCAT は除外
        const candidates = me.hand.filter((c: any) =>
          isAssistCard(c) &&
          !c.face_down &&
          c.id !== "ASSIST_TBCAT"
        );

        for (const c of candidates) {
          // ここで順序を作る：BLOCK→WIPE→SELF_CLEAN→その他
          if (ASSIST_BLOCK_IDS.has(c.id)) {
            if (tryPlayAssistById(next, me, c.id)) return next;
          }
        }
        for (const c of candidates) {
          if (ASSIST_WIPE_IDS.has(c.id)) {
            if (tryPlayAssistById(next, me, c.id)) return next;
          }
        }
        for (const c of candidates) {
          if (ASSIST_SELF_CLEAN_IDS.has(c.id)) {
            if (tryPlayAssistById(next, me, c.id)) return next;
          }
        }
        for (const c of candidates) {
          // その他（とりあえず使う）
          if (tryPlayAssistById(next, me, c.id)) return next;
        }
      }

      return next;
    });

    // ✅ setGameの結果、「何もできない」ならここでターン終了
// （予約がある時は endTurn しない：予約処理が先）
if (!acted && wantsEndTurn && pendingAssistHandIndex === null && !pendingAbxActivate) {
  endTurn();
  return true; // ✅ busy契約：falseにすると外側endTurnが走る作りなら安全側でtrue
}

    // ==============================
    // ✅ 効果発火（setGameの外！）
    // ==============================

    // --- Assist（既存） ---
    if (pendingAssistHandIndex !== null) {
  const idx = pendingAssistHandIndex;
  setTimeout(() => {
    // ✅ “既存ロジック” をそのまま通す（AIフラグ true）
    useAssistByHandIndex(idx, true);
  }, 0);
}

    if (pendingAbxActivate) {
  const { facedownIndex } = pendingAbxActivate;

  // ✅ “今のstate” は activateABX 内の setGame が取る。外で game を参照しない。
  setTimeout(() => {
    try {
      activateABX(facedownIndex);
    } catch (e) {
      // 失敗してもここで endTurn しない（ズレたときだけ黙って終わる）
      console.warn("[AI] activateABX failed", e);
    }
  }, 0);
}
    return acted || pendingAssistHandIndex !== null || pendingAbxActivate !== null || wantsEndTurn;

// ==============================
// AI: 盤面評価（超簡易）
// ==============================
function evaluateGameForAI(g: Game, meIdx: PlayerIndex): number {
  const me  = g.players[meIdx];
  const opp = g.players[(meIdx === 0 ? 1 : 0) as PlayerIndex];

  const myIS  = effectiveIS(me);
  const oppIS = effectiveIS(opp);

  // 勝ちを最優先、負けを最悪とする
  if (myIS >= 15) return  10000;
  if (oppIS >= 15) return -10000;

  // 基本は IS差
  return (myIS - oppIS) * 100;
}

function simulateOpponentWorstReply(g: Game): void {
  const opp = g.players[g.current];
  if (!opp) return;

  // 超雑：相手は「置けるなら感染 or 重症化」を必ずやると仮定
  for (const c of opp.hand) {
    if (c.type === "infection") {
      for (const o of ORGANS) {
        const ok = canPlaceInfection(opp, c, o);
        if (ok.ok) {
          opp.field[o].infections.push(c);
          opp.IS = effectiveIS(opp);
          return;
        }
      }
    }

    if (c.type === "state" && isSeverity(c)) {
      opp.severityZone.push(c);
      opp.IS = effectiveIS(opp);
      return;
    }
  }
}

function simulateMyBestReply(g: Game, meIdx: PlayerIndex): void {
  const me = g.players[meIdx];
  if (!me) return;

  // 超簡易：次の自分は「最もISが伸びる1手」を打つ
  let bestGain = 0;
  let bestAction: (() => void) | null = null;

  // 感染
  for (const c of me.hand ?? []) {
    if (c.type !== "infection") continue;
    for (const o of ORGANS) {
      const ok = canPlaceInfection(me, c, o);
      if (!ok.ok) continue;

      const before = effectiveIS(me);
      me.field[o].infections.push(c);
      const after = effectiveIS(me);
      me.field[o].infections.pop();

      const gain = after - before;
      if (gain > bestGain) {
        bestGain = gain;
        bestAction = () => {
          me.field[o].infections.push(c);
          me.IS = effectiveIS(me);
        };
      }
    }
  }

  // 重症化（グローバルだけで十分）
  for (const c of me.hand ?? []) {
    if (c.type === "state" && isSeverity(c)) {
      const before = effectiveIS(me);
      me.severityZone.push(c);
      const after = effectiveIS(me);
      me.severityZone.pop();

      const gain = after - before;
      if (gain > bestGain) {
        bestGain = gain;
        bestAction = () => {
          me.severityZone.push(c);
          me.IS = effectiveIS(me);
        };
      }
    }
  }

  if (bestAction) bestAction();
}

function evaluate2Ply(g: Game, meIdx: PlayerIndex): number {
  const sim = cloneGame(g);

  // 1手目：相手の最悪応答
  simulateOpponentWorstReply(sim);

  // 手番を自分に戻す想定
  sim.current = meIdx;

  // 2手目：自分の最善応答
  simulateMyBestReply(sim, meIdx);

  return evaluateGameForAI(sim, meIdx);
}

  } finally {
    aiBusyRef.current = false;
  }
}

const btnStyle: React.CSSProperties = {
  padding: "10px 16px",
  borderRadius: 12,
  border: "1px solid rgba(255,255,255,0.18)",
  background: "rgba(0,0,0,0.28)",   // ✅ 透過を強める（薄め）
  color: "#fff",
  fontSize: 42,
  fontWeight: 500,
  cursor: "pointer",
  backdropFilter: "blur(8px)",
  touchAction: "manipulation", 
};

// =========================
// Ctrl+F: TAP_ONCE_GUARD
// =========================
const lastTouchTsRef = useRef(0);

function markTouch(e: any) {
  lastTouchTsRef.current = Date.now();

  // ✅ 重要：ボタン/入力など「操作系」をタップした時は preventDefault しない
  // （これをやると iOS で click が生成されず、ダブルタップ化する）
  const t = e?.target as HTMLElement | null;
  const isInteractive =
    !!t?.closest?.("button,a,input,textarea,select,label,[role='button']");

  if (!isInteractive && e && typeof e.preventDefault === "function") {
    e.preventDefault();
  }
}

// =========================
// Ctrl+F: TITLE_CONTINUE_TARGET
// =========================
const lastActive = getLastActiveStoryId(); // "WEEK1" | "WEEK2"
const hasAnySave = hasSaveW1 || hasSaveW2;

// lastActive優先、無ければもう片方へフォールバック
const continueTarget: "WEEK1" | "WEEK2" =
  lastActive === "WEEK2"
    ? (hasSaveW2 ? "WEEK2" : (hasSaveW1 ? "WEEK1" : "WEEK2"))
    : (hasSaveW1 ? "WEEK1" : (hasSaveW2 ? "WEEK2" : "WEEK1"));

// ✅ 重要：セーブが0件のときは「つづきから」を出さない（あなたの要望）
const continueVisible = hasAnySave;

// =========================
// Ctrl+F: ON_BATTLE_RESULT_TAP
// =========================
const onBattleResultTap = () => {
  console.log("[App] battle result tapped");

  lastWinnerSigRef.current = "";
  const w = battleResultWinner;
  if (!w) return;

  rewardWinnerRef.current = w;
  const didWin = didPlayer0Win(w);
  lastDidWinRef.current = didWin;

  if (rewardReturnRef.current === "STORY") {
    pendingStoryBattleOutcomeRef.current = { didWin };
  } else {
    pendingStoryBattleOutcomeRef.current = null;
  }

  if (!didWin) {
    setRewardCards(null);
    setBattleResultWinner(null);

    const rr = rewardReturnRef.current;
    if (rr === "STORY") {
      const cb = storyBattleResultCbRef.current ?? battleResultCbRef.current;
      if (cb) {
        try { cb(false); }
        finally {
          pendingStoryBattleOutcomeRef.current = null;
          rewardWinnerRef.current = null;
          storyBattleResultCbRef.current = null;
          battleResultCbRef.current = null;
          battleResolvedRef.current = true;
        }
      }
      blockInputFor(520);
      setMode("STORY");
      return;
    }

    if (rr === "BABEL") {
  setBabelCutscene(null);
  setBabelCutsceneStep(0);
  setBabelDialog(null);
  babelEnterFromTitleRef.current = false;
  openBabelWithShield();
  return;
}

    openKartekoWithShield();
    return;
  }

  if (!rewardCards || rewardCards.length === 0) {
    setRewardCards(generateBattleRewards(3));
  }

  setMode("REWARD");
  setBattleResultWinner(null);
};

// =========================
// Ctrl+F: ON_TITLE_TAP
// =========================
const onTitleTap = () => {
  setTitleRevealed(true);
  playUiTap(seVolume);
  unlockAudioByUserGesture();
};

// =========================
// Ctrl+F: TITLE_TOUCH_GUARD
// =========================
const TITLE_CLICK_GUARD_MS = 450; // 350〜500でOK（端末差吸収）

function markTitleTouch() {
  lastTitleTouchTsRef.current = Date.now();
}

// =========================
// Ctrl+F: TITLE_MENU_ARM_GUARD
// =========================
const titleMenuArmUntilRef = useRef<number>(0);
const TITLE_MENU_ARM_DELAY_MS = 550; // 450〜650で調整可

function shouldDropTitleClickFromTouch() {
  return Date.now() - lastTitleTouchTsRef.current < TITLE_CLICK_GUARD_MS;
}

// =========================
// Ctrl+F: IS_TOUCH_DEVICE
// =========================
const isTouchDevice =
  typeof window !== "undefined" &&
  (("ontouchstart" in window) || (navigator.maxTouchPoints ?? 0) > 0);

const lastTitleTouchTsRef = useRef(0);

function isInteractiveEl(t: EventTarget | null) {
  const el = t as HTMLElement | null;
  return !!el?.closest?.("button,a,input,textarea,select,label,[role='button']");
}

// =========================
// Ctrl+F: BATTLE_RENDER_GUARD
// =========================
const isBattleReady =
  mode !== "BATTLE" ||
  ((game as any)?.sessionId === battleSessionId);

return (
  <ErrorBoundary>
     <div
    id="canvas"
    ref={canvasRef}
    style={{
      position: "fixed",   // ★親の高さ依存を消す
      inset: 0,            // ★画面いっぱい
      width: "100vw",
      height: "100vh",
      minHeight: "100dvh",
      overflow: "hidden",
      background: "#000",
    }}
  >

  {/* ✅ スケール適用層（論理キャンバス） */}
    <div
  id="scaled"
  style={{
    position: "absolute",
    left: "50%",
    top: "50%",
    width: `${BASE_W}px`,
    height: `${BASE_H}px`,
    willChange: "transform",
    backfaceVisibility: "hidden",
    WebkitBackfaceVisibility: "hidden",
    transformOrigin: "center center",
    transform: `translate(-50%, -50%) scale(${scale})`, // ★これが無いとズレる
  }}
>

    {/* ===== BOOT (てべ猫GAMES ロゴ) ===== */}
{mode === "BOOT" && (
  <div
    style={{
      position: "absolute",
      inset: 0,
      zIndex: 12000,
      background: "#fff",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      transition: "opacity 700ms ease",
      opacity: bootPhase === "out" ? 0 : 1,
      pointerEvents: "auto",
      userSelect: "none",
      touchAction: "manipulation", // ✅ TITLEと同じ方針
    }}
    onTouchStart={(e) => {
      // ✅ TITLE同様：touch→click二重を潰す
      markTitleTouch();
      e.preventDefault();
      e.stopPropagation();

      tapOnce(() => skipBootToTitle());
    }}
    onClick={(e) => {
      e.stopPropagation();

      // ✅ touch直後の合成clickを捨てる
      if (shouldDropTitleClickFromTouch()) return;

      tapOnce(() => skipBootToTitle());
    }}
  >
    <img
      src={IMG_BOOT_LOGO}
      alt="てべ猫GAMES"
      draggable={false}
      style={{
        width: 600,
        height: "auto",
        userSelect: "none",
        pointerEvents: "none",
        filter: "drop-shadow(0 16px 40px rgba(0,0,0,0.65))",
      }}
    />
  </div>
)}

    {mode === "TITLE" && (
  <div
    style={{
      position: "absolute",
      inset: 0,
      zIndex: 11000,
      background: "#000",
      color: "#fff",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      gap: 18,
      overflow: "hidden",
      isolation: "isolate",
      touchAction: "manipulation",
    }}
    onTouchStart={
  titleRevealed
    ? undefined
    : (e) => {
        // ✅ これが無いと「touch→click」が二重で来る
        markTitleTouch();

        // ✅ ここで preventDefault すると合成click自体が出にくくなる（TITLEはボタン押す前なのでOK）
        e.preventDefault();
        e.stopPropagation();

        tapOnce(() => onTitleTapOnce());
      }
}
onClick={
  titleRevealed
    ? undefined
    : (e) => {
        e.stopPropagation();

        // ✅ touch直後の合成clickを捨てる（これが本命）
        if (shouldDropTitleClickFromTouch()) return;

        tapOnce(() => onTitleTapOnce());
      }
}
  >

<button
  onClick={() => {
    playUiTap(seVolume);
    setLang((prev) => (prev === "ja" ? "en" : "ja"));
  }}
  style={{
    position: "absolute",
    top: 16,
    right: 16,
    zIndex: 12000,
    minWidth: 84,
    height: 42,
    borderRadius: 9999,
    border: "1px solid rgba(255,255,255,0.25)",
    background: "rgba(0,0,0,0.45)",
    color: "#fff",
    fontSize: 18,
    fontWeight: 800,
    cursor: "pointer",
  }}
>
  {lang === "ja" ? "EN" : "JP"}
</button>

        {/* 背景 */}
        <img
          src={IMG_TITLE_BG}
          alt=""
          draggable={false}
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            opacity: 0.95,
            userSelect: "none",
            pointerEvents: "none",
            zIndex: 0,
          }}
        />

        {/* 暗幕 */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(to bottom, rgba(0,0,0,0.35), rgba(0,0,0,0.85))",
            pointerEvents: "none",
            zIndex: 0,
          }}
        />

        {/* タイトルロゴ */}
        <img
          src={IMG_TITLE_LOGO}
          alt="感染症カード戦記"
          draggable={false}
          style={{
            width: 1050,
            height: "auto",
            userSelect: "none",
            pointerEvents: "none",
            filter: "drop-shadow(0 16px 40px rgba(0,0,0,0.75))",
            position: "relative",
            zIndex: 1,
            opacity: titleLogoVisible ? 1 : 0,
            transform: titleLogoVisible ? "translateY(-60px)" : "translateY(6px)",
            transition: "opacity 900ms ease, transform 900ms ease",
          }}
        />

        <div
          style={{
            position: "absolute",
            top: "80%",
            left: "53%",
            transform: "translate(-50%, -50%)",
            zIndex: 3,
            fontSize: 50,
            fontWeight: 900,
            letterSpacing: "0.06em",
            opacity: 0.9,
            textShadow: "0 6px 24px rgba(0,0,0,0.75)",
            pointerEvents: "none",
            userSelect: "none",
          }}
        >
          tap to start
        </div>

        {titleRevealed && (
          <div
            style={{
              position: "absolute",
              top: "45%",
              left: "53%",
              transform: "translate(-50%, -50%)",
              zIndex: 4,
              display: "flex",
              flexDirection: "column",
              gap: 20,
              minWidth: 320,
              width: 500,
              alignItems: "stretch",
            }}
            onClick={(e) => e.stopPropagation()}
    onTouchStartCapture={(e) => {
      // ✅ メニュー出現直後は“同一タップの離し”を吸収
      if (Date.now() < titleMenuArmUntilRef.current) {
        e.preventDefault();
        e.stopPropagation();
      }
    }}
    onClickCapture={(e) => {
      // ✅ iOS/Androidの合成clickもここで吸収
      if (Date.now() < titleMenuArmUntilRef.current) {
        e.preventDefault();
        e.stopPropagation();
      }
    }}
          >
            {/* ===== 初回（名前未登録） ===== */}
            {!playerName && !isLoop2 && (
              <>
                <button
                  style={btnStyle}
                  onClick={(e) => {
                    e.stopPropagation();
                    playUiTap(seVolume);
                    onPressStartFromTitle();
                  }}
                >
                  {lang === "en" ? "New Game" : "はじめから"}
                </button>
                <button
                  style={btnStyle}
                  onClick={(e) => {
                    e.stopPropagation();
                    playUiTap(seVolume);
                    setMode("SETTINGS");
                  }}
                >
                  {tr(lang, "設定", "Settings")}
                </button>
              </>
            )}

            {/* ===== 1週目：2回目以降 ===== */}
            {playerName && !isLoop2 && (
              <>
                <button
  style={btnStyle}
  onClick={(e) => {
    e.stopPropagation();
    playUiTap(seVolume);

    openConfirm(
  lang === "en"
    ? "Start a new game and delete current progress?\n(Owned cards will not be affected.)"
    : "進行中のデータを消してはじめから開始しますか？\n（所持カードは変わりません）",
      () => {
        // ✅ はい
        closeConfirm();
        startNewWeek1();
      }
    );
  }}
>
  {lang === "en" ? "New Game" : "はじめから"}
</button>
          {continueVisible && (
      <button
        style={btnStyle}
        onClick={(e) => {
          e.stopPropagation();
          playUiTap(seVolume);
          continueWeek(continueTarget); // ✅ lastActiveに追従（W2→W1分岐もOK）
        }}
      >
        {lang === "en" ? "Continue" : "つづきから"}
      </button>
    )}

<button
                  style={btnStyle}
                  onClick={(e) => {
                    e.stopPropagation();
                    unlockAudioByUserGesture();
                    playUiTap(seVolume);
                    openKartekoWithShield();
                  }}
                >
                  {lang === "en" ? "Chart Room" : "カルテ庫"}
                </button>     

                <button
                  style={btnStyle}
                  onClick={(e) => {
                    e.stopPropagation();
                    playUiTap(seVolume);
                    setMode("SETTINGS");
                  }}
                >
                  {tr(lang, "設定", "Settings")}
                </button>
              </>
            )}

            {/* ===== 2週目：TITLEメニュー（W1分岐後もここに入る） ===== */}
{playerName && isLoop2 && (
  <>
    <button
  style={btnStyle}
  onClick={(e) => {
    e.stopPropagation();
    playUiTap(seVolume);

    openConfirm(
  lang === "en"
    ? "Restart Loop 2 and delete current progress?\n(Owned cards will not be affected.)"
    : "進行中のデータを消して、2週目を最初から開始しますか？\n（所持カードは変わりません）",
      () => {
        closeConfirm();
        startNewWeek2(); // ※ この中で「2週目のセーブを消す」実装になってる前提
      }
    );
  }}
>
  {lang === "en" ? "New Game (Loop 2)" : "はじめから（２週目）"}
</button>

    {continueVisible && (
      <button
        style={btnStyle}
        onClick={(e) => {
          e.stopPropagation();
          playUiTap(seVolume);
          continueWeek(continueTarget); // ✅ lastActiveに追従（W2→W1分岐もOK）
        }}
      >
        {lang === "en" ? "Continue" : "つづきから"}
      </button>
    )}

<button
                  style={btnStyle}
                  onClick={(e) => {
                    e.stopPropagation();
                    unlockAudioByUserGesture();
                    playUiTap(seVolume);
                    openKartekoWithShield();
                  }}
                >
                  {lang === "en" ? "Chart Room" : "カルテ庫"}
                </button>

    <button
      style={btnStyle}
      onClick={(e) => {
        e.stopPropagation();
        playUiTap(seVolume);
        babelEnterFromTitleRef.current = true;
        setBabelCutsceneStep(0);
        setBabelCutscene(null);
        openBabelWithShield();
      }}
    >
      {lang === "en" ? "Tower of Babel" : "バベルの塔"}
    </button>

    <button
      style={btnStyle}
      onClick={(e) => {
        e.stopPropagation();
        playUiTap(seVolume);
        setMode("SETTINGS");
      }}
    >
      {tr(lang, "設定", "Settings")}
    </button>
  </>
)}

            {confirmOpen && (
  <div
    style={{
      position: "fixed",
      inset: 0,
      zIndex: 9999,
      background: "rgba(0,0,0,0.55)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
    }}
    onTouchStart={(e) => e.stopPropagation()}
    onClick={(e) => e.stopPropagation()}
  >
    <div
      style={{
        width: 860,
        maxWidth: "92%",
        borderRadius: 18,
        padding: "26px 26px 22px",
        background: "rgba(20,20,20,0.92)",
        boxShadow: "0 20px 80px rgba(0,0,0,0.7)",
        border: "1px solid rgba(255,255,255,0.14)",
      }}
      onClick={(e) => e.stopPropagation()}
    >
      <div
        style={{
          fontSize: 34,
          fontWeight: 900,
          lineHeight: 1.35,
          color: "#fff",
          textShadow: "0 6px 20px rgba(0,0,0,0.65)",
          marginBottom: 18,
          whiteSpace: "pre-wrap",
        }}
      >
        {confirmMessage}
      </div>

      <div style={{ display: "flex", gap: 16, justifyContent: "flex-end" }}>
        <button
          style={btnStyle}
          onClick={(e) => {
            e.stopPropagation();
            playUiTap(seVolume);
            closeConfirm();
          }}
        >
          {lang === "en" ? "No" : "いいえ"}
        </button>

        <button
          style={{
            ...btnStyle,
            // 危険アクション感を出すなら少し強めでもOK（色指定はお好み）
            fontWeight: 1000,
          }}
          onClick={(e) => {
            e.stopPropagation();
            playUiTap(seVolume);
            const fn = confirmYesRef.current;
            if (fn) fn();
          }}
        >
          {lang === "en" ? "Yes" : "はい"}
        </button>
      </div>
    </div>
  </div>
)}
          </div>
        )}
      </div>
    )}

    {mode === "NAME" && (
      <div
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 11500,
          background: "rgba(0,0,0,0.92)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "#fff",
          padding: 24,
        }}
      >
        <div style={{ width: 1500 }}>
  <div style={{ fontSize: 60, fontWeight: 600, marginBottom: 30 }}>
    {lang === "en"
      ? "Enter Player Name (max 15 characters)"
      : "プレイヤー名を入力（15文字以内）"}
  </div>

          <input
            value={playerNameDraft}
            onChange={(e) => setPlayerNameDraft(e.target.value)}
            placeholder=""
            style={{
              width: "100%",
              padding: "12px 14px",
              borderRadius: 10,
              border: "1px solid rgba(255,255,255,0.25)",
              background: "rgba(255,255,255,0.08)",
              color: "#fff",
              fontSize: 80,
              outline: "none",
            }}
          />

          {nameError && (
            <div style={{ marginTop: 10, color: "#ff6b6b", fontWeight: 800 }}>
              {nameError}
            </div>
          )}

          <div style={{ display: "flex", gap: 100, marginTop: 30, justifyContent: "flex-end" }}>
            <button style={btnStyle} onClick={() => setMode("TITLE")}>
              {lang === "en" ? "Back" : "戻る"}
            </button>
            <button style={btnStyle} onClick={onSubmitName}>
  {lang === "en" ? "Confirm" : "決定"}
</button>
          </div>
        </div>
      </div>
    )}

    {mode === "EASY_PROMPT" && (
  <div
    style={{
      position: "absolute",
      inset: 0,
      zIndex: 11500,
      background: "rgba(0,0,0,0.92)",
      display: "flex",
      alignItems: "flex-start",
      justifyContent: "center",
      color: "#fff",
      padding: "48px 24px 24px",
      overflow: "auto",
    }}
  >
    <div
      style={{
        width: "100%",
        maxWidth: 1400,
      }}
    >
      <div
        style={{
          fontSize: 45,
          fontWeight: 900,
          marginBottom: 10,
          lineHeight: 1.15,
        }}
      >
        {lang === "en" ? "Select Difficulty" : "難易度を選択してください"}
      </div>

      <div
        style={{
          fontSize: 24,
          opacity: 0.95,
          marginBottom: 34,
        }}
      >
        {lang === "en"
  ? "(You can change this later in settings)"
  : "（あとで設定から変更できます）"}
      </div>

      <div
  style={{
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: 16,
    marginTop: 14,
  }}
>
  <button
    onClick={() => {
      playUiTap(seVolume);
      setDifficultyOnly("easy");
    }}
    style={{
      minHeight: 108,
      padding: "10px 20px",
      borderRadius: 32,
      cursor: "pointer",
      border: "1px solid rgba(255,255,255,0.18)",
      background:
        difficultyMode === "easy"
          ? "rgba(255,255,255,0.92)"
          : "rgba(255,255,255,0.06)",
      color: difficultyMode === "easy" ? "#000" : "#fff",
      transition: "all 0.15s ease",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      gap: 4,
    }}
  >
    <div style={{ fontSize: 35, fontWeight: 800, lineHeight: 1.05 }}>
      {tr(lang, "やさしい", "Easy")}
    </div>
  </button>

  <button
    onClick={() => {
      playUiTap(seVolume);
      setDifficultyOnly("normal");
    }}
    style={{
      minHeight: 108,
      padding: "10px 20px",
      borderRadius: 32,
      cursor: "pointer",
      border: "1px solid rgba(255,255,255,0.18)",
      background:
        difficultyMode === "normal"
          ? "rgba(255,255,255,0.92)"
          : "rgba(255,255,255,0.06)",
      color: difficultyMode === "normal" ? "#000" : "#fff",
      transition: "all 0.15s ease",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      gap: 4,
    }}
  >
    <div style={{ fontSize: 35, fontWeight: 800, lineHeight: 1.05 }}>
      {tr(lang, "難しい", "Hard")}
    </div>
  </button>

  <button
    onClick={() => {
      playUiTap(seVolume);
      setDifficultyOnly("hard");
    }}
    style={{
      minHeight: 108,
      padding: "10px 20px",
      borderRadius: 32,
      cursor: "pointer",
      border: "1px solid rgba(255,255,255,0.18)",
      background:
        difficultyMode === "hard"
          ? "rgba(255,255,255,0.92)"
          : "rgba(255,255,255,0.06)",
      color: difficultyMode === "hard" ? "#000" : "#fff",
      transition: "all 0.15s ease",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      gap: 4,
    }}
  >
    <div style={{ fontSize: 35, fontWeight: 800, lineHeight: 1.05 }}>
      {tr(lang, "ハードコア", "Hardcore")}
    </div>
    <div style={{ fontSize: 15, fontWeight: 500, lineHeight: 1.1 }}>
  {lang === "en" ? "(Opponent goes first)" : "（相手が先手）"}
</div>
  </button>

  <button
    onClick={() => {
      playUiTap(seVolume);
      setDifficultyOnly("story");
    }}
    style={{
      minHeight: 108,
      padding: "10px 20px",
      borderRadius: 32,
      cursor: "pointer",
      border: "1px solid rgba(255,255,255,0.18)",
      background:
        difficultyMode === "story"
          ? "rgba(255,255,255,0.92)"
          : "rgba(255,255,255,0.06)",
      color: difficultyMode === "story" ? "#000" : "#fff",
      transition: "all 0.15s ease",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      gap: 4,
    }}
  >
    <div style={{ fontSize: 35, fontWeight: 800, lineHeight: 1.05 }}>
      {tr(lang, "ストーリー重視", "Story-focused")}
    </div>
    <div style={{ fontSize: 15, fontWeight: 500, lineHeight: 1.1 }}>
      {tr(lang, "（IS5の短期決戦）", "(Short battle, IS 5)")}
    </div>
  </button>
</div>

      <div
        style={{
          marginTop: 28,
          display: "flex",
          justifyContent: "center",
        }}
      >
        <button
          onClick={() => {
            playUiTap(seVolume);
            onChooseDifficulty(difficultyMode);
          }}
          style={{
            minWidth: 360,
            height: 76,
            borderRadius: 9999,
            fontSize: 30,
            fontWeight: 900,
            cursor: "pointer",
            border: "none",
            background: "#fff",
            color: "#000",
            boxShadow: "0 10px 30px rgba(0,0,0,0.28)",
          }}
        >
          {tr(lang, "この難易度で始める", "Start with this difficulty")}
        </button>
      </div>
    </div>
  </div>
)}

    {/* ✅ StoryPlayer は常時マウント（BATTLE中にunmountすると結果を反映できず無限再戦になる） */}
    <div
      style={{
        position: "absolute",
        inset: 0,
        zIndex: 5000,
        // STORY以外ではクリックを完全に無効化して“裏”に回す
        display: mode === "STORY" ? "block" : "none",
        opacity: mode === "STORY" ? 1 : 0,
      }}
    >
      <StoryPlayer
        key={`${storyId}-${storyResetKey}`}
        storyId={storyId}
        loopCount={loopCount}
        active={mode === "STORY"} // ★これが重要
        onStartBattle={onStartBattleFromStory}
        onEndTo={(to) => {
          // ✅ WEEK1のEND→TITLEは「ループ進行」：loopCountを+1
          if (to === "TITLE" && storyId === "WEEK1") {
  // ★ ここでは loopCount を触らない
  setMode("TITLE");
  return;
}

          // 既存：カルテ庫へ飛ぶ導線（WEEK1→WEEK2に切替）
          if (to === "KARTEKO" && storyId === "WEEK1") {
            setStoryResetKey((k) => k + 1);
            setStoryId("WEEK2");
            setMode("STORY");
            return;
          }

          setMode(to);
        }}
        onOpenDeckBuild={() => setMode("DECKBUILD")}
        playerName={playerName}
        bgmVolume={bgmVolume}
        seVolume={seVolume}
        lang={lang}
        onGoTitle={() => {setLastActiveStoryId(storyId);setMode("TITLE")}}
        onStopBgm={stopBgm}
        onStoryReward={onStoryReward}
        onJumpStory={onJumpStory}
      />
    </div>

    {mode === "SETTINGS" && (
      <div
  style={{
    position: "absolute",
    inset: 0,
    zIndex: 11500,
    background: "rgba(0,0,0,0.92)",
    color: "#fff",
    padding: "12px 24px 24px",
    overflowY: "auto",
    WebkitOverflowScrolling: "touch",
  }}
>
        <div style={{ width: 1000, maxWidth: "100%", margin: "0 auto" }}>
         <div style={{ fontSize: 38, fontWeight: 900, marginBottom: 18 }}>
  {tr(lang, "設定", "Settings")}
</div>

          <div style={{ marginBottom: 26 }}>
  <div style={{ fontSize: 30, fontWeight: 600, marginBottom: 6 }}>
    {tr(lang, "BGM音量", "BGM Volume")}：{Math.round(bgmVolume * 100)}%
  </div>
            <input
              type="range"
              min={0}
              max={1}
              step={0.01}
              value={bgmVolume}
              onChange={(e) => {
                const v = Number(e.target.value);
                setBgmVolume(v);
                playOpeningBgm();
              }}
              style={{ transform: "scaleY(2.0)", width: "100%" }}
            />
          </div>

          <div style={{ marginBottom: 34 }}>
  <div style={{ fontSize: 30, fontWeight: 600, marginBottom: 6 }}>
    {tr(lang, "SE音量", "SE Volume")}：{Math.round(seVolume * 100)}%
  </div>
            <input
    type="range"
    min={0}
    max={1}
    step={0.01}
    value={seVolume}
    onChange={(e) => {
      const v = Number((e.target as HTMLInputElement).value);
      setSeVolume(v);

      // ✅ BGMと同じ：触ったら鳴らす（プレビュー）
      // ※ iOS等で「未解禁」なら鳴らないので、ここで解禁だけ試す
      if (!audioUnlocked) {
        unlockAudioByUserGesture(); // 既存関数をそのまま使う
      }
      playUiTap(v);
    }}
    style={{ transform: "scaleY(2.0)", width: "100%" }}
  />
          </div>

          <div style={{ marginBottom: 24 }}>
  <div style={{ fontSize: 30, fontWeight: 700, marginBottom: 10 }}>
    {tr(lang, "難易度", "Difficulty")}
  </div>

  <div
  style={{
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: 14,
    marginTop: 18,
    marginBottom: 24,
  }}
>
  {/* やさしい */}
  <button
    onClick={() => {
      playUiTap(seVolume);
      setDifficultyOnly("easy");
    }}
    style={{
      padding: "12px 0",
      borderRadius: 40,
      fontSize: 34,
      fontWeight: 700,
      cursor: "pointer",
      border: "1px solid rgba(255,255,255,0.25)",
      background: difficultyMode === "easy"
        ? "rgba(255,255,255,0.9)"
        : "rgba(255,255,255,0.08)",
      color: difficultyMode === "easy" ? "#000" : "#fff",
      transition: "all 0.15s ease",
    }}
  >
    {tr(lang, "やさしい", "Easy")}
  </button>

  {/* 難しい */}
  <button
    onClick={() => {
      playUiTap(seVolume);
      setDifficultyOnly("normal");
    }}
    style={{
      padding: "12px 0",
      borderRadius: 40,
      fontSize: 34,
      fontWeight: 700,
      cursor: "pointer",
      border: "1px solid rgba(255,255,255,0.25)",
      background: difficultyMode === "normal"
        ? "rgba(255,255,255,0.9)"
        : "rgba(255,255,255,0.08)",
      color: difficultyMode === "normal" ? "#000" : "#fff",
      transition: "all 0.15s ease",
    }}
  >
    {tr(lang, "難しい", "Hard")}
  </button>

  {/* ハード */}
  <button
  onClick={() => {
    playUiTap(seVolume);
    setDifficultyOnly("hard");
  }}
  style={{
    padding: "12px 0",
    borderRadius: 40,
    fontSize: 30, // ← メインを統一（両方同じサイズ）
    fontWeight: 700,
    cursor: "pointer",
    border: "1px solid rgba(255,255,255,0.25)",
    background: difficultyMode === "hard"
      ? "rgba(255,255,255,0.9)"
      : "rgba(255,255,255,0.08)",
    color: difficultyMode === "hard" ? "#000" : "#fff",
    transition: "all 0.15s ease",
    lineHeight: 1.2,
  }}
>
  <div>{tr(lang, "ハードコア", "Hardcore")}</div>
  <div style={{ fontSize: 16, fontWeight: 500 }}>
    （相手が先手）
  </div>
</button>

  {/* 短期決戦でストーリー重視 */}
  <button
  onClick={() => {
    playUiTap(seVolume);
    setDifficultyOnly("story");
  }}
  style={{
    padding: "12px 0",
    borderRadius: 40,
    fontSize: 30, // ← 同じサイズに統一
    fontWeight: 700,
    cursor: "pointer",
    border: "1px solid rgba(255,255,255,0.25)",
    background: difficultyMode === "story"
      ? "rgba(255,255,255,0.9)"
      : "rgba(255,255,255,0.08)",
    color: difficultyMode === "story" ? "#000" : "#fff",
    transition: "all 0.15s ease",
    lineHeight: 1.2,
  }}
>
  <div>{tr(lang, "ストーリー重視", "Story-focused")}</div>
  <div style={{ fontSize: 16, fontWeight: 500 }}>
    {tr(lang, "（IS5の短期決戦）", "(Short battle, IS 5)")}
  </div>
</button>
</div>
</div>

          <div style={{ display: "flex", justifyContent: "flex-end", gap: 0 }}>
            <button style={btnStyle} onClick={() => setMode("TITLE")}>
              {lang === "en" ? "Back" : "戻る"}
            </button>
          </div>
        </div>
      </div>
    )}

    {/* DECKBUILD 層 */}
    {mode === "DECKBUILD" && (
    <div style={{ position: "absolute", inset: 0, zIndex: 8000, overflow: "hidden", height: "100%" }}>
      <DeckBuildScreen
          lang={lang}
          allCardsById={ALL_CARDS_BY_ID}
          loadOwned={loadOwned}
          loadDecks={loadDecks}
          saveDecks={saveDecks}
          defaultDeckName={DEFAULT_DECK_NAME}
          onDone={() => {
            // ✅ カルテ庫から開いたならカルテ庫へ戻す
            setMode(deckbuildReturnRef.current ?? "STORY");
          }}
          onBattle={() => {
            // ✅ pendingBattle があるなら即BATTLE
            if (pendingBattle) {
              setMode("BATTLE");
              return;
            }

            // ✅ 無いなら「いったんSTORYへ戻す」→ useLayoutEffect が queuedBattle を拾ってBATTLEへ行く
            setMode("STORY");
          }}
          // 任意：NEW表示を使ってるならここも渡す
          isCardNew={isCardNew}
          clearCardNew={clearCardNew}
          clearAllNew={clearAllNew}
        />
      </div>
    )}

    {/* BATTLE/REWARD 層 */}
    {(mode === "BATTLE" || mode === "REWARD") && (
  // =========================
  // Ctrl+F: BATTLE_RENDER_GUARD_APPLY
  // BATTLEに入った直後の「前回盤面フラッシュ」を物理的に封殺
  // =========================
  (mode === "BATTLE" && !isBattleReady) ? (
    <div
      style={{
        position: "absolute",
        inset: 0,
        zIndex: 9000,
        background: "#000",
        pointerEvents: "none", // 入力は通さない（次フレームで本体が出る）
      }}
    />
  ) : (
    <div
      key={`battle-layer:${activeStageId}`} // ✅ modeを外してREWARDでもunmountしない（あなたの方針維持）
      style={{ position: "absolute", inset: 0, zIndex: 9000 }}
    >
        <GameBoardWithModals
          key={`battle-${battleMountKey}`}
          game={game}
          you={game.players[0] as any}
          ORGANS={ORGANS as Organ[]}
          placeMode={placeMode}
          canPlaceInfection={ui_canPlaceInfection}
          canPlaceStateMix={ui_canPlaceStateMix}
          canPlaceSeverity={ui_canPlaceSeverity}
          canPlaceSeverityGlobal={ui_canPlaceSeverityGlobal}
          isSeverity={ui_isSeverity}
          isOrganTargetedSeverity={ui_isOrganTargetedSeverity}
          endTurn={endTurn}
          onRetire={retireBattle}
          onPlayInfection={(o, opts) => playInfection(o, opts)}
          onPlaceStateMix={(o) => placeStateMix(o)}
          onPlaceSeverity={(o) => placeSeverity(o)}
          applyAssistTarget={applyAssistTarget}
          setFaceDownABX={setFaceDownABX}
          activateABX={activateABX}
          useAssist={useAssist}
          hand={game.phase === "init" ? [] : game.players[0].hand}
          facedown={game.phase === "init" ? [] : game.players[0].facedown}
          selectedHandIndex={selectedHandIndex}
          setSelectedHandIndex={setSelectedHandIndex}
          selectedFacedownIndex={selectedFacedownIndex}
          setSelectedFacedownIndex={setSelectedFacedownIndex}
          phase={game.phase}
          forceHandIndex={forceHandIndex}
          onForceHandHandled={() => setForceHandIndex(null)}
          resolveTrapPlacement={resolveTrapPlacement}
          fx={fx}
          isLimit={isLimit}
          lang={lang}
          firstPlayerIsEnemy={false}
          stageId={activeStageId}
          introBanner={introBanner}
          pendingAssist={pendingAssist}
          setPendingAssist={setPendingAssist}
          controllerIdx={controllerIdx}
          devInjectCard={({ owner, zone, cardId }) => {
            const base = ALL_CARDS_BY_ID[String(cardId ?? "").trim()];
            if (!base) {
              console.warn("[DEV] unknown cardId:", cardId);
              return;
            }

            setGame((prev) => {
              const next = cloneGame(prev);
              const p = next.players?.[owner];
              if (!p) return next;

              const injected = { ...base };

              if (zone === "hand") {
                p.hand = Array.isArray(p.hand) ? [...p.hand, injected] : [injected];
              } else {
                p.facedown = Array.isArray(p.facedown) ? [...p.facedown, injected] : [injected];
              }

              next.log = [...(next.log ?? []), `🧪 DEV: ${owner === 0 ? "先攻" : "後攻"} の ${zone} に ${injected.name ?? injected.id} を追加`];
              return next;
            });
          }}
          devSetCost={({ owner, cost }) => {
            setGame((prev) => {
              const next = cloneGame(prev);
              const p = next.players?.[owner];
              if (!p) return next;

              p.cost = Number(cost ?? 0);
              next.log = [...(next.log ?? []), `🧪 DEV: ${owner === 0 ? "先攻" : "後攻"} のコストを ${p.cost} に設定`];
              return next;
            });
          }}
          devClearAllInfections={({ owner }) => {
            setGame((prev) => {
              const next = cloneGame(prev);
              const p = next.players?.[owner];
              if (!p) return next;

              for (const o of ORGANS) {
                const slot = p.field?.[o];
                if (!slot) continue;
                slot.infections = [];
              }

              p.IS = effectiveIS(p);

              next.log = [...(next.log ?? []), `🧪 DEV: ${owner === 0 ? "先攻" : "後攻"} の感染を全消去`];
              return next;
            });
          }}
        />

        {/* ✅ 勝敗タップ層：BATTLE時だけ／最前面で必ず拾う */}
        {mode === "BATTLE" && battleResultWinner && (
  <div
    style={{
      position: "absolute",
      inset: 0,
      zIndex: 99999,
      background: "transparent",
      pointerEvents: "auto",
      cursor: "pointer",
      touchAction: "manipulation",
    }}
    onTouchStart={(e) => {
      e.stopPropagation();

      // ✅ 追加：touch→click二重の根を断つ
      markTouch(e);
      e.preventDefault(); // ← これが効く（合成clickが出にくくなる）

      tapOnce(() => onBattleResultTap(), "battleResult");
    }}
    onClick={(e) => {
      e.stopPropagation();

      // ✅ 追加：touch直後の合成clickを捨てる（本命）
      if (Date.now() - lastTouchTsRef.current < 350) return;

      tapOnce(() => onBattleResultTap(), "battleResult");
    }}
  />
)}

        {mode === "REWARD" && (
  <div
    style={{
      position: "absolute",
      inset: 0,
      zIndex: 2147483646,
      background: "rgba(0,0,0,0.55)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      padding: 24,
      cursor: "pointer",
      touchAction: "manipulation", // ★追加
    }}
    onTouchStart={(e) => {
      e.stopPropagation();
      markTouch(e);
      tapOnce(() => applyRewardsAndContinue(), "reward");
    }}
    onClick={(e) => {
      e.stopPropagation();
      if (Date.now() - lastTouchTsRef.current < 350) return;
      tapOnce(() => applyRewardsAndContinue(), "reward");
    }}
  >

            <div style={{ width: 980 }}>
              <div style={{ display: "flex", gap: 24, justifyContent: "center", flexWrap: "wrap" }}>
                {(rewardCards ?? []).map((r) => {
  const src = cardImagePathByType(r.card, lang);

  const label =
    lang === "en"
      ? (r.card?.name_en ?? r.card?.name ?? r.id)
      : (r.card?.name ?? r.id);

  return (
    <div key={r.id} style={{ position: "relative", width: 280, maxWidth: 720, textAlign: "center" }}>
      {r.isNew && (
        <div
          style={{
            position: "absolute",
            top: -10,
            left: -10,
            zIndex: 2,
            fontSize: 14,
            fontWeight: 900,
            padding: "6px 10px",
            borderRadius: 999,
            background: "rgba(255,255,255,0.92)",
            color: "#111",
            boxShadow: "0 8px 20px rgba(0,0,0,0.25)",
          }}
        >
          NEW
        </div>
      )}

      <img
        src={src}
        alt={label}
        style={{
          width: "100%",
          height: "auto",
          borderRadius: 14,
          boxShadow: "0 14px 40px rgba(0,0,0,0.45)",
          background: "rgba(255,255,255,0.06)",
          pointerEvents: "none",
          userSelect: "none",
        }}
        draggable={false}
      />

      <div
        style={{
          marginTop: 10,
          fontSize: 18,
          fontWeight: 900,
          color: "#fff",
          textShadow: "0 2px 10px rgba(0,0,0,0.65)",
          pointerEvents: "none",
          userSelect: "none",
        }}
      >
        {label}
      </div>
    </div>
  );
})}
              </div>
            </div>
          </div>
        )}
      </div>
      )
    )}

    {mode === "KARTEKO" && (
  <div
    style={{
      position: "absolute",
      inset: 0,
      zIndex: 11500,
      background: "#000",
      color: "#fff",
      touchAction: "manipulation",
    }}
    onPointerDownCapture={(e) => {
      if (!(isInputBlockedNow() || isKartekoInputBlockedNow())) return;
      e.preventDefault();
      e.stopPropagation();
    }}
    onPointerUpCapture={(e) => {
      if (!(isInputBlockedNow() || isKartekoInputBlockedNow())) return;
      e.preventDefault();
      e.stopPropagation();
    }}
    onTouchStartCapture={(e) => {
      if (!(isInputBlockedNow() || isKartekoInputBlockedNow())) return;
      markTouch(e);
      e.preventDefault();
      e.stopPropagation();
    }}
    onTouchEndCapture={(e) => {
      if (!(isInputBlockedNow() || isKartekoInputBlockedNow())) return;
      e.preventDefault();
      e.stopPropagation();
    }}
    onClickCapture={(e) => {
      if (!(isInputBlockedNow() || isKartekoInputBlockedNow())) return;
      e.preventDefault();
      e.stopPropagation();
    }}
  >

    <KartekoScreen
    lang={lang}
  onBack={() => {
    setMode("TITLE");
  }}
  onSelectStage={(sid) => {
    startBattleFromKarteko(sid);
  }}
/>
  </div>
)}

    {mode === "BABEL" && (
  <div style={{ position: "absolute", inset: 0, zIndex: 11500, background: "#000", color: "#fff" }}>

    {/* ✅ 背景：必ず一番最初（これが最重要） */}
    <img
      src={IMG_BABEL_BG_LIST}
      alt=""
      draggable={false}
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        objectFit: "cover",
        opacity: 0.95,
        userSelect: "none",
        pointerEvents: "none",
        zIndex: 0,
      }}
    />

    {/* ✅ 暗幕 */}
    <div
      style={{
        position: "absolute",
        inset: 0,
        background: "linear-gradient(to bottom, rgba(0,0,0,0.18), rgba(0,0,0,0.65))",
        pointerEvents: "none",
        zIndex: 1,
      }}
    />

    {/* ✅ 以降のUIは必ず zIndex:2 以上で包む（背景より前） */}
    <div style={{ position: "relative", zIndex: 2, height: "100%" }}>

      {/* 上部バー */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: 16 }}>
        <div style={{ fontSize: 34, fontWeight: 900 }}>
  {lang === "en" ? "Tower of Babel" : "バベルの塔"}
</div>
        <button
          style={{ padding: "10px 14px", borderRadius: 10, border: "1px solid rgba(255,255,255,0.25)", background: "rgba(255,255,255,0.08)", color: "#fff", fontWeight: 900, cursor: "pointer" }}
          onClick={() => {
  playUiTap(seVolume);
  babelEnterFromTitleRef.current = false; // ✅ 戻る時に掃除
  setMode("TITLE");
}}
        >
          {lang === "en" ? "Back" : "戻る"}
        </button>
      </div>

      {/* 進捗表示 */}
      <div style={{ padding: "0 16px 16px", opacity: 0.9 }}>
        {lang === "en" ? (
  <>
    Reached: {babelProgress.maxCleared}F / {MAX_BABEL_FLOORS}F
    <span style={{ marginLeft: 16, opacity: 0.75 }}>
      (Available: up to {Math.min(babelProgress.maxCleared + 1, MAX_BABEL_FLOORS)}F)
    </span>
  </>
) : (
  <>
    到達階：{babelProgress.maxCleared}F / {MAX_BABEL_FLOORS}F
    <span style={{ marginLeft: 16, opacity: 0.75 }}>
      （挑戦可能：{Math.min(babelProgress.maxCleared + 1, MAX_BABEL_FLOORS)}Fまで）
    </span>
  </>
)}
      </div>

      {/* フロア一覧 */}
      <div style={{ padding: 16, overflowY: "auto", height: "calc(100% - 110px)" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 12 }}>
          {Array.from({ length: MAX_BABEL_FLOORS }, (_, i) => i + 1).map((floor) => {
            const maxCleared = babelProgress.maxCleared ?? 0;
            const unlocked = floor <= maxCleared + 1;
            const cleared  = floor <= maxCleared;

            return (
              <button
                key={floor}
                disabled={!unlocked}
                onClick={() => {
  if (babelSelectionShield) return;
  if (isInputBlockedNow()) return;
  playUiTap(seVolume);
  startBattleFromBabel(floor);
}}
                style={{
                  padding: "16px 10px",
                  borderRadius: 14,
                  border: "1px solid rgba(255,255,255,0.18)",
                  background: unlocked ? "rgba(255,255,255,0.10)" : "rgba(255,255,255,0.04)",
                  color: unlocked ? "#fff" : "rgba(255,255,255,0.35)",
                  fontWeight: 1000,
                  cursor: unlocked ? "pointer" : "not-allowed",
                  opacity: unlocked ? 1 : 0.55,
                }}
              >
                <div style={{ fontSize: 22 }}>{floor}F</div>
                <div style={{ marginTop: 6, fontSize: 14, opacity: 0.85 }}>
                  {cleared ? "CLEARED" : unlocked ? "CHALLENGE" : "LOCKED"}
                </div>
              </button>
            );
          })}
        </div>
      </div>

{babelToast && (
  <div
    style={{
      position: "absolute",
      left: 0,
      right: 0,
      top: 16,
      margin: "0 auto",
      width: "fit-content",
      maxWidth: 900,
      padding: "10px 14px",
      borderRadius: 12,
      background: "rgba(0,0,0,0.75)",
      color: "#fff",
      fontSize: 18,
      fontWeight: 800,
      zIndex: 99999,
      pointerEvents: "none",
      whiteSpace: "nowrap",
    }}
  >
    {babelToast}
  </div>
)}

{mode === "BABEL" && babelCutscene && (() => {
  // ✅ ここにセリフ（ページ）を定義：30Fは好きなだけ増やせる
  const SCRIPT: Record<NonNullable<BabelCutsceneKind>, { speaker: string; lines: string[] }> = {
  ENTER: {
    speaker: lang === "en" ? "TBcat" : "てべ猫",
    lines:
      lang === "en"
        ? [
            "This is the Tower of Babel.",
            "Defeat the powerful monsters on each floor and aim for the top!",
          ]
        : [
            "ここはバベルの塔だよ",
            "各階にいる強力なモンスターを倒して、頂上を目指そう！",
          ],
  },

  PRE_30: {
    speaker: lang === "en" ? "???" : "？？？",
    lines:
      lang === "en"
        ? [
            "So, you've come... OP...",
            "Tell me, isn't this world of Regulea beautiful?",
            "When I stand here like this, I remember traveling through this world with a single cat long ago.\nI was the first and the last hero born in this world...",
            "Everyone in this world, myself included, has a role to play.\nNot only humans. Monsters as well.\nEvery existence has its own “meaning.”",
            "I do not possess the ethics to judge whether that is right or wrong.\nBut... in your world, one may choose one's own role.\nThat is, perhaps, something I envy.",
            "Yet I shall fulfill my role.\nThat is my pride, and my beauty.",
            "Come, OP.\nThis is my final lesson to you!",
          ]
        : [
            "来たか……イッチ……",
            "どうだ、このレギュレアの世界は美しいだろう？",
            "こうしていると、はるか昔に１匹のネコとこの世界を旅したのを思い出す\n儂はこの世界で生まれた初めてにして最後の勇者だった……",
            "この世界の人間には儂も含めて皆役割がある。\nいや人間だけではない。モンスターもまた然り。\nその存在には、すべからく“意味”がある。",
            "儂には、それが正しいかどうか判断する倫理を持ち合わせておらぬ。\nただ……主の世界では、自らの役割を“選ぶ”ことができるのだな。\nそれは、少し羨ましい",
            "だが儂は、儂の役割を全うする。\nそれが儂の矜持であり、美しさである。",
            "来い、イッチ。\nこれが最後の手ほどきだ！",
          ],
  },

  PRE_31: {
    speaker: lang === "en" ? "Senpai" : "先輩",
    lines:
      lang === "en"
        ? [
            "What? An infectious disease card game?",
            "Stop wasting time on things like that and get back to work!",
          ]
        : [
            "え、なに？ 感染症カードゲーム？",
            "そんなことばっかやってないで、仕事しなさい！",
          ],
  },

  POST_30: {
    speaker: lang === "en" ? "Narration" : "ナレーション",
    lines:
      lang === "en"
        ? [
            "You obtained a special reward!",
          ]
        : [
            "特別報酬を獲得した！",
          ],
  },

  POST_31: {
    speaker: lang === "en" ? "Narration" : "ナレーション",
    lines:
      lang === "en"
        ? [
            "You obtained a special reward!",
          ]
        : [
            "特別報酬を獲得した！",
          ],
  },
};

  const pack = SCRIPT[babelCutscene];
  const step = Math.max(0, Math.min(babelCutsceneStep, pack.lines.length - 1));
  const isLast = step >= pack.lines.length - 1;

  const onAdvance = () => {
    // 次のページがあるなら文字送り
    if (!isLast) {
      setBabelCutsceneStep(s => s + 1);
      return;
    }

    // 最終ページ：従来の挙動
if (babelCutscene === "ENTER") {
  setBabelProgress(p => ({ ...p, seenIntro: true }));
  setBabelCutscene(null);
  setBabelCutsceneStep(0);
  return;
}

// ✅ 追加：POST_30 / POST_31 は「閉じるだけ」（戦闘開始しない）
if (babelCutscene === "POST_30" || babelCutscene === "POST_31") {
  setBabelCutscene(null);
  setBabelCutsceneStep(0);

  // ✅ 最後のタップがフロア選択に刺さらないようにする
  blockInputFor(700);
  setBabelSelectionShield(false);
  return;
}

// PRE_30 / PRE_31：演出→その階の戦闘開始（既存のまま）
const f = babelCutsceneNextFloorRef.current;
setBabelCutscene(null);
setBabelCutsceneStep(0);
babelCutsceneNextFloorRef.current = null;
if (typeof f === "number") startBattleFromBabelCore(f);
  };

    return (
    <div
  style={{
    position: "absolute",
    inset: 0,
    zIndex: 14000,
    cursor: "pointer",
    pointerEvents: "auto",
    touchAction: "manipulation", // ✅ 既存方針に合わせる
  }}
  onTouchStart={(e) => {
    e.stopPropagation();
    markTouch(e);                 // ✅ 既存ガードに乗せる
    tapOnce(() => onAdvance());   // ✅ 既存ガードに乗せる
  }}
  onClick={(e) => {
    e.stopPropagation();

    // ✅ 既存方針：タッチ直後に生成される click を捨てる（＝二重タップ化の根本）
    if (Date.now() - lastTouchTsRef.current < 350) return;

    tapOnce(() => onAdvance());   // ✅ 既存ガード
  }}
  role="button"
  tabIndex={0}
  onKeyDown={(e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      tapOnce(() => onAdvance());
    }
  }}
>
      {/* ✅ 背景を“カットシーンでも”確実に出す（BABEL画面の背景とは独立して安全） */}
      <img
        src={getBabelCutsceneBg(babelCutscene)}
        alt=""
        draggable={false}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          opacity: 0.95,
          userSelect: "none",
          pointerEvents: "none",
        }}
      />

      {/* テキストボックス */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          bottom: 26,
          transform: "translateX(-50%)",
          width: 980,
          borderRadius: 18,
          border: "1px solid rgba(255,255,255,0.18)",
          background: "rgba(0,0,0,0.55)",
          backdropFilter: "blur(8px)",
          padding: 22,
          color: "#fff",
          boxShadow: "0 18px 50px rgba(0,0,0,0.55)",
        }}
      >
        <div style={{ fontSize: 22, fontWeight: 900, opacity: 0.9, marginBottom: 10 }}>
          {pack.speaker}
        </div>

        <div style={{ fontSize: 30, fontWeight: 900, lineHeight: 1.55, whiteSpace: "pre-wrap" }}>
          {pack.lines[step]}
        </div>

        <div style={{ marginTop: 14, fontSize: 16, opacity: 0.75, display: "flex", justifyContent: "space-between" }}>
          <span>tap</span>
          <span>{step + 1}/{pack.lines.length}</span>
        </div>
      </div>
    </div>
  );
})()}
  </div>
  </div>
)}
  </div>
</div>
 </ErrorBoundary>
);
} 