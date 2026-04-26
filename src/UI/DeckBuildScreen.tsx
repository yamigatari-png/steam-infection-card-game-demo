// src/UI/DeckBuildScreen.tsx
import React, { useEffect, useMemo, useState, useRef, useLayoutEffect } from "react";
import { cardImageCandidatesByType, cardImagePathByType, MISSING_REL, BACK_REL, withBase } from "./assets";
import { createPortal } from "react-dom";

type OwnedMap = Record<string, number>;
type DeckDef = { name: string; ids: string[] };
type AnyCard = {
  id: string;
  name?: string;
  name_en?: string;
  type?: string;
  subtype?: string;
  maxCopies?: number;
  deckLimit?: number; // ✅ 追加
  img?: string;
  image?: string;
};

// ✅ 選択中デッキの永続化キー
const LS_ACTIVE_DECK_INDEX = "icg_active_deck_index_v1";

function safeNum(v: any, fallback = 0) {
  const n = Number(v);
  return Number.isFinite(n) ? n : fallback;
}

function typeRank(c?: AnyCard): number {
  const t = c?.type ?? "";
  if (t === "infection") return 0;
  if (t === "state") return 1;
  if (t === "allergy") return 2;
  if (t === "antibiotic") return 3;
  if (t === "assist") return 4;
  return 9;
}

function isSeverityState(c?: AnyCard): boolean {
  return (c?.type === "state") && (c?.subtype === "severity" || c?.subtype == null);
}

// Ctrl+F: getCardImageSrc_DECKBUILD
function getCardImageSrc(c: AnyCard, lang: Lang): string | null {
  try {
    const url = cardImagePathByType(c as any, lang);
    if (url) return url;
  } catch {
    // noop
  }

  const pRaw = (c.img ?? (c as any).image ?? (c as any).imgSrc) as string | undefined;
  if (pRaw && typeof pRaw === "string") {
    let p = pRaw.trim();

    if (!/^https?:\/\//i.test(p)) {
      p = withBase(p);
    }

    p = p.replace(/\.png(\?.*)?$/i, ".webp$1");
    return p;
  }

  return withBase(MISSING_REL);
}

type Lang = "ja" | "en";

export function DeckBuildScreen(props: {
  lang: Lang;
  allCardsById: Record<string, any>;
  loadOwned: () => OwnedMap;
  loadDecks: () => DeckDef[];
  saveDecks: (list: DeckDef[]) => void;
  defaultDeckName: string;
  onDone: () => void;
  onBattle?: (stageIdOrIndex?: number) => void;
  isCardNew?: (id: string) => boolean;
  clearCardNew?: (id: string) => void;
  clearAllNew?: () => void;
}) {
  // ✅ DeckBuildに入ったら「次回はNEW消えててOK」→一括クリアが最短
  useEffect(() => {
    props.clearAllNew?.();
  }, []); // eslint-disable-line

  // Ctrl+F: PREVIEW_RESPONSIVE
const [isNarrow, setIsNarrow] = useState(() => {
  try { return window.innerWidth < 820; } catch { return false; }
});
useEffect(() => {
  const onResize = () => setIsNarrow(window.innerWidth < 820);
  window.addEventListener("resize", onResize);
  return () => window.removeEventListener("resize", onResize);
}, []);

  const [owned] = useState<OwnedMap>(() => {
  try { return props.loadOwned?.() ?? {}; }
  catch { return {}; }
});

const [decks, setDecks] = useState<DeckDef[]>(() => {
  try { return props.loadDecks?.() ?? []; }
  catch { return []; }
});

  // ✅ デッキ最大数（最低3まで）…要件より「最低でも3」なので、ここでは上限3を強制
  const MAX_DECKS = 3;

  const initial =
    decks.find(d => d?.name === props.defaultDeckName) ??
    decks[0] ??
    { name: props.defaultDeckName, ids: [] };

  // ✅ デッキ選択（index）
  const initialIndex = Math.max(0, decks.findIndex(d => d?.name === initial.name));

  const savedIdxRaw = Number(localStorage.getItem(LS_ACTIVE_DECK_INDEX) ?? "NaN");
  const savedIdx = Number.isFinite(savedIdxRaw) ? Math.floor(savedIdxRaw) : -1;

  const initialDeckIndex =
  (savedIdx >= 0 && savedIdx < decks.length) ? savedIdx :
  (initialIndex >= 0 ? initialIndex : 0);

  const [deckIndex, setDeckIndex] = useState<number>(initialDeckIndex);

  const currentDeck = (decks[deckIndex] ?? initial) as DeckDef;

  const [deckName, setDeckName] = useState<string>(currentDeck.name ?? props.defaultDeckName);
  const [deckIds, setDeckIds] = useState<string[]>(
    Array.isArray(currentDeck.ids) ? [...currentDeck.ids] : []
  );

  // ✅ 「デッキ内だけ表示」トグル
  const [showOnlyInDeck, setShowOnlyInDeck] = useState<boolean>(false);

    // ✅ 拡大モーダル用
  const [previewId, setPreviewId] = useState<string | null>(null);

  // ==============================
  // Ctrl+F: DECKBUILD_SCROLL_FIX
  // 「＋／－」でスクロールが最上位に戻るのを防ぐ
  // ==============================
  const ownedPanelRef = useRef<HTMLDivElement | null>(null);
  const restoreScrollRef = useRef<number | null>(null);

  function keepOwnedScroll(fn: () => void) {
    const el = ownedPanelRef.current;
    restoreScrollRef.current = el ? el.scrollTop : null;
    fn();
  }

  useLayoutEffect(() => {
    const y = restoreScrollRef.current;
    if (y == null) return;
    const el = ownedPanelRef.current;
    if (el) el.scrollTop = y;
    restoreScrollRef.current = null;
  });

  // Ctrl+F: battle_confirm_state
  const [battleConfirmOpen, setBattleConfirmOpen] = useState<boolean>(false);

  // ✅ 追加：二重押し防止
  const [battleConfirmBusy, setBattleConfirmBusy] = useState<boolean>(false);

  const deckCountById = useMemo(() => {
    const m: Record<string, number> = {};
    for (const id of deckIds) m[id] = (m[id] ?? 0) + 1;
    return m;
  }, [deckIds]);

  const deckLen = deckIds.length;

  // ==============================
// ✅ 所持カード種類 / 全カード種類（ID種類数）
// ==============================
const allCardIds = useMemo(() => Object.keys(props.allCardsById ?? {}), [props.allCardsById]);

const totalCardTypes = allCardIds.length;

// owned は useMemo で読んだ OwnedMap（所持数マップ）
// owned[id] > 0 のカードID数を数える
const ownedCardTypes = useMemo(() => {
  let n = 0;
  for (const id of allCardIds) {
    if (Math.max(0, safeNum(owned?.[id] ?? 0, 0)) > 0) n++;
  }
  return n;
}, [owned, allCardIds]);

  // Ctrl+F: maxCopiesOf_DECKLIMIT_RULE
function maxCopiesOf(id: string): number {
  const card = props.allCardsById[id] as AnyCard | undefined;

  // ✅ JSONに deckLimit があるカードだけ制限する
  const dl = safeNum(card?.deckLimit, 0);
  if (dl > 0) return Math.max(1, Math.floor(dl));

  // ✅ それ以外は一律3枚まで
  return 3;
}

  // Ctrl+F: canAdd_owned_rule
function canAdd(id: string): { ok: boolean; reason?: string } {
  if (deckLen >= 40) return { ok: false, reason: props.lang === "en" ? "Deck can have up to 40 cards." : "デッキは40枚までです" };
  if (!props.allCardsById[id]) return { ok: false, reason: "不正なカードIDです" };

  const ownedN = Math.max(0, safeNum(owned[id] ?? 0, 0));
  const inDeck = safeNum(deckCountById[id] ?? 0, 0);

  // ✅ 所持チェックだけ（枚数の上限は「deckLimit / maxCopies / 3」で管理）
  if (ownedN <= 0) return { ok: false, reason: props.lang === "en" ? "Not owned." : "未所持です" };

  const lim = maxCopiesOf(id);
  if (inDeck >= lim) return { ok: false, reason: props.lang === "en"
  ? `Max ${lim} copies allowed`
  : `同一カードは最大${lim}枚までです` };

  return { ok: true };
}

    function addOne(id: string) {
    const v = canAdd(id);
    if (!v.ok) return;

    keepOwnedScroll(() => {
      setDeckIds(prev => [...prev, id]);
    });

    props.clearCardNew?.(id); // ✅ 追加/操作されたらNEW解除（任意）
  }

  // ✅ 1回で上限まで入れる（deckLimit/maxCopies/所持/残り枠を全部考慮）
  // Ctrl+F: addToLimit_owned_rule
function addToLimit(id: string) {
  if (!props.allCardsById[id]) return;

  const ownedN = Math.max(0, safeNum(owned[id] ?? 0, 0));
  if (ownedN <= 0) return; // 未所持は不可（ここだけ）

  const inDeck = safeNum(deckCountById[id] ?? 0, 0);
  const lim = maxCopiesOf(id);

  const remainingSlots = Math.max(0, 40 - deckLen);
  const canAddByLimit = Math.max(0, lim - inDeck);
  const addN = Math.min(remainingSlots, canAddByLimit);

  if (addN <= 0) return;

  keepOwnedScroll(() => {
    setDeckIds(prev => [...prev, ...Array(addN).fill(id)]);
  });

  props.clearCardNew?.(id);
}

    function removeOne(id: string) {
    keepOwnedScroll(() => {
      setDeckIds(prev => {
        const idx = prev.lastIndexOf(id);
        if (idx < 0) return prev;
        const next = [...prev];
        next.splice(idx, 1);
        return next;
      });
    });
  }

  // ✅ デッキ切替
  function switchDeck(nextIndex: number) {
  const d = decks[nextIndex];
  if (!d) return;

  setDeckIndex(nextIndex);
  localStorage.setItem(LS_ACTIVE_DECK_INDEX, String(nextIndex)); // ✅ 追加

  setDeckName(d.name ?? `Deck${nextIndex + 1}`);
  setDeckIds(Array.isArray(d.ids) ? [...d.ids] : []);
  setPreviewId(null);
}

  // ✅ 新規デッキ（最大3）
  function createNewDeck() {
  if (decks.length >= MAX_DECKS) {
    alert(
  props.lang === "en"
    ? `You can create up to ${MAX_DECKS} decks.`
    : `デッキは最大${MAX_DECKS}個までです`
);
    return;
  }

  const baseName = `Deck${decks.length + 1}`;
  const nextList = [...decks, { name: baseName, ids: [] }];

  setDecks(nextList);          // ← 追加（これが重要）
  props.saveDecks(nextList);

  const newIdx = nextList.length - 1;
  setDeckIndex(newIdx);
  localStorage.setItem(LS_ACTIVE_DECK_INDEX, String(newIdx));
}

  function deleteCurrentDeck() {
  if (decks.length <= 1) {
    alert(
  props.lang === "en"
    ? "You cannot delete the last remaining deck."
    : "最後のデッキは削除できません"
);
    return;
  }

  const nextList = decks.filter((_, i) => i !== deckIndex);

  setDecks(nextList);          // ← 追加
  props.saveDecks(nextList);

  const nextIndex = Math.max(0, deckIndex - 1);
  const d = nextList[nextIndex];

  setDeckIndex(nextIndex);
  localStorage.setItem(LS_ACTIVE_DECK_INDEX, String(nextIndex));
  setDeckName(d?.name ?? "Deck1");
  setDeckIds(Array.isArray(d?.ids) ? [...(d!.ids)] : []);
}

  // Ctrl+F: function save()
function save(): boolean {
  if (deckIds.length !== 40) {
    alert(
  props.lang === "en"
    ? `Deck must contain exactly 40 cards (currently ${deckIds.length}).`
    : `デッキは40枚ちょうどにしてください（現在 ${deckIds.length} 枚）`
);
    return false;
  }
  for (const id of deckIds) {
    if (!props.allCardsById[id]) {
      alert(
  props.lang === "en"
    ? `Invalid card ID is included: ${id}`
    : `不正なカードIDが混入しています: ${id}`
);
      return false;
    }
  }

  let list: DeckDef[] = [];
  try { list = props.loadDecks?.() ?? []; } catch { list = []; }
  if (list.length > MAX_DECKS) list = list.slice(0, MAX_DECKS);

  const def: DeckDef = { name: deckName, ids: [...deckIds] };

  const next = [...list];
  if (deckIndex < next.length) next[deckIndex] = def;
  else next.push(def);

  props.saveDecks(next);
  setDecks(next); 
  localStorage.setItem(LS_ACTIVE_DECK_INDEX, String(deckIndex)); // ✅ 追加
  return true;
}

  // 所持カード一覧（表示用）
  const ownedList = useMemo(() => {
    const rows: { id: string; n: number; card: AnyCard }[] = [];
    for (const [id, n0] of Object.entries(owned)) {
      const n = Math.max(0, safeNum(n0, 0));
      if (n <= 0) continue;
      const card = props.allCardsById[id] as AnyCard | undefined;
      if (!card) continue;
      // ✅ 「デッキ内だけ表示」
      if (showOnlyInDeck && !(deckCountById[id] > 0)) continue;
      rows.push({ id, n, card: { ...card, id } });
    }

    rows.sort((a, b) => {
      const ra = typeRank(a.card);
      const rb = typeRank(b.card);
      if (ra !== rb) return ra - rb;

      const sa = isSeverityState(a.card) ? 0 : 1;
      const sb = isSeverityState(b.card) ? 0 : 1;
      if (sa !== sb) return sa - sb;

      return String(a.card?.name ?? a.id).localeCompare(String(b.card?.name ?? b.id), "ja");
    });

    return rows;
  }, [owned, props.allCardsById, showOnlyInDeck, deckCountById]);

  const deckEntriesSorted = useMemo(() => {
    const arr = Object.entries(deckCountById).map(([id, n]) => {
      const c = (props.allCardsById[id] as AnyCard | undefined) ?? ({ id } as AnyCard);
      return { id, n, card: { ...c, id } };
    });
    arr.sort((a, b) => {
      const ra = typeRank(a.card);
      const rb = typeRank(b.card);
      if (ra !== rb) return ra - rb;

      const sa = isSeverityState(a.card) ? 0 : 1;
      const sb = isSeverityState(b.card) ? 0 : 1;
      if (sa !== sb) return sa - sb;

      return String(a.card?.name ?? a.id).localeCompare(String(b.card?.name ?? b.id), "ja");
    });
    return arr;
  }, [deckCountById, props.allCardsById]);

  // UI styles
  const pageStyle: React.CSSProperties = {
  padding: 16,
  background: "#111",
  color: "#eee",
  height: "100%",
  overflow: "hidden",
  boxSizing: "border-box",
  display: "flex",
  flexDirection: "column",
  gap: 12,
};

  const panelStyle: React.CSSProperties = {
  border: "1px solid #333",
  borderRadius: 12,
  padding: 12,
  background: "#151515",

  // ✅ calc ではなく Flex で残りを取る
  flex: "1 1 auto",
  minHeight: 0,          // ✅ これがないとスクロール領域が潰れて最後まで行けない
  overflowY: "auto",

  overscrollBehavior: "contain",
  paddingBottom: 28,
};

  const gridStyle: React.CSSProperties = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fill, minmax(110px, 1fr))", // ←120→110
  gap: 10,
};

  // ✅ 追加：上（ヘッダー/操作）と下（メイン）の分離
const headerBlockStyle: React.CSSProperties = {
  flex: "0 0 auto",
  position: "relative", // ★追加：右上にボタン固定するため
};

const mainAreaStyle: React.CSSProperties = {
  flex: "1 1 auto",
  minHeight: 0,         // ✅ 最重要：これがないと「下までいかない」が起きる
  overflow: "hidden",
  display: "flex",
  flexDirection: "column",
  gap: 12,
};

    // Ctrl+F: BIG_UI_STYLES
  const uiFont = 24;

  const bigLabelStyle: React.CSSProperties = {
    fontSize: uiFont,
    fontWeight: 900,
    lineHeight: 1.1,
  };

  const bigButtonStyle: React.CSSProperties = {
    fontSize: uiFont,
    fontWeight: 900,
    padding: "12px 14px",
    borderRadius: 12,
  };

  const bigSelectStyle: React.CSSProperties = {
    fontSize: uiFont,
    fontWeight: 800,
    padding: "10px 12px",
    borderRadius: 12,
  };

  const bigInputStyle: React.CSSProperties = {
  fontSize: uiFont,
  fontWeight: 800,
  padding: "10px 12px",
  borderRadius: 12,
  minWidth: 140,     // ✅ 220→140（スマホで折れにくく）
  flex: "1 1 220px", // ✅ 追加：空きがあれば伸びる
};

  const bigCheckboxLabelStyle: React.CSSProperties = {
    fontSize: uiFont,
    fontWeight: 800,
    gap: 10,
  };

  function CardTile(p: {
    id: string;
    title: string;
    ownedN: number;
    inDeckN: number;
    maxLimit: number;
    imgSrc: string | null;
    isNew: boolean;

    onAdd: () => void;
    onAddMax: () => void;
    onRemove: () => void;

    addDisabled: boolean;
    addReason?: string;
  }) {
    const clickable = () => setPreviewId(p.id);

    return (
      <div style={{ border: "1px solid #2a2a2a", borderRadius: 12, overflow: "hidden", background: "#0f0f0f" }}>
        <div style={{ position: "relative", height: 150, background: "#0b0b0b" }}>
          {/* 画像クリックで拡大（ボタン以外） */}
          <div onClick={clickable} style={{ cursor: "pointer", width: "100%", height: "100%" }}>
            {p.imgSrc ? (
              <img src={p.imgSrc} alt={p.title} style={{ width: "100%", height: "100%", objectFit: "contain", display: "block" }} />
            ) : (
              <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", opacity: 0.6, fontSize: 12 }}>
                NO IMAGE
              </div>
            )}
          </div>

          {/* NEW 左上 */}
          {p.isNew && (
            <div style={{
              position: "absolute", top: 8, left: 8,
              padding: "2px 8px", borderRadius: 999,
              background: "rgba(255,80,80,0.85)", color: "#111",
              fontSize: 12, fontWeight: 900
            }}>
              NEW
            </div>
          )}

          {/* 右上：デッキ枚数 */}
          <div style={{
            position: "absolute", top: 8, right: 8,
            padding: "2px 8px", borderRadius: 999,
            background: "rgba(0,0,0,0.7)", fontSize: 12, fontWeight: 700
          }}>
            {p.inDeckN}/{p.maxLimit}
          </div>
        </div>

                <div style={{ padding: 8 }}>
          <div
            onClick={clickable}
            style={{ cursor: "pointer", fontWeight: 800, fontSize: 13, lineHeight: 1.2, minHeight: 32 }}
          >
            {p.title}
          </div>

          <div style={{ fontSize: 12, opacity: 0.75, marginTop: 4 }}>
            {props.lang === "en" ? `Deck ${p.inDeckN}` : `デッキ ${p.inDeckN}`}
          </div>

          {/* Ctrl+F: CardTile_buttons_inline */}
          <div style={{ display: "flex", gap: 17, marginTop: 8 }}>
            <button
              type="button"
              style={{ flex: 1 }}
              disabled={p.addDisabled}
              title={p.addReason ?? ""}
              onClick={(e) => {
                e.stopPropagation(); // ← ボタン押下で拡大しない
                p.onAdd();
              }}
            >
              ＋
            </button>

            <button
              type="button"
              style={{ width: 64 }}
              disabled={p.addDisabled}
              title={props.lang === "en" ? "Add up to limit" : "上限まで一括追加"}
              onClick={(e) => {
                e.stopPropagation();
                p.onAddMax();
              }}
            >
              MAX
            </button>

            <button
              type="button"
              style={{ width: 64 }}
              disabled={p.inDeckN <= 0}
              onClick={(e) => {
                e.stopPropagation();
                p.onRemove();
              }}
            >
              －
            </button>
          </div>
        </div>
      </div>
    );
  }

  // 拡大モーダル
  const previewCard = previewId ? (props.allCardsById[previewId] as AnyCard | undefined) : undefined;
  const previewInDeck = previewId ? safeNum(deckCountById[previewId] ?? 0, 0) : 0;
  const previewOwned = previewId ? Math.max(0, safeNum(owned[previewId] ?? 0, 0)) : 0;
  const previewLimit = previewId ? maxCopiesOf(previewId) : 0;
  const previewAddable = previewId ? canAdd(previewId) : { ok: false, reason: "" };
  const previewImg = previewCard
  ? getCardImageSrc({ ...previewCard, id: previewId! }, props.lang)
  : null;

  return (
    <div style={pageStyle}>
      <div style={headerBlockStyle}>

           {/* Ctrl+F: header_title_only */}
      <div style={{ display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
        <h2 style={{ margin: 0, fontSize: 24, fontWeight: 900 }}>{props.lang === "en" ? "Deck Builder" : "デッキ構築"}</h2>
      </div>

            {/* Ctrl+F: deck_controls_big */}
      <div
        style={{
          marginTop: 0,
          display: "flex",
          gap: 0,
          alignItems: "center",
          flexWrap: "wrap",
        }}
      >
        <div style={bigLabelStyle}>
  {props.lang === "en" ? "[Deck]" : "【デッキ】"}
</div>

        <select
          style={bigSelectStyle}
          value={String(deckIndex)}
          onChange={(e) => switchDeck(Number(e.target.value))}
        >
          {decks.slice(0, MAX_DECKS).map((d, i) => (
            <option key={i} value={String(i)}>
              {d?.name ?? `Deck${i + 1}`}
            </option>
          ))}
        </select>

        <button
          style={bigButtonStyle}
          onClick={createNewDeck}
          disabled={decks.length >= MAX_DECKS}
        >
          {props.lang === "en" ? "[New]" : "【新規】"}
        </button>

        {/* ✅ 保存をここへ移動 */}
        <button style={bigButtonStyle} onClick={save}>
          {props.lang === "en" ? "Done" : "戻る"}
        </button>

        <button
          style={bigButtonStyle}
          onClick={deleteCurrentDeck}
          disabled={decks.length <= 1}
        >
          {props.lang === "en" ? "[Delete]" : "【削除】"}
        </button>

        <div style={{ ...bigLabelStyle, marginLeft: 20 }}>{props.lang === "en" ? "[Deck Name]" : "【デッキ名】"}</div>
        <input
          style={bigInputStyle}
          value={deckName}
          onChange={(e) => setDeckName(e.target.value)}
        />

        {/* 右側ブロック（左詰め） + 右端にバトルへ */}
<div
  style={{
    marginLeft: "auto",
    display: "flex",
    gap: 18,
    alignItems: "center",
    flexWrap: "wrap",
    justifyContent: "flex-start",   // ✅ 左詰め
    textAlign: "left",              // ✅ 左詰め
  }}
>
  <label
    style={{
      display: "flex",
      alignItems: "center",
      ...bigCheckboxLabelStyle,
      whiteSpace: "nowrap",         // ✅ ここは折り返さない
    }}
  >
    <input
      type="checkbox"
      style={{ width: 20, height: 20 }}
      checked={showOnlyInDeck}
      onChange={(e) => setShowOnlyInDeck(e.target.checked)}
    />
    {props.lang === "en" ? "Show only cards in deck" : "デッキに入ってるカードだけ表示"}
  </label>

  <div style={{ fontSize: 22, fontWeight: 900, whiteSpace: "nowrap" }}>
    {props.lang === "en"
  ? <>Deck: <b>{deckLen}</b> / 40</>
  : <>デッキ枚数: <b>{deckLen}</b> / 40</>}
  </div>

  <div style={{ fontSize: 22, fontWeight: 900, whiteSpace: "nowrap" }}>
    {props.lang === "en"
  ? <>Card Types: <b>{ownedCardTypes}</b> / {totalCardTypes}</>
  : <>カード種類: <b>{ownedCardTypes}</b> / {totalCardTypes}</>}
  </div>

  {/* ✅ 右端：バトルへ（この行の一番右に来る） */}
  {props.onBattle ? (
    <button
      style={{
        ...bigButtonStyle,
        padding: "14px 18px",
        fontSize: 24,
        whiteSpace: "nowrap",
        marginLeft: "auto",          // ✅ この行の右端へ
        minWidth: 190,
      }}
      onClick={() => setBattleConfirmOpen(true)}
    >
      {props.lang === "en" ? "[To Battle]" : "【バトルへ】"}
    </button>
  ) : null}
</div>

      </div>
      </div> 

        {/* 下：メイン領域（残り高さ） */}
<div style={mainAreaStyle}>
  {/* 所持カード */}
  <div style={panelStyle} ref={ownedPanelRef}>
    <div style={{ fontWeight: 900, marginBottom: 10 }}>
  {props.lang === "en" ? "Owned Cards" : "所持カード"}
</div>
    <div style={gridStyle}>
      {ownedList.map(row => {
        const id = row.id;
        const inDeck = safeNum(deckCountById[id] ?? 0, 0);
        const addable = canAdd(id);
        const maxL = maxCopiesOf(id);
        const img = getCardImageSrc(row.card, props.lang);
        const isNew = props.isCardNew?.(id) ?? false;

        return (
          <CardTile
            key={id}
            id={id}
            title={
  props.lang === "en"
    ? (row.card?.name_en ?? row.card?.name ?? id)
    : (row.card?.name ?? id)
}
            ownedN={row.n}
            inDeckN={inDeck}
            maxLimit={maxL}
            imgSrc={img}
            isNew={isNew}
            addDisabled={!addable.ok}
            addReason={addable.reason}
            onAdd={() => addOne(id)}
            onAddMax={() => addToLimit(id)}
            onRemove={() => removeOne(id)}
          />
        );
      })}
    </div>
  </div>
  <div style={{ fontSize: 12, opacity: 0.85 }}>
    {props.lang === "en"
  ? "※ Deck must contain exactly 40 cards. / MAX adds cards up to the limit."
  : "※ 40枚ちょうどで「保存」してください。/ MAX は一括で追加します。"}
  </div>
</div>

{/* 拡大モーダル（transformの外＝document.bodyに出す） */}
{previewId &&
  createPortal(
    <div
      onClick={() => setPreviewId(null)}
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(0,0,0,0.80)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: isNarrow ? 0 : 16,

        // ✅ transformスケール配下でも最前面を保証
        zIndex: 2147483647,

        // ✅ iOSで変な挙動を抑える（任意だが強い）
        touchAction: "none",
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          width: isNarrow ? "100vw" : "min(900px, 96vw)",
          height: isNarrow ? "100dvh" : "min(760px, 92dvh)",
          borderRadius: isNarrow ? 0 : 16,
          border: isNarrow ? "none" : "1px solid #333",
          background: "#101010",
          overflow: "hidden",
          boxSizing: "border-box",
          display: "flex",
          flexDirection: "column",
          color: "#fff",

          position: "relative", 
          paddingTop: isNarrow ? "env(safe-area-inset-top)" : undefined,
          paddingBottom: isNarrow ? "env(safe-area-inset-bottom)" : undefined,
        }}
      >

{/* ✅ 常時：右上に閉じるボタンを重ねる（ヘッダー無しで最大表示） */}
<button
  onClick={() => setPreviewId(null)}
  style={{
    position: "absolute",
    top: "calc(env(safe-area-inset-top) + 10px)",
    right: "calc(env(safe-area-inset-right) + 10px)",
    zIndex: 2,
    padding: "10px 12px",
    borderRadius: 999,
    fontWeight: 900,
    background: "rgba(0,0,0,0.65)",
    color: "#fff",
    border: "1px solid rgba(255,255,255,0.20)",
    WebkitTapHighlightColor: "transparent",
    cursor: "pointer",
  }}
>
  {props.lang === "en" ? "Close" : "閉じる"}
</button>

        {/* ✅ スマホ用：右上に閉じるボタンを重ねる（カード名は出さない） */}
        {isNarrow ? (
          <button
            onClick={() => setPreviewId(null)}
            style={{
              position: "absolute",
              top: "calc(env(safe-area-inset-top) + 10px)",
              right: "calc(env(safe-area-inset-right) + 10px)",
              zIndex: 2,
              padding: "10px 12px",
              borderRadius: 999,
              fontWeight: 900,
              background: "rgba(0,0,0,0.65)",
              color: "#fff",
              border: "1px solid rgba(255,255,255,0.20)",
              WebkitTapHighlightColor: "transparent",
            }}
          >
            {props.lang === "en" ? "Close" : "閉じる"}
          </button>
        ) : null}

        {/* 本体 */}
        <div
          style={{
            flex: "1 1 auto",
            minHeight: 0,
            padding: isNarrow ? 10 : 12,
            boxSizing: "border-box",
            display: "flex",
            flexDirection: "column",
            gap: 12,
          }}
        >
          {/* 画像（最大領域） */}
          <div
            style={{
              flex: "1 1 auto",
              minHeight: 0,
              borderRadius: isNarrow ? 10 : 12,
              overflow: "hidden",
              border: "1px solid #2a2a2a",
              background: "#0b0b0b",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {previewImg ? (
              <img
                src={previewImg}
                alt={
  props.lang === "en"
    ? (previewCard?.name_en ?? previewCard?.name ?? previewId)
    : (previewCard?.name ?? previewId)
}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "contain",
                  display: "block",
                }}
                onError={(e) => {
                  (e.currentTarget as HTMLImageElement).src = withBase(MISSING_REL);
                }}
              />
            ) : (
              <div style={{ opacity: 0.6 }}>NO IMAGE</div>
            )}
          </div>

          {/* ✅ 画像の上に情報（左下）を重ねる：常時表示（スマホでも消さない） */}
<div
  onClick={(e) => e.stopPropagation()}
  style={{
    position: "absolute",
    left: "calc(env(safe-area-inset-left) + 12px)",
    bottom: "calc(env(safe-area-inset-bottom) + 12px)",
    zIndex: 4,
    padding: "6px 10px",
    borderRadius: 12,
    background: "rgba(0,0,0,0.55)",
    border: "1px solid rgba(255,255,255,0.18)",
    fontSize: 16,
    fontWeight: 800,
    color: "#fff",
    pointerEvents: "auto",
    userSelect: "none",
    WebkitTapHighlightColor: "transparent",
  }}
>
  {props.lang === "en"
  ? <>Deck <b>{previewInDeck}</b> / Limit <b>{previewLimit}</b></>
  : <>デッキ <b>{previewInDeck}</b> / 上限 <b>{previewLimit}</b></>}
</div>

{/* ✅ 画像の上に操作ボタン（右下）を重ねる：スマホでも常時 */}
<div
  onClick={(e) => e.stopPropagation()}
  style={{
    position: "absolute",
    // ✅ 右端固定
    right: "calc(env(safe-area-inset-right) + 12px)",
    bottom: "calc(env(safe-area-inset-bottom) + 12px)",
    zIndex: 4,

    display: "flex",
    justifyContent: "flex-end", // ✅ 右寄せ
    gap: 12,
    pointerEvents: "auto",

    // ✅ 右下に“まとまり”として置く（幅は中身に合わせる）
    width: "fit-content",
    maxWidth: "calc(100% - 24px)",
  }}
>
  <button
    disabled={!previewAddable.ok}
    title={previewAddable.reason ?? ""}
    onClick={(e) => {
      e.stopPropagation();
      addOne(previewId);
    }}
    style={{
      fontSize: 23,
      fontWeight: 900,
      padding: "10px 14px",
      whiteSpace: "nowrap",
      borderRadius: 14,
      background: "rgba(0,0,0,0.60)",
      color: "#fff",
      border: "1px solid rgba(255,255,255,0.20)",
      WebkitTapHighlightColor: "transparent",
      cursor: "pointer",
    }}
  >
    ＋
  </button>

  <button
    disabled={!previewAddable.ok}
    onClick={(e) => {
      e.stopPropagation();
      addToLimit(previewId);
    }}
    style={{
      fontSize: 21,
      fontWeight: 900,
      padding: "10px 14px",
      whiteSpace: "nowrap",
      borderRadius: 14,
      background: "rgba(0,0,0,0.60)",
      color: "#fff",
      border: "1px solid rgba(255,255,255,0.20)",
      WebkitTapHighlightColor: "transparent",
      cursor: "pointer",
    }}
  >
    MAX
  </button>

  <button
    disabled={previewInDeck <= 0}
    onClick={(e) => {
      e.stopPropagation();
      removeOne(previewId);
    }}
    style={{
      fontSize: 23,
      fontWeight: 900,
      padding: "10px 14px",
      whiteSpace: "nowrap",
      borderRadius: 14,
      background: "rgba(0,0,0,0.60)",
      color: "#fff",
      border: "1px solid rgba(255,255,255,0.20)",
      WebkitTapHighlightColor: "transparent",
      cursor: "pointer",
    }}
  >
    －
  </button>
</div>
        </div>
      </div>
    </div>,
    document.body
  )}

      {/* Ctrl+F: battle_confirm_overlay */}
{battleConfirmOpen && (
  <div
    onClick={() => setBattleConfirmOpen(false)}
    style={{
      position: "fixed",
      inset: 0,
      background: "rgba(0,0,0,0.6)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      padding: 14,
      zIndex: 10000,
    }}
  >
    <div
      onClick={(e) => e.stopPropagation()}
      style={{
        width: "min(720px, 96vw)",
        border: "1px solid #333",
        borderRadius: 16,
        background: "#101010",
        padding: 14,
      }}
    >
      <div style={{ fontSize: 25, fontWeight: 900, marginBottom: 10 }}>
        {props.lang === "en"
  ? "Move to battle. Continue?"
  : "バトルへ移動します。よろしいですか？"}
      </div>

      <div style={{ display: "flex", gap: 10 }}>
  <button
    style={{ flex: 1, fontSize: 35, padding: "12px 14px" }}
    disabled={battleConfirmBusy}
    onClick={() => setBattleConfirmOpen(false)}
  >
    {props.lang === "en" ? "No" : "いいえ"}
  </button>

  <button
    style={{ flex: 1, fontSize: 35, padding: "12px 14px" }}
    disabled={battleConfirmBusy}
    onClick={() => {
      if (battleConfirmBusy) return;
      setBattleConfirmBusy(true);

      // 40枚チェックを通った時だけ進む
      const ok = save();
      if (!ok) {
        setBattleConfirmBusy(false);
        return;
      }

      setBattleConfirmOpen(false);
      props.onBattle?.(0);
      setBattleConfirmBusy(false);
    }}
  >
    {props.lang === "en" ? "Yes (Start Battle)" : "はい（バトルへ）"}
  </button>
</div>
    </div>
  </div>
)}
    </div>
  );
}
