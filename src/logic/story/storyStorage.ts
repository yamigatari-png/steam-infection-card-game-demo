import type { StoryState } from "./storyTypes";

// 旧：単一キー（過去資産）
const KEY_LEGACY = "icg_story_state_v1";

// 新：週別キー
const KEY_W1 = "icg_story_state_v1_W1";
const KEY_W2 = "icg_story_state_v1_W2";

type StoryId = "WEEK1" | "WEEK2";

const keyOf = (storyId: StoryId) => (storyId === "WEEK1" ? KEY_W1 : KEY_W2);

// --------------------
// 内部ユーティリティ
// --------------------
function safeParse(raw: string | null): any | null {
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

// 旧KEYに保存されているデータを、新キーへ「一度だけ」移行
function migrateLegacyIfNeeded() {
  try {
    const legacyRaw = localStorage.getItem(KEY_LEGACY);
    if (!legacyRaw) return;

    const legacy = safeParse(legacyRaw);
    if (!legacy || typeof legacy !== "object") {
      localStorage.removeItem(KEY_LEGACY);
      return;
    }

    const sid = legacy.storyId as StoryId | undefined;
    if (sid === "WEEK1" || sid === "WEEK2") {
      // すでに新キーに保存があるなら上書きしない
      const k = keyOf(sid);
      if (!localStorage.getItem(k)) {
        localStorage.setItem(k, legacyRaw);
      }
    }

    // 移行後は旧キーを消す（事故防止）
    localStorage.removeItem(KEY_LEGACY);
  } catch {
    // 失敗しても握りつぶす（動作優先）
  }
}

// --------------------
// 公開API（互換維持）
// --------------------

// ✅ 互換：引数なしでもOK
// - 引数あり → 指定週のセーブを読む
// - 引数なし → WEEK1 → WEEK2 の順で最初に見つかったものを返す（旧仕様相当）
export function loadStoryState(storyId?: StoryId): StoryState | null {
  migrateLegacyIfNeeded();

  try {
    if (storyId) {
      const raw = localStorage.getItem(keyOf(storyId));
      const obj = safeParse(raw);
      if (!obj || obj.storyId !== storyId) return null;
      return obj as StoryState;
    }

    // 引数なし：互換モード（W1優先）
    for (const sid of ["WEEK1", "WEEK2"] as const) {
      const raw = localStorage.getItem(keyOf(sid));
      const obj = safeParse(raw);
      if (obj && obj.storyId === sid) return obj as StoryState;
    }

    // さらに保険：旧キー残ってたら読む（通常 migrate が消す）
    const legacy = safeParse(localStorage.getItem(KEY_LEGACY));
    if (legacy && (legacy.storyId === "WEEK1" || legacy.storyId === "WEEK2")) {
      return legacy as StoryState;
    }

    return null;
  } catch {
    return null;
  }
}

// ✅ 保存：必ず週別キーへ
export function saveStoryState(state: StoryState) {
  try {
    const sid = (state as any)?.storyId as StoryId | undefined;
    if (sid === "WEEK1" || sid === "WEEK2") {
      localStorage.setItem(keyOf(sid), JSON.stringify(state));
    } else {
      // storyId が壊れてたら旧キーへ退避（落とさない）
      localStorage.setItem(KEY_LEGACY, JSON.stringify(state));
    }
  } catch {
    // 無視
  }
}

// ✅ 互換：引数なしでもOK
// - 引数あり → その週だけ消す
// - 引数なし → 全部消す（旧仕様相当）
export function clearStoryState(storyId?: StoryId) {
  try {
    if (storyId) {
      localStorage.removeItem(keyOf(storyId));
      return;
    }
    localStorage.removeItem(KEY_W1);
    localStorage.removeItem(KEY_W2);
    localStorage.removeItem(KEY_LEGACY);
  } catch {}
}
