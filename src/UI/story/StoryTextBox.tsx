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

  const fontSize = props.fontSize ?? 35;
  const lineHeight = props.lineHeight ?? 1.75;
  const insetX = props.textInsetX ?? 0;
  const wrapCols = props.wrapCols;
  const hideSpeakerLabel = props.hideSpeakerLabel ?? false;
  const scrollBody = props.scrollBody ?? true;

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

  const baseTypeMs = props.typeMs ?? 45;
  const typingTimerRef = useRef<number | null>(null);

  // ★タイピング世代（古いtick混入を防ぐ）
  const typingRunIdRef = useRef(0);

  const extraWait = (ch: string) => {
    if (ch === "。") return 220;
    if (ch === "、") return 120;
    if (ch === "\n") return 260;
    if (ch === "！" || ch === "？") return 220;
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
    const el = bodyRef.current;
    if (!el) return;

    const t = pages[page] ?? "";

    // 明示改行があるなら左揃え固定
    if (t.includes("\n")) {
      setTextAlign("left");
      return;
    }

    const cs = window.getComputedStyle(el);
    const padL = parseFloat(cs.paddingLeft || "0") || 0;
    const padR = parseFloat(cs.paddingRight || "0") || 0;
    const avail = Math.max(0, el.clientWidth - padL - padR);

    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const fw = cs.fontWeight || "400";
    const ff = cs.fontFamily || "sans-serif";
    ctx.font = `${fw} ${fontSize}px ${ff}`;

    const w = ctx.measureText(t).width;

    setTextAlign(w <= avail ? "center" : "left");
  }, [page, pages, fontSize]);

  // 「中央寄せ時に位置固定」用：完成形ダミー幅
  useLayoutEffect(() => {
    requestAnimationFrame(() => {
      const d = dummyRef.current;
      if (!d) return;
      const w = d.getBoundingClientRect().width;
      if (Number.isFinite(w) && w > 0) setFullBlockW(w);
    });
  }, [page, pages, textAlign, fontSize, insetX]);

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
    if (!props.revealSignal) return;
    if (isAllShown) return;

    typingRunIdRef.current += 1; // 古いtick全殺し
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

  // ===============================
  // レイアウト定数
  // ===============================
  const BOX_H = 300;
  const PAD = 18;
  const LABEL_H = 44;
  const BTN_H = 64;

  return (
    <div
      style={{
        margin: "0 24px 18px 24px",
        pointerEvents: "auto",
        maxWidth: 1200,
        width: "100%",
        marginLeft: "auto",
        marginRight: "auto",
      }}
      onClick={(e) => e.stopPropagation()}
    >
      <div
        onClick={(e) => {
          e.stopPropagation();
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
    onClick={(e) => e.stopPropagation()} // ★枠タップ進行を止める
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
            fontSize: 38,
            marginBottom: 12,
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
          style={{
            position: "relative",
            boxSizing: "border-box",
            whiteSpace: "pre-wrap",
            lineHeight,
            fontSize,
            overflowWrap: "anywhere",
            wordBreak: "break-word",
            flex: 1,
            overflow: scrollBody ? "auto" : "hidden",
            textAlign: textAlign === "center" ? "center" : "left",
          }}
        >
          <div
            ref={dummyRef}
            style={{
              visibility: "hidden",
              display: "inline-block",
              paddingLeft: Math.max(0, insetX),
              paddingRight: 6,
            }}
          >
            {pages[page] ?? ""}
          </div>

          <div style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
            <div
              style={{
                display: "inline-block",
                paddingLeft: Math.max(0, insetX),
                paddingRight: 6,
                width: textAlign === "center" ? fullBlockW : "auto",
                overflow: "hidden",
                textAlign: "left",
              }}
            >
              {visibleText}
            </div>
          </div>
        </div>

        <div
          style={{
            height: BTN_H,
            minHeight: BTN_H,
            display: "flex",
            gap: 10,
            justifyContent: "flex-end",
            alignItems: "flex-end",
          }}
          onClick={(e) => e.stopPropagation()}
        >
          <button
            onClick={(e) => {
              e.stopPropagation();
              props.onTapSE?.();
              props.onSkipConvo();
            }}
            disabled={!props.canSkip}
            style={{
              fontSize: 30,
              fontWeight: 800,
              padding: "10px 16px",
              borderRadius: 12,
              opacity: props.canSkip ? 1 : 0.35,
              cursor: props.canSkip ? "pointer" : "default",
            }}
          >
            skip
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation();
              handleNext();
            }}
            style={{
              fontSize: 30,
              fontWeight: 900,
              padding: "10px 16px",
              borderRadius: 12,
              cursor: "pointer",
            }}
          >
            next
          </button>
        </div>
      </div>
    </div>
  );
}
