import React, { useMemo, useState, useEffect, useRef } from "react";
import * as XLSX from "xlsx";
import { getStage } from "../config/stages";
import { cardImagePathByType, MISSING_REL, BACK_REL, withBase } from "./assets";
import { createPortal } from "react-dom";

import type { Organ } from "../types/game";
import { getOrganLabel } from "../types/game";

type Card = any;
type Player = any;
type Game = any;

// ★ 安全スイッチ（消さずにOFFにできる）
const FEATURES = {
  helpXlsx: true,
  tutorial: true,
  flashPortal: true,     // これを false にすれば createPortal 演出だけ止められる
  se: true,
} as const;

const hasTag = (c: any, tag: string): boolean => {
  const tags = c?.tags;
  return Array.isArray(tags) && tags.includes(tag);
};

// ★ 追加：field の臓器スロットを必ず初期化する（UI/ロジック両対応）
function ensureFieldSlots(p: any, organs: Organ[]) {
  if (!p) return;
  p.field = (p.field ?? {}) as any;

  for (const organ of organs) {
    const slot = p.field[organ];
    if (!slot) {
      p.field[organ] = { infections: [], states: [] };
      continue;
    }
    if (!Array.isArray(slot.infections)) slot.infections = [];
    if (!Array.isArray(slot.states)) slot.states = [];
  }
}

// 臓器アイコン
const IMAGES_ORG: Record<string, string> = {
  "肺・気管支": withBase("organs/肺・気管支.webp"),
  "皮膚": withBase("organs/皮膚.webp"),
  "耳・鼻": withBase("organs/耳・鼻.webp"),
  "眼": withBase("organs/眼.webp"),
  "咽頭・頸部": withBase("organs/咽頭・頸部.webp"),
  "心臓": withBase("organs/心臓.webp"),
  "血液": withBase("organs/血液.webp"),
  "骨/関節/筋肉": withBase("organs/骨・関節・筋肉.webp"),
  "生殖器": withBase("organs/生殖器.webp"),
  "中枢神経": withBase("organs/中枢神経.webp"),
  "腸管": withBase("organs/腸管.webp"),
  "尿路": withBase("organs/尿路.webp"),
  "肝胆道": withBase("organs/肝胆道.webp"),
};

// ★ ESBL アイコン表示対象の菌ID（ロジック側 ESBL_TARGETS と揃える）
const ESBL_UI_TARGET_IDS = new Set<string>([
  "ECOLI", // 大腸菌
  "KLEB",  // クレブシエラ
  "SERR",  // セラチア
  "ENB",   // エンテロバクター
  "PROT",  // プロテウス
]);

// ★ ヘルプxlsx（public/help/ に置く）
const ABX_SENSITIVITY_XLSX = (lang: Lang) =>
  withBase(
    lang === "en"
      ? "help/en/abx_sensitivity.xlsx"
      : "help/abx_sensitivity.xlsx"
  );

const INFECTION_ORGANS_XLSX = (lang: Lang) =>
  withBase(
    lang === "en"
      ? "help/en/infection_organs.xlsx"
      : "help/infection_organs.xlsx"
  );

// ★ チュートリアル画像（例: tutorial1〜12）
const TUTORIAL_IMGS = (lang: Lang) => [
  withBase(lang === "en" ? "help/en/tutorial1.webp" : "help/tutorial1.webp"),
  withBase(lang === "en" ? "help/en/tutorial2.webp" : "help/tutorial2.webp"),
  withBase(lang === "en" ? "help/en/tutorial3.webp" : "help/tutorial3.webp"),
  withBase(lang === "en" ? "help/en/tutorial4.webp" : "help/tutorial4.webp"),
  withBase(lang === "en" ? "help/en/tutorial5.webp" : "help/tutorial5.webp"),
  withBase(lang === "en" ? "help/en/tutorial6.webp" : "help/tutorial6.webp"),
  withBase(lang === "en" ? "help/en/tutorial7.webp" : "help/tutorial7.webp"),
  withBase(lang === "en" ? "help/en/tutorial8.webp" : "help/tutorial8.webp"),
  withBase(lang === "en" ? "help/en/tutorial9.webp" : "help/tutorial9.webp"),
  withBase(lang === "en" ? "help/en/tutorial10.webp" : "help/tutorial10.webp"),
  withBase(lang === "en" ? "help/en/tutorial11.webp" : "help/tutorial11.webp"),
  withBase(lang === "en" ? "help/en/tutorial12.webp" : "help/tutorial12.webp"),
];

const BGM_BATTLE = withBase("bgm/battle.mp3");
const BGM_WIN = withBase("bgm/win.wav");
const BGM_LOSE = withBase("bgm/lose.wav");

// ★ 抗菌薬発動時のSE（public/se/abx_effect.wav に配置する）
const ABX_SE_PATH = withBase("se/abx_effect.wav");

// ★ 追加：その他 SE
const SE_SELECT = withBase("se/select.wav");           // 手札をクリックしたとき
const SE_INFECTION = withBase("se/infection.wav"); // 感染カードを出したとき
const SE_SEVERITY = withBase("se/severity.wav");
const SE_BLOCK = withBase("se/block.wav");             // ワクチン／アレルギー／病原体隔離などでブロックされたとき
const SE_ASSIST = withBase("se/assist.wav");           // アシストカード使用時
const SE_INTRO = withBase("se/intro.wav"); // 「〇〇が現れた！」用
const SE_WIN_SE = withBase("se/win.wav");  // 勝利SE
const SE_LOSE_SE = withBase("se/lose.wav"); // 敗北SE
const SE_DRAW = withBase("se/draw.mp3"); 

// ========== 小物UI ==========
const Gauge: React.FC<{ value: number; max?: number; label?: string }> = ({
  value,
  max = 10,
  label,
}) => {
  const w = Math.max(0, Math.min(100, (value / max) * 100));
  return (
    <div className="w-full">
      {label && <div className="text-[11px] mb-0.5 opacity-70">{label}</div>}
      <div className="w-full h-3 bg-slate-200 rounded-full overflow-hidden">
        <div className="h-3 bg-emerald-500" style={{ width: `${w}%` }} />
      </div>
    </div>
  );
};

const ModalBase: React.FC<{
  open: boolean;
  onClose: () => void;
  maxW?: string;
  children: React.ReactNode;
  panelClassName?: string;
  backdropClassName?: string;

  // ★追加：スマホはフルスクリーンにする
  fullscreenOnMobile?: boolean;
}> = ({
  open,
  onClose,
  children,
  maxW = "max-w-3xl",
  panelClassName,
  backdropClassName,
  fullscreenOnMobile = false,
}) => {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50">
      <div
        className={`absolute inset-0 ${backdropClassName ?? "bg-black/40"}`}
        onClick={onClose}
      />

      {/* ★ ここを“常に上寄せ”から変更。フルスクリーン時は中央寄せ不要 */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div
          className={[
            "relative bg-white shadow-xl",
            // ★ フルスクリーン（スマホ優先）
            fullscreenOnMobile
  ? "w-[100vw] h-[100dvh] md:w-[92vw] md:h-[90dvh] md:rounded-2xl"
  : `w-[96vw] ${maxW} max-h-[117dvh] rounded-2xl`, //手札クリック縦幅
            // ★フルスクリーン時は padding を中で制御する（ここでは入れない）
            fullscreenOnMobile ? "" : "p-4 overflow-auto",
            panelClassName ?? "",
          ].join(" ")}
          style={{
            // ★ iPhoneのセーフエリア対策（効く環境だけ）
            paddingTop: fullscreenOnMobile ? "env(safe-area-inset-top)" : undefined,
            paddingBottom: fullscreenOnMobile ? "env(safe-area-inset-bottom)" : undefined,
          }}
          onClick={(e) => e.stopPropagation()} // 背景クリックで閉じるのを中で止める
        >
          <button
            onClick={onClose}
            className="absolute right-2 top-2 z-10 rounded-full w-12 h-12 grid place-content-center bg-slate-100 hover:bg-slate-200"
            aria-label="Close"
          >
            ×
          </button>

          {children}
        </div>
      </div>
    </div>
  );
};

const SheetGrid: React.FC<{
  data: (string | number | null | undefined)[][];
  stickyHeaderRows?: number;
  stickyLeftCols?: number;
  lang: Lang;
}> = ({ data, stickyHeaderRows = 1, stickyLeftCols = 1, lang }) => {
if (!data || data.length === 0) {
  return (
    <div className="text-sm opacity-70">
      {lang === "en" ? "No data available." : "データが空です。"}
    </div>
  );
}

  const rows = data.length;
  const cols = Math.max(1, ...data.map((r) => r.length));

  // ★ 列ごとの幅(px)を内容から推定して決める（stickyが壊れないように固定幅にする）
  const colWidths = useMemo(() => {
    const maxRowsToScan = Math.min(rows, 200); // 重すぎ防止
    const widths: number[] = Array(cols).fill(80);

    for (let c = 0; c < cols; c++) {
      let maxLen = 0;
      for (let r = 0; r < maxRowsToScan; r++) {
        const v = data[r]?.[c];
        const s = v == null ? "" : String(v);
        maxLen = Math.max(maxLen, s.length);
      }

      // 1文字あたりざっくり 8px + 余白
      let w = Math.round(maxLen * 8 + 24);

      // 左の固定列は少し広めに下限を上げる（菌名などが多い）
      const minW = c < stickyLeftCols ? 160 : 72;

      // 無限に広がらないよう上限も設定（好みで調整）
      const maxW = c < stickyLeftCols ? 360 : 220;

      w = Math.max(minW, Math.min(maxW, w));
      widths[c] = w;
    }
    return widths;
  }, [data, rows, cols, stickyLeftCols]);

  // ★ 左固定列の left オフセット（可変幅対応）
  const leftOffsets = useMemo(() => {
    const off: number[] = [];
    let acc = 0;
    for (let c = 0; c < stickyLeftCols; c++) {
      off[c] = acc;
      acc += colWidths[c] ?? 0;
    }
    return off;
  }, [colWidths, stickyLeftCols]);

  const getStickyStyle = (r: number, c: number): React.CSSProperties => {
    const style: React.CSSProperties = {};
    const isHeader = r < stickyHeaderRows;
    const isLeft = c < stickyLeftCols;

    if (isHeader) {
      style.position = "sticky";
      style.top = 0;
      style.zIndex = 5;
    }
    if (isLeft) {
      style.position = "sticky";
      style.left = leftOffsets[c] ?? 0;
      style.zIndex = isHeader ? 7 : 6;
    }
    if (isHeader && isLeft) style.zIndex = 8;

    // ★ ここが重要：列幅を固定する
    style.width = colWidths[c];
    style.minWidth = colWidths[c];
    style.maxWidth = colWidths[c];

    return style;
  };

  const getCellClass = (r: number, c: number) => {
    const isHeader = r < stickyHeaderRows;
    const isLeft = c < stickyLeftCols;

    // ★ overflow-hidden / text-ellipsis を消す（文字を殺さない）
    return (
      "border border-slate-200 text-[12px] px-2 h-7 whitespace-nowrap " +
      (isHeader ? "bg-slate-100 font-semibold " : "bg-white ") +
      (isLeft ? "bg-slate-50 " : "")
    );
  };

  return (
    <div className="max-h-[75vh] overflow-auto border rounded-lg bg-white">
      <table
  className="border-separate border-spacing-0 text-xs"
  style={{ tableLayout: "fixed", width: "max-content" }}
>
  <colgroup>
    {colWidths.map((w, i) => (
      <col key={i} style={{ width: w }} />
    ))}
  </colgroup>
  <tbody>
          {Array.from({ length: rows }).map((_, r) => (
            <tr key={r}>
              {Array.from({ length: cols }).map((__, c) => {
                const v = data[r]?.[c];
                const text = v == null ? "" : String(v);
                return (
                  <td
                    key={c}
                    className={getCellClass(r, c)}
                    style={getStickyStyle(r, c)}
                    title={text}
                  >
                    {text}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

const CardThumb: React.FC<{
  card: any;
  size?: number;
  faceDown?: boolean;
  title?: string;
  lang: Lang;
}> = ({ card, size = 96, faceDown = false, title, lang }) => {
  const rel = faceDown ? BACK_REL : cardImagePathByType(card, lang);
  const src = withBase(rel);

  const safeTitle =
  faceDown
    ? undefined
    : (title ?? (lang === "en" ? card?.name_en ?? card?.name : card?.name));
  const displayName =
  lang === "en" ? (card?.name_en ?? card?.name) : card?.name;

const safeAlt = faceDown ? "facedown card" : (displayName ?? "card");

  const style: React.CSSProperties = {
    width: size,
    height: Math.round(size * 1.45),
    objectFit: "contain",
    display: "block",
    borderRadius: 8,
  };

  return (
    <img
  src={src}
  style={style}
  title={safeTitle}
  alt={safeAlt}
  loading="lazy"
  decoding="async"
  draggable={false}
  onError={(e) => {
    (e.currentTarget as HTMLImageElement).src = withBase(MISSING_REL);
  }}
/>
  );
};

// ==============================
// ✅ スマホ横でも「実表示サイズ」を取る（100vhズレ対策）
// ==============================
function useVisualViewportSize() {
  const [size, setSize] = React.useState(() => {
    const vv = window.visualViewport;
    return {
      vw: vv?.width ?? window.innerWidth,
      vh: vv?.height ?? window.innerHeight,
    };
  });

  React.useEffect(() => {
    const vv = window.visualViewport;

    const onResize = () => {
      setSize({
        vw: vv?.width ?? window.innerWidth,
        vh: vv?.height ?? window.innerHeight,
      });
    };

    onResize();
    vv?.addEventListener("resize", onResize);
    window.addEventListener("resize", onResize);

    return () => {
      vv?.removeEventListener("resize", onResize);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return size;
}

const CardZoomModal: React.FC<{
  open: boolean;
  card: Card | null;
  canActivate?: boolean;
  onActivate?: () => void;
  onClose: () => void;
  lang: Lang;
}> = ({ open, card, canActivate = false, onActivate, onClose, lang }) => {
  if (!open || !card) return null;

  const src = withBase(cardImagePathByType(card, lang));

  // ✅ “実表示”の幅・高さ（スマホ横のvhズレ対策）
  const { vw, vh } = useVisualViewportSize();

  // ✅ 上下の安全マージン（×ボタン＋下ボタン分）
  //   ここは「絶対に見切れない」ために余裕を取る
  const TOP_PAD = 56; // ×ボタン周り
  const BOTTOM_PAD = canActivate ? 104 : 44; // 発動ボタンがある時は多め
  const SIDE_PAD = 6;

  const ASPECT = 1.45; // height = width * 1.45
  const isLandscape = vw > vh;

  // まず「横幅で最大」を作る
  const maxWByVW = Math.max(120, Math.floor(vw - SIDE_PAD * 2));

  // 次に「縦に収めたい上限（縦画面だけ厳守）」を作る
// ★ 追加：縦を少し短くするための安全マージン
const EXTRA_SAFE_MARGIN = 40; // 40→短くなる。もっと短くしたければ 60/80 に。

const maxHByVH = Math.max(
  120,
  Math.floor(vh - TOP_PAD - BOTTOM_PAD - EXTRA_SAFE_MARGIN)
);
const maxWByVH = Math.max(120, Math.floor(maxHByVH / ASPECT));

  // 横画面は “vw優先”。縦画面は “vh優先”。
  const SCALE = 0.8; // 0.85〜0.95あたりで調整
const maxImgW = Math.floor(
  (isLandscape ? maxWByVW : Math.min(maxWByVW, maxWByVH)) * SCALE
);

    return (
    <div
      onClick={onClose}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 999999,
        background: "rgba(0,0,0,0.86)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        paddingTop: "env(safe-area-inset-top)",
        paddingBottom: "env(safe-area-inset-bottom)",
        paddingLeft: "env(safe-area-inset-left)",
        paddingRight: "env(safe-area-inset-right)",
        overscrollBehavior: "none",
        touchAction: "manipulation",
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          width: "100%",
          height: "100%",
          position: "relative",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          overflow: "hidden", // ★ 画面全体はスクロールさせない（ボタンを固定する）
        }}
      >
        {/* × */}
        <button
          onClick={onClose}
          style={{
            position: "absolute",
            top: 10,
            right: 10,
            zIndex: 3,
            width: 44,
            height: 44,
            borderRadius: 12,
            border: "none",
            background: "rgba(0,0,0,0.55)",
            color: "#fff",
            fontSize: 30,
          }}
          aria-label="Close"
        >
          ×
        </button>

        {/* 画像エリア（ここだけスクロールOK） */}
<div
  style={{
    flex: 1,
    width: "100%",
    overflowY: "auto",
    overflowX: "hidden",

    // ★ ここが重要：中央寄せをやめて “上から”
    display: "block",

    // ★ ×ボタンの下に画像が潜らないように余白を確保
    paddingTop: TOP_PAD, // 56
    paddingBottom: canActivate ? 72 : 12,

    WebkitOverflowScrolling: "touch", // iOSの慣性スクロール
  }}
>
  <img
    src={src}
    alt={lang === "en" ? (card.name_en ?? card.name) : card.name}
    onError={(e) => {
      (e.currentTarget as HTMLImageElement).src = withBase(MISSING_REL);
    }}
    style={{
      display: "block",
      margin: "0 auto", // 横だけ中央寄せ
      height: "auto",
      width: "auto",
      maxWidth: maxImgW,
      maxHeight: isLandscape ? undefined : maxHByVH,
      objectFit: "contain",
      borderRadius: 16,
    }}
  />
</div>

        {/* 下ボタン（下固定。絶対に見える） */}
        {canActivate && onActivate && (
          <div
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              bottom: 0,
              zIndex: 2,
              padding: "12px 12px calc(12px + env(safe-area-inset-bottom))",
              display: "flex",
              justifyContent: "center",
              background: "linear-gradient(to top, rgba(0,0,0,0.65), rgba(0,0,0,0))",
              pointerEvents: "auto",
            }}
          >
            <button
              onClick={onActivate}
              style={{
                width: "min(520px, 92vw)",
                padding: "14px 18px",
                borderRadius: 14,
                fontWeight: 900,
                fontSize: 16,
                border: "none",
                background: "#4f46e5",
                color: "#fff",
              }}
            >
              {lang === "en" ? "Activate this card" : "このカードを発動"}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

// ========== モーダル：手札 ==========
const HandModal: React.FC<{
  open: boolean;
  card: Card | null;
  placeMode: "infection" | "state_mix" | "severity";
  organs: Organ[];
  isInit: boolean;
  lang: Lang;
  canPlaceInfection: (
    p: Player,
    c: Card | null,
    o: Organ,
    opt?: { ignoreCost?: boolean }
  ) => { ok: boolean; reason?: string };
  canPlaceStateMix: (
    p: Player,
    c: Card,
    o: Organ
  ) => { ok: boolean; reason?: string };
  canPlaceSeverity: (
    p: Player,
    c: Card,
    o: Organ
  ) => { ok: boolean; reason?: string };
  canPlaceSeverityGlobal: (p: Player, c: Card) => {
    ok: boolean;
    reason?: string;
  };
  isSeverity: (c: Card | null | undefined) => boolean;
  isOrganTargetedSeverity: (c: Card | null | undefined) => boolean;
  me: Player;
  onPlayInfection: (o: Organ, opts?: { ignoreCost?: boolean }) => void;
  onPlaceStateMix: (o: Organ) => void;
  onPlaceSeverity: (o?: Organ) => void;
  onSubmitAssistOrOther?: () => void;
  onClose: () => void;
}> = ({
  open,
  card,
  placeMode,
  organs,
  isInit,
  lang,
  canPlaceInfection,
  canPlaceStateMix,
  canPlaceSeverity,
  canPlaceSeverityGlobal,
  isSeverity,
  isOrganTargetedSeverity,
  me,
  onPlayInfection,
  onPlaceStateMix,
  onPlaceSeverity,
  onSubmitAssistOrOther,
  onClose,
}) => {
  if (!open || !card) return null;

  const isInf = card.type === "infection";
  const isState = card.type === "state";
  const isAssist = card.type === "assist";
  const isAbx = card.type === "antibiotic";
  const isAllergy = (c: any) =>
    c?.type === "state" &&
    ((c?.subtype === "allergy") || String(c?.id ?? "").startsWith("ALLERGY_"));

// ★ アシストカード用：必要コストと使用可否
const assistCost = isAssist ? (card.cost ?? 0) : 0;
const isTebeCat = card.id === "ASSIST_TBCAT";

const canUseAssist =
  isAssist
    ? (!isTebeCat && (me.cost ?? 0) >= assistCost)
    : true;

  // ★ 重症化っぽい判定（外部関数が死んでもUIは死なない）
const isSeverityLike = (c: any): boolean => {
  if (!c) return false;
  const id = String(c.id ?? "");
  const subtype = String(c.subtype ?? "");
  if (id === "STATE_MIX") return false;

  // 通常の重症化
  if (subtype === "severity") return true;
  if (id.startsWith("SEV_")) return true;

  return false;
};

const isSevFlag =
  isSeverityLike(card) ||
  isSeverity(card) ||
  isOrganTargetedSeverity(card);

  const isOrganSevFlag =
    isOrganTargetedSeverity(card) ||
    ["SEV_ABSCESS", "SEV_ESBL", "SEV_CARBAPENEMASE"].includes(
      String(card?.id ?? "")
    );

const renderOrganButtons = (
    kind: "infection" | "state_mix" | "severity"
  ) => {
    const list = organs.filter((o) => {
      if (kind === "infection") return true;
      const intent =
        kind === "state_mix"
          ? canPlaceStateMix(me, card, o)
          : canPlaceSeverity(me, card, o);
      return intent.ok;
    });

    // ===== 表示パラメータ（ここだけ触ればUI調整できる）=====
    const ORGAN_BTN_W = 200;
    const ORGAN_ICON = 32;

    // “縦が埋まったら次の列” を grid で再現するための高さ設計
    const COL_MAX_H = 280;      // ボタン群の表示上限（縦スクロール禁止）
    const ROW_GAP = 8;          // 行間
    const BTN_H = 46;           // ボタン高さ（概算でOK：padding込み想定）
    const rowsPerCol = Math.max(
      1,
      Math.floor((COL_MAX_H + ROW_GAP) / (BTN_H + ROW_GAP))
    );

    // 横に伸びたら横スクロール（縦スクロールは禁止）
    return (
      <div
        className="mt-2"
        style={{
          height: COL_MAX_H,
          overflowX: "auto",
          overflowY: "hidden",
        }}
      >
        <div
          style={{
            display: "grid",
            gridAutoFlow: "column", // ★ 重要：列方向に増やす（縦→次の列）
            gridTemplateRows: `repeat(${rowsPerCol}, ${BTN_H}px)`,
            gridAutoColumns: `${ORGAN_BTN_W}px`,
            columnGap: 12,
            rowGap: ROW_GAP,
            width: "max-content",
            paddingRight: 4,
          }}
        >
          {list.map((o) => (
            <button
  key={o}
  type="button"
  onClick={() => {
    if (kind === "infection") onPlayInfection(o, { ignoreCost: isInit });
    else if (kind === "state_mix") onPlaceStateMix(o);
    else onPlaceSeverity(o);
    onClose();
  }}
  className="flex items-center gap-2 px-2 rounded border text-sm bg-white hover:shadow"
  style={{
    width: ORGAN_BTN_W,
    height: BTN_H,
  }}
  title={getOrganLabel(o, lang)}
>
  <img
    src={IMAGES_ORG[o] || withBase("organs/unknown.webp")}
    alt={getOrganLabel(o, lang)}
    style={{ width: ORGAN_ICON, height: ORGAN_ICON, objectFit: "contain" }}
  />
  <span className="truncate">{getOrganLabel(o, lang)}</span>
</button>
          ))}
        </div>
      </div>
    );
  };

  return (
    <ModalBase
  open={open}
  onClose={onClose}
  maxW="max-w-3xl"
  panelClassName="bg-white"
>
      <div className="grid grid-cols-[320px_minmax(0,1fr)] gap-4 items-start">
        <div>
          <CardThumb card={card} size={300} lang={lang} />
          
        </div>
        <div>
          {isInf && (
            <div>
              <div className="font-semibold">
  {lang === "en" ? "Select an organ to infect" : "感染先の臓器を選択"}
</div>
              {renderOrganButtons("infection")}
            </div>
          )}
          {!isInf && placeMode === "state_mix" && (
            <div>
              <div className="font-semibold">
  {lang === "en" ? "Select an organ for mixed infection" : "混合感染を置く臓器"}
</div>
              {renderOrganButtons("state_mix")}
            </div>
          )}
          {isState && isSevFlag && (
            <div>
              {isOrganSevFlag ? (
                <div>
                  <div className="font-semibold">
  {lang === "en" ? "Severity (organ placement)" : "重症化（臓器設置）"}
</div>
                  {renderOrganButtons("severity")}
                </div>
              ) : (
                <div>
                  <div className="font-semibold mb-2">
                    <div className="font-semibold mb-2">
  {lang === "en" ? "Place this in the severity zone" : "重症化ゾーンに置きます"}
</div>
                  </div>
                  {(() => {
                    const g = canPlaceSeverityGlobal(me, card);
                    return (
                      <button
                        disabled={!g.ok}
                        title={g.ok ? "" : g.reason ?? (lang === "en" ? "Unavailable" : "不可")}
                        onClick={() => {
                          if (!g.ok) return;
                          onPlaceSeverity();
                          onClose();
                        }}
                        className={`px-3 py-2 rounded border text-sm ${
                          g.ok
                            ? "bg-white hover:shadow"
                            : "bg-slate-100 opacity-50"
                        }`}
                      >
                        {lang === "en" ? "Place in severity zone" : "重症化ゾーンに置く"}
                      </button>
                    );
                  })()}
                </div>
              )}
            </div>
          )}
{(isAssist || isAbx || isAllergy(card)) && (
  <div className="space-y-2 mt-3">
    <div className="font-semibold">
      {isAssist
  ? (lang === "en"
      ? "Use this assist card?"
      : "このアシストカードを使用しますか？")
  : isAbx
  ? (lang === "en"
      ? "Set this antibiotic face-down? (activation is delayed)"
      : "この抗菌薬カードを伏せますか？（発動は遅延）")
  : (lang === "en"
      ? "Set this allergy card face-down? (auto-reacts to ABX)"
      : "このアレルギーカードを伏せますか？（ABXに自動反応）")}
    </div>

    <button
      onClick={() => {
        // ★ アシスト：てべ猫 or コスト不足は押しても何もしない
        if (isAssist && (isTebeCat || !canUseAssist)) return;

        onSubmitAssistOrOther?.();
        onClose();
      }}
      disabled={isAssist && (isTebeCat || !canUseAssist)}
      className={
        "px-3 py-2 rounded text-sm " +
        (isAssist
          ? !(isTebeCat || !canUseAssist)
            ? "bg-teal-600 text-white"
            : "bg-slate-300 text-slate-500 cursor-not-allowed"
          : "bg-teal-600 text-white")
      }
    >
      {isAssist
  ? isTebeCat
    ? (lang === "en" ? "Cannot use this" : "これは使えません")
    : canUseAssist
    ? (lang === "en" ? "Use" : "使う")
    : (lang === "en" ? "Unavailable" : "使えない")
  : isAbx
  ? (lang === "en" ? "Set face-down (ABX)" : "伏せる（ABX）")
  : (lang === "en" ? "Set face-down (Allergy)" : "伏せる（アレルギー）")}
    </button>

    {/* ★ てべ猫メッセージ（ダサい「観賞用」禁止） */}
    {isAssist && isTebeCat && (
      <div className="text-[11px] text-slate-600 mt-1">
        ※ てべ猫は発動できないカードです
      </div>
    )}

    {/* ★ コスト不足メッセージ（てべ猫には出さない） */}
    {isAssist && !isTebeCat && !canUseAssist && (
      <div className="text-[11px] text-red-600 mt-1">
  {lang === "en"
    ? `Not enough cost. Required: ${assistCost} / Current: ${me.cost ?? 0}`
    : `コストが足りません（必要: ${assistCost} / 現在: ${me.cost ?? 0}）`}
</div>
    )}
  </div>
)}
        </div>
      </div>
    </ModalBase>
  );
};

// ========== モーダル：伏せ ==========
const FacedownModal: React.FC<{
  open: boolean;
  facedown: Card[];
  onSelectActivate: (index: number) => void;
  onZoomCard: (card: Card, index: number) => void;
  onClose: () => void;
  lang: Lang;
}> = ({ open, facedown, onSelectActivate, onZoomCard, onClose, lang  }) => (
  <ModalBase open={open} onClose={onClose}>
    <div>
      <div className="font-semibold mb-2">{lang === "en" ? "Face-down cards" : "伏せカード一覧"}</div>
      {facedown.length === 0 ? (
        <div className="text-sm opacity-70">
  {lang === "en" ? "There are no face-down cards." : "伏せカードはありません。"}
</div>
      ) : (
        <div
  className="flex flex-nowrap gap-3 overflow-x-auto overflow-y-auto pb-2"
  onWheelCapture={(e) => {
    // PCホイールでも横スクロールさせる（縦に逃がさない）
    e.preventDefault();
    e.stopPropagation();
    const el = e.currentTarget as HTMLDivElement;
    el.scrollLeft += e.deltaY;
  }}
  style={{
    WebkitOverflowScrolling: "touch",
    overscrollBehaviorX: "contain",
    overscrollBehaviorY: "none",
  }}
>
  {facedown.map((c: Card, i: number) => {
    const isActivatable = c.type === "antibiotic";
    return (
      <div key={i} className="flex flex-col items-center gap-1 shrink-0">
        <button
          onClick={() => onZoomCard(c, i)}
          className="border rounded bg-slate-50 p-1 hover:shadow"
        >
          <CardThumb card={c} size={240} faceDown={false} lang={lang} />
        </button>
        <button
          onClick={() => isActivatable && onSelectActivate(i)}
          disabled={!isActivatable}
          className={`px-2 py-1 rounded text-[11px] ${
            isActivatable
              ? "bg-indigo-600 text-white"
              : "bg-slate-200 text-slate-500 cursor-not-allowed"
          }`}
          title={
  isActivatable
    ? (lang === "en" ? "Activate this face-down card" : "この伏せカードを発動")
    : (lang === "en" ? "This card reacts automatically / cannot be activated manually" : "このカードは自動反応／手動発動不可")
}
        >
          {isActivatable
  ? (lang === "en" ? "Activate" : "発動")
  : (lang === "en" ? "Auto" : "自動反応")}
        </button>
      </div>
    );
  })}
</div>
      )}
    </div>
  </ModalBase>
);

// ========== モーダル：アルコール消毒 ==========
const AlcoholModal: React.FC<{
  lang: Lang;
  open: boolean;
  hand: Card[];
  onSelect: (index: number) => void;
  onClose: () => void;
}> = ({ open, hand, onSelect, onClose, lang }) => {
  const canSelect = (c: any) =>
    c?.type === "infection" && !hasTag(c, "not_removed_by_alcohol");

  const selectableCount = (hand ?? []).filter(canSelect).length;

  return (
    <ModalBase open={open} onClose={onClose}>
      <div>
        <div className="font-semibold mb-2">
  {lang === "en" ? "Opponent hand (Alcohol Disinfection)" : "相手の手札（アルコール消毒）"}
</div>

        {hand.length === 0 ? (
          <div className="text-sm opacity-70">
  {lang === "en" ? "Opponent has no cards in hand." : "相手の手札はありません。"}
</div>
        ) : (
          <>
            {selectableCount === 0 && (
              <div className="text-sm text-amber-700 mb-2">
  {lang === "en"
    ? "No removable infection cards are available."
    : "※ 除去可能な感染カードがありません"}
</div>
            )}

            <div className="flex flex-wrap gap-3">
              {hand.map((c: Card, i: number) => {
                const ok = canSelect(c);

                return (
                  <button
                    key={i}
                    type="button"
                    onClick={() => ok && onSelect(i)}
                    disabled={!ok}
                    className={
                      "flex flex-col items-center gap-1 border rounded p-1 " +
                      (ok
                        ? "bg-slate-50 hover:shadow"
                        : "bg-slate-200 opacity-50 cursor-not-allowed")
                    }
                    title={ok ? c.name : (lang === "en" ? "This card cannot be removed by Alcohol Disinfection." : "アルコール消毒では除去できません")}
                  >
                    <CardThumb card={c} size={96} lang={lang} />
                    <div className="text-[11px] max-w-[6rem] truncate">{lang === "en" ? (c.name_en ?? c.name) : c.name}</div>
                    {!ok && (
                      <div className="text-[10px] text-slate-600">
                        {lang === "en" ? "Invalid" : "対象外"}
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          </>
        )}

        <div className="mt-3 text-[11px] opacity-60">
  {lang === "en"
    ? 'Select one infection card to remove.'
    : '※ 除去したい「感染カード」を1枚選んでください'}
</div>
      </div>
    </ModalBase>
  );
};

// ========== モーダル：自己手札1枚捨て（TB系ABX用） ==========
const SelfDiscardModal: React.FC<{
  lang: Lang;
  open: boolean;
  hand: Card[];
  onSelect: (index: number) => void;
}> = ({ open, hand, onSelect, lang }) => (
  <ModalBase open={open} onClose={() => {}}>
    <div>
      <div className="font-semibold mb-2">
  {lang === "en" ? "Select a card to discard" : "捨てる手札を選んでください"}
</div>
      {hand.length === 0 ? (
        <div className="text-sm opacity-70">
  {lang === "en" ? "There are no cards in hand." : "手札がありません。"}
</div>
      ) : (
        <div className="flex flex-wrap gap-3">
          {hand.map((c: Card, i: number) => (
            <button
              key={i}
              type="button"
              onClick={() => onSelect(i)}
              className="flex flex-col items-center gap-1 border rounded bg-slate-50 p-1 hover:shadow"
            >
              <CardThumb card={c} size={96} lang={lang} />
              <div className="text-[11px] max-w-[6rem] truncate">{lang === "en" ? (c.name_en ?? c.name) : c.name}</div>
            </button>
          ))}
        </div>
      )}
      <div className="mt-3 text-[11px] opacity-60">
  {lang === "en"
    ? "Select one card to discard as the antibiotic self-penalty."
    : "※ 抗菌薬の自己ペナルティとして捨てるカードを1枚選択します"}
</div>
    </div>
  </ModalBase>
);

// ========== モーダル：ログ ==========
const LogModal: React.FC<{
  lang: Lang;
  open: boolean;
  logs: string[];
  onClose: () => void;
}> = ({ open, logs, onClose, lang }) => (
  <ModalBase open={open} onClose={onClose} maxW="max-w-5xl">
    <div>
      <div className="font-semibold mb-2">
  {lang === "en" ? "Log (newest first)" : "ログ（新しい順）"}
</div>
            <div className="max-h-[70vh] overflow-auto space-y-1 text-sm">
        {logs
          .slice()
          .reverse()
          .map((l: string, i: number) => (
            <div key={i} className="border-l-2 pl-2 border-slate-200">
              {l}
            </div>
          ))}
      </div>
    </div>
  </ModalBase>
);

type Lang = "ja" | "en";

// ========== 本体 ==========
type Props = {
  lang: Lang;
  game: Game;
  you: Player;
  ORGANS: Organ[];
  placeMode: "infection" | "state_mix" | "severity";
  phase: "init" | "start" | "main" | string;
  onBattleEnd?: (didWin: boolean) => void;

  canPlaceInfection: (
    p: any,
    c: any,
    o: Organ,
    opt?: { ignoreCost?: boolean }
  ) => { ok: boolean; reason?: string };

  canPlaceStateMix: (p: any, c: any, o: Organ) => { ok: boolean; reason?: string };
  canPlaceSeverity: (p: any, c: any, o: Organ) => { ok: boolean; reason?: string };
  canPlaceSeverityGlobal: (p: any, c: any) => { ok: boolean; reason?: string };

  isSeverity: (c: any) => boolean;
  isOrganTargetedSeverity: (c: any) => boolean;

  endTurn: () => void;
  onRetire: () => void;
  onPlayInfection: (o: Organ, opts?: { ignoreCost?: boolean }) => void;
  onPlaceStateMix: (o: Organ) => void;
  onPlaceSeverity: (o?: Organ) => void;
  setFaceDownABX: () => void;
  activateABX: (index?: number) => void;
  useAssist: () => void;
  
  isLimit: number;
  firstPlayerIsEnemy: boolean;

  hand: any[];
  facedown: any[];
  selectedHandIndex: number | null;
  setSelectedHandIndex: (i: number | null) => void;
  selectedFacedownIndex: number | null;
  setSelectedFacedownIndex: (i: number | null) => void;

  forceHandIndex: number | null;
  onForceHandHandled: () => void;

  stageIndex?: number;

  applyAssistTarget?: (pending: any, target: { organ?: Organ; index: number }) => void;
  resolveTrapPlacement?: (
    indexInQueue: number,
    organ: Organ | null,
    setGameFn: React.Dispatch<React.SetStateAction<Game>>
  ) => void;

  pendingAssist?: any;
  setPendingAssist?: (v: any) => void;

  fx?: any;
  stageId: number;
  turnBanner?: "you" | "opp" | null;
  introBanner?: string | null;

  selfDiscardRequest?: { player: 0 | 1 } | null;
  onResolveSelfDiscard?: (index: number) => void;

  // ✅ DEV専用は Props 内に入れる
  devInjectCard?: (args: {
    owner: 0 | 1;
    zone: "hand" | "facedown";
    cardId: string;
  }) => void;

  devSetCost?: (args: { owner: 0 | 1; cost: number }) => void;
  devClearAllInfections?: (args: { owner: 0 | 1 }) => void;

  controllerIdx?: 0 | 1; // ★ 追加：このUIで操作するプレイヤー（ホットシート用、デバック用）
};

export default function GameBoardWithModals(props: Props) {
  const {
    lang,
    game,
    you,
    ORGANS,
    placeMode,
    phase,
    canPlaceInfection,
    canPlaceStateMix,
    canPlaceSeverity,
    canPlaceSeverityGlobal,
    isSeverity,
    isOrganTargetedSeverity,
    endTurn,
    onRetire,
    onPlayInfection,
    onPlaceStateMix,
    onPlaceSeverity,
    setFaceDownABX,
    activateABX,
    useAssist,
    hand,
    facedown,
    selectedHandIndex,
    setSelectedHandIndex,
    selectedFacedownIndex,
    setSelectedFacedownIndex,
    stageIndex, 
    forceHandIndex,
    onForceHandHandled, // まだ使ってないが将来用
    pendingAssist,
    applyAssistTarget,
    resolveTrapPlacement, // まだ使ってないが将来用
    fx,
    stageId,
    introBanner, 
    selfDiscardRequest,
    onResolveSelfDiscard,
    devInjectCard,
    devSetCost,
    devClearAllInfections,
    isLimit,
    firstPlayerIsEnemy,
  } = props;

  const HUMAN_INDEX: 0 | 1 = 0;

    // ✅ battle画面の「実表示」高さを固定（ブラウザ差で % がズレるのを潰す）
  const { vw: battleVW, vh: battleVH } = useVisualViewportSize();

  // md判定（Tailwindの md=768px 想定）
  const isMd = battleVW >= 768;

  // ✅ フラッシュカードの表示サイズ（画面に対して安全な比率で決める）
const flashSize = useMemo(() => {
  if (isMd) {
    // PC/タブレットは現状維持
    const byW = Math.floor(battleVW * 0.22);
    const byH = Math.floor(battleVH * 0.38);
    const s = Math.min(byW, byH);
    return Math.max(220, Math.min(340, s));
  }

  // ✅ iPhone（md未満）だけ “ちょい小さく”
  const byW = Math.floor(battleVW * 0.28); // ★ 0.32 → 0.28
  const byH = Math.floor(battleVH * 0.46); // ★ 0.52 → 0.46
  const s = Math.min(byW, byH);

  // ★ 下限/上限も少しだけ下げる（画面占有を減らす）
  return Math.max(200, Math.min(300, s)); // ★ 220-340 → 200-300
}, [battleVW, battleVH, isMd]);

    // 臓器テーブル（内部コンポーネント）
  const OrganTable: React.FC<{
    rows: { organ: Organ; infections: Card[]; states: Card[] }[];
    align?: "left" | "right";
    ownerSide: 0 | 1; // ★ 0: 自分側, 1: 相手側
    ghostInfection?: {
      owner: 0 | 1;
      organ: Organ;
      card: Card;
    } | null;
    onClickCard?: (card: Card) => void;
    pendingAssist?: any;
    applyAssistTarget?: (
      pending: any,
      target: { organ?: Organ; index: number }
    ) => void;
    lang: Lang;
  }> = ({
    rows,
    align = "left",
    ownerSide,
    ghostInfection,
    onClickCard,
    pendingAssist,
    applyAssistTarget,
    lang,
  }) => {
    const pendingABXCards: Card[] = Array.isArray(
  (game as any)?.players?.[ownerSide]?.pendingABX
)
  ? ((game as any).players[ownerSide].pendingABX as Card[])
  : [];
    if (rows.length === 0) {
      return (
        <div className="text-sm opacity-60">
  {lang === "en" ? "No infected organs." : "感染中の臓器はありません。"}
</div>
      );
    }

    return (
      <div className="relative space-y-1">
        {pendingABXCards.length > 0 && (
  <div
    className="absolute left-1 top-1 z-20 flex gap-1"
    title={
      lang === "en"
        ? "Antibiotic effect pending"
        : "抗菌薬の効果発現待ち"
    }
  >
    {pendingABXCards.map((abx: Card, idx: number) => (
      <button
        key={`${abx?.id ?? "abx"}-${idx}`}
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onClickCard?.(abx);
        }}
        className="
          rounded-full
          border
          border-black
          bg-sky-100
          px-2
          py-1
          shadow
          text-black
          font-bold
          hover:bg-sky-200
          hover:scale-105
          transition
          max-w-[120px]
          truncate
        "
        title={
          lang === "en"
            ? `Pending: ${abx?.name_en ?? abx?.name ?? "Antibiotic"}`
            : `効果待ち：${abx?.name ?? "抗菌薬"}`
        }
      >
        <span className="text-[10px] font-black leading-none tracking-tight">
          {lang === "en"
            ? (abx?.name_en ?? abx?.name ?? "ABX")
            : (abx?.name ?? "抗菌薬")}
        </span>
      </button>
    ))}
  </div>
)}
        <div className={pendingABXCards.length > 0 ? "pt-12" : ""}>
  {rows.map((r, i) => {
          const organSevCards: Card[] = (r.states ?? []).filter((s: any) =>
          ["SEV_ABSCESS", "SEV_ESBL", "SEV_CARBAPENEMASE"].includes(s?.id)
        );

        // ★ この臓器に STATE_MIX が乗っているかどうか
        const hasMixState = (r.states ?? []).some(
          (s: any) => s?.id === "STATE_MIX"
        );

          const isKilledMode = pendingAssist?.id === "ASSIST_KILLED_GERM";

const isAssistTargetMode =
  pendingAssist &&
  (pendingAssist.id === "ASSIST_ICU" ||
    pendingAssist.id === "ASSIST_HAND_WASHING" ||
    pendingAssist.id === "ASSIST_KILLED_GERM");

const handleRowClick = () => {
  // 死菌モードでは「行」クリックではなく「カード」クリックで選ぶ
  if (isKilledMode) return;

  if (!isAssistTargetMode || !applyAssistTarget) return;
  if (
    (r.infections?.length ?? 0) === 0 &&
    (r.states?.length ?? 0) === 0
  ) {
    return;
  }
  applyAssistTarget(pendingAssist, { organ: r.organ, index: 0 });
};

          return (
            <div
              key={i}
              onClick={handleRowClick}
              className={`flex items-center gap-2 px-2 py-1 rounded-lg border text-xs md:text-sm ${
                isAssistTargetMode ? "cursor-pointer hover:bg-amber-50" : ""
              }`}
            >
              <img
  src={IMAGES_ORG[r.organ] || withBase("organs/unknown.webp")}
  alt={getOrganLabel(r.organ, lang)}
  className="w-8 h-8 object-contain"
/>

<div className="font-semibold min-w-[5em] truncate">
  {getOrganLabel(r.organ, lang)}
</div>

              <div className="flex flex-wrap gap-1 flex-1 justify-start">
                {r.infections.map((c: Card, j: number) => {
  const isGhost =
    ghostInfection &&
    ghostInfection.owner === ownerSide &&
    ghostInfection.organ === r.organ &&
    c &&
    ghostInfection.card &&
    c.id === ghostInfection.card.id &&
    c.name === ghostInfection.card.name;

  const isKilledMode = pendingAssist?.id === "ASSIST_KILLED_GERM";

  const handleInfectionClick = () => {
    // ★ 死菌モード中：この感染カードを除去対象として確定
    if (isKilledMode && pendingAssist && applyAssistTarget) {
      applyAssistTarget(pendingAssist, { organ: r.organ, index: j });
      return;
    }
    // それ以外は単なるズームなど
    onClickCard?.(c);
  };

  return (
    <button
      key={j}
      type="button"
      onClick={handleInfectionClick}
      className={`px-2 py-0.5 rounded-full border bg-emerald-50 text-[11px] hover:shadow ${
        isGhost ? "cure-pop" : ""
      }`}
      title={lang === "en" ? (c.name_en ?? c.name) : c.name}
    >
      {lang === "en" ? (c.name_en ?? c.name) : c.name}
    </button>
  );
})}
              </div>

              <div
                className={`flex flex-wrap gap-1 ${
                  align === "right" ? "justify-end" : "justify-start"
                }`}
              >
                {/* ★ 混合感染カードがこの臓器に乗っていればバッジ表示 */}
                {hasMixState && (
                  <span
                    className="px-2 py-0.5 rounded-full border bg-amber-50 text-[11px] hover:shadow"
                    title={lang === "en" ? "This organ allows mixed infection." : "この臓器は混合感染が可能"}
                  >
                  {lang === "en" ? "Mixed" : "混合感染"}
                  </span>
                )}

                {organSevCards.map((sevCard: Card, k: number) => (
                  <button
                    key={k}
                    type="button"
                    onClick={() => onClickCard?.(sevCard)}
                    className="px-2 py-0.5 rounded-full border bg-rose-50 text-[11px] hover:shadow"
                    title={lang === "en" ? (sevCard.name_en ?? sevCard.name) : sevCard.name}
                  >
                    {lang === "en" ? (sevCard.name_en ?? sevCard.name) : sevCard.name}
                  </button>
                ))}
              </div>
            </div>
          );
        })}
        </div>
      </div>
    );
  };

  // ===== Alcohol target (MUST be inside component) =====
const alcoholTargetIdx: 0 | 1 = useMemo(() => {
  if (!pendingAssist || pendingAssist.id !== "ASSIST_ALCOHOL") return 1;
  return (1 - (pendingAssist.actor as 0 | 1)) as 0 | 1;
}, [pendingAssist]);

const alcoholTargetPlayer = game.players[alcoholTargetIdx];

// ==============================
// ✅ stage は props.stageId を唯一のソースにする
// ==============================
const stage = useMemo(() => getStage(stageId), [stageId]);

  // ★ 先攻（左側表示）の名前は固定で「イッチ」
  const FIRST_PLAYER_NAME = "イッチ";
  // ★ 追加：敵名（表示だけ。ゲーム状態は弄らない）


// ✅ GameBoard側で「戦闘→勝敗BGM」まで面倒を見る（Appが壊れててもここで鳴る）
const BOARD_CONTROLS_BGM = true;

const bgmRef = useRef<HTMLAudioElement | null>(null);
const bgmStartedRef = useRef(false);

const [bgmSrc, setBgmSrc] = useState<string>(BGM_BATTLE);

const winnerRef = useRef(false);

useEffect(() => {
  winnerRef.current = !!game.winner;
}, [game.winner]);

// ★ 追加：裏に回ったとき用（直前まで鳴ってたか）
const bgmWasPlayingRef = useRef(false);

// ★ 追加：BGMは本来鳴っているべきか（ブラウザが勝手に止めても true のまま）
const bgmShouldPlayRef = useRef(false);

const stopBGM = () => {
  const a = bgmRef.current;
  if (!a) return;

  try {
    // ✅ “実際に鳴ってたか”は信用しない
    // 「開始済み」かつ「勝敗確定してない」なら、復帰後に再生を試みるべき
    bgmWasPlayingRef.current = bgmShouldPlayRef.current;

    a.pause();
  } catch {}
};

const resumeBGMIfNeeded = () => {
  const a = bgmRef.current;
  if (!a) return;

  // ✅ 勝敗確定後は、表復帰で勝手に鳴らさない（勝利/敗北BGMを維持）
  if (winnerRef.current) return;

  if (!bgmStartedRef.current) return;
  if (!bgmWasPlayingRef.current) return;

  try {
    const p = a.play();
    if (p && typeof (p as any).catch === "function") (p as any).catch(() => {});
  } catch {}
};

useEffect(() => {
  if (!BOARD_CONTROLS_BGM) return;

  const onVis = () => {
    if (document.hidden) stopBGM();
    else resumeBGMIfNeeded();
  };

  const onPageHide = () => stopBGM();
  const onPageShow = () => resumeBGMIfNeeded();

  document.addEventListener("visibilitychange", onVis);
  window.addEventListener("pagehide", onPageHide);
  window.addEventListener("pageshow", onPageShow);
  window.addEventListener("blur", stopBGM);
  window.addEventListener("focus", resumeBGMIfNeeded);

  return () => {
    document.removeEventListener("visibilitychange", onVis);
    window.removeEventListener("pagehide", onPageHide);
    window.removeEventListener("pageshow", onPageShow);
    window.removeEventListener("blur", stopBGM);
    window.removeEventListener("focus", resumeBGMIfNeeded);
  };
}, [BOARD_CONTROLS_BGM]);

const startBGM = () => {
  const a = bgmRef.current;
  if (!a) return;

  if (bgmStartedRef.current) return;
  bgmStartedRef.current = true;

    // ✅ “鳴らすべき”状態にする（裏に回っても維持）
  bgmShouldPlayRef.current = true;
  
  a.loop = true;
  a.volume = 0.35;
  a.muted = false;

  try {
    a.currentTime = 0;
    const p = a.play();
    if (p && typeof (p as any).catch === "function") {
      (p as Promise<void>).catch(() => {
        // ブロックされたら次の操作で再トライできるように戻す
        bgmStartedRef.current = false;
      });
    }
  } catch {
    bgmStartedRef.current = false;
  }
};

  const [handOpen, setHandOpen] = useState(false);
  const [facedownOpen, setFacedownOpen] = useState(false);
  const [logOpen, setLogOpen] = useState(false);

  const [alcoholOpen, setAlcoholOpen] = useState(false);

  // ★ 抗菌薬感受性 / 感染可能臓器のヘルプモーダル
  const [abxListOpen, setAbxListOpen] = useState(false);
  const [organListOpen, setOrganListOpen] = useState(false);

    // ★ xlsx を読み込んだ結果（2次元配列）
  const [abxSheet, setAbxSheet] = useState<(string | number | null)[][] | null>(null);
  const [orgSheet, setOrgSheet] = useState<(string | number | null)[][] | null>(null);
  const [abxSheetErr, setAbxSheetErr] = useState<string | null>(null);
  const [orgSheetErr, setOrgSheetErr] = useState<string | null>(null);

  useEffect(() => {
  setAbxSheet(null);
  setOrgSheet(null);
  setAbxSheetErr(null);
  setOrgSheetErr(null);
}, [lang]);

  // ★ セル型（xlsxの sheet_to_json(header:1) はだいたいこれ）
type GridCell = string | number | boolean | null | undefined;
type Grid = GridCell[][];

// ★ 追加：シートの空白行・空白列を自動でトリム + 中間の空列も削除 + ヘッダー行補正（TSエラー無し）
const trimGrid = (grid: Grid): string[][] => {
  const norm: string[][] = (grid ?? []).map((row) =>
    (row ?? []).map((v) => (v == null ? "" : String(v)))
  );

  const isRowEmpty = (row: string[]) =>
    row.every((x) => (x ?? "").trim() === "");

  // 1) 上下の空白行を削る
  let top = 0;
  while (top < norm.length && isRowEmpty(norm[top])) top++;

  let bottom = norm.length - 1;
  while (bottom >= top && isRowEmpty(norm[bottom])) bottom--;

  let sliced: string[][] = norm.slice(top, bottom + 1);
  if (sliced.length === 0) return [[]];

  // 2) 行の列数を揃える
  const maxCols = Math.max(...sliced.map((r) => r.length));
  sliced = sliced.map((r) => {
    const rr = r.slice();
    while (rr.length < maxCols) rr.push("");
    return rr;
  });

  // 3) ★ 中間も含めて「完全に空の列」を全部落とす（number[] を明示）
  const keepCols: number[] = Array.from({ length: maxCols }, (_, i) => i).filter(
    (c: number) => !sliced.every((row) => (row[c] ?? "").trim() === "")
  );

  sliced = sliced.map((row) => keepCols.map((c: number) => row[c] ?? ""));

  // 4) ★ “感染カード” を含む行をヘッダーとして、そこより上を捨てる
  const headerRowIndex = sliced.findIndex((row) =>
    row.some((cell) => cell.trim() === "感染カード")
  );
  if (headerRowIndex > 0) {
    sliced = sliced.slice(headerRowIndex);
  }

  return sliced;
};

const readXlsxAsGrid = async (url: string): Promise<string[][]> => {

  const res = await fetch(url + "?t=" + Date.now(), { cache: "no-store" });
  if (!res.ok) throw new Error(`fetch failed: ${res.status} ${res.statusText}`);

  const buf = await res.arrayBuffer();
  const wb = XLSX.read(buf, { type: "array" });
  const firstName = wb.SheetNames?.[0];
  if (!firstName) throw new Error("No sheets in workbook");

  const ws = wb.Sheets[firstName];
  const grid = XLSX.utils.sheet_to_json(ws, { header: 1, raw: true }) as Grid;

  return trimGrid(grid);
};

  // ★ チュートリアルモーダル
  const [tutorialOpen, setTutorialOpen] = useState(false);
  const [tutorialIndex, setTutorialIndex] = useState<number>(0);

// ===== DEV判定 =====
const IS_DEV: boolean = !!(import.meta as any)?.env?.DEV;

  const [devOpen, setDevOpen] = useState(false);
  const [devCardId, setDevCardId] = useState("");
  const [devOwner, setDevOwner] = useState<0 | 1>(1); 

// ===== DEBUG: 相手手動ON/OFF（UIだけで切替）=====
// localStorage に保存して、リロードしても維持
const DEBUG_OPP_MANUAL_KEY = "DEBUG_OPP_MANUAL";

// ✅ 初期値：DEV以外は常に false（localStorage無視）
const [debugOppManual, setDebugOppManual] = useState<boolean>(() => {
  if (!IS_DEV) return false;
  try {
    return localStorage.getItem(DEBUG_OPP_MANUAL_KEY) === "1";
  } catch {
    return false;
  }
});

useEffect(() => {
  // ✅ DEV以外は保存しない（本番でONが残る事故を防ぐ）
  if (!IS_DEV) return;

  try {
    localStorage.setItem(DEBUG_OPP_MANUAL_KEY, debugOppManual ? "1" : "0");
  } catch {
    // 何もしない
  }
}, [debugOppManual, IS_DEV]);

 // ✅ UIは常に HUMAN_INDEX 側だけを操作・表示する（ターンで切り替えない）
const controllerIdx: 0 | 1 = HUMAN_INDEX;

// UI上で参照する主体を controllerIdx に統一
const uiYou: Player = game.players[controllerIdx];
const uiHand: Card[] = (uiYou?.hand ?? []) as any;
const uiFacedown: Card[] = (uiYou?.facedown ?? []) as any;

  // ✅ UI視点の相手（controllerIdx の反対側）
const uiOppIdx: 0 | 1 = ((1 - controllerIdx) as 0 | 1);
const uiOpp: Player = game.players[uiOppIdx];
const uiOppHandCount = Array.isArray((uiOpp as any)?.hand) ? (uiOpp as any).hand.length : 0;
const oppName =
  lang === "en"
    ? (stage.oppNameEn ?? stage.oppName ?? "Opponent")
    : (stage.oppName ?? "相手");
const meName = lang === "en" ? "Player" : "イッチ";

const cardName = (c: any) =>
  lang === "en" ? (c?.name_en ?? c?.name ?? "") : (c?.name ?? "");

const localizeLog = (s: string) => {
  if (lang !== "en") return s;

  let out = s;

  for (const c of collectAllCards(game)) {
    if (!c?.name || !c?.name_en) continue;
    out = out.split(c.name).join(c.name_en);
  }

  out = out
    .replaceAll("イッチ", "Player")
    .replaceAll("相手", "Opponent")
    .replaceAll("自分", "Player")
    .replaceAll("あなた", "Player")
    .replaceAll("山札", "deck")
    .replaceAll("伏せ", "face-down")
    .replaceAll("抗菌薬", "antibiotic")
    .replaceAll("発動", "activated")
    .replaceAll("効果発現", "effect resolved")
    .replaceAll("重症化", "severity")
    .replaceAll("アシスト", "assist")
    .replaceAll("先攻", "First")
    .replaceAll("後攻", "Second");

    // ★ 臓器名を英語に変換
for (const organ of ORGANS) {
  const ja = organ;
  const en = getOrganLabel(organ, "en");
  if (ja && en) {
    out = out.split(ja).join(en);
  }
}

  return out;
};

// ★ 追加：相手が直近に使った（または使おうとした）ABXを推定する
const pickLastOpponentAbx = (): Card | null => {
  const opp = game.players[uiOppIdx] as any;
  const facedown: Card[] = Array.isArray(opp?.facedown) ? opp.facedown : [];
  const discard: Card[] = Array.isArray(opp?.discard) ? opp.discard : [];

  // 直近は末尾にいる想定：伏せ→捨て札の順で後ろから探す
  for (let i = facedown.length - 1; i >= 0; i--) {
    const c = facedown[i];
    if (c && (c as any).type === "antibiotic") return c;
  }
  for (let i = discard.length - 1; i >= 0; i--) {
    const c = discard[i];
    if (c && (c as any).type === "antibiotic") return c;
  }
  return null;
};

// ✅ UI視点の山札枚数も合わせる（相手手札漏れ防止のため表示参照を統一）
const uiYouDeckCount = Array.isArray((uiYou as any)?.deck) ? (uiYou as any).deck.length : 0;
const uiOppDeckCount = Array.isArray((uiOpp as any)?.deck) ? (uiOpp as any).deck.length : 0;

  // ★ SelfDiscardModal 用：実際に捨てる対象の手札（selfDiscardRequest.player に従う）
const selfDiscardHand: Card[] = useMemo(() => {
  const req = selfDiscardRequest;
  if (!req) return [];

  const p = (game as any)?.players?.[req.player];
  const h = (p as any)?.hand;

  return Array.isArray(h) ? (h as Card[]) : [];
}, [selfDiscardRequest, game]);

  const openTutorial = () => {
    setTutorialIndex(0); // いつ開いても 1枚目から
    setTutorialOpen(true);
  };

  const handleNextTutorial = () => {
    setTutorialIndex((prev: number) => {
      const next = prev + 1;
      if (next >= TUTORIAL_IMGS(lang).length) {
        // 最後の画像の次は閉じる
        setTutorialOpen(false);
        return prev;
      }
      return next;
    });
  };

  const openAbxList = async () => {
  setAbxListOpen(true);
  setAbxSheet(null);
  setAbxSheetErr(null);

  try {
    const url = ABX_SENSITIVITY_XLSX(lang);
    const grid = await readXlsxAsGrid(url);
    setAbxSheet(grid);
  } catch (e: any) {
    setAbxSheetErr(String(e?.message ?? e));
  }
};

const openOrganList = async () => {
  setOrganListOpen(true);
  setOrgSheet(null);
  setOrgSheetErr(null);

  try {
    const url = INFECTION_ORGANS_XLSX(lang);
    const grid = await readXlsxAsGrid(url);
    setOrgSheet(grid);
  } catch (e: any) {
    setOrgSheetErr(String(e?.message ?? e));
  }
};

  useEffect(() => {
  if (!pendingAssist || pendingAssist.id !== "ASSIST_ALCOHOL") {
    setAlcoholOpen(false);
    return;
  }

  const targetIdx = (1 - pendingAssist.actor) as 0 | 1;
  const targetHand = game.players[targetIdx]?.hand ?? [];

  if (targetHand.length > 0) {
    setAlcoholOpen(true);
  } else {
    setAlcoholOpen(false);
  }
}, [
  pendingAssist,
  game.players[0]?.hand?.length,
  game.players[1]?.hand?.length,
]);

  const [zoomInfo, setZoomInfo] = useState<{
    card: Card;
    onActivate?: () => void;
    canActivate?: boolean;
  } | null>(null);

  const openZoom = (
    card: Card,
    onActivate?: () => void,
    canActivate?: boolean
  ) => {
    setZoomInfo({ card, onActivate, canActivate });
  };

  const handledForceRef = useRef<number | null>(null);
  const prevIntroRef = useRef<string | null>(null);

useEffect(() => {
  if (typeof forceHandIndex !== "number") return;
  if (handledForceRef.current === forceHandIndex) return; // 二重起動防止
  if (!uiHand[forceHandIndex]) return;

  handledForceRef.current = forceHandIndex;
  setSelectedHandIndex(forceHandIndex);
  setHandOpen(true);

  // 使うならこれで消費（親で forceHandIndex を null にする）
  onForceHandHandled?.();
}, [forceHandIndex]); // hand を外す（重要）

  const onClickHand = (i: number) => {
    
    if (debugOppManual && game.current !== controllerIdx) return;

    if (
      phase === "init" &&
      typeof forceHandIndex === "number" &&
      forceHandIndex !== null
    ) {
      if (i !== forceHandIndex) {
        return;
      }
    }
setSelectedHandIndex(i);
setHandOpen(true);

// ★ 正：SE用 ref を明示的に使用
if (selectSeRef?.current) {
  playSE(selectSeRef, "select");
}
  };

    const selectedCard =
    selectedHandIndex !== null ? uiHand[selectedHandIndex] : null;

  // ★ 自分の手札表示（初期感染フェーズ中は強制選択された1枚だけを見せる）
  const visibleHand = useMemo(() => {
    if (
      phase === "init" &&
      typeof forceHandIndex === "number" &&
      forceHandIndex !== null
    ) {
      const c = uiHand[forceHandIndex];
      return c ? [c] : [];
    }
    return uiHand;
}, [phase, forceHandIndex, uiHand]);

  // ★ 手札モーダル用：感染カードの置ける臓器候補
const organsForModal: Organ[] = useMemo(() => {
  // ✅ ここが重要：canPlaceInfection を呼ぶ前に field を全臓器ぶん初期化
  ensureFieldSlots(uiYou, ORGANS);

  if (!selectedCard || selectedCard.type !== "infection") {
    return ORGANS;
  }

  const ignoreCost = phase === "init";

  return ORGANS.filter((o) => {
    try {
      const r = canPlaceInfection(uiYou, selectedCard, o, { ignoreCost });
      return r.ok;
    } catch {
      return false;
    }
  });
}, [selectedCard, phase, canPlaceInfection, ORGANS, uiYou]);

  const infectedRows = useMemo(() => {
    const pick = (p: Player) => {
      ensureFieldSlots(p, ORGANS);
      const out: { organ: Organ; infections: Card[]; states: Card[] }[] = [];
      ORGANS.forEach((o) => {
        const slot = p.field[o];
        const infections = slot?.infections ?? [];
        if (infections.length > 0) {
          out.push({
            organ: o,
            infections,
            states: slot?.states ?? [],
          });
        }
      });
      return out;
    };

    return {
      me: pick(uiOpp),
      opp: pick(uiYou),
    };
  }, [game, ORGANS, uiYou, uiOpp]);

  // ========== ★ 除菌された感染カード（ゴースト）演出用 ==========

  // 「消えた直後の菌アイコン」を UI 上だけ一時的に残してアニメする用
  const [ghostInfection, setGhostInfection] = useState<{
    owner: 0 | 1; // 0: 自分側の盤面 / 1: 相手側の盤面
    organ: Organ;
    card: Card;
  } | null>(null);

  // 前フレームの感染状況を保存
  const prevInfectedRef = useRef<{
    me: { organ: Organ; infections: Card[]; states: Card[] }[];
    opp: { organ: Organ; infections: Card[]; states: Card[] }[];
  } | null>(null);

  // ゴースト表示は 0.8 秒だけ
  useEffect(() => {
    if (!ghostInfection) return;
    const t = setTimeout(() => {
      setGhostInfection(null);
    }, 800);
    return () => clearTimeout(t);
  }, [ghostInfection]);

  // UI 用に、infectedRows にゴーストを一時的に混ぜたものを作る
  const infectedRowsForUI = useMemo(() => {
    if (!ghostInfection) return infectedRows;

    // 深い clone までは要らないが、最低限配列をコピー
    const clone = {
      me: infectedRows.me.map((r) => ({
        organ: r.organ,
        infections: [...r.infections],
        states: r.states,
      })),
      opp: infectedRows.opp.map((r) => ({
        organ: r.organ,
        infections: [...r.infections],
        states: r.states,
      })),
    };

    const sideKey = ghostInfection.owner === 0 ? "me" : "opp";
    const rows = clone[sideKey];

    let row = rows.find((r) => r.organ === ghostInfection.organ);
    if (!row) {
      row = {
        organ: ghostInfection.organ,
        infections: [],
        states: [],
      };
      rows.push(row);
    }

    const exists = row.infections.some(
      (c) =>
        c &&
        ghostInfection.card &&
        c.id === ghostInfection.card.id &&
        c.name === ghostInfection.card.name
    );
    if (!exists) {
      row.infections.push(ghostInfection.card);
    }

    return clone;
  }, [infectedRows, ghostInfection]);

    const activateFacedownFromModal = (index: number) => {
  const c = uiFacedown[index];
  if (!c) return;

  // ✅ ここが本丸：発動ボタン押下＝即フラッシュ（fx/logに依存しない）
  // 伏せ一覧では表向き表示しているので faceDown:false でOK
  triggerFlash({
    card: c,
    faceDown: false,
    by: HUMAN_INDEX,
    source: "log", // ここは表示用の区別なので log/fx どっちでも良い
    key: `ui:abxActivate:${stageId}:${index}:${String((c as any).id ?? (c as any).name ?? "ABX")}`,
    durationMs: 1500,
    label: lang === "en" ? "Antibiotic: activated" : "抗菌薬：発動"
  });

  setZoomInfo(null);        // 拡大モーダルを閉じる
  setFacedownOpen(false);   // 伏せ一覧も閉じる
  activateABX(index);       // 実処理
};

  // ===== フラッシュ用：ゲーム内の全カードプール（現/前フレーム） =====
const collectAllCards = (g: any): Card[] => {
  const out: Card[] = [];
  const players = g?.players ?? [];
  for (const p of players) {
    for (const c of (p?.hand ?? [])) out.push(c);
    for (const c of (p?.facedown ?? [])) out.push(c);
    for (const c of (p?.discard ?? [])) out.push(c);

    for (const c of (p?.severityZone ?? [])) out.push(c);

    const field = p?.field ?? {};
    for (const key of Object.keys(field)) {
      const slot = field[key];
      for (const c of (slot?.infections ?? [])) out.push(c);
      for (const c of (slot?.states ?? [])) out.push(c);
    }
  }
  return out.filter(Boolean);
};

const cardPoolRef = useRef<Card[]>([]);
const prevCardPoolRef = useRef<Card[]>([]);

// ★ 一番下に表示する最新ログの生テキスト
  const latestLog = game.log?.[game.log.length - 1] ?? "";

  // ★ 画面に実際に表示する「タイプライター途中経過」
  const [displayedLog, setDisplayedLog] = useState("");

// ==============================
// ✅ UIだけで「相手ABX発動カード」を特定してフラッシュする
//  - 相手は発動ボタンを押さないのでUIイベントが無い
//  - ログにカード名が出ないことがある
//  - fx.abx / fx.flashCard が card/name を持たないことがある
// → 「伏せが減った1枚」を発動カードとして扱う
// ==============================
const prevFacedownRef = useRef<{ 0: Card[]; 1: Card[] }>({ 0: [], 1: [] });

// multiset 差分（同名/同ID重複にも耐える）
const diffRemoved = (before: Card[], after: Card[]): Card[] => {
  const key = (c: any) => `${String(c?.id ?? "")}@@${String(c?.name ?? "")}@@${String(c?.type ?? "")}`;
  const m = new Map<string, number>();
  for (const c of before ?? []) {
    const k = key(c);
    m.set(k, (m.get(k) ?? 0) + 1);
  }
  for (const c of after ?? []) {
    const k = key(c);
    m.set(k, (m.get(k) ?? 0) - 1);
  }
  const removed: Card[] = [];
  for (const c of before ?? []) {
    const k = key(c);
    const n = m.get(k) ?? 0;
    if (n > 0) {
      removed.push(c);
      m.set(k, n - 1);
    }
  }
  return removed;
};

useEffect(() => {
  const p0Now = (game.players?.[0]?.facedown ?? []) as Card[];
  const p1Now = (game.players?.[1]?.facedown ?? []) as Card[];

  const p0Prev = prevFacedownRef.current[0] ?? [];
  const p1Prev = prevFacedownRef.current[1] ?? [];

  // 先に更新（次回のため）
  prevFacedownRef.current = { 0: p0Now, 1: p1Now };

  // 失敗系・付与系だけ除外
  if (latestLog) {
    if (isFailedActivationLog(latestLog)) return;
    if (isHiddenGainLog(latestLog)) return;
    if (isAbxGrantedByAppropriateUseLog(latestLog)) return;
  }

  // 相手が何か伏せを“消費”したタイミングを拾う（減ったカードだけ）
  const removed0 = p0Prev.length > p0Now.length ? diffRemoved(p0Prev, p0Now) : [];
  const removed1 = p1Prev.length > p1Now.length ? diffRemoved(p1Prev, p1Now) : [];

  // ABXだけに限定
  const abx0 = removed0.filter((c: any) => c?.type === "antibiotic");
  const abx1 = removed1.filter((c: any) => c?.type === "antibiotic");

  if (game.current !== HUMAN_INDEX) {
    if (abx1.length > 0) {
      abx1.forEach((card, i) => {
        triggerFlash({
          card,
          faceDown: false,
          by: 1,
          source: "ui",
          key: `ui:oppAbxRemoved:${Date.now()}:${i}:${String((card as any)?.id ?? "")}`,
          durationMs: 2300,
          label: lang === "en" ? "Antibiotic: activated" : "抗菌薬：発動"
        } as any);
      });
    }
  }
}, [
  game.players?.[0]?.facedown?.length,
  game.players?.[1]?.facedown?.length,
  latestLog,
]);

useEffect(() => {
  // ★ バトル切替時は前バトルのカード参照を完全破棄
  cardPoolRef.current = [];
  prevCardPoolRef.current = [];
  prevLogLenRef.current = 0;
}, [stageId]);

useEffect(() => {
  prevCardPoolRef.current = cardPoolRef.current;
  cardPoolRef.current = collectAllCards(game);
}, [game]);

const findCardFromPools = (name: string | null, typeHint?: string): Card | null => {
  if (!name) return null;
  const pools = [cardPoolRef.current, prevCardPoolRef.current];

  for (const pool of pools) {
    if (typeHint) {
      const hit = pool.find((c: any) => c?.name === name && c?.type === typeHint);
      if (hit) return hit;
    }
    const hitAny = pool.find((c: any) => c?.name === name);
    if (hitAny) return hitAny;
  }
  return null;
};

// ===== ログから「文中に含まれるカード名」を拾ってカード実体を特定 =====
const findCardMentionedInLog = (log: string, typeHint?: string): Card | null => {
  if (!log) return null;

  // 優先：現在 → 前フレーム
  const pools = [cardPoolRef.current, prevCardPoolRef.current];

  // 候補を集めて「最も長い名前」を優先（短い名前の誤爆を避ける）
  let best: Card | null = null;
  let bestLen = 0;

  for (const pool of pools) {
    const candidates = typeHint
      ? pool.filter((c: any) => c?.type === typeHint && typeof c?.name === "string")
      : pool.filter((c: any) => typeof c?.name === "string");

    for (const c of candidates) {
      const nm = String(c.name);
      if (!nm) continue;
      if (!log.includes(nm)) continue;

      if (nm.length > bestLen) {
        best = c;
        bestLen = nm.length;
      }
    }
    if (best) return best; // 現フレームで見つかったら即採用
  }

  return best;
};

  useEffect(() => {
    // ログが空なら何も表示しない

    if (!latestLog) {
      setDisplayedLog("");
      return;
    }

    // タイプライターを最初からやり直す
    setDisplayedLog("");
    let i = 0;
    const text = latestLog;

    const interval = setInterval(() => {
      i += 1;
      setDisplayedLog(text.slice(0, i));
      if (i >= text.length) {
        clearInterval(interval);
      }
    }, 25); // ここが「1文字あたりのスピード」（ms）

    return () => {
      clearInterval(interval);
    };
  }, [latestLog, game.log?.length]);

    // ★ ブロック系（ワクチン / アレルギー / 病原体隔離など）でSEを鳴らす
  useEffect(() => {
  if (!latestLog) return;

  // === ブロック系SE ===
  const isBlockLog =
    latestLog.includes("病原体隔離") ||
    latestLog.includes("アレルギーカード") ||
    (latestLog.includes("ワクチン") && latestLog.includes("無効化"));

  if (isBlockLog) {
    playSE(blockSeRef);
  }

  // === 重症化カード使用SE（人間・AI問わずログベースで鳴らす） ===
  // ここはログの書き方に合わせて調整。
  // 例）ログに「重症化」や「SEV_」が入っている前提で判定。
  const isSeverityLog =
    latestLog.includes("重症化") || latestLog.includes("SEV_");

  if (isSeverityLog) {
    playSE(severitySeRef);
  }
}, [latestLog]);

// ログ保険の重複抑止（同じログ連打を防ぐ）
const flashGuardRef = useRef<{ lastLog: string; lastTs: number }>({
  lastLog: "",
  lastTs: 0,
});

// ===== ログ保険：fx.flashCard が来ない場合でもログから推定してフラッシュ =====
useEffect(() => {
  if (!latestLog) return;

  const judge = shouldFlashFromLog(latestLog);
  if (!judge.ok) return;

 // ABX発動ログは「相手の発動（発動ボタン押下ログ）」だけ拾う
if (judge.typeHint === "antibiotic") {
  const isActivateOnly = isAbxManualActivateOnlyLog(latestLog);
  if (!isActivateOnly) return;

  // ✅ 手番(game.current)は信用しない。ログ本文から誰の行動か推定する。
  const inferByFromLog = (log: string): 0 | 1 | null => {
    if (!log) return null;
    if (log.includes("相手") || log.includes("敵") || log.includes("AI")) return 1;
    if (log.includes("あなた") || log.includes("自分") || log.includes("イッチ")) return 0;
    return null;
  };

  const by = inferByFromLog(latestLog);

  // ✅ 自分の「発動ボタン押下」は UI 側で既にフラッシュしてるので抑止
  //    （by が推定できない場合は “自分っぽい語が無い＝相手” として通す）
  if (by === HUMAN_INDEX) return;
}

  const now = Date.now();
  if (
    flashGuardRef.current.lastLog === latestLog &&
    now - flashGuardRef.current.lastTs < 300
  ) return;
  flashGuardRef.current = { lastLog: latestLog, lastTs: now };

  let card =
    findCardFromPools(judge.name ?? null, judge.typeHint) ??
    null;

  if (!card) card = findCardMentionedInLog(latestLog, judge.typeHint);

  // 失敗ログはフラッシュしない
if (isFailedActivationLog(latestLog)) return;

if (!card) return; // 

// ★ 追加：ログに名前が無い相手ABX「発動」だけは、相手の直近ABXでフラッシュする
if (!card && judge.typeHint === "antibiotic") {
  const isOppAction = game.current !== HUMAN_INDEX; // 相手ターン中のログ想定
  if (isOppAction && isAbxManualActivateOnlyLog(latestLog)) {
    card = pickLastOpponentAbx();
  }
}

  if (isHiddenGainLog(latestLog)) return;

  // ✅ 自分が使った「重症化」「アシスト」はフラッシュしない
if (
  game.current === HUMAN_INDEX &&
  (
    isSeverityCardLike(card) ||
    (card as any)?.type === "assist"
  ) &&
  (
    latestLog.includes("重症化") ||
    latestLog.includes("重症化ゾーン") ||
    latestLog.includes("SEV_") ||
    latestLog.includes("STATE_") ||
    latestLog.includes("Assist") ||
    latestLog.includes("アシスト") ||
    latestLog.includes("🫧")
  )
) return;

    // ✅ 抗菌薬適正使用で相手に入ったABXはフラッシュしない
  if (isAbxGrantedByAppropriateUseLog(latestLog)) return;

  // ✅ 自分が伏せABXの「発動ボタン」を押した瞬間はフラッシュしない（効果発現は別ログなので出る）
  if (game.current === HUMAN_INDEX && isAbxManualActivateOnlyLog(latestLog)) return;

  // ✅ ここが必要：実際にフラッシュを起動
    triggerFlash({
    card,
    faceDown: false,
    by: undefined,
    source: "log",
    key: `log:${game.log?.length ?? 0}:${localizeLog(latestLog)}`,
    durationMs: 1500,
    label: judge.typeHint === "antibiotic" ? "抗菌薬：発動" : undefined,
  });
}, [latestLog]);

  // ★ 勝敗表示用フラグ
  const winnerBy = (game.winner as any)?.by as 0 | 1 | undefined;

  const isDraw =
  !!game.winner &&
  (
    game.winner.type === "DECKOUT_DRAW" ||
    game.winner.type === "HC_DRAW" ||
    typeof winnerBy !== "number"
  );

  const humanWin =
    !!game.winner && !isDraw && winnerBy === HUMAN_INDEX;

    // ★ フラッシュ抑止用：重症化カードか？
const isSeverityCardLike = (c: any): boolean => {
  if (!c) return false;
  const id = String(c.id ?? "");
  const subtype = String(c.subtype ?? "");

  return subtype === "severity" || id.startsWith("SEV_") || id.startsWith("STATE_");
};

const battleEndSentRef = useRef(false);

useEffect(() => {
  if (!game.winner) {
    battleEndSentRef.current = false;
    return;
  }
  if (battleEndSentRef.current) return;
  battleEndSentRef.current = true;

  // ✅ draw も「負け扱い」でAppへ返す
  if (isDraw) {
    props.onBattleEnd?.(false);
    return;
  }

  props.onBattleEnd?.(humanWin);
}, [game.winner, isDraw, humanWin]);

  // ★ 勝利/敗北SE（確定した瞬間に1回だけ）
const winnerSePlayedRef = useRef(false);

useEffect(() => {
  if (!game.winner) {
    winnerSePlayedRef.current = false;
    return;
  }
  if (winnerSePlayedRef.current) return;
  winnerSePlayedRef.current = true;

  if (isDraw) {
    playSE(drawSeRef);
    return;
  }

  playSE(humanWin ? winSeRef : loseSeRef);
}, [game.winner, isDraw, humanWin]);

    // ★ 勝敗でBGM切替（勝利/敗北が確定した瞬間）
useEffect(() => {
  if (!BOARD_CONTROLS_BGM) return;

  if (!game.winner) {
    setBgmSrc(BGM_BATTLE);
    return;
  }

  if (isDraw) {
    setBgmSrc(SE_DRAW);
    return;
  }

  setBgmSrc(humanWin ? BGM_WIN : BGM_LOSE);
}, [BOARD_CONTROLS_BGM, game.winner, isDraw, humanWin]);

// ★ BGM制御：ループ、src差替え、再生
useEffect(() => {
  const a = bgmRef.current;
  if (!a) return;

  a.loop = true;
  a.volume = 0.35;

  a.pause();
  a.currentTime = 0;

  if (a.src !== bgmSrc) a.src = bgmSrc;

  // すでに開始してる（=ユーザー操作済み）なら再生
  if (bgmStartedRef.current) {
    const p = a.play();
    if (p && typeof (p as any).catch === "function") {
      (p as any).catch(() => {});
    }
  }
}, [bgmSrc]);

  // ========== ★ 演出用のローカルステート ==========
  // ① 相手がカードを使ったときに一瞬拡大表示する用
  const [flashCard, setFlashCard] = useState<{
    card: Card | null;
    faceDown?: boolean;
    by?: number;
    label?: string; 
  } | null>(null);

  // ===== フラッシュ統一パッチ（fx + log の二段構え）=====

// タイマー管理
const flashTimerRef = useRef<number | null>(null);

// 直近フラッシュの重複抑止（同一key短時間は捨てる）
const lastFlashRef = useRef<{ key: string; ts: number }>({ key: "", ts: 0 });

// ★ 追加：フラッシュ待ち行列
type FlashJob = {
  card: Card | null;
  faceDown?: boolean;
  by?: number;
  source: "fx" | "log";
  key: string;
  durationMs?: number;
  label?: string;
};

const flashQueueRef = useRef<FlashJob[]>([]);
const flashingRef = useRef(false);

const startNextFlash = () => {
  if (flashingRef.current) return;
  const job = flashQueueRef.current.shift();
  if (!job) return;

  flashingRef.current = true;

  // 既存タイマー停止（念のため）
  if (flashTimerRef.current) {
    window.clearTimeout(flashTimerRef.current);
    flashTimerRef.current = null;
  }

  setFlashCard({
    card: job.card ?? null,
    faceDown: !!job.faceDown,
    by: job.by,
    label: job.label,
  });

  const duration = job.durationMs ?? 1500;

  flashTimerRef.current = window.setTimeout(() => {
    setFlashCard(null);
    flashTimerRef.current = null;
    flashingRef.current = false;

    // ★ 次のフラッシュへ
    startNextFlash();
  }, duration);
};

// ★ 置き換え：共通トリガー（キューに積む）
const triggerFlash = (args: FlashJob) => {
  // ★ 最終防衛：カードが無い／不明ならフラッシュしない
  if (!args.card) return;
  const cid = String((args.card as any).id ?? "");
  if (cid === "__UNKNOWN__") return;

  const now = Date.now();
  if (lastFlashRef.current.key === args.key && now - lastFlashRef.current.ts < 400) return;
  lastFlashRef.current = { key: args.key, ts: now };

  flashQueueRef.current.push(args);
  if (!flashingRef.current) startNextFlash();
};

// ✅ 追加：複数ログをまとめて処理（同一ターン内に複数ABXが解決しても全部フラッシュする）
const prevLogLenRef = useRef<number>(0);

useEffect(() => {
  const logs: string[] = game.log ?? [];
  const curLen = logs.length;
  const prevLen = prevLogLenRef.current;

  // 初回は現在の長さに合わせる（過去ログを全部フラッシュしない）
  if (prevLen === 0) {
    prevLogLenRef.current = curLen;
    return;
  }

  if (curLen <= prevLen) {
    prevLogLenRef.current = curLen;
    return;
  }

  const newLogs = logs.slice(prevLen, curLen);

  // ★ 今回追加されたログを順に処理して、ABX効果発現は全部キューに積む
  newLogs.forEach((log, idx) => {
    if (!log) return;

    // ABX関係だけ拾う
const looksLikeAbx = log.includes("ABX") || log.includes("抗菌薬");

// 「発動」系 or 「効果発現」系
const isActivate =
  log.includes("発動") || log.includes("起動") || log.includes("使用") || log.includes("開始");
const isEffect =
  log.includes("効果発現") || log.includes("効果") || log.includes("発現");

// ★ここが重要：発動も拾う
if (!looksLikeAbx || (!isActivate && !isEffect)) return;

// ただし「効果発現」は fx.abx でフラッシュするのでログ側では拾わない（重複防止）
if (isEffect) return;

// ★ 修正：ログ文言に依存せず「その瞬間の手番」で相手/自分を判定する
const isManualActivateOnly = isAbxManualActivateOnlyLog(log);

if (isManualActivateOnly) {
  // ログが出た瞬間に「手番が自分(HUMAN)なら自分の発動」→捨てる
  // それ以外（AI手番など）なら相手の発動 → 許可
  const inferByFromLog = (s: string): 0 | 1 | null => {
  if (!s) return null;
  if (s.includes("相手") || s.includes("敵") || s.includes("AI")) return 1;
  if (s.includes("あなた") || s.includes("自分") || s.includes("イッチ")) return 0;
  return null;
};

const by = inferByFromLog(log);

// 自分の発動はUI側でフラッシュしてるので抑止。
// 推定不能なら “自分っぽい語がない＝相手寄り” として通す
if (by === HUMAN_INDEX) return;
}

const judge = shouldFlashFromLog(log);
let card: Card | null =
  findCardFromPools(judge.name ?? null, "antibiotic") ??
  findCardMentionedInLog(log, "antibiotic");
if (!card) return;

triggerFlash({
  card,
  faceDown: false,
  by: 1, // ここはUI表示用なら固定でも良い。厳密にやるならログの表現に合わせる
  source: "log",
  key: `log:abxActivate:${prevLen + idx}:${log}`,
  durationMs: 1500,
  label: lang === "en" ? "Antibiotic: activated" : "抗菌薬：発動"
});
  });

  prevLogLenRef.current = curLen;
}, [game.log?.length]);

// ===== ログ → カード名抽出（『』/「」対応）=====
const extractQuotedName = (s: string): string | null => {
  const m = s.match(/[『「](.+?)[』」]/);
  return m?.[1]?.trim() ?? null;
};

// ===== ログ → Assist名推定（ログが引用形式じゃないやつ用）=====
const inferAssistCardName = (log: string): string | null => {
  if (log.includes("手指衛生")) return "手指衛生";
  if (log.includes("ICU")) return "ICU";
  if (log.includes("アルコール")) return "アルコール消毒";
  if (log.includes("死菌") || log.includes("除菌") || log.includes("Killed")) return "死菌";
  return null;
};

// ===== ログ → Allergyカード実体を推定（見つからなくても最後の1枚を拾う）=====
const inferAllergyCardFromPools = (log: string): Card | null => {
  const pools = [cardPoolRef.current, prevCardPoolRef.current];

  let best: Card | null = null;
  let bestLen = 0;

  for (const pool of pools) {
    const candidates = pool.filter((c: any) => {
      if (!c) return false;
      if (c.type !== "state") return false;
      const sub = String(c.subtype ?? "");
      const id = String(c.id ?? "");
      return sub === "allergy" || id.startsWith("ALLERGY_");
    });

    // 1) ログ本文にカード名が含まれるなら最優先（最長一致）
    for (const c of candidates) {
      const nm = String(c.name ?? "");
      if (!nm) continue;
      if (!log.includes(nm)) continue;
      if (nm.length > bestLen) {
        best = c;
        bestLen = nm.length;
      }
    }
    if (best) return best;

    // 2) 含まれない場合：候補があれば「最後（直近に伏せた可能性が高い）」を拾う
    if (candidates.length > 0) {
      return candidates[candidates.length - 1];
    }
  }

  return null;
};

// ===== ログから「フラッシュすべきイベント」判定 =====
const shouldFlashFromLog = (
  log: string
): { ok: boolean; typeHint?: string; name?: string; faceDown?: boolean; label?: string } => {

    // ★ 追加：発動失敗（コスト不足など）はフラッシュしない
  if (isFailedActivationLog(log)) return { ok: false };

  // 除去系はフラッシュ不要（仕様）
  const isRemovalLog =
    log.includes("除去") || log.includes("取り除") || log.includes("消去") || log.includes("捨て");

  if (isRemovalLog) return { ok: false };

  // 1) 感染カード使用（※「性感染症」などの“状態カード名の感染”で誤爆しないようにガード）
const isStateLikeLog =
  log.includes("状態") ||
  log.includes("ステート") ||
  log.includes("重症化") ||
  log.includes("重症化ゾーン") ||
  log.includes("severity") ||
  log.includes("STATE_"); // ログにIDが混ざる場合の保険

if (
  !isStateLikeLog &&
  (
    log.includes("感染カード") ||              // ←これが一番強い根拠
    log.includes("を感染させ") ||
    log.includes("感染を置") ||
    log.includes("感染を起こ")
  ) &&
  !log.includes("混合感染")
) {
  const name = extractQuotedName(log);
  return { ok: true, typeHint: "infection", name: name ?? undefined };
}

  // 2) 重症化カード使用
if (log.includes("重症化") || log.includes("SEV_")) {

  const name = extractQuotedName(log);
  return { ok: true, typeHint: "state", name: name ?? undefined };
}

  // 3) アシスト（効果発現）
  if (log.includes("Assist") || log.includes("アシスト") || log.includes("🫧")) {
    const n = extractQuotedName(log) ?? inferAssistCardName(log);
    return { ok: true, typeHint: "assist", name: n ?? undefined };
  }

    // 4) 伏せ（ABX / アレルギー）
// 仕様：伏せた瞬間は「自分/相手どちらでも」フラッシュ無し
if (log.includes("伏せ")) {
  return { ok: false };
}

  // 4) アレルギー（効果発現） … 表向きフラッシュ（ブロック時に必ず見せる）
  if (log.includes("アレルギー")) {
    const name = extractQuotedName(log);
    return { ok: true, typeHint: "state", name: name ?? undefined, faceDown: false, label: "アレルギー" };
  }

  // 5) 抗菌薬：発動ボタン押下／効果発現
if (log.includes("抗菌薬") || log.includes("ABX")) {
  // 発動・起動・使用・効果発現系ワード
  const isActivate =
    log.includes("発動") || log.includes("起動") || log.includes("使用") || log.includes("開始");
  const isEffect =
    log.includes("効果") || log.includes("効果発現") || log.includes("発現");

  if (isActivate || isEffect) {
    const name = extractQuotedName(log);
    return { ok: true, typeHint: "antibiotic", name: name ?? undefined };
  }
}

  return { ok: false };
};

// ★ 発動失敗ログ（コスト不足等）はフラッシュ禁止
const isFailedActivationLog = (log: string): boolean => {
  if (!log) return false;

  // 文言はあなたの実ログに合わせて追加/調整してください
  return (
    log.includes("コストが足りません") ||
    log.includes("コスト不足") ||
    log.includes("発動できません") ||
    log.includes("発動できない") ||
    log.includes("使用できません") ||
    log.includes("使用できない") ||
    log.includes("支払えません") ||
    log.includes("支払えない")
  );
};

// ★ 手札が増える（山札/デッキから引く）ログは「カードの表面情報を見せない」ためフラッシュ抑止
const isHiddenGainLog = (log: string): boolean => {
  if (!log) return false;

  const gainHand =
    log.includes("手札に加え") || log.includes("手札へ加え") || log.includes("手札に追加");

  const fromDeck =
    log.includes("山札から") || log.includes("デッキから") || (log.includes("山札") && log.includes("手札"));

  // 今後増える可能性が高いので広めに拾う（必要なら絞ってOK）
  return gainHand && fromDeck;
};

// ★ 自分が「発動ボタン」を押した瞬間のログ（＝効果発現ではない）か？
//   → ここはフラッシュ禁止（ただし「効果発現」は許可）
const isAbxManualActivateOnlyLog = (log: string): boolean => {
  if (!log) return false;

  const isAbx = log.includes("抗菌薬") || log.includes("ABX");

  const isActivate =
    log.includes("発動") || log.includes("起動") || log.includes("使用") || log.includes("開始");

  const isEffect =
    log.includes("効果発現") || log.includes("効果") || log.includes("発現");

  return isAbx && isActivate && !isEffect;
};

// ★ 「抗菌薬適正使用」で相手に抗菌薬が“入る/追加される”系ログか？
//   → これはフラッシュ禁止（カード情報を見せない）
const isAbxGrantedByAppropriateUseLog = (log: string): boolean => {
  if (!log) return false;

  const isAppropriateUse =
    log.includes("抗菌薬適正使用") || log.includes("適正使用");

  if (!isAppropriateUse) return false;

  const isGain =
    log.includes("手札") ||
    log.includes("伏せ") ||
    log.includes("追加") ||
    log.includes("加え") ||
    log.includes("獲得");

  const isAbx = log.includes("抗菌薬") || log.includes("ABX");

  return isAppropriateUse && isGain && isAbx;
};

  // ② 感染ダメージ演出（0: 自分キャラ / 1: 相手キャラ）
  const [hitSide, setHitSide] = useState<0 | 1 | null>(null);

  // ③ 除菌エフェクト（owner: 0 自分 / 1 相手）
  const [clearFX, setClearFX] = useState<{ owner: 0 | 1; ts: number } | null>(
    null
  );

  // ④ 抗菌薬発動メッセージ
  const [abxMessage, setAbxMessage] = useState<string | null>(null);

  // ★ 捨て札メッセージ
const [discardMessage, setDiscardMessage] = useState<string | null>(null);

  // ★ 抗菌薬発動SE用 Audio インスタンス
  const abxAudioRef = useRef<HTMLAudioElement | null>(null);

  // ★ 追加：SE用の Audio インスタンス
  const selectSeRef = useRef<HTMLAudioElement | null>(null);
  const infectionSeRef = useRef<HTMLAudioElement | null>(null);
  const severitySeRef = useRef<HTMLAudioElement | null>(null);
  const blockSeRef = useRef<HTMLAudioElement | null>(null);
  const assistSeRef = useRef<HTMLAudioElement | null>(null);
  const introSeRef = useRef<HTMLAudioElement | null>(null);
  const winSeRef = useRef<HTMLAudioElement | null>(null);
  const loseSeRef = useRef<HTMLAudioElement | null>(null);
  const introSePendingRef = useRef(false);
  const drawSeRef = useRef<HTMLAudioElement | null>(null);

  // ★ 共通：SE再生ヘルパー（存在しない関数は使わない）
  const playSE = (ref: React.RefObject<HTMLAudioElement | null>, label = "SE") => {
  console.log(`[SE] try ${label}`, ref.current?.src);

  const a = ref.current;
  if (!a) {
    console.warn(`[SE] ${label} ref is null`);
    return;
  }

  try {
    a.currentTime = 0;
    const p = a.play();
    if (p && typeof (p as any).catch === "function") {
      (p as any).catch((e: any) => console.error(`[SE] ${label} blocked:`, e));
    }
  } catch (e) {
    console.error(`[SE] ${label} error:`, e);
  }
};

 useEffect(() => {
  if (!introBanner) {
    prevIntroRef.current = null;
    // introSePendingRef.current は消さない（←重要）
    return;
  }
  if (prevIntroRef.current === introBanner) return;
  prevIntroRef.current = introBanner;

  const audio = introSeRef.current;
  if (!audio) return;

  try {
    audio.currentTime = 0;
    const p = audio.play();
    if (p && typeof (p as any).catch === "function") {
      (p as Promise<void>).catch(() => {
        introSePendingRef.current = true; // ブロックされたので保留
      });
    }
  } catch {
    introSePendingRef.current = true;
  }
}, [introBanner]);

  // ④ ターン開始バナー（実際に表示するテキスト）
  const [turnBanner, setTurnBanner] = useState<"you" | "opp" | null>(null);

  // 「これから表示したいターン所有者」を表すキュー
  const [pendingTurnOwner, setPendingTurnOwner] = useState<0 | 1 | null>(null);

  // 初期感染フェーズ用：直近に処理した init 用バナー所有者を覚えておく
  const lastInitOwnerRef = useRef<0 | 1 | null>(null);

  // 直前の game.phase を覚えておく（「init から抜けた瞬間」を判定するため）
  const prevPhaseRef = useRef<string | null>(null);

  // ==== A. 通常ターン：game.current / game.phase が変わったら pending に積む ====
  useEffect(() => {
    // 初期感染中はここでは扱わない（init は flags から別途処理）
    if (game.phase === "init") return;

    const prevPhase = prevPhaseRef.current;

    // ★「init → 非 init」に変わった瞬間 かつ 自分ターンになったとき
    //   ＝相手の初期感染が終わって、自分ターンが始まる場面
    if (prevPhase === "init" && game.current === 0) {
      // 敵の初期感染カード表示（flashCard）を 2300ms で消しているので
      // それと合わせて 2300ms 後に YOUR TURN を出す
      const timer = setTimeout(() => {
        setPendingTurnOwner(0);
      }, 2300);

      return () => clearTimeout(timer);
    }

    // それ以外の通常のターン切り替えは即時
    setPendingTurnOwner(game.current as 0 | 1);
  }, [game.current, game.phase]);

  // game.phase の「前フレームの値」を覚えておく
  useEffect(() => {
    prevPhaseRef.current = game.phase;
  }, [game.phase]);

    // ==== B. 初期感染フェーズ：flags.initPlaced の変化から pending に積む ====
    useEffect(() => {
    if (game.phase !== "init") {
      // init が終わったらリセット
      lastInitOwnerRef.current = null;
      return;
    }

    const p0Done = !!game.players[0]?.flags?.initPlaced;
    const p1Done = !!game.players[1]?.flags?.initPlaced;

    let owner: 0 | 1 | null = null;

    if (!p0Done && !p1Done) {
  if (lastInitOwnerRef.current === null) {
    owner = firstPlayerIsEnemy ? 1 : 0;
  } else {
    owner = null;
  }
} else {
      // 先攻の初期感染後の ENEMY TURN は HandModal 内で setTurnBanner("opp") 済み
      // ここでは何もしない
      owner = null;
    }

    if (owner === lastInitOwnerRef.current) return;
    lastInitOwnerRef.current = owner;

    if (owner !== null) {
      setPendingTurnOwner(owner);
    }
  }, [
    game.phase,
    game.players[0]?.flags?.initPlaced,
    game.players[1]?.flags?.initPlaced,
  ]);

    // ==== C. エフェクト（flashCard / ダメージ揺れ / 除菌）が出ている間はバナーを出さない ====
   const fxActive =
  !!introBanner || !!flashCard || hitSide !== null || !!clearFX || !!abxMessage || !!discardMessage;

  // ==== D-1. pendingTurnOwner を処理して「バナーを出すだけ」 ====
  useEffect(() => {
    if (pendingTurnOwner === null) return;
    if (fxActive) return; // まだ相手カード表示などが残っているなら待機

    const isHumanTurn = pendingTurnOwner === 0;
    setTurnBanner(isHumanTurn ? "you" : "opp");

    // この pending は消費済みなのでクリア
    setPendingTurnOwner(null);
  }, [pendingTurnOwner, fxActive]);

  // ==== D-2. turnBanner が出たら、必ず 1.5秒後に消す ====
  useEffect(() => {
    if (!turnBanner) return;

    const timer = setTimeout(() => {
      setTurnBanner(null);
    }, 1500); 

    return () => clearTimeout(timer);
  }, [turnBanner]);

// fx から演出トリガーを拾う（取りこぼし防止：ts依存をやめる）
useEffect(() => {
  if (!fx?.flashCard) return;

  const rawBy = (fx.flashCard as any).by as 0 | 1 | undefined;

// ✅ by が無いことがあるので推定する（ここが本丸）
const inferByFromLog = (log: string): 0 | 1 | null => {
  if (!log) return null;
  if (log.includes("相手") || log.includes("敵") || log.includes("AI")) return 1;
  if (log.includes("あなた") || log.includes("自分") || log.includes("イッチ")) return 0;
  return null;
};

const by: 0 | 1 | undefined =
  typeof rawBy === "number"
    ? rawBy
    : (inferByFromLog(latestLog) ?? (game.current as 0 | 1));

  const isHuman = by === HUMAN_INDEX; 
  const isMe = isHuman;


  const hintedName =
    (fx.flashCard as any).name ??
    (fx.flashCard as any).cardName ??
    null;

  const typeHint = (fx.flashCard as any).typeHint as string | undefined;

  let card: Card | null =
    (fx.flashCard as any).card ??
    findCardFromPools(hintedName, typeHint);

  // fx側も名前が取れないことがあるのでログ含有で保険
  if (!card && latestLog) {
    card = findCardMentionedInLog(latestLog, typeHint);
  }

  if (!card) {
    card = {
      id: "__UNKNOWN__",
      type: typeHint ?? "state",
      name: hintedName ?? "（不明）",
    } as any;
  }

  // ✅ ABXは「基本ログ側で発動フラッシュ」だが、取りこぼし保険として
//   fx.flashCard でも「相手の発動」だけは許可する（効果発現は fx.abx 側で出す）
if ((card as any)?.type === "antibiotic") {
  if (!!(fx.flashCard as any).faceDown) return;

  // ★ 削除：自分ABXを捨てない（発動フラッシュ復活）
  // if (by === HUMAN_INDEX) return;

  if (
    latestLog &&
    (latestLog.includes("効果発現") || latestLog.includes("効果") || latestLog.includes("発現"))
  ) return;

  triggerFlash({
    card,
    faceDown: false,
    by,
    source: "fx",
    key: `fx:abxActivate:${(fx.flashCard as any).ts ?? JSON.stringify(fx.flashCard)}`,
    durationMs: 1500,
    label: lang === "en" ? "Antibiotic: activated" : "抗菌薬：発動"
  });
  return;
}

  // ✅ 伏せた瞬間は「自分/相手どちらでも」フラッシュしない
if (!!(fx.flashCard as any).faceDown) {
  return;
}

// ✅ 自分が使った「重症化」「アシスト」はフラッシュしない
if (by === HUMAN_INDEX) {
  if (isSeverityCardLike(card)) return;
  if ((card as any)?.type === "assist") return;
}

    // ★ 追加：山札→手札の増加ログでは、引いたカードを見せない（フラッシュしない）
  if (isHiddenGainLog(latestLog)) {
    return;
  }

    // ✅ 抗菌薬適正使用で相手に入ったABXはフラッシュしない
  if (isAbxGrantedByAppropriateUseLog(latestLog)) {
    return;
  }

  // ✅ 自分が伏せABXの「発動ボタン」を押した瞬間はフラッシュしない
  if (
    by === HUMAN_INDEX &&
    (card as any)?.type === "antibiotic" &&
    isAbxManualActivateOnlyLog(latestLog)
  ) {
    return;
  }

  triggerFlash({
    card,
    faceDown: !!(fx.flashCard as any).faceDown,
    by,
    source: "fx",
    key: `fx:flash:${(fx.flashCard as any).ts ?? JSON.stringify(fx.flashCard)}`,
    durationMs: 1500,
  });
  // ★依存は「オブジェクト自体」。これで ts が無くても発火する
}, [fx?.flashCard]);

  useEffect(() => {
    if (!fx) return;

    // ② 感染ダメージ（短いバウンド）
    if (typeof fx.hitSide === "number") {
      setHitSide(fx.hitSide as 0 | 1);
      const t = setTimeout(() => setHitSide(null), 400);
      return () => clearTimeout(t);
    }
  }, [fx?.hitSide]);

  useEffect(() => {
  if (!fx || !fx.cleared) return;

  const owner = fx.cleared.owner as 0 | 1;
  setClearFX({ owner, ts: Date.now() });

  // ★ ここが追加：fx.cleared が持ってる organ/card を使って ghostInfection を出す
  // もし organ/card が無い場合は ghost は出さない（無理に出さない方が安全）
  const organ = (fx.cleared as any).organ as Organ | undefined;
  const card = (fx.cleared as any).card as Card | undefined;

  if (organ && card) {
    setGhostInfection({ owner, organ, card });
  }

  const t = setTimeout(() => {
    setClearFX(null);
    setGhostInfection(null);
  }, 800);

  return () => clearTimeout(t);
}, [fx?.cleared?.ts]);

// 1) 抗菌薬メッセージ＋SE
useEffect(() => {
  if (!fx?.abx) return;

  const name = (fx.abx as any).name as string;
  setAbxMessage(`${name} の効果発動`);

  const audio = abxAudioRef.current;
  if (audio) {
    try { audio.currentTime = 0; void audio.play(); } catch {}
  }

  const timer = setTimeout(() => setAbxMessage(null), 1500);
  return () => clearTimeout(timer);
}, [fx?.abx]);

// 2) 抗菌薬フラッシュ（キュー）
useEffect(() => {
  if (!fx?.abx) return;

  const by = (fx.abx as any).by as 0 | 1 | undefined;

  const abxCard: Card | null =
    (fx.abx as any).card ??
    findCardFromPools((fx.abx as any).name ?? null, "antibiotic");

  const abxTs = (fx.abx as any).ts ?? Date.now();
  const abxName = (fx.abx as any).name ?? (abxCard as any)?.name ?? "ABX";

  triggerFlash({
    card: abxCard ?? null,
    faceDown: false,
    by,
    source: "fx",
    key: `fx:abx:${abxTs}:${abxName}`,
    durationMs: 1500,
    label: "抗菌薬：効果発現",
  });
}, [fx?.abx?.ts]);

// ★ 手札を捨てたときの中央メッセージ（LVFX/GRNX/LSFX の副作用用）
useEffect(() => {
  if (!fx || !fx.discard) return;

  const text = (fx.discard as any).text as string;
  setDiscardMessage(text);

  const t = setTimeout(() => {
    setDiscardMessage(null);
  }, 1200);

  return () => clearTimeout(t);
}, [fx?.discard?.ts]);

const [retireConfirmOpen, setRetireConfirmOpen] = useState(false);

return (
  <div
    className="w-full h-full relative overflow-hidden"
    style={{
      height: "100%",
      backgroundImage: `url(${stage.bg})`,
      backgroundSize: "cover",
      backgroundPosition: "center",
    }}

    onPointerDown={() => {
  startBGM();

  if (introSePendingRef.current) {
    playSE(introSeRef);
    introSePendingRef.current = false;
  }
}}
  >

      {/* 背景白かぶせ */}
      <div className="absolute inset-0 bg-white/30" />

           {/* キャラ */}
            <div
        className="absolute left-[15%] z-[5] pointer-events-none"
        style={{ top: isMd ? "26%" : "26%" }}
      >
        <img
          src={stage.meAvatar}
          alt={meName}
          className={`w-[260px] md:w-[320px] h-auto object-contain drop-shadow-[0_8px_18px_rgba(0,0,0,0.25)] ${
            hitSide === 0 ? "hit-shake-left" : ""
          }`}
        />
      </div>

            <div
        className="absolute right-[24%] z-[5] pointer-events-none"
        style={{ top: isMd ? "10%" : "12%" }}
      >
        <img
          src={stage.oppAvatar}
          alt={oppName}
          className={`w-[260px] md:w-[300px] h-auto object-contain drop-shadow-[0_8px_18px_rgba(0,0,0,0.25)] ${
            hitSide === 1 ? "hit-shake-right" : ""
          }`}
        />
      </div>

      {/* ターン開始バナー（state turnBanner に従って 1秒だけ表示） */}
            {turnBanner && (
        <div className="absolute inset-0 z-[60] flex items-center justify-center pointer-events-none">
          <div className="bg-black/60 px-6 py-3 rounded-2xl text-white text-5xl md:text-3xl font-bold shadow-lg">
            {turnBanner === "you" ? "YOUR TURN" : "ENEMY TURN"}
          </div>
        </div>
      )}

{/* ★ 戦闘開始テロップ：「〇〇が現れた！」 */}
{introBanner && (
  <div className="absolute inset-0 z-[65] flex items-center justify-center pointer-events-none">
    <div className="bg-black/70 px-6 py-3 rounded-2xl text-white text-3xl md:text-4xl font-bold shadow-xl">
      {lang === "en" ? `${oppName} appeared!` : `${oppName}が現れた！`}
    </div>
  </div>
)}

      {/* 抗菌薬発動メッセージ */}
      {abxMessage && (
        <div className="absolute inset-0 z-[55] flex items-center justify-center pointer-events-none">
          <div className="bg-black/70 px-5 py-3 rounded-2xl text-white text-2xl md:text-3xl font-bold shadow-xl">
            {abxMessage}
          </div>
        </div>
      )}

{discardMessage && (
  <div className="absolute inset-0 z-[55] flex items-center justify-center pointer-events-none">
    <div className="bg-black/70 px-5 py-3 rounded-2xl text-white text-2xl md:text-3xl font-bold shadow-xl">
      {discardMessage}
    </div>
  </div>
)}

      {/* ① 相手カードフラッシュ用オーバーレイ */}
{/* ① 相手カードフラッシュ用オーバーレイ（★画面基準 fixed / Portal） */}
{flashCard &&
  typeof document !== "undefined" &&
  createPortal(
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 2147483647, // ★ これ以上は無い最強
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        pointerEvents: "none", // クリックを邪魔しない
      }}
    >
      <div className="bg-black/40 rounded-2xl p-3 flex flex-col items-center gap-2">
        <CardThumb
          card={
            flashCard.card ??
            ({ id: "__UNKNOWN__", type: "state", name: "（不明）" } as any)
          }
          size={flashSize}
          faceDown={!!flashCard.faceDown}
          lang={lang} 
        />

        {(() => {
          // ✅ 伏せた瞬間は“誰が伏せても”名前を出さない
          if (flashCard.faceDown) return null;

          const text =
  flashCard.label ??
  (lang === "en"
    ? (flashCard.card?.name_en ?? flashCard.card?.name)
    : flashCard.card?.name);
          if (!text) return null;

          return <div className="text-white text-lg font-bold drop-shadow">{text}</div>;
        })()}
      </div>
    </div>,
    document.body
  )}

      {/* ③ 除菌エフェクト（owner 側の近くでピンッ→フェード） */}
      {clearFX && (
        <div className="absolute inset-0 z-[25] pointer-events-none">
          <div
            className={`absolute top-[30%] ${
              clearFX.owner === 0 ? "left-[20%]" : "right-[25%]"
            }`}
          >
            <div className="animate-ping">
              <CardThumb card={{}} size={80} faceDown lang={lang} />
            </div>
          </div>
        </div>
      )}

      {/* UI 本体（下に固定バー分の余白を多めに） */}
      <div className="relative z-10 w-full h-full p-2 md:p-3 pb-40">
        <div className="mx-auto w-full max-w-[1280px] grid auto-rows-auto gap-2 md:gap-3">
          {/* 重症化帯 */}
          <div className="grid grid-cols-2 gap-2">
            <div className="rounded-xl border bg-white/60 px-2 py-1 backdrop-blur">
              <div className="text-[11px] opacity-70 mb-0.5">
  {lang === "en" ? "Severity (Opponent → You)" : "重症化（相手 → 自分）"}
</div>
              <div className="flex flex-wrap gap-1">
                {(uiOpp.severityZone ?? []).map((c: Card, i: number) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => openZoom(c)}
                    className="px-2 py-0.5 rounded-full border bg-rose-50 text-[10px] whitespace-nowrap hover:shadow"
                    title={lang === "en" ? (c.name_en ?? c.name) : c.name}
                  >
                    {lang === "en" ? (c.name_en ?? c.name) : c.name}
                  </button>
                ))}
              </div>
            </div>

            <div className="rounded-xl border bg-white/60 px-2 py-1 backdrop-blur">
              <div className="text-[11px] opacity-70 mb-0.5">
  {lang === "en" ? "Severity (You → Opponent)" : "重症化（自分 → 相手）"}
</div>
              <div className="flex flex-wrap gap-1 justify-end">
                {(uiYou.severityZone ?? []).map((c: Card, i: number) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => openZoom(c)}
                    className="px-2 py-0.5 rounded-full border bg-rose-50 text-[10px] whitespace-nowrap hover:shadow"
                    title={lang === "en" ? (c.name_en ?? c.name) : c.name}
                  >
                    {lang === "en" ? (c.name_en ?? c.name) : c.name}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* 先攻IS + 自分/相手の感染状況 */}
          <div className="grid grid-cols-12 gap-1 -mt-2 md:-mt-1">
            {/* 左：自分側（先攻IS → 自分感染状況） */}
            <div className="col-span-4 flex flex-col gap-2">
              {/* 先攻ISカラム（ボタン込み） */}
              <div className="w-full max-w-[460px] rounded-xl border bg-white/60 p-3 backdrop-blur">
                <div className="flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <div className="font-semibold truncate">
  {meName}
</div>
                    <div className="text-sm">
{lang === "en" ? "Cost" : "残コスト"}: <b>{uiYou.cost}</b>
<span className="mx-2 opacity-60">/</span>
{lang === "en" ? "Deck" : "山札"}: <b>{uiYouDeckCount}</b>
</div>
                  </div>
                  <div className="flex-1">
  {/* 先攻が相手に与えたダメージ量＝相手の IS */}
  <Gauge value={uiOpp.IS} max={isLimit} label={`${lang === "en" ? "First" : "先攻"} IS: ${uiOpp.IS}/${isLimit}`} />
</div>
                </div>

                {/* ISバー直下のボタン列 */}
                <div className="mt-2 flex gap-2 justify-end">
                  <button
  onClick={() => {
    if (game.current !== controllerIdx) return; // ✅ 相手ターンは無視
    endTurn();
  }}
  disabled={
    game.phase !== "main" ||
    !!game.winner ||
    game.current !== controllerIdx // ✅ ここが本命
  }
  className="px-3 py-1.5 rounded text-xs bg-slate-700 text-white disabled:opacity-40"
>
  {lang === "en" ? "End Turn" : "ターン終了"}
</button>
                  <button
  onClick={() => setFacedownOpen(true)}
  className="px-3 py-1.5 rounded border text-xs bg-indigo-50 border-indigo-200"
>
  {lang === "en"
    ? `Face-down List (${uiFacedown.length})`
    : `伏せ一覧 (${uiFacedown.length})`}
</button>
                  <button
  onClick={() => setRetireConfirmOpen(true)}
  disabled={!!game.winner}
  className="px-3 py-1.5 rounded border text-xs bg-emerald-50 border-emerald-200 text-emerald-800 disabled:opacity-40"
>
  {lang === "en" ? "Retire" : "リタイア"}
</button>
                </div>
              </div>

              {/* 自分の感染状況（ISカラムのすぐ下） */}
              <div className="w-full max-w-[300px] rounded-xl border bg-white/15 p-3 backdrop-blur max-h-63 overflow-y-auto relative z-20">
                <div className="font-semibold mb-2">
  {lang === "en" ? "Infected Organs (Opponent → You)" : "感染中の臓器（相手 → 自分）"}
</div>
                <OrganTable
                  rows={infectedRowsForUI.me}
                  align="left"
                  ownerSide={0}
                  ghostInfection={ghostInfection}
                  onClickCard={(card: Card) => openZoom(card)}
                  pendingAssist={pendingAssist}
                  applyAssistTarget={applyAssistTarget}
                  lang={lang}
                />
              </div>
            </div>

            {/* 右：相手 IS + 相手の感染状況*/}
            <div className="col-span-8 flex flex-col gap-2 items-end">
              {/* 後攻ISバー */}
              <div className="w-full max-w-[410px] rounded-xl border bg-white/60 p-3 backdrop-blur">
                <div className="flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <div className="font-semibold truncate">
   {oppName}
</div>
<div className="text-sm">
{lang === "en" ? "Face-down" : "伏せ"}: {(uiOpp?.facedown ?? []).length}
<span className="mx-1 opacity-60">/</span>
{lang === "en" ? "Deck" : "山札"}: {uiOppDeckCount}
</div>
                  </div>
                  <div className="flex-1">
  {/* 後攻が先攻に与えたダメージ量＝自分の IS */}
 <Gauge value={uiYou.IS} max={isLimit} label={`${lang === "en" ? "Second" : "後攻"} IS: ${uiYou.IS}/${isLimit}`}/>
</div>
                </div>
                <div className="mt-2 flex flex-wrap gap-1 opacity-70 justify-end">
                  {Array.from({ length: uiOppHandCount }).map((_, i) => (
                    <div key={i} className="shrink-0">
                      {/* 後攻の手札は少し小さめ */}
                      <CardThumb card={{}} size={25} faceDown={true}lang={lang}  />
                    </div>
                  ))}
                </div>
              </div>

              {/* 相手感染状況：幅を自分と完全に揃える */}
              <div className="w-full max-w-[300px] rounded-xl border bg-white/15 p-3 backdrop-blur max-h-63 overflow-y-auto relative z-20">
                <div className="font-semibold mb-2">
  {lang === "en" ? "Infected Organs (You → Opponent)" : "感染中の臓器（自分 → 相手）"}
</div>
                <OrganTable
                  rows={infectedRowsForUI.opp}
                  align="right"
                  ownerSide={1}
                  ghostInfection={ghostInfection}
                  onClickCard={(card: Card) => openZoom(card)}
                  pendingAssist={pendingAssist}
                  applyAssistTarget={applyAssistTarget}
                  lang={lang}
                />
              </div>
            </div>
          </div>
          {/* 上段はここまで。手札とログは固定バーに移動 */}
        </div>
      </div>

           {/* 画面下端固定：手札 + ログ */}
      <div className="fixed left-0 right-0 bottom-0 z-20">
        <div className="mx-auto max-w-[1280px] px-2 md:px-3 pb-2">
               {/* 手札 */}
          <div className="mb-2 rounded-t-2xl bg-white/90 backdrop-blur border border-b-0 px-2 pt-2">

            {/* 手札本体＋右端ボタン列を1行に並べる */}
            <div className="flex items-stretch gap-2">
              {/* 左側：手札 */}
              <div className="flex gap-2 overflow-x-auto pb-1 flex-1">
                {visibleHand.map((c: Card, i: number) => (
                  <button
                    key={i}
                    onClick={() =>
                      onClickHand(
                        phase === "init" &&
                          typeof forceHandIndex === "number" &&
                          forceHandIndex !== null
                          ? forceHandIndex
                          : i
                      )
                    }
                    className={`px-2 py-2 rounded border shrink-0 ${
                      c.type === "infection"
                        ? "bg-emerald-50 border-emerald-200"
                        : c.type === "antibiotic"
                        ? "bg-indigo-50 border-indigo-200"
                        : c.type === "state"
                        ? "bg-amber-50 border-amber-200"
                        : c.type === "assist"
                        ? "bg-teal-50 border-teal-200"
                        : "bg-white"
                    } hover:shadow`}
                    title={lang === "en" ? (c.name_en ?? c.name) : c.name}
                  >
                    <CardThumb card={c} size={109} lang={lang} />
                  </button>
                ))}
              </div>

              {/* 右側：縦ボタン列（伏せ・感受性・臓器） */}
<div className="flex flex-col gap-1 items-stretch shrink-0">
  <button
    onClick={() => setFacedownOpen(true)}
    className="px-3 py-1.5 rounded border bg-indigo-50 border-indigo-200 text-xs"
  >
    {lang === "en"
      ? `Face-down List (${uiFacedown.length})`
      : `伏せ一覧 (${uiFacedown.length})`}
  </button>
  <button
    onClick={openAbxList}
    className="px-3 py-1 rounded border bg-white text-xs"
  >
    {lang === "en" ? "Antibiotic Susceptibility List" : "抗菌薬感受性一覧"}
  </button>
  <button
    onClick={openOrganList}
    className="px-3 py-1 rounded border bg-white text-xs"
  >
    {lang === "en" ? "Infectable Organs List" : "感染可能臓器一覧"}
  </button>
             {/* ★ チュートリアルボタン */}
                <button
                  onClick={openTutorial}
                  className="px-3 py-1 rounded border bg-white text-xs"
                >
                  {lang === "en" ? "Tutorial" : "チュートリアル"}
                </button>

                {/* ✅ DEBUG: 相手手動ON/OFF */}
                {IS_DEV && (
  <button
    type="button"
    onClick={() => setDebugOppManual((v) => !v)}
    className={
      "px-3 py-1 rounded border text-xs " +
      (debugOppManual
        ? "bg-emerald-600 text-white border-emerald-700"
        : "bg-white text-slate-800")
    }
  >
    DEBUG: 相手手動 {debugOppManual ? "ON" : "OFF"}
  </button>
)}
              </div>
 {/* DEV: 任意カード注入（DEVビルドでのみ表示） */}
{IS_DEV && (devInjectCard || devSetCost || devClearAllInfections) && (
  <button
    type="button"
    onClick={() => setDevOpen(true)}
    className="px-3 py-1 rounded border bg-black text-white text-xs"
    title="DEV：任意カードを注入"
  >
    DEV
  </button>
)}
            </div>
          </div>

                    {/* ログ（下端） */}
<div className="rounded-b-2xl border bg-white/95 backdrop-blur px-2 pb-2 pt-1 shadow relative h-13">
  {/* ログ本文 */}
  <div className="text-xl whitespace-pre-wrap pr-28">
    {displayedLog ? localizeLog(displayedLog) : "-"}
  </div>

  {/* 右下ボタン群（ログ枠の中） */}
  <div className="absolute right-2 bottom-2 flex gap-2">
    <button
  onClick={() => {
    if (game.current !== controllerIdx) return; // ✅ 相手ターンは無視
    endTurn();
  }}
  disabled={
    game.phase !== "main" ||
    !!game.winner ||
    game.current !== controllerIdx // ✅ ここが本命
  }
  className="px-3 py-1.5 rounded text-xs bg-slate-700 text-white disabled:opacity-40"
>
  {lang === "en" ? "End Turn" : "ターン終了"}
</button>

    <button
      onClick={() => setLogOpen(true)}
      className="px-3 py-1.5 rounded border text-xs bg-white"
    >
      ログ一覧
    </button>
  </div>
</div>
        </div>
      </div>

            {/* タップ前進オーバーレイ：UIを殺さないように、モーダル中は無効化 */}
      {game?.awaitTap && !handOpen && !facedownOpen && !logOpen && !alcoholOpen && !tutorialOpen && !devOpen && !zoomInfo && (
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            (game.onTapAdvance ?? (() => {}))();
          }}
          className="absolute inset-0 z-20 bg-black/10"
          aria-label={lang === "en" ? "Tap to continue" : "タップで進む"}
        />
      )}

      {/* モーダル群 */}
      <HandModal
      lang={lang}
        open={handOpen}
        onClose={() => setHandOpen(false)}
        card={selectedCard}
        placeMode={placeMode}
        organs={organsForModal}
        isInit={phase === "init"}
        canPlaceInfection={canPlaceInfection}
        canPlaceStateMix={canPlaceStateMix}
        canPlaceSeverity={canPlaceSeverity}
        canPlaceSeverityGlobal={canPlaceSeverityGlobal}
        isSeverity={isSeverity}
        isOrganTargetedSeverity={isOrganTargetedSeverity}
        me={uiYou}
        onPlayInfection={(o, opts) => {
          // もともとの処理
          onPlayInfection(o, opts);

           // ★ 感染カード使用SE
          playSE(infectionSeRef);

          // 自分の初期感染後に ENEMY TURN を必ず表示
          if (phase === "init" && game.current === 0) {
            setTurnBanner("opp");
          }
        }}
        onPlaceStateMix={(o) => {

    // 重症化（STATE_MIX）を置く
    onPlaceStateMix(o);
    // ★ 重症化カード使用のSE（感染と同じSEを使う想定）
    playSE(severitySeRef);
  }}
  onPlaceSeverity={(o) => {
    // 重症化カードを置く
    onPlaceSeverity(o);
    // ★ 重症化カード使用SE
    playSE(severitySeRef);
  }}
        onSubmitAssistOrOther={() => {
          if (selectedCard?.type === "assist") {
            if (selectedCard.face_down) {
              setFaceDownABX();
            } else {
              useAssist();
              playSE(assistSeRef);
            }
          } else if (selectedCard?.type === "antibiotic") {
            setFaceDownABX();
          } else if (
            selectedCard?.type === "state" &&
            ((selectedCard as any).subtype === "allergy" ||
              String(selectedCard?.id ?? "").startsWith("ALLERGY_"))
          ) {
            setFaceDownABX();
          }
        }}
      />

      <FacedownModal
      lang={lang}
        open={facedownOpen}
        facedown={uiFacedown}
        onSelectActivate={(i) => activateFacedownFromModal(i)}
        onZoomCard={(card: Card, i: number) => {
          const isActivatable = card.type === "antibiotic";
          openZoom(
            card,
            isActivatable ? () => activateFacedownFromModal(i) : undefined,
            isActivatable
          );
        }}
        onClose={() => setFacedownOpen(false)}
      />

      <LogModal
      lang={lang}
        open={logOpen}
        logs={(game.log ?? []).map(localizeLog)}
        onClose={() => setLogOpen(false)}
      />

      <CardZoomModal
        open={!!zoomInfo}
        card={zoomInfo?.card ?? null}
        canActivate={zoomInfo?.canActivate ?? false}
        onActivate={zoomInfo?.onActivate}
        onClose={() => setZoomInfo(null)}
        lang={lang}
      />

      <AlcoholModal
      lang={lang}
  open={alcoholOpen && !!pendingAssist && pendingAssist.id === "ASSIST_ALCOHOL"}
  hand={alcoholTargetPlayer?.hand ?? []}
  onSelect={(i) => {
  if (!applyAssistTarget || !pendingAssist) return;

  const c = (alcoholTargetPlayer?.hand ?? [])[i];
  const ok =
    c?.type === "infection" && !hasTag(c, "not_removed_by_alcohol");

  if (!ok) {
    // 対象外を押しても閉じない（選び直し可能）
    return;
  }

  applyAssistTarget(pendingAssist, { index: i });
  setAlcoholOpen(false);
}}

  onClose={() => setAlcoholOpen(false)}
/>

 {/* TB系ABXなどの自己手札1枚捨てモーダル */}
      <SelfDiscardModal
      lang={lang}
  open={!!selfDiscardRequest}
  hand={selfDiscardHand}
  onSelect={(i) => {
    onResolveSelfDiscard?.(i);
  }}
/>

          {/* 抗菌薬感受性一覧（xlsx → セル表示） */}
<ModalBase
  open={abxListOpen}
  onClose={() => setAbxListOpen(false)}
  maxW="max-w-6xl"
>
  <div className="w-full">
    <div className="font-semibold mb-2 text-sm">
  {lang === "en" ? "Antibiotic Susceptibility List" : "抗菌薬感受性一覧"}
</div>

    {abxSheetErr && (
      <div className="text-sm text-red-600">
        読み込みに失敗しました: {abxSheetErr}
        <div className="text-[11px] opacity-70 mt-1">
          public/help/abx_sensitivity.xlsx が存在するか確認してください。
        </div>
      </div>
    )}

    {!abxSheet && !abxSheetErr && (
      <div className="text-sm opacity-70">{lang === "en" ? "Loading..." : "読み込み中..."}</div>
    )}

    {abxSheet && <SheetGrid data={abxSheet} stickyHeaderRows={1} stickyLeftCols={1} lang={lang} />}
  </div>
</ModalBase>

      {/* 感染可能臓器一覧（xlsx → セル表示） */}
<ModalBase
  open={organListOpen}
  onClose={() => setOrganListOpen(false)}
  maxW="max-w-6xl"
>
  <div className="w-full">
    <div className="font-semibold mb-2 text-sm">
  {lang === "en" ? "Infectable Organs List" : "感染可能臓器一覧"}
</div>

    {orgSheetErr && (
      <div className="text-sm text-red-600">
        読み込みに失敗しました: {orgSheetErr}
        <div className="text-[11px] opacity-70 mt-1">
          public/help/infection_organs.xlsx が存在するか確認してください。
        </div>
      </div>
    )}

    {!orgSheet && !orgSheetErr && (
      <div className="text-sm opacity-70">{lang === "en" ? "Loading..." : "読み込み中..."}</div>
    )}

    {orgSheet && <SheetGrid data={orgSheet} stickyHeaderRows={1} stickyLeftCols={1} lang={lang} />}
  </div>
</ModalBase>

             {/* ★ チュートリアル画像モーダル（7枚スライド + 背景透明） */}
      <ModalBase
        open={tutorialOpen}
        onClose={() => setTutorialOpen(false)}
        maxW="max-w-5xl"
        // パネルも背景も透明にする
        panelClassName="bg-transparent shadow-none p-0"
        backdropClassName="bg-transparent"
      >
        <div className="w-full flex flex-col items-center justify-center">
          <div className="font-semibold mb-2 text-sm text-white drop-shadow">
            {lang === "en" ? "Tutorial" : "チュートリアル"}（{tutorialIndex + 1} / {TUTORIAL_IMGS(lang).length}）
          </div>
          <div className="max-h-[80vh] max-w-full flex items-center justify-center">
            <img
              src={TUTORIAL_IMGS(lang)[tutorialIndex]}
              alt={`{lang === "en" ? "Tutorial" : "チュートリアル"} ${tutorialIndex + 1}`}
              className="max-h-[80vh] max-w-full cursor-pointer"
              onClick={handleNextTutorial}
            />
          </div>
          <div className="mt-2 text-[11px] text-white/80 drop-shadow">
            画像をクリックすると次のページに進みます
          </div>
        </div>
      </ModalBase>

<ModalBase
  open={!!devOpen}
  onClose={() => setDevOpen(false)}
  maxW="max-w-xl"
>
  <div className="space-y-3">
    <div className="font-semibold">DEV：カード注入</div>

    <div className="flex items-center gap-2 text-sm">
      <span className="opacity-70">対象</span>
      <select
        value={devOwner}
        onChange={(e) => setDevOwner(Number(e.target.value) as 0 | 1)}
        className="border rounded px-2 py-1"
      >
        <option value={0}>イッチ</option>
        <option value={1}>後攻</option>
      </select>
    </div>

    <div className="flex items-center gap-2">
      <input
        value={devCardId}
        onChange={(e) => setDevCardId(e.target.value)}
        placeholder='カードID（例: CHLAM）'
        className="flex-1 border rounded px-2 py-1 text-sm"
      />
            <button
        type="button"
        className="px-3 py-2 rounded bg-indigo-600 text-white text-sm"
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          const id = devCardId.trim();
          if (!id) return;
          console.log("[DEV] inject hand", { owner: devOwner, id });
          devInjectCard?.({ owner: devOwner, zone: "hand", cardId: id });
        }}
      >
        手札へ
      </button>
            <button
        type="button"
        className="px-3 py-2 rounded bg-slate-700 text-white text-sm"
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          const id = devCardId.trim();
          if (!id) return;
          console.log("[DEV] inject facedown", { owner: devOwner, id });
          devInjectCard?.({ owner: devOwner, zone: "facedown", cardId: id });
        }}
      >
        伏せへ
      </button>
    </div>

    <div className="flex gap-2">
            <button
        type="button"
        className="px-3 py-2 rounded border text-sm bg-white"
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          console.log("[DEV] set cost", { owner: devOwner, cost: 99 });
          devSetCost?.({ owner: devOwner, cost: 99 });
        }}
      >
        コスト99
      </button>
      <button
        type="button"
        className="px-3 py-2 rounded border text-sm bg-white"
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          console.log("[DEV] clear infections", { owner: devOwner });
          devClearAllInfections?.({ owner: devOwner });
        }}
      >
        感染全消去
      </button>
    </div>

    <div className="text-[11px] opacity-70 leading-relaxed">
      ※ DEVビルドでのみ表示されます。本番は props 未指定で何も出ません。
    </div>
  </div>
</ModalBase>

{retireConfirmOpen && (
  <div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/60">
    <div className="bg-white rounded-2xl px-6 py-5 shadow-2xl text-center max-w-sm w-[90%]">
      <div className="text-lg font-bold mb-3">
  {lang === "en" ? "Are you sure you want to retire?" : "本当にリタイアしますか？"}
</div>
<div className="text-sm opacity-70 mb-5">
  {lang === "en"
    ? "If you retire, you lose immediately."
    : "リタイアすると、その時点で敗北になります。"}
</div>

      <div className="flex justify-center gap-3">
        <button
          onClick={() => setRetireConfirmOpen(false)}
          className="px-4 py-2 rounded border bg-white text-sm"
        >
          {lang === "en" ? "No" : "いいえ"}

        </button>

        <button
          onClick={() => {
  onRetire();
  setRetireConfirmOpen(false);
}}
          className="px-4 py-2 rounded bg-rose-700 text-white text-sm"
        >
          {lang === "en" ? "Yes" : "はい"}
        </button>
      </div>
    </div>
  </div>
)}

            {/* 勝利表示 */}
      {game.winner && (
        <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/60">
          <div className="bg-white rounded-2xl px-6 py-5 shadow-2xl text-center max-w-sm w-[90%]">
            <img
              src={
                isDraw
                  ? "/result_draw.webp"
                  : humanWin
                  ? "/result_win.webp"
                  : "/result_lose.webp"
              }
              alt={lang === "en" ? "Result" : "結果"}
              className="mx-auto mb-3 max-w-xs w-full h-auto rounded-xl"
            />
            <div className="text-lg font-bold mb-1">
  {isDraw
  ? (lang === "en" ? "It's a draw." : "引き分けです")
  : humanWin
  ? (lang === "en" ? "You win." : "あなたの勝ちです")
  : game.winner?.type === "RETIRE"
  ? (lang === "en" ? "You retired." : "あなたはリタイアしました")
  : (lang === "en" ? "You lose." : "あなたの負けです")}
</div>
            <div className="text-xs opacity-70 leading-relaxed">
              {game.winner.type === "IS15" &&
  (lang === "en"
    ? `* The game ended when IS reached ${isLimit}.`
    : `※ IS${isLimit} 到達で決着しました`)}
{game.winner.type === "CURE" &&
  (lang === "en"
    ? "* The game ended with zero infections (cure victory)."
    : "※ 感染ゼロ(治癒勝利)で決着しました")}
{game.winner.type === "DECKOUT_WIN" &&
  (lang === "en"
    ? "* The game ended by deck-out."
    : "※ デッキアウト判定で決着しました")}
{game.winner.type === "DECKOUT_DRAW" &&
  (lang === "en"
    ? "* The game ended in a deck-out draw."
    : "※ デッキアウト判定の引き分けです")}
{game.winner.type === "RETIRE" &&
  (lang === "en"
    ? "* You lost by retiring."
    : "※ リタイアにより敗北しました")}
              <br />
            </div>
          </div>
        </div>
      )}

            {/* 抗菌薬発動SE（画面には見えない） */}
      <audio ref={abxAudioRef} src={ABX_SE_PATH} preload="auto" />
      <audio ref={introSeRef} src={SE_INTRO} preload="auto" />

<audio ref={winSeRef} src={SE_WIN_SE} preload="auto" />
<audio ref={loseSeRef} src={SE_LOSE_SE} preload="auto" />
<audio ref={drawSeRef} src={SE_DRAW} preload="auto" />

      {/* ★ 追加：その他SE（画面には見えない） */}
      <audio ref={selectSeRef} src={SE_SELECT} preload="auto" />
      <audio ref={infectionSeRef} src={SE_INFECTION} preload="auto" />
      <audio ref={severitySeRef} src={SE_SEVERITY} preload="auto" />
      <audio ref={blockSeRef} src={SE_BLOCK} preload="auto" />
      <audio ref={bgmRef} src={bgmSrc} preload="auto" loop playsInline />
      <audio ref={assistSeRef} src={SE_ASSIST} preload="auto" />
    </div>
  );
}