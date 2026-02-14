// src/UI/story/StoryTextBox.tsx
import React, { useMemo, useState, useEffect, useLayoutEffect, useRef } from "react";
import type { Speaker } from "../../logic/story/storyTypes";
import { SPEAKER_LABEL } from "./storyCast";

export function StoryTextBox(props: {
  speaker: Speaker;
  text: string;
  onNext: () => void;
  onSkipConvo: () => void;
  canSkip: boolean;

  typeMs?: number; // 1文字あたりのms（小さいほど速い）

  textInsetX?: number;
  wrapCols?: number;
  fontSize?: number;
  lineHeight?: number;

  hideSpeakerLabel?: boolean;
  scrollBody?: boolean;
  topRightSlot?: React.ReactNode;

  onTapSE?: () => void;

  // ★追加：親から「全文表示せよ」シグナル（値が変わるたび全文表示）
  revealSignal?: number;

  // ★追加：全文表示できているかを親へ通知
  onAllShownChange?: (allShown: boolean) => void;
}) {
  const label = SPEAKER_LABEL[props.speaker] ?? (props.speaker as any);

  const fontSize = props.fontSize ?? 32;
  const lineHeight = props.lineHeight ?? 1.75;
  const insetX = props.textInsetX ?? 0;
  const wrapCols = props.wrapCols;
  const hideSpeakerLabel = props.hideSpeakerLabel ?? false;
  const scrollBody = props.scrollBody ?? true;
  const [isMultiLine, setIsMultiLine] = useState(false);
  const lastRevealSignalRef = useRef<number | undefined>(undefined);

  const wrapByCols = (t: string, cols: number) => {
    if (!cols || cols <= 0) return t;
    return t
      .split("\n")
      .map((line) => {
        if (line.length <= cols) return line;
        let out = "";
        for (let i = 0; i < line.length; i += cols) {
          out += line.slice(i, i + cols);
          if (i + cols < line.length) out += "\n";
        }
        return out;
      })
      .join("\n");
  };

  const normalizedText = useMemo(() => {
    const t = props.text ?? "";
    return wrapCols ? wrapByCols(t, wrapCols) : t;
  }, [props.text, wrapCols]);

  // ===============================
  // ページ分割（現状維持）
  // ===============================
  const MAX = 240;
  const pages = useMemo(() => {
    const t = normalizedText ?? "";
    const out: string[] = [];
    for (let i = 0; i < t.length; i += MAX) out.push(t.slice(i, i + MAX));
    return out.length ? out : [""];
  }, [normalizedText]);

  const [page, setPage] = useState(0);
  useEffect(() => setPage(0), [normalizedText]);

  // ===============================
  // 1行=中央、2行以上=左 の判定
  // ===============================
  const bodyRef = useRef<HTMLDivElement | null>(null);
  const dummyRef = useRef<HTMLDivElement | null>(null);
  const [textAlign, setTextAlign] = useState<"left" | "center">("left");
  const [fullBlockW, setFullBlockW] = useState<number>(0);
  const [availW, setAvailW] = useState<number>(0); // ★本文エリアの実効幅
  const [layoutReady, setLayoutReady] = useState(false);

  const baseTypeMs = props.typeMs ?? 8;
  const typingTimerRef = useRef<number | null>(null);

  // ★タイピング世代（古いtick混入を防ぐ）
  const typingRunIdRef = useRef(0);

  const extraWait = (ch: string) => {
    if (ch === "。") return 120;
    if (ch === "、") return 80;
    if (ch === "\n") return 160;
    if (ch === "！" || ch === "？") return 120;
    return 0;
  };

  // 「今どこまで表示したか」
  const [prog, setProg] = useState({ line: 0, ch: 0 });

  const fullText = pages[page] ?? "";
  const fullLines = useMemo(() => (fullText ?? "").split("\n"), [fullText]);

  // interval内で最新参照するためにref化
  const fullLinesRef = useRef<string[]>([]);
  useEffect(() => {
    fullLinesRef.current = fullLines;
  }, [fullLines]);

  // textAlign 判定
  useLayoutEffect(() => {
    setLayoutReady(false);
  const el = bodyRef.current;
  const d = dummyRef.current;
  if (!el || !d) return;

  const t = pages[page] ?? "";

  const measure = () => {
    const bodyW = el.clientWidth;
// ★引かない：paddingで引くので、ここでは生の幅を持つ
const nextAvailW = Math.max(1, bodyW);
setAvailW(nextAvailW);

// dummyW は「文字そのものの幅」(padding抜き)
const dummyW = d.scrollWidth;
setFullBlockW(dummyW);

const hasManualNL = t.includes("\n");
// ★1行判定も padding 分を足して比較する
const requiredW = dummyW + Math.max(0, insetX) + 6;
const fitsOneLine = !hasManualNL && requiredW <= nextAvailW + 1;

    setTextAlign(fitsOneLine ? "center" : "left");
    setIsMultiLine(!fitsOneLine);
    setLayoutReady(true);
  };

  // ★レイアウト確定後に測る
  const raf = requestAnimationFrame(measure);

  // ★リサイズ・フォント反映で幅が変わるので監視
  const ro = new ResizeObserver(() => measure());
  ro.observe(el);

  return () => {
    cancelAnimationFrame(raf);
    ro.disconnect();
  };
}, [page, pages, fontSize, lineHeight, insetX]);

  // ページが変わったらタイプ開始
  useEffect(() => {
    if (typingTimerRef.current) {
      window.clearTimeout(typingTimerRef.current);
      typingTimerRef.current = null;
    }

    typingRunIdRef.current += 1;
    const runId = typingRunIdRef.current;

    setProg({ line: 0, ch: 0 });
    if (!fullText) return;

    const scheduleNext = (waitMs: number) => {
      if (typingRunIdRef.current !== runId) return;
      typingTimerRef.current = window.setTimeout(tick, waitMs);
    };

    const tick = () => {
      if (typingRunIdRef.current !== runId) return;

      setProg((prev) => {
        if (typingRunIdRef.current !== runId) return prev;

        const lines = fullLinesRef.current;
        if (!lines.length) return prev;

        const lastLine = lines.length - 1;
        const curLine = Math.min(prev.line, lastLine);
        const curLineText = lines[curLine] ?? "";
        const curLen = curLineText.length;

        if (prev.ch < curLen) {
          const nextCh = curLineText.charAt(prev.ch);
          scheduleNext(baseTypeMs + extraWait(nextCh));
          return { line: prev.line, ch: prev.ch + 1 };
        }

        if (prev.line < lastLine) {
          scheduleNext(baseTypeMs + extraWait("\n"));
          return { line: prev.line + 1, ch: 0 };
        }

        if (typingTimerRef.current) {
          window.clearTimeout(typingTimerRef.current);
          typingTimerRef.current = null;
        }
        return prev;
      });
    };

    scheduleNext(baseTypeMs);

    return () => {
      if (typingTimerRef.current) {
        window.clearTimeout(typingTimerRef.current);
        typingTimerRef.current = null;
      }
    };
  }, [page, fullText, baseTypeMs]);

  // 「今すべて出ているか」
  const isAllShown = useMemo(() => {
    const lines = fullLines;
    if (!lines.length) return true;
    const lastLine = lines.length - 1;
    const lastLen = (lines[lastLine] ?? "").length;
    return prog.line >= lastLine && prog.ch >= lastLen;
  }, [fullLines, prog]);

  // 親へ通知（毎回）
  useEffect(() => {
    props.onAllShownChange?.(isAllShown);
  }, [isAllShown, props]);

  // 親からの「全文表示せよ」
  useEffect(() => {
  // ★ 初回 or 同じ値なら何もしない（ここが最重要）
  if (props.revealSignal === lastRevealSignalRef.current) return;
  lastRevealSignalRef.current = props.revealSignal;

  if (!props.revealSignal) return;
  if (isAllShown) return;

  typingRunIdRef.current += 1;

  const lines = fullLinesRef.current;
  const last = Math.max(0, lines.length - 1);
  const lastLen = (lines[last] ?? "").length;

  setProg({ line: last, ch: lastLen });

  if (typingTimerRef.current) {
    window.clearTimeout(typingTimerRef.current);
    typingTimerRef.current = null;
  }
}, [props.revealSignal, isAllShown]);

  // 表示文字列
  const visibleText = useMemo(() => {
    const lines = fullLines;
    if (!lines.length) return "";

    const out: string[] = [];
    for (let i = 0; i < lines.length; i++) {
      if (i < prog.line) out.push(lines[i] ?? "");
      else if (i === prog.line) {
        const line = lines[i] ?? "";
        out.push(line.slice(0, prog.ch));
        break;
      } else break;
    }
    return out.join("\n");
  }, [fullLines, prog]);

  const lastActionAtRef = useRef(0);
const guardAction = () => {
  const now = Date.now();
  if (now - lastActionAtRef.current < 180) return false;
  lastActionAtRef.current = now;
  return true;
};

// ✅ 親ボックスの pointerdown を無視すべき要素判定
const shouldIgnorePointerDown = (e: any) => {
  const t = e.target as HTMLElement | null;
  // ボタン/リンク/入力系/明示的に止めたい要素(data-stop-tap=1) は無視
  return !!t?.closest?.("button, a, input, textarea, select, [data-stop-tap='1']");
};

  // 途中タップ → 全文 / 全文後タップ → 次
  const handleNext = () => {
    props.onTapSE?.();

    if (!isAllShown) {
      typingRunIdRef.current += 1;

      const lines = fullLinesRef.current;
      const last = Math.max(0, lines.length - 1);
      const lastLen = (lines[last] ?? "").length;
      setProg({ line: last, ch: lastLen });

      if (typingTimerRef.current) {
        window.clearTimeout(typingTimerRef.current);
        typingTimerRef.current = null;
      }
      return;
    }

    if (page < pages.length - 1) setPage((p) => p + 1);
    else props.onNext();
  };

  // レイアウト
  const BOX_H = 280;
  const PAD = 18;
  const LABEL_H = 30;
  const BTN_H = 44;

  return (
    <div
    data-stop-tap="1" 
      style={{
        margin: "0 24px 18px 24px",
        pointerEvents: "auto",
        maxWidth: 1280 - 50, //テキスト黒背景幅
        width: "100%",
        marginLeft: "auto",
        marginRight: "auto",
      }}
    >
      <style>{`
      .icg-story-body::-webkit-scrollbar {
        width: 0px;
        height: 0px;
      }
      .icg-story-body::-webkit-scrollbar-thumb {
        background: transparent;
      }
    `}</style>
      <div
  onPointerDown={(e) => {
  e.stopPropagation();

  // ✅ ここが本丸：ボタン等を押したpointerdownでは進めない
  if (shouldIgnorePointerDown(e)) return;

  if ((e as any).cancelable) (e as any).preventDefault?.(); // click合成を抑止
  if (!guardAction()) return; // 二重発火ガード
  handleNext();
}}

  style={{
    padding: PAD,
    borderRadius: 16,
    background: "rgba(0,0,0,0.70)",
    color: "#fff",
    height: BOX_H,
    overflow: "hidden",
    boxSizing: "border-box",
    display: "flex",
    flexDirection: "column",
    cursor: "pointer",
    position: "relative",
  }}
>
        {props.topRightSlot ? (
  <div
    onClick={(e) => e.stopPropagation()} 
    style={{
      position: "absolute",
      top: 10,
      right: 10,
      zIndex: 50,
      pointerEvents: "auto",
    }}
  >
    {props.topRightSlot}
  </div>
) : null}
        <div
          style={{
            height: LABEL_H,
            minHeight: LABEL_H,
            fontWeight: 800,
            fontSize: 28,
            marginBottom: 6,
            opacity: hideSpeakerLabel ? 0 : 1,
            pointerEvents: "none",
            display: "flex",
            alignItems: "center",
            paddingLeft: 70,
          }}
        >
          {label}
        </div>

        <div
          ref={bodyRef}
          className="icg-story-body"
          style={{
            position: "relative",
            boxSizing: "border-box",
            whiteSpace: "pre-wrap",
            lineHeight,
            fontSize,
            overflowWrap: "normal",
            wordBreak: "normal",
            flex: 1,
            overflow: scrollBody ? "auto" : "hidden",
            textAlign: textAlign === "center" ? "center" : "left",
            scrollbarWidth: "none", 
            msOverflowStyle: "none",
          }}
        >
          <div
            ref={dummyRef}
            style={{
              visibility: "hidden",
              display: "inline-block",
              paddingLeft: Math.max(0, insetX),
              paddingRight: 6,
              whiteSpace: "pre",
              overflowWrap: "normal",
              wordBreak: "normal",
              opacity: layoutReady ? 1 : 0,
            }}
          >
            {pages[page] ?? ""}
          </div>

          <div style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
 <div style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
  {(() => {
    const safeAvailW = Math.max(1, availW || 1);
const requiredW = (fullBlockW || safeAvailW) + Math.max(0, insetX) + 6;
// ★wrapper幅は「文字幅 + padding」で中央固定
const blockW = Math.max(1, Math.min(requiredW, safeAvailW));

    // 1行中央 or 2行以上（長い行を中央に見せたい）
    const centerBlock = textAlign === "center" || isMultiLine;

    return (
      <div
        style={{
          width: centerBlock ? blockW : "100%",
          marginLeft: centerBlock ? "auto" : 0,
          marginRight: centerBlock ? "auto" : 0,
        }}
      >
        <div
          style={{
            display: "block",
            paddingLeft: Math.max(0, insetX),
            paddingRight: 6,
            width: "100%",
            overflow: "hidden",
            textAlign: "left", 
            whiteSpace: "pre-wrap",
            overflowWrap: "normal",
            wordBreak: "normal",
          }}
        >
          {visibleText}
        </div>
      </div>
    );
  })()}
</div>
</div>

        </div>
        <div
          style={{
            height: BTN_H,
            minHeight: BTN_H,
            display: "flex",
            gap: 35,
            justifyContent: "flex-end",
            alignItems: "flex-end",
          }}
          onClick={(e) => e.stopPropagation()}
        >
          <button
            onPointerDown={(e) => e.stopPropagation()}
            onClick={(e) => {
              e.stopPropagation();
              props.onTapSE?.();
              props.onSkipConvo();
            }}
            disabled={!props.canSkip}
            style={{
              fontSize: 28,
              fontWeight: 800,
              padding: "10px 16px",
              borderRadius: 12,
              opacity: props.canSkip ? 1 : 0.35,
              cursor: props.canSkip ? "pointer" : "default",
            }}
          >
            【skip】
          </button>

          <button
            onPointerDown={(e) => e.stopPropagation()}
            onClick={(e) => {
              e.stopPropagation();
              handleNext();
            }}
            style={{
              fontSize: 28,
              fontWeight: 900,
              padding: "10px 16px",
              borderRadius: 12,
              cursor: "pointer",
            }}
          >
            【next】
          </button>
        </div>
      </div>
    </div>
  );
}
