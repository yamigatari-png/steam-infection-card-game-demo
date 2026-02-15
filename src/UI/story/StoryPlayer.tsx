import React, { useEffect, useMemo, useState, useRef } from "react";
import { stories } from "../../data/story";
import type {
  StoryGraph,
  StoryNode,
  StoryState,
  Speaker,
  StoryUI,
  BattleRequest,
} from "../../logic/story/storyTypes";
import { advance, applyChoice, createInitialState, resolveBattleOutcome } from "../../logic/story/storyEngine";
import { loadStoryState, saveStoryState, clearStoryState } from "../../logic/story/storyStorage";
import { StoryTextBox } from "./StoryTextBox";
import { getPortraitCandidates } from "./storyCast";
import { SE_MAP, BGM_MAP } from "./soundMap";
import type { StoryEffect } from "../../logic/story/storyTypes";
import { BG_IMAGE, type BgKey } from "../../logic/story/storyTypes";
import type { StoryJumpOptions } from "../../logic/story/storyTypes";
import { SPEAKER_LABEL } from "./storyCast";

// ✅ BGMはStoryPlayerを跨いで同じ実体を使う（最重要）
const GLOBAL_BGM_REF: { current: HTMLAudioElement | null } = { current: null };

// ★ Ctrl+F: BUILD_STAMP
const BUILD_STAMP = "2026-02-15_storyplayer_001"; // ←あなたが毎回手で変える印

function setAudioDebug(msg: any) {
  try {
    (window as any).__STORY_AUDIO_DEBUG__ =
      typeof msg === "string" ? msg : JSON.stringify(msg, null, 2);
  } catch {
    (window as any).__STORY_AUDIO_DEBUG__ = String(msg);
  }
}

// =========================
// Ctrl+F: AUDIO_NODE_DEBUG_HELPER
// 音イベントログ(__STORY_AUDIO_DEBUG__)とノード状態(__STORY_AUDIO_NODE__)を分離
// =========================
function setAudioNodeDebug(obj: any) {
  try {
    (window as any).__STORY_AUDIO_NODE__ = JSON.stringify(obj, null, 2);
  } catch {
    (window as any).__STORY_AUDIO_NODE__ = String(obj);
  }
}

function withBaseUrl(p: string): string {
  const s = String(p ?? "").trim();
  if (!s) return s;

  // すでに絶対URLならそのまま
  if (/^https?:\/\//i.test(s) || s.startsWith("data:") || s.startsWith("blob:")) return s;

  // Viteの base を考慮して絶対URL化
  const base = (import.meta as any)?.env?.BASE_URL ?? "/";
  const u = new URL(s.replace(/^\//, ""), new URL(base, window.location.origin));
  return u.toString();
}

function ensureInline(a: HTMLAudioElement) {
  try {
    a.setAttribute("playsinline", "");
    a.setAttribute("webkit-playsinline", "");
  } catch {}
  (a as any).playsInline = true;
}

function getGlobalBgm(): HTMLAudioElement {
  if (!GLOBAL_BGM_REF.current) {
    const a = document.createElement("audio");
    ensureInline(a);
    a.preload = "auto";
    a.loop = true;
    a.volume = 0.6;
    // DOMにぶら下げると iOS が安定しやすい
    a.style.position = "fixed";
    a.style.left = "-9999px";
    a.style.top = "-9999px";
    document.body.appendChild(a);

        // ★BGMデバッグイベント（1回だけ）
    a.addEventListener("error", () => {
      const err = (a as any).error;
      setAudioDebug({
        kind: "BGM_EVENT_error",
        src: a.src,
        code: err?.code,
        message: err?.message,
        networkState: a.networkState,
        readyState: a.readyState,
      });
    });

    a.addEventListener("stalled", () => {
      setAudioDebug({ kind: "BGM_EVENT_stalled", src: a.src, readyState: a.readyState });
    });

    a.addEventListener("canplay", () => {
      setAudioDebug({ kind: "BGM_EVENT_canplay", src: a.src, readyState: a.readyState });
    });

    GLOBAL_BGM_REF.current = a;
  }
  return GLOBAL_BGM_REF.current;
}

// ★中央FX（渦/手など）
const CENTER_FX_IMAGE: Record<string, string> = {
  VORTEX: "/assets/ui/vortex_fix.webp",
  title_logo: "/assets/ui/title_logo.webp",
};

function Portrait({
  who,
  groupKey, 
  side,
  centerBias = 0,
  y = 0,
  scale = 1,
  widthPct = 62,
  isSpeaking = false,
  dimEnabled = true,
  blink = false,
}: {
  who?: Speaker;
  groupKey?: string;
  side: "left" | "right";
  centerBias?: number;
  y?: number;
  scale?: number;
  widthPct?: number;
  isSpeaking?: boolean;
  dimEnabled?: boolean;
  blink?: boolean;
}) {
  if (!who) return null;

  const candidates = useMemo(() => {
    try {
      return getPortraitCandidates(who);
    } catch (e) {
      console.error("[Portrait] getPortraitCandidates crashed:", who, e);
      return [];
    }
  }, [who]);

  const [srcIndex, setSrcIndex] = useState(0);

  // 背面（今表示してる絵）を保持
  const [shownSrc, setShownSrc] = useState<string | null>(candidates[0] ?? null);

  // 前面（次の絵）
  const [frontSrc, setFrontSrc] = useState<string | null>(null);
  const [frontReady, setFrontReady] = useState(false);

  const reqIdRef = useRef(0);

    // ✅ “同一キャラ内の表情変化”では消さないためのキー
  const stableKey = groupKey ?? String(who ?? "");

  // ★ グループが変わった時だけ「完全リセット」（別キャラになった時）
  useEffect(() => {
    setSrcIndex(0);
    setShownSrc(candidates[0] ?? null);
    setFrontSrc(null);
    setFrontReady(false);
    reqIdRef.current += 1;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stableKey]);

  // ★ 同一グループ内で who が変わったら「狙う絵だけ更新」する（消さない）
  useEffect(() => {
    // ここで shownSrc を null にしないのが肝
    setSrcIndex(0);
    setFrontSrc(null);
    setFrontReady(false);
    reqIdRef.current += 1;
  }, [who]);

  const targetSrc = candidates[srcIndex] ?? null;
  if (!targetSrc) {
    console.warn("[Portrait] portrait missing for:", who);
    return null;
  }

  useEffect(() => {
    if (!targetSrc) return;
    if (targetSrc === shownSrc) return;

    const reqId = ++reqIdRef.current;
    setFrontReady(false);

    let cancelled = false;
    const img = new Image();
    img.decoding = "async";
    img.src = targetSrc;

    const done = async () => {
      try {
        if ("decode" in img) await (img as any).decode();
      } catch {}
      if (cancelled) return;
      if (reqIdRef.current !== reqId) return;

      setFrontSrc(targetSrc);
      requestAnimationFrame(() => setFrontReady(true));

      window.setTimeout(() => {
        if (cancelled) return;
        if (reqIdRef.current !== reqId) return;
        setShownSrc(targetSrc);
        setFrontSrc(null);
        setFrontReady(false);
      }, 140);
    };

    img.onload = () => void done();
    img.onerror = () => {
      if (cancelled) return;
      if (reqIdRef.current !== reqId) return;

      console.error("[Portrait] img load failed:", who, targetSrc);
      if (srcIndex + 1 < candidates.length) setSrcIndex(v => v + 1);
      // ✅ 最後まで失敗しても shownSrc は消さない
    };

    return () => {
      cancelled = true;
    };
  }, [targetSrc, shownSrc, who, srcIndex, candidates.length]);

  const safeBias = Number.isFinite(centerBias) ? centerBias : 0;
  const towardCenter = 240 * safeBias;

  const baseShadow = "drop-shadow(0 12px 22px rgba(0,0,0,0.40))";
  const speakGlow = "drop-shadow(0 0 16px rgba(255,255,255,0.35))";

  const filter = dimEnabled
    ? isSpeaking
      ? `${baseShadow} ${speakGlow}`
      : `${baseShadow} brightness(0.60) saturate(0.40)`
    : baseShadow;

  // ✅ ここが重要：コンテナは“位置だけ”担当。画像は bottom アンカーで揺らさない
  const style: React.CSSProperties = {
    position: "absolute",
    bottom: 0,
    width: `${widthPct}%`,
    maxWidth: 800,
    pointerEvents: "none",
    zIndex: 2,

    ...(side === "left" ? { left: towardCenter } : { right: towardCenter }),
    transform: `translateY(${y}px) scale(${scale})`,
    transformOrigin: side === "left" ? "bottom left" : "bottom right",
  };

  // ✅ “足元固定”のための内側ラッパ（relative）
  const inner: React.CSSProperties = {
    position: "relative",
    width: "100%",
    // 高さは auto（今まで通り）。ここを固定すると leftY/scale の見た目がズレる
  };

  // ✅ img は absolute bottom:0 で固定。height:auto で従来の基準を維持
  const imgStyle: React.CSSProperties = {
    position: "absolute",
    bottom: 0,
    left: 0,

    width: "100%",
    height: "auto",
    display: "block",

    userSelect: "none",
    pointerEvents: "none",
    willChange: "opacity, filter, transform",
    filter,
    animation: blink ? "blink 120ms steps(2,end) infinite" : undefined,
    transform: "translateZ(0)",
  };

  return (
    <div style={style}>
      <div style={inner}>
        {shownSrc && (
          <img
            src={shownSrc}
            alt={who}
            draggable={false}
            style={{ ...imgStyle, opacity: 1 }}
          />
        )}

        {frontSrc && (
          <img
            src={frontSrc}
            alt={who}
            draggable={false}
            style={{
              ...imgStyle,
              opacity: frontReady ? 1 : 0,
              transition: "opacity 120ms ease",
            }}
          />
        )}
      </div>
    </div>
  );
}

function StoryStage(props: {
  node: StoryNode;
  children: React.ReactNode;
  speaker?: Speaker;
  onTap?: () => void;
  glitchOn?: boolean;
  twistOn?: boolean;
  blinkLeft?: boolean;
  blinkRight?: boolean;

  // ★追加：画面フェード（0=透明, 1=黒）
  screenFade?: number;

  // ★追加：フェード時間（ms）
  screenFadeMs?: number;
}) {

    // ★ ui を使えるノードだけ抽出（EFFECTも含める）
  const ui: StoryUI | undefined =
    props.node.kind === "LINE" ||
    props.node.kind === "CHOICE" ||
    props.node.kind === "BATTLE" ||
    props.node.kind === "EFFECT"
      ? ((props.node as any).ui as any)
      : undefined;

  const bgKey = ui?.bg as BgKey | undefined;
  const bgImg = bgKey ? BG_IMAGE[bgKey] : undefined;

  const leftWho = ui?.left;
  const rightWho = ui?.right;

    const portraitGroup = (w?: Speaker) => {
    const s = String(w ?? "");
    // ✅ てべ猫 / てべ猫喜び / てべ猫呆れ2 ... を全部まとめる
    if (s.startsWith("てべ猫")) return "TEBENEKO";
    // その他は個別（＝今まで通り）
    return s;
  };

  const leftGroup = portraitGroup(leftWho);
  const rightGroup = portraitGroup(rightWho);

  const activeSpeaker = props.speaker;

  // ✅ speaker が無い（EFFECT等） or ナレーションなら「暗くする処理自体」を無効化
  const dimEnabled = !!activeSpeaker && activeSpeaker !== "ナレーション";

  const toBias = (v?: number) =>
    Number.isFinite(v) ? Math.max(0, Math.min(1, v!)) : 0;

  const centerLeft = toBias(ui?.centerLeft);
  const centerRight = toBias(ui?.centerRight);

// =========================
// Ctrl+F: STORYSTAGE_TAP_HANDLER_IOS
// =========================
// =========================
// Ctrl+F: STORYSTAGE_TAP_HANDLER_IOS
// =========================
const lastTapRef = useRef(0);

const shouldIgnoreTap = (e: any) => {
  const t = e.target as HTMLElement | null;
  if (!t) return false;

  // ✅ 「タップ進行を止めたい領域」は data-stop-tap で完全ブロック（capture対策の本丸）
  if (t.closest?.('[data-stop-tap="1"]')) return true;

  // ✅ 操作UIは従来通りブロック
  return !!t.closest?.("button, a, input, textarea, select, label");
};

// 「押した瞬間」で進める（iOS安定）
const handleStagePointerDown = (e: any) => {
  if (!props.onTap) return;

  // マウス右クリック等を除外
  if (e.pointerType === "mouse" && e.button != null && e.button !== 0) return;

  // ✅ ここで UI / data-stop-tap を確実に除外
  if (shouldIgnoreTap(e)) return;

  const now = Date.now();
  if (now - lastTapRef.current < 250) return;
  lastTapRef.current = now;

  props.onTap();
};

return (
  <div
    style={{
      position: "relative",
      width: "100%",
      height: "100%",
      overflow: "hidden",
      cursor: props.onTap ? "pointer" : "default",

      // ✅ iOSでタップを安定させる
      touchAction: "manipulation",
      WebkitTapHighlightColor: "transparent",
      WebkitUserSelect: "none",
      userSelect: "none",
      overscrollBehavior: "none",

      filter: props.glitchOn ? "contrast(1.12) saturate(1.25)" : undefined,
      animation: props.glitchOn ? "glitchShake 90ms infinite" : undefined,
      willChange: props.glitchOn ? "transform, filter" : undefined,
    }}

    onPointerDownCapture={(e) => {
  handleStagePointerDown(e);
}}
  >

        {/* ★ グリッチ用CSS（StoryStage内で1回定義） */}
    <style>
      {`
        @keyframes glitchShake {
          0% { transform: translate(0px,0px); }
          20% { transform: translate(2px,-1px); }
          40% { transform: translate(-2px,1px); }
          60% { transform: translate(1px,2px); }
          80% { transform: translate(-1px,-2px); }
          100% { transform: translate(0px,0px); }
        }
        @keyframes blink {
          0% { opacity: 1; }
          50% { opacity: 0; }
          100% { opacity: 1; }
        }
      `}
    </style>

    {/* ★追加：背景ねじれ用 SVG filter defs（ここに1回だけ置く） */}
    <svg width="0" height="0" style={{ position: "absolute" }}>
      <filter id="twistFilter">
        <feTurbulence
          type="fractalNoise"
          baseFrequency="0.012"
          numOctaves="2"
          seed="2"
          result="noise"
        />
        <feDisplacementMap
          in="SourceGraphic"
          in2="noise"
          scale="35"
          xChannelSelector="R"
          yChannelSelector="G"
        />
      </filter>
    </svg>

    {/* 背景 */}
    <div
      style={{
        position: "absolute",
        inset: 0,
        zIndex: 0,
        background: bgImg
          ? `url(${bgImg}) center/cover no-repeat`
          : bgKey === "WHITE"
            ? "#fff"
          : bgKey === "BLACK"
            ? "#000"
            : "#111",
        filter: props.twistOn ? "url(#twistFilter)" : undefined,
        transform: props.twistOn ? "scale(1.03)" : undefined,
      }}
    />

    {/* ★ 背景動画（ui.video があるときだけ） */}
    {(() => {
      const v = (ui as any)?.video as
        | {
            src: string;
            opacity?: number;
            fit?: "cover" | "contain";
            loop?: boolean;
            muted?: boolean;
            playbackRate?: number;
          }
        | undefined;

      if (!v?.src) return null;

      return (
        <video
          src={v.src}
          autoPlay
          loop={v.loop !== false}
          muted={v.muted !== false}
          playsInline
          preload="auto"
          style={{
            position: "absolute",
            inset: 0,
            zIndex: 1, // 背景(0)と立ち絵(2)の間
            width: "100%",
            height: "100%",
            objectFit: v.fit ?? "cover",
            opacity: typeof v.opacity === "number" ? v.opacity : 1,
            pointerEvents: "none",

            // twist を背景と同じように適用（必要なら）
            filter: props.twistOn ? "url(#twistFilter)" : undefined,
            transform: props.twistOn ? "scale(1.03)" : undefined,
          }}
          onLoadedMetadata={(e) => {
            if (typeof v.playbackRate === "number") {
              e.currentTarget.playbackRate = v.playbackRate;
            }
            e.currentTarget.play().catch(() => {});
          }}
        />
      );
    })()}

    {/* ★ 中央FX（渦/手） ←★ここが正しい場所（returnの中！） */}
    {((ui as any)?.centerFx && CENTER_FX_IMAGE[(ui as any).centerFx]) ? (
      <div
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 5, // 立ち絵(2)より前に出すなら 5 / 後ろなら 1
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          pointerEvents: "none",
        }}
      >
        <img
          src={CENTER_FX_IMAGE[(ui as any).centerFx]}
          alt={(ui as any).centerFx}
          style={{
            width: `${(ui as any).centerFxWidthPct ?? 55}%`,
            height: "auto",
            objectFit: "contain",
            opacity: (ui as any).centerFxOpacity ?? 1,
            transform: `translateY(${(ui as any).centerFxY ?? 0}px) scale(${(ui as any).centerFxScale ?? 1})`,
            filter: "drop-shadow(0 10px 24px rgba(0,0,0,0.55))",
          }}
        />
      </div>
    ) : null}

    {/* 立ち絵 */}
 <Portrait
  key={`L:${leftGroup ?? "none"}`}   // ✅ 変更
  groupKey={leftGroup}              // ✅ 追加
  who={leftWho}
  side="left"
  centerBias={centerLeft}
  y={(ui?.leftY ?? ui?.offsetLeftY ?? 0) as number}
  scale={(ui?.leftScale ?? ui?.scaleLeft ?? 1) as number}
  widthPct={(ui?.leftWidthPct ?? 62) as number}
  dimEnabled={dimEnabled}
  isSpeaking={dimEnabled && leftWho === activeSpeaker}
  blink={!!props.blinkLeft}
/>

<Portrait
  key={`R:${rightGroup ?? "none"}`}  // ✅ 変更
  groupKey={rightGroup}             // ✅ 追加
  who={rightWho}
  side="right"
  centerBias={centerRight}
  y={(ui?.rightY ?? ui?.offsetRightY ?? 0) as number}
  scale={(ui?.rightScale ?? ui?.scaleRight ?? 1) as number}
  widthPct={(ui?.rightWidthPct ?? 62) as number}
  dimEnabled={dimEnabled}
  isSpeaking={dimEnabled && rightWho === activeSpeaker}
  blink={!!props.blinkRight}
/>

    {/* 前景（ログ等） */}
    <div style={{ position: "absolute", inset: 0, zIndex: 10 }}>

      {/* ★DEBUG HUD（常設・一時） */}
<div
  style={{
    position: "absolute",
    left: 12,
    top: 12,
    zIndex: 1000000,
    padding: "8px 10px",
    borderRadius: 10,
    background: "rgba(0,0,0,0.70)",
    color: "#0f0",
    fontSize: 18,
    fontWeight: 900,
    pointerEvents: "none",
    whiteSpace: "pre-wrap",
  }}
>
    {String((window as any).__STORY_AUDIO_DEBUG__ ?? "no debug")}
  {"\n"}
  {String((window as any).__STORY_AUDIO_NODE__ ?? "")}

</div>

      {props.children}

      {/* 黒オーバーレイ（画面全体のフェード） */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 999,
          background: "#000",
          opacity: props.screenFade ?? 0,
          transition: `opacity ${props.screenFadeMs ?? 350}ms ease`,
          pointerEvents: "none",
        }}
      />
    </div>
  </div>
);
}

function stepUntilRenderable(graph: StoryGraph, start: StoryState, run: (n?: StoryNode) => void): StoryState {
  let s = start;

  for (let i = 0; i < 80; i++) {
    const n = (graph.nodes as any)[s.nodeId] as any;
    if (!n) return s;

    // 表示できるノードに来たら止める
    if (
  n.kind === "LINE" ||
  n.kind === "CHOICE" ||
  n.kind === "BATTLE" ||
  n.kind === "EFFECT" || // ★入れる
  n.kind === "END"
) {
  return s;
}

    // それ以外は NEXT で踏む（GOTOなど）
    const res = advance(graph, s, { type: "NEXT" } as any);
    s = res.state;

    if (res.type === "END") return s;
  }

  console.warn("[Story] stepUntilRenderable exceeded guard. nodeId=", start.nodeId);
  return s;
}

export function StoryPlayer(props: {
  storyId: "WEEK1" | "WEEK2";
  loopCount: number;
  active?: boolean;
  onStartBattle: (req: BattleRequest, onResult: (didWin: boolean) => void) => void;
  onEndTo: (to: "TITLE" | "BABEL" | "KARTEKO") => void;
  onOpenDeckBuild?: () => void;
  playerName?: string;
  bgmVolume?: number;
  seVolume?: number;
  onGoTitle: () => void;
  onStopBgm?: () => void;
  onStoryReward?: (reward: { kind: "SPECIAL_CARD"; cardId: string; once?: boolean }) => void;
  onJumpStory?: (to: "WEEK1" | "WEEK2", nodeId: string, opts?: StoryJumpOptions) => void;
}) {
  const active = props.active !== false; 
  const bgmRef = GLOBAL_BGM_REF;

    type StoryLogItem = {
    t: number;
    nodeId: string;
    speaker: Speaker;
    text: string;
  };

  const LOG_KEY = `icg_story_log_v1_${props.storyId}`;

  // =========================
  // Ctrl+F: PLAYER_NAME_RESOLVE
  // ストーリー表示テキストの置換（〇〇先生 / {playerName}）
  // =========================
  const pn = (props.playerName ?? "").trim();

  function resolveStoryText(raw: string): string {
    if (!raw) return raw;
    if (!pn) return raw;

    // 旧形式：「〇〇先生」
    let s = raw.replaceAll("〇〇先生", `${pn}先生`);

    // 新形式：{playerName}
    s = s.replaceAll("{playerName}", pn);

    return s;
  }

// =========================
// Ctrl+F: SE_AUDIO_POOL_IOS
// iOS対策：cloneNodeをやめてSEをプールで回す
// =========================
const sePoolRef = useRef<Record<string, HTMLAudioElement[]>>({});

function warmSe(key: string) {
  const src = withBaseUrl(SE_MAP[key]);
  if (!src) return;

  const pool = sePoolRef.current;

  // 既に作ってあれば何もしない
  if (pool[key]?.length) return;

  // ★同時再生枠（まず2でOK。足りなければ3に）
  const arr: HTMLAudioElement[] = [];
  for (let i = 0; i < 2; i++) {
    const a = new Audio(src);
    ensureInline(a);
    a.preload = "auto";
    try {
      a.load();
    } catch {}
    arr.push(a);
  }

  pool[key] = arr;
}

function playSeFast(key: string, vol = 0.8) {
  // iOSで裏の間にplay要求が溜まる事故を防ぐ
  if (document.hidden || document.visibilityState !== "visible") return;

  const src = withBaseUrl(SE_MAP[key]);
  if (!src) return;

  warmSe(key);

  const arr = sePoolRef.current[key];
  if (!arr?.length) return;

  // ★空いてる枠を探す。無ければ先頭を奪う（暴走防止）
  const a = arr.find(x => x.paused || x.ended) ?? arr[0];

  try {
    a.pause();
    a.currentTime = 0;
  } catch {}

  a.volume = vol;

  a.play().catch((err) => {

    setAudioDebug({
      kind: "PLAY_SE_FAIL",
      key,
      src,
      name: err?.name,
      message: err?.message,
    });

    console.warn("[SE] play failed:", key, err?.name, err?.message, err);
  });
}

// =========================
// Ctrl+F: EFFECT_SPLIT_STABLE_ORDER
// 参照されるref/関数を先に宣言して、TS/ESLintの「未定義/前方参照」エラーを潰す
// =========================

// =========================
// Ctrl+F: AUDIO_NODE_KEY_FIX
// ノードidが欠けても「state.nodeId」で確実に一意化する
// =========================
const getNodeKey = (node?: StoryNode, fallbackNodeId?: string) => {
  const a = (node as any)?.id;
  const b = (node as any)?.nodeId;
  const k = String(a ?? b ?? fallbackNodeId ?? "").trim();
  return k;
};

// ✅ 「このnodeのaudio effectsは既に実行した」ガード
const effectsRanForNodeIdRef = useRef<string | null>(null);

// ✅ unlock前に「音だけ」保留する
const pendingAudioNodeRef = useRef<StoryNode | null>(null);

// ★ effects 配列を安全に取得
const pickEffects = (node?: StoryNode): StoryEffect[] => {
  if (!node) return [];
  const a = (node as any).effects;
  if (Array.isArray(a)) return a as StoryEffect[];
  const b = (node as any)?.ui?.effects;
  if (Array.isArray(b)) return b as StoryEffect[];
  return [];
};

// ★ 音系EFFECTが含まれるか
const hasAnyAudioEffect = (node?: StoryNode) => {
  const effects = pickEffects(node);
  if (!effects.length) return false;
  return effects.some(e =>
    e.type === "PLAY_BGM" ||
    e.type === "PLAY_SE" ||
    e.type === "STOP_BGM" ||
    e.type === "STOP_SE"
  );
};

// =========================
// 視覚系だけ（常に動かす）
// =========================
const runVisualEffectsNow = (node?: StoryNode) => {
  if (!node) return;

  const effects = pickEffects(node);
  if (!effects.length) return;

  for (const ef of effects) {
    switch (ef.type) {
      case "FADE_IN": {
        const ms = typeof (ef as any).ms === "number" ? (ef as any).ms : 350;
        setScreenFadeMs(ms);

        setScreenFade(1);
        requestAnimationFrame(() => setScreenFade(0));

        setTextOpacity(0);
        requestAnimationFrame(() => setTextOpacity(1));
        break;
      }

      case "FADE_OUT": {
        const ms = typeof (ef as any).ms === "number" ? (ef as any).ms : 350;
        setScreenFadeMs(ms);

        setScreenFade(0);
        requestAnimationFrame(() => setScreenFade(1));

        setTextOpacity(1);
        requestAnimationFrame(() => setTextOpacity(0));
        break;
      }

      case "GLITCH": {
        const ms = typeof (ef as any).ms === "number" ? (ef as any).ms : 300;
        clearGlitchTimer();
        setGlitchOn(true);
        glitchTimerRef.current = window.setTimeout(() => setGlitchOn(false), ms);
        break;
      }

      case "TWIST": {
        const ms = typeof (ef as any).ms === "number" ? (ef as any).ms : 1200;
        clearTwistTimer();
        setTwistOn(true);
        twistTimerRef.current = window.setTimeout(() => setTwistOn(false), ms);
        break;
      }

      case "BLINK_LEFT": {
        const ms = typeof (ef as any).ms === "number" ? (ef as any).ms : 600;
        clearBlinkLeftTimer();
        setBlinkLeft(true);
        blinkLeftTimerRef.current = window.setTimeout(() => setBlinkLeft(false), ms);
        break;
      }

      case "BLINK_RIGHT": {
        const ms = typeof (ef as any).ms === "number" ? (ef as any).ms : 600;
        clearBlinkRightTimer();
        setBlinkRight(true);
        blinkRightTimerRef.current = window.setTimeout(() => setBlinkRight(false), ms);
        break;
      }

      case "BLINK_OFF": {
        clearBlinkLeftTimer();
        clearBlinkRightTimer();
        setBlinkLeft(false);
        setBlinkRight(false);
        break;
      }

      case "SET_FLAG": {
        setState(prev => ({
          ...prev,
          flags: {
            ...(prev.flags ?? {}),
            [(ef as any).key]: (ef as any).value,
          },
        }));
        if ((ef as any).key === "WEEK1_COMPLETED" && (ef as any).value === true) {
          try { localStorage.setItem("LS_W1_COMPLETED", "1"); } catch {}
        }
        break;
      }

      default:
        break;
    }
  }
};

// =========================
// 音系だけ（unlock後に動かす）
// =========================
const runAudioEffectsNow = (node?: StoryNode) => {
  if (!node) return;

  const effects = pickEffects(node);
  if (!effects.length) return;

  for (const ef of effects) {
    switch (ef.type) {
      case "PLAY_BGM": {
        // ✅ unlock中の競合を避ける（保険）
if (unlockPromiseRef.current) {
  pendingAudioNodeRef.current = node;
  return;
}

        const key = (ef as any).key;
        const src = withBaseUrl((BGM_MAP as any)?.[key]);
        if (!src) { console.warn("[BGM] unknown key:", key); break; }

        const a = getGlobalBgm();

        if (a.src && a.src.includes(src) && !a.paused) break;

        try { a.pause(); a.currentTime = 0; } catch {}
        a.src = src;
        a.loop = true;
        a.volume = 0.6;
        try { a.load(); } catch {}

                setAudioDebug({
          kind: "PLAY_BGM_TRY",
          key,
          src,
          audioUnlocked,
          hidden: document.hidden,
          vis: document.visibilityState,
        });

        a.play().then(() => {
  console.log("[BGM] started", { key, src, readyState: a.readyState });
}).catch((err: any) => {
  
  setAudioDebug({
            kind: "PLAY_BGM_FAIL",
            key,
            src,
            name: err?.name,
            message: err?.message,
            paused: a.paused,
            readyState: a.readyState,
            networkState: a.networkState,
          });

  console.warn("[BGM] play failed", {
    key, src,
    name: err?.name,
    message: err?.message,
    paused: a.paused,
    readyState: a.readyState,
  });
});
        break;
      }

      case "STOP_BGM": {
        const a = GLOBAL_BGM_REF.current;
        if (a) {
          try {
            a.pause();
            a.currentTime = 0;
            a.removeAttribute("src");
            a.load();
          } catch (e) {
            console.warn("[BGM] STOP_BGM failed:", e);
          }
        }
        break;
      }

      case "PLAY_SE": {
        const key = (ef as any).key;
        playSeFast(String(key), 0.8);
        break;
      }

      case "STOP_SE": {
        stopAllSE();
        break;
      }

      default:
        break;
    }
  }
};

// ✅ 「音だけ」1回実行（nodeId単位）
const runAudioEffectsOnce = (node?: StoryNode, fallbackNodeId?: string) => {
  if (!node) return;
  const key = getNodeKey(node, fallbackNodeId);
  if (!key) {
    // 万一キーが取れないならガードしない（音を殺さない）
    runAudioEffectsNow(node);
    return;
  }
  if (effectsRanForNodeIdRef.current === key) return;
  runAudioEffectsNow(node);
  effectsRanForNodeIdRef.current = key;
};

// Ctrl+F: DECKBUILD_ONCE_REF
const deckbuildOnceRef = useRef<string | null>(null);

// ★追加：ストーリー切替/ループが変わったら二重発火ガードを解除
useEffect(() => {
  deckbuildOnceRef.current = null;
}, [props.storyId, props.loopCount]);

// ★ タップ用SE（SE_MAPにあるキー名を使う）
const lastTapSERef = useRef(0);

const playTapSE = () => {
  const now = performance.now();
  // ✅ 連打/多重発火でもSEが暴走しない
  if (now - lastTapSERef.current < 80) return;
  lastTapSERef.current = now;

  const key = "UI_TAP"; // ← SE_MAPに存在するキー
  playSeFast(key, 0.8);
};

// ★ SE管理：鳴っているSEを追跡して止められるようにする
const seRefs = React.useRef<HTMLAudioElement[]>([]);

function stopAllSE() {
  const pool = sePoolRef.current;
  for (const k of Object.keys(pool)) {
    for (const a of pool[k] ?? []) {
      try { a.pause(); a.currentTime = 0; } catch {}
    }
  }
}

// =========================
// Ctrl+F: STORY_STOP_ALL_AUDIO
// active=false で止める対象を全部まとめる
// =========================
const stopAllAudio = () => {
  // BGM（グローバル実体は残す）
  const a = GLOBAL_BGM_REF.current;
  if (a) {
    try {
      a.pause();
      a.currentTime = 0;
      a.removeAttribute("src");
      a.load();
    } catch {}
  }

  // SE
  stopAllSE();

  pendingAudioNodeRef.current = null;
};

// ==============================
// Ctrl+F: BACKGROUND_STOP_BGM_STORY
// ストーリー中に「裏へ回ったら」BGM/SEを止める（StoryPlayer側）
// ※既存の進行/セーブ/active設計は壊さない。音だけ止める。
// ==============================
useEffect(() => {
  const stopOnlyAudio = () => {
    // StoryPlayer内で鳴らしてる音だけ止める
    stopAllAudio();

    // 念のため：App側BGMが鳴ってた場合も止めたいなら（既存propsを利用）
    // ※これを入れても「元の設計」を壊さない（止めるだけ）
    try { props.onStopBgm?.(); } catch {}
  };

  // 1) 標準：タブ裏 / 画面OFF / PWAバックグラウンド
  const onVisibilityChange = () => {
    if (document.hidden || document.visibilityState !== "visible") {
      stopOnlyAudio();
    }
  };

  // 2) iOS保険
  const onWebkitVisibilityChange = () => {
    const hidden = (document as any).webkitHidden;
    const vis = (document as any).webkitVisibilityState;
    if (hidden || (vis && vis !== "visible")) {
      stopOnlyAudio();
    }
  };

  // 3) iOS Safari / BFCache / PWA保険
  const onPageHide = () => stopOnlyAudio();

  // 4) 端末操作で別アプリへ：blur が入ることがある（保険）
  const onWindowBlur = () => stopOnlyAudio();

  // 5) Chrome系 Page Lifecycle（効く環境だけ）
  const onFreeze = () => stopOnlyAudio();

  document.addEventListener("visibilitychange", onVisibilityChange);
  document.addEventListener("webkitvisibilitychange", onWebkitVisibilityChange as any);

  window.addEventListener("pagehide", onPageHide);
  window.addEventListener("blur", onWindowBlur);
  window.addEventListener("freeze", onFreeze as any);

  return () => {
    document.removeEventListener("visibilitychange", onVisibilityChange);
    document.removeEventListener("webkitvisibilitychange", onWebkitVisibilityChange as any);

    window.removeEventListener("pagehide", onPageHide);
    window.removeEventListener("blur", onWindowBlur);
    window.removeEventListener("freeze", onFreeze as any);
  };
  // eslint-disable-next-line react-hooks/exhaustive-deps
}, []);

// =========================
// Ctrl+F: STORY_ACTIVE_GUARD_EFFECT
// 裏に回った瞬間に「完全停止」
// =========================
// =========================
// Ctrl+F: STORY_ACTIVE_GUARD_EFFECT
// =========================
useEffect(() => {
  if (!active) {
    // ✅ 音を全停止
    stopAllAudio();

    // ✅ 復帰で再起動できるように解除
    effectsRanForNodeIdRef.current = null;
    pendingAudioNodeRef.current = null;

    // ✅ タイマーを全停止
    clearFadeTimer();
    clearGlitchTimer();
    clearTwistTimer();
    clearEffectWait();

    // ✅ 見た目系も安全側
    setGlitchOn(false);
    setTwistOn(false);
    setScreenFade(0);
    setTextOpacity(1);
    setTitleOn(false);
    clearBlinkLeftTimer();
    clearBlinkRightTimer();
    setBlinkLeft(false);
    setBlinkRight(false);

    return;
  }

  // ✅ ここを追加：復帰した瞬間に「今のノードの音」を次のタップで確実に再開できるようにする
  if (currentNode && hasAnyAudioEffect(currentNode)) {
    // いきなり再生は弾かれやすいので pending に積む
    pendingAudioNodeRef.current = currentNode;

    // 同一nodeIdでeffectsが「実行済み」判定だと再発火できないので解除
    effectsRanForNodeIdRef.current = null;
  }
  // eslint-disable-next-line react-hooks/exhaustive-deps
}, [active]);

  const graph: StoryGraph | undefined = (stories as any)?.[props.storyId];
  if (!graph) {
    return (
      <div style={{ color: "#fff", padding: 24 }}>
        Story graph not found: {props.storyId}
      </div>
    );
  }

  const [audioUnlocked, setAudioUnlocked] = useState(false);

  // =========================
// Ctrl+F: AUDIO_UNLOCK_GATE_STATE
// 初回だけ「音を有効化」を押させて iOS/Safari の unlock を確実に通す
// =========================
const [showAudioGate, setShowAudioGate] = useState(true);

useEffect(() => {
  if (audioUnlocked) setShowAudioGate(false);
}, [audioUnlocked]);

const doUnlockFromUserGesture = async () => {
  const ok = await unlockAudio();
  if (ok) setShowAudioGate(false);
};

// =========================
// Ctrl+F: AUDIO_GATE_OVERLAY_COMPONENT
// LINEでも必ず出す（iOS確実unlock）
// =========================
const AudioGateOverlay = () => {
  if (!showAudioGate || audioUnlocked) return null;

  return (
    <div
      data-stop-tap="1"
      onPointerDown={(e) => {
        e.stopPropagation();
        unlockAudio();          // ✅ awaitしない
        setShowAudioGate(false); // 表示は即消し
      }}
      onClick={(e) => {
        e.stopPropagation();
        unlockAudio();
        setShowAudioGate(false);
      }}
      style={{
        position: "absolute",
        inset: 0,
        zIndex: 9999999,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "rgba(0,0,0,0.55)",
      }}
    >
      <button
        onClick={(e) => {
          e.stopPropagation();
          void doUnlockFromUserGesture();
        }}
        style={{
          fontSize: 34,
          fontWeight: 900,
          padding: "18px 28px",
          borderRadius: 18,
          cursor: "pointer",
        }}
      >
        【音を有効化】
      </button>
    </div>
  );
};

  // =========================
// Ctrl+F: DEBUG_BOOT_BEACON
// 起動直後から "no debug" を消す（生存信号）
// =========================
useEffect(() => {
  setAudioDebug({
    kind: "DEBUG_BOOT",
    stamp: BUILD_STAMP, 
    storyId: props.storyId,
    loopCount: props.loopCount,
    active,
    ua: navigator.userAgent,
    vis: document.visibilityState,
  });
  // eslint-disable-next-line react-hooks/exhaustive-deps
}, []);

    const [logOpen, setLogOpen] = useState(false);
  const [storyLog, setStoryLog] = useState<StoryLogItem[]>(() => {
    try {
      const raw = localStorage.getItem(LOG_KEY);
      const arr = raw ? JSON.parse(raw) : [];
      return Array.isArray(arr) ? arr : [];
    } catch {
      return [];
    }
  });

  const saveLog = (arr: StoryLogItem[]) => {
    setStoryLog(arr);
    try { localStorage.setItem(LOG_KEY, JSON.stringify(arr)); } catch {}
  };

  const clearLog = () => {
    saveLog([]);
  };

  // ★重複防止：同じノードを二回足さない
  const lastLoggedNodeIdRef = useRef<string | null>(null);

  const [textOpacity, setTextOpacity] = useState(1);
  const fadeTimerRef = useRef<number | null>(null);

// ★追加：EFFECT待機タイマー
const effectWaitRef = useRef<number | null>(null);
const clearEffectWait = () => {
  if (effectWaitRef.current != null) {
    window.clearTimeout(effectWaitRef.current);
    effectWaitRef.current = null;
  }
};

const [screenFade, setScreenFade] = useState(0); 
const [screenFadeMs, setScreenFadeMs] = useState(350);
// 0 = 通常（透明） / 1 = 真っ黒

const [glitchOn, setGlitchOn] = useState(false);
const [twistOn, setTwistOn] = useState(false); 
const [titleOn, setTitleOn] = useState(false);

const glitchTimerRef = useRef<number | null>(null);

const clearGlitchTimer = () => {
  if (glitchTimerRef.current != null) {
    window.clearTimeout(glitchTimerRef.current);
    glitchTimerRef.current = null;
  }
};

const twistTimerRef = useRef<number | null>(null);

const clearTwistTimer = () => {
  if (twistTimerRef.current != null) {
    window.clearTimeout(twistTimerRef.current);
    twistTimerRef.current = null;
  }
};

const clearFadeTimer = () => {
  if (fadeTimerRef.current != null) {
    window.clearTimeout(fadeTimerRef.current);
    fadeTimerRef.current = null;
  }
};

// ★追加：立ち絵点滅
const [blinkLeft, setBlinkLeft] = useState(false);
const [blinkRight, setBlinkRight] = useState(false);

const blinkLeftTimerRef = useRef<number | null>(null);
const blinkRightTimerRef = useRef<number | null>(null);

const clearBlinkLeftTimer = () => {
  if (blinkLeftTimerRef.current != null) {
    window.clearTimeout(blinkLeftTimerRef.current);
    blinkLeftTimerRef.current = null;
  }
};

const clearBlinkRightTimer = () => {
  if (blinkRightTimerRef.current != null) {
    window.clearTimeout(blinkRightTimerRef.current);
    blinkRightTimerRef.current = null;
  }
};

// FADE_IN / FADE_OUT を「文字」に適用
const applyTextFade = (effects?: StoryEffect[]) => {
  if (!effects?.length) return;

  for (const ef of effects) {
    if (ef.type === "FADE_IN") {
  clearFadeTimer();
  if (typeof (ef as any).ms === "number") setScreenFadeMs((ef as any).ms);

  setScreenFade(1);
  requestAnimationFrame(() => setScreenFade(0));

  setTextOpacity(0);
  requestAnimationFrame(() => setTextOpacity(1));
}

if (ef.type === "FADE_OUT") {
  clearFadeTimer();
  if (typeof (ef as any).ms === "number") setScreenFadeMs((ef as any).ms);

  setScreenFade(0);
  requestAnimationFrame(() => setScreenFade(1));

  setTextOpacity(1);
  requestAnimationFrame(() => setTextOpacity(0));
}
  }
};

// ✅ unlockの多重起動を防ぐ
const unlockPromiseRef = useRef<Promise<boolean> | null>(null);

// =========================
// Ctrl+F: GLOBAL_GESTURE_UNLOCK_HOOK
// どこをタップしても（stopPropagationされても）iOS解錠を必ず拾う
// =========================
useEffect(() => {
  const onAnyDown = (e: any) => {
    if (e?.pointerType === "mouse" && e?.button != null && e.button !== 0) return;
    if (audioUnlocked) return;

    // preventDefault しない（gesture殺す）
    unlockAudio(); // ✅ 同期で叩く（awaitしない）
  };

  // ✅ iOSは pointerdown が怪しい環境があるので touchstart も併用
  window.addEventListener("pointerdown", onAnyDown, { capture: true, passive: false } as any);
  window.addEventListener("touchstart", onAnyDown, { capture: true, passive: false } as any);

  return () => {
    window.removeEventListener("pointerdown", onAnyDown, { capture: true } as any);
    window.removeEventListener("touchstart", onAnyDown, { capture: true } as any);
  };
}, [audioUnlocked]);

// ✅ unlockの多重起動を防ぐ（Promise依存をやめる）
const unlockingRef = useRef(false);

// ✅ AudioContext を併用（iOSでHTMLAudioだけだと死ぬ環境がある）
const audioCtxRef = useRef<AudioContext | null>(null);

function ensureAudioContext(): AudioContext | null {
  try {
    const Ctx = (window.AudioContext || (window as any).webkitAudioContext) as typeof AudioContext | undefined;
    if (!Ctx) return null;
    if (!audioCtxRef.current) audioCtxRef.current = new Ctx();
    return audioCtxRef.current;
  } catch {
    return null;
  }
}

const unlockAudio = () => {
  if (audioUnlocked) return true;
  if (unlockingRef.current) return false;

  unlockingRef.current = true;

  try {
    // 1) WebAudio 側の解錠（最重要）
    const ctx = ensureAudioContext();
    if (ctx && ctx.state !== "running") {
      // resume を gesture 内で叩く
      ctx.resume().catch(() => {});
      // 無音のバッファを1発鳴らす（環境によって resume だけだと足りない）
      try {
        const buf = ctx.createBuffer(1, 1, 22050);
        const src = ctx.createBufferSource();
        src.buffer = buf;
        src.connect(ctx.destination);
        src.start(0);
      } catch {}
    }

    // 2) HTMLAudio 側も併用（これで通る環境もある）
    const a = new Audio(
      "data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA="
    );
    ensureInline(a);
    a.volume = 0;

    // ✅ await しない：gesture判定を壊す最大の原因になる
    a.play().then(() => {
      try { a.pause(); } catch {}
    }).catch((e: any) => {
      // ここが出るなら「まだgesture外」扱い or iOS制約
      setAudioDebug({ kind: "UNLOCK_FAIL_HTMLAUDIO", name: e?.name, message: e?.message });
    });

    // ✅ ここも await しない（同期でフラグを上げる）
    setAudioUnlocked(true);
    setAudioDebug({ kind: "UNLOCK_OK_SYNC" });

    // ✅ 保留してた音ノード or 現在ノードを1回だけ発火
    const nodeToFire = pendingAudioNodeRef.current ?? currentNode;
    if (nodeToFire) {
      effectsRanForNodeIdRef.current = null;
      runAudioEffectsOnce(nodeToFire, (nodeToFire as any)?.id ?? state.nodeId);
    }
    pendingAudioNodeRef.current = null;

    return true;
  } catch (e: any) {
    setAudioDebug({ kind: "UNLOCK_FAIL_THROW", name: e?.name, message: e?.message });
    return false;
  } finally {
    // 少し待ってから解除（連打で暴走しない）
    window.setTimeout(() => {
      unlockingRef.current = false;
    }, 250);
  }
};

  const [state, setState] = useState<StoryState>(() => {

  // ★ジャンプ要求があれば最優先で適用（carry も flags に混ぜる）
try {
  const raw = localStorage.getItem("icg_story_jump_v1");
  if (raw) {
    const j = JSON.parse(raw);
    if (j?.to === props.storyId && typeof j?.nodeId === "string") {
      if ((graph.nodes as any)[j.nodeId]) {
        localStorage.removeItem("icg_story_jump_v1"); // ★1回使ったら消す

        const base = createInitialState(props.storyId, j.nodeId, props.loopCount);

        // ★carry を state に埋め込む（型が厳しいなら any でOK）
        if (j?.carry && typeof j.carry === "object") {
          (base as any).flags = { ...((base as any).flags ?? {}), ...j.carry };
        }

        // ★GOTO開始などに備えて renderable まで踏む
        return stepUntilRenderable(graph, base, () => {});
      }
    }
  }
} catch {}

  const saved = loadStoryState(props.storyId);

  // ✅ saved が同じストーリーでも nodeId が不整合なら捨てる
  if (saved && saved.storyId === props.storyId) {
    const rawId = saved.nodeId;

    // ✅ 最後バトル “だけ” を判定（W1/W2対応：その週の最大stageId）
    const isLastBattleNode = (nodeId: string): boolean => {
      const n = (graph.nodes as any)[nodeId] as StoryNode | undefined;
      if (!n || n.kind !== "BATTLE") return false;

      let maxStageId = -Infinity;
      for (const key of Object.keys(graph.nodes as any)) {
        const nn = (graph.nodes as any)[key] as any;
        if (!nn || nn.kind !== "BATTLE") continue;
        const sid = Number(nn.stageId);
        if (Number.isFinite(sid)) maxStageId = Math.max(maxStageId, sid);
      }

      const curSid = Number((n as any).stageId);
      if (!Number.isFinite(curSid) || !Number.isFinite(maxStageId)) return false;

      return curSid === maxStageId;
    };

    // ✅ セーブがBATTLEノードで止まっているなら、前回結果で“直後のストーリー”へ復元
const n0 = (graph.nodes as any)[rawId] as any;
if (n0?.kind === "BATTLE") {
  try {
    const ja = localStorage.getItem("icg_last_story_after_battle_v1");
    if (ja) {
      const o = JSON.parse(ja);
      if (o?.storyId === props.storyId && o?.afterNodeId) {
        if ((graph.nodes as any)[o.afterNodeId]) {
          return {
            ...saved,
            nodeId: o.afterNodeId,
          };
        }
      }
    }
  } catch {}
}

    // ✅ 1) nodeId を「そのまま」試す
    if (typeof rawId === "string" && (graph.nodes as any)[rawId]) {
      // ★最後バトル“だけ”先頭へ
      if (isLastBattleNode(rawId)) {
        console.warn("[Story] saved is LAST BATTLE. restart from start:", rawId);
        return createInitialState(props.storyId, graph.start, props.loopCount);
      }
      return stepUntilRenderable(graph, saved, () => {});
    }

    // ✅ 2) "WEEK1:xxx" 形式なら suffix を試す
    const maybe = typeof rawId === "string" ? rawId.split(":").pop() : null;
    if (maybe && (graph.nodes as any)[maybe]) {
      // ★最後バトル“だけ”先頭へ
      if (isLastBattleNode(maybe)) {
        console.warn("[Story] saved is LAST BATTLE. restart from start:", maybe);
        return createInitialState(props.storyId, graph.start, props.loopCount);
      }
      return stepUntilRenderable(graph, { ...saved, nodeId: maybe }, () => {});
    }

    // ここに来たら壊れてるのでセーブ消して最初から
    console.warn("[Story] saved nodeId invalid. clearing save:", rawId);
    clearStoryState(props.storyId);
  }

  const s0 = createInitialState(props.storyId, graph.start, props.loopCount);
// ★ 初期も「表示できるノード」まで踏む（GOTOで開始しない）
return stepUntilRenderable(graph, s0, () => {});
});

const resetToStart = () => {
  clearStoryState(props.storyId);
 // localStorage を消す（あなたの storyStorage 実装に依存）
  setState(stepUntilRenderable(graph, createInitialState(props.storyId, graph.start, props.loopCount), () => {}));
};

  const currentNode: StoryNode | undefined = useMemo(() => {
    return graph.nodes[state.nodeId];
  }, [graph.nodes, state.nodeId]);

  // =========================
// Ctrl+F: AUDIO_NODE_DEBUG_WRITE
// =========================
useEffect(() => {
  if (!currentNode) return;
  setAudioNodeDebug({
    kind: "NODE",
    stamp: BUILD_STAMP,
    storyId: props.storyId,
    nodeId: (currentNode as any).id ?? state.nodeId,
    nodeKind: (currentNode as any).kind,
    audioUnlocked,
    active,
    pendingAudio: !!pendingAudioNodeRef.current,
    ranKey: effectsRanForNodeIdRef.current,
    vis: document.visibilityState,
    hidden: document.hidden,
  });
  // eslint-disable-next-line react-hooks/exhaustive-deps
}, [currentNode?.id, currentNode?.kind, audioUnlocked, active]);

  // =========================
// Ctrl+F: DEBUG_ON_NODE_CHANGE
// ノード遷移するたびに必ずHUDを更新（no debug撲滅）
// =========================
useEffect(() => {
  setAudioDebug({
    kind: "NODE",
    storyId: props.storyId,
    nodeId: currentNode?.id ?? state.nodeId,
    nodeKind: currentNode?.kind,
    audioUnlocked,
    active,
    pendingAudio: !!pendingAudioNodeRef.current,
    ranKey: effectsRanForNodeIdRef.current,
    vis: document.visibilityState,
    hidden: document.hidden,
  });
  // eslint-disable-next-line react-hooks/exhaustive-deps
}, [currentNode?.id, currentNode?.kind, audioUnlocked, active]);

  // =========================
// ノード入場時：背景/立ち絵/中央FX/SE を先読みして遅延を減らす
// =========================
useEffect(() => {
  if (!active) return;
  if (!currentNode) return;

  // ui を取れるノードだけ（StoryStage と同条件に合わせる）
  const ui: StoryUI | undefined =
    currentNode.kind === "LINE" ||
    currentNode.kind === "CHOICE" ||
    currentNode.kind === "BATTLE" ||
    currentNode.kind === "EFFECT"
      ? ((currentNode as any).ui as any)
      : undefined;

  // 1) 背景
  const bgKey = ui?.bg as BgKey | undefined;
  const bgSrc = bgKey ? BG_IMAGE[bgKey] : undefined;
  if (bgSrc) {
    const img = new Image();
    img.decoding = "async";
    img.src = bgSrc;
  }

  // 2) 中央FX
  const fxKey = (ui as any)?.centerFx as string | undefined;
  if (fxKey && CENTER_FX_IMAGE[fxKey]) {
    const img = new Image();
    img.decoding = "async";
    img.src = CENTER_FX_IMAGE[fxKey];
  }

  // 3) 立ち絵（候補の先頭だけ先読みでOK）
  const preloadPortraitFirst = (who?: Speaker) => {
    if (!who) return;
    try {
      const cands = getPortraitCandidates(who);
      const first = Array.isArray(cands) ? cands[0] : undefined;
      if (first) {
        const img = new Image();
        img.decoding = "async";
        img.src = first;
      }
    } catch {}
  };

  preloadPortraitFirst(ui?.left as Speaker | undefined);
  preloadPortraitFirst(ui?.right as Speaker | undefined);

  // 4) SE（このノード内の PLAY_SE を warm）
  const effects = (currentNode as any).effects as StoryEffect[] | undefined;
  if (Array.isArray(effects)) {
    for (const ef of effects) {
      if (ef?.type === "PLAY_SE" && (ef as any).key) {
        try {
          warmSe(String((ef as any).key));
        } catch {}
      }
    }
  }
}, [active, currentNode?.id]);

// =========================
// Ctrl+F: PREFETCH_BG_HELPERS
// BG_IMAGE を安全に引く（ts(7053)回避）
// =========================
type BgImageKey = keyof typeof BG_IMAGE;

function isBgImageKey(k: unknown): k is BgImageKey {
  return typeof k === "string" && k in BG_IMAGE;
}

function getBgSrcSafe(k: unknown): string | undefined {
  return isBgImageKey(k) ? BG_IMAGE[k] : undefined;
}

// =========================
// Ctrl+F: WEEK2_RETURN_AFTER_WEEK1_ENDING
// WEEK2経由フラグが立っていたら、WEEK1のエンド後文を出さずにWEEK2へ戻す
// =========================
useEffect(() => {
  if (!active) return;
  if (!currentNode) return;

  // ★ここが「WEEK1の最後の文章ノード」
  if (props.storyId === "WEEK1" && currentNode.id === "w1_after_b29_ending_002") {
    const fromW2 = !!(state as any)?.flags?.fromWeek2FinalChoice;
    if (!fromW2) return;

    // ★無限ループ防止：このフラグを落としてから飛ぶ
    const nextState = {
      ...(state as any),
      flags: { ...(((state as any).flags) ?? {}), fromWeek2FinalChoice: false },
    };

    setState(nextState);
    try { saveStoryState(nextState); } catch {}

    // ★WEEK2の選択肢に戻す（UIボタン追加なし）
    props.onJumpStory?.("WEEK2", "w2_choice_final_001");
  }
  // currentNode.id の変化で反応させる
  // eslint-disable-next-line react-hooks/exhaustive-deps
}, [active, currentNode?.id]);

  // ====== NEXT / SKIP はここ（LINEブロックの外）に置く ======
  const tapLockRef = useRef(false);

    // ★追加：テキストが全文表示済みか（StoryTextBoxから通知）
  const lineAllShownRef = useRef(true);

  // ★追加：親から「全文表示せよ」シグナル
  const [revealSignal, setRevealSignal] = useState(0);

  // =========================
// Ctrl+F: REVEAL_SIGNAL_RESET_ON_NODE
// ノードが変わったら「全文表示シグナル」を必ずリセット（持ち越し防止）
// =========================
useEffect(() => {
  setRevealSignal(0);
  // 安全策：新しい行では「まだ全文じゃない」側に倒す（1タップでスキップ事故防止）
  lineAllShownRef.current = false;
  // eslint-disable-next-line react-hooks/exhaustive-deps
}, [currentNode?.id]);

// =========================
// Ctrl+F: FIRE_AUDIO_IN_GESTURE
// iOS対策：タップ（gesture）中に次ノードの音を先に鳴らす
// =========================
const fireAudioInGesture = (node?: StoryNode) => {
  if (!node) return;
  if (!hasAnyAudioEffect(node)) return;

  // すでに解錠済みなら、その場で鳴らす
  if (audioUnlocked && !unlockPromiseRef.current) {
    effectsRanForNodeIdRef.current = null;
    runAudioEffectsNow(node);
    return;
  }

  // 未解錠なら「次に鳴らす」だけ（gesture外再生は諦めてOK）
  pendingAudioNodeRef.current = node;
  effectsRanForNodeIdRef.current = null;
  void unlockAudio();
};

// =========================
// Ctrl+F: GO_NEXT_AUDIO_SAFE
// =========================
const goNext = () => {
  if (!active) return;
  if (tapLockRef.current) return;
  tapLockRef.current = true;
  window.setTimeout(() => (tapLockRef.current = false), 180);

  // ✅ iOS：awaitで詰まるのが本丸。解除は「投げる」だけ。
  void unlockAudio();

  // ✅ タップSE（あなたの設計のまま。鳴らなくても進行は止めない）
  playTapSE();

  // テキスト途中なら全文表示
  if (
    currentNode?.kind === "LINE" &&
    currentNode.convo !== "quote" &&
    currentNode.convo !== "opening_title" &&
    !lineAllShownRef.current
  ) {
    setRevealSignal((s) => s + 1);
    return;
  }

  // opening_title は従来通り（フェード後に進める）
  if (currentNode?.kind === "LINE" && currentNode.convo === "opening_title") {
    const uiAny = (currentNode as any).ui as any | undefined;
    const ms = typeof uiAny?.titleTapFadeOutMs === "number" ? uiAny.titleTapFadeOutMs : 900;

    setScreenFadeMs(ms);
    setScreenFade(0);
    requestAnimationFrame(() => setScreenFade(1));

        // ✅ iOS対策：次ノードを先読みして gesture中に音だけ先に鳴らす
    try {
      const peek = advance(graph, state, { type: "NEXT" } as any);
      const peekNode = (graph.nodes as any)[peek.state.nodeId] as StoryNode | undefined;
      fireAudioInGesture(peekNode);
    } catch {}

        window.setTimeout(() => {
      const res = advance(graph, state, { type: "NEXT" } as any);
      const nextNode = (graph.nodes as any)[res.state.nodeId] as StoryNode | undefined;

      if (nextNode) runVisualEffectsNow(nextNode);

      setState(res.state);
    }, ms);

    return;
  }

     // ✅ 通常：次ノードへ進める
  const res = advance(graph, state, { type: "NEXT" } as any);
  const nextNode = (graph.nodes as any)[res.state.nodeId] as StoryNode | undefined;

  // 見た目は今まで通り
  if (nextNode) runVisualEffectsNow(nextNode);

  // ✅ 重要：音は gesture中に先に鳴らす（iOS対策）
  fireAudioInGesture(nextNode);

  // 状態は最後に確定
  setState(res.state);
};

// =========================
// Ctrl+F: SKIP_CONVO_AUDIO_SAFE
// =========================
const skipConvo = () => {
  if (!active) return;
  if (tapLockRef.current) return;
  tapLockRef.current = true;
  window.setTimeout(() => (tapLockRef.current = false), 300);

  clearEffectWait(); // ✅ 旧EFFECT待機が残ってSKIPを邪魔する事故を潰す

  playTapSE();
  void unlockAudio();

  const resAny = advance(graph, state, { type: "SKIP_CONVO" } as any) as any;
  const rawNextState = (resAny?.state ?? state) as StoryState;

  // ✅ まず renderable まで踏む（GOTO等）
  let stepped = stepUntilRenderable(graph, rawNextState, runVisualEffectsNow);

  // ✅ 本丸：SKIP時は EFFECT を「待たずに」踏み抜く
  //   - WAIT/FADE/GLITCH等で足止めしない
  for (let i = 0; i < 40; i++) {
    const n = (graph.nodes as any)[stepped.nodeId] as StoryNode | undefined;
    if (!n) break;
    if (n.kind !== "EFFECT") break;

    // 見た目だけは即時反映（任意：ここはあなたの好みでOK）
    runVisualEffectsNow(n);

    // 音は「unlock済みなら」その場で1回だけ
    if (audioUnlocked) runAudioEffectsOnce(n, stepped.nodeId);
    else if (hasAnyAudioEffect(n)) pendingAudioNodeRef.current = n;

    const r = advance(graph, stepped, { type: "NEXT" } as any) as any;
    stepped = stepUntilRenderable(graph, (r?.state ?? stepped) as StoryState, runVisualEffectsNow);
  }

  // 最終到達ノードに対して、入場効果を適用
  const nextNode = (graph.nodes as any)[stepped.nodeId] as StoryNode | undefined;
  if (nextNode) {
    runVisualEffectsNow(nextNode);
    if (audioUnlocked) runAudioEffectsOnce(nextNode, stepped.nodeId);
    else if (hasAnyAudioEffect(nextNode)) pendingAudioNodeRef.current = nextNode;
  }

  setState(stepped);
};

const isNoAutosaveNode = (n?: StoryNode, nodeId?: string) => {
  if (!n) return false;

  const id = String((n as any).id ?? "");
  const convo = String((n as any).convo ?? "");

  // ★ GOTO は絶対に保存しない（中間ノード保存→即タイトル事故の原因）
  if (n.kind === "GOTO") return true;
  if (typeof nodeId === "string" && nodeId.includes(":GOTO")) return true;

  // ★ defeat 系は保存しない（進行上書き防止）
  if (id.includes("_defeat_")) return true;
  if (convo.startsWith("defeat")) return true;

  // ★ end_title（タイトルへ戻す演出）系も保存しない（「つづきから→即タイトル」事故の原因）
  //    - 命名規則が違っても拾えるように広めに弾く
  if (id.includes("_end_title_")) return true;
  if (convo.includes("end_title")) return true;
  if (id.includes("end_title")) return true;

  // ENDも保存しない
  if (n.kind === "END") return true;

  return false;
};

  useEffect(() => {
  setTextOpacity(1);
}, [currentNode?.id]);

  // =========================
  // Ctrl+F: STORY_APPEND_LOG
  // LINEに入ったら「最後のバトル後ログ」に追加
  // =========================
  useEffect(() => {
    if (!currentNode) return;
    if (!active) return;

    if (currentNode.kind !== "LINE") return;

    // タイトル/引用はログに入れない（好み）
    if (currentNode.convo === "quote" || currentNode.convo === "opening_title") return;

    // 重複防止
    if (lastLoggedNodeIdRef.current === currentNode.id) return;
    lastLoggedNodeIdRef.current = currentNode.id;

    const text = resolveStoryText(currentNode.text ?? "");
    const sp = (currentNode.speaker ?? "ナレーション") as Speaker;

    const item: StoryLogItem = {
      t: Date.now(),
      nodeId: currentNode.id,
      speaker: sp,
      text,
    };

    // 量が増えすぎるのを防ぐ（直近200件まで）
    const next = [...storyLog, item].slice(-200);
    saveLog(next);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentNode?.id, active]);

  // ★ 現在表示しているノードに入った瞬間の effects を実行する
// =========================
// Ctrl+F: OPEN_DECK_BUILD_ANY_KIND
// kind 不問で OPEN_DECK_BUILD を拾う（LINE/EFFECT/CHOICE/BATTLE でも拾う）
// =========================
useEffect(() => {
  if (!currentNode) return;
  if (!active) return; 

  const effects = (((currentNode as any).effects ?? []) as StoryEffect[]);
  if (!effects.some(e => e.type === "OPEN_DECK_BUILD")) return;

  // 同一ノードで二重発火させない
  if (deckbuildOnceRef.current === currentNode.id) return;
  deckbuildOnceRef.current = currentNode.id;

  // 1) App に「デッキ構築を開け」と通知
  props.onOpenDeckBuild?.();

  // 2) ストーリー側は先に次へ進めて「w1_battle_001（BATTLE）」で待機させる
  //    ※App 側が DECKBUILD 中は mode !== STORY なので battle は開始されない
  setState(prev => {
    const res = advance(graph, prev, { type: "NEXT" } as any);
    return stepUntilRenderable(graph, res.state, runVisualEffectsNow);
  });
  // eslint-disable-next-line react-hooks/exhaustive-deps
}, [currentNode?.id, active]);

useEffect(() => {
  if (!currentNode) return;
  if (!active) return;

  // 1) 視覚系は常に
  applyTextFade(pickEffects(currentNode));

  // 2) 音系はunlock後にだけ
  if (!audioUnlocked) {
    if (hasAnyAudioEffect(currentNode)) pendingAudioNodeRef.current = currentNode;
    return;
  }

  runAudioEffectsOnce(currentNode, state.nodeId);
  // eslint-disable-next-line react-hooks/exhaustive-deps
}, [currentNode?.id, audioUnlocked, active]);

useEffect(() => {
  if (!currentNode) return;
  setTitleOn(false);

  if (currentNode.kind === "LINE" && currentNode.convo === "opening_title") {
    // 次フレームでONにしてCSSトランジションを走らせる
    requestAnimationFrame(() => setTitleOn(true));
  }
}, [currentNode?.id]);

useEffect(() => {
  if (!currentNode) return;
  if (!active) return; 

  if (currentNode.kind !== "LINE") return;
  if (currentNode.convo !== "quote") return;

  clearFadeTimer();
  // 3秒後にフェードアウト → その後進む
  fadeTimerRef.current = window.setTimeout(async () => {
    setTextOpacity(1);
    requestAnimationFrame(() => setTextOpacity(0));
    // フェード時間待ってから進行
    window.setTimeout(() => {
      goNext();
    }, screenFadeMs);
  }, 3000);

  return clearFadeTimer;
  // eslint-disable-next-line react-hooks/exhaustive-deps
}, [currentNode?.id, active]);

useEffect(() => {
  if (!currentNode) return;

  // まずタイマー掃除
  clearEffectWait();

  if (!active) return;

  // EFFECT だけは「待つ」
if (currentNode.kind === "EFFECT") {
  const effects = currentNode.effects ?? [];

  // ★ OPEN_DECK_BUILD：Appに通知して「完全停止」
  if (effects.some(e => e.type === "OPEN_DECK_BUILD")) {
    props.onOpenDeckBuild?.();
    return () => clearEffectWait();
  }

  // ✅ 通常のEFFECT処理
// 見た目は即時（安全）
runVisualEffectsNow(currentNode);
// 音はunlock後だけ
if (!audioUnlocked && hasAnyAudioEffect(currentNode)) {
   pendingAudioNodeRef.current = currentNode;
  effectsRanForNodeIdRef.current = null; // 復帰時に1回鳴らすため
 } else {
   runAudioEffectsOnce(currentNode);
 }
 
// ※ 見た目系（FADE/GLITCH/TWIST/BLINK）は今まで通り動かしたいなら、
// runEffectsOnce を呼ぶ前に applyTextFade や setGlitchOn 等は別途実行してOK。
// 今のあなたの構造だと、見た目系は runEffectsOnce に入っているので、
// 音が絡むEFFECTは unlock後にまとめて動く挙動になります（安全側）。

  const fadeMs = Math.max(
    0,
    ...effects
      .filter(e => e.type === "FADE_OUT" || e.type === "FADE_IN")
      .map(e => (typeof (e as any).ms === "number" ? (e as any).ms : 0))
  );

  const glitchMs = Math.max(
    0,
    ...effects
      .filter(e => e.type === "GLITCH")
      .map(e => (typeof (e as any).ms === "number" ? (e as any).ms : 0))
  );

  const waitExtra = Math.max(
    0,
    ...effects
      .filter(e => e.type === "WAIT")
      .map(e => (typeof (e as any).ms === "number" ? (e as any).ms : 0))
  );

  const waitMs = Math.max(fadeMs, glitchMs, waitExtra);

  effectWaitRef.current = window.setTimeout(() => {
  setState(prev => {
    const res = advance(graph, prev, { type: "NEXT" } as any);
    // ✅ GOTO/EFFECTなどを踏んで「表示できるノード」まで進める
    return stepUntilRenderable(graph, res.state, runVisualEffectsNow);
  });
}, waitMs);

  return () => clearEffectWait();
}

  // ▼▼▼ 目印：currentNode.kind を見て「即スキップ」している部分 ▼▼▼
// GOTO など“表示しないノード”は即スキップでOK
if (
  currentNode.kind === "GOTO"
) {
  setState((prev) => stepUntilRenderable(graph, prev, runVisualEffectsNow));
}

  return () => clearEffectWait();
  // eslint-disable-next-line react-hooks/exhaustive-deps
}, [currentNode?.kind, currentNode?.id, active]);

 // Ctrl+F: START_BATTLE_USEEFFECT
useEffect(() => {
  if (!currentNode) return;

  // ✅ inactive中は「ログすら出さない」＋「once解除」して復帰で詰まないようにする
  if (!active) {
    // inactiveの間にBATTLEノードに居ても、復帰時に再発火できるよう解除
    battleStartOnceRef.current = null;
    return;
  }

  // ✅ active時だけログ
  if (currentNode.kind === "BATTLE") {
    console.log("[Story] ENTER BATTLE node", {
      storyId: props.storyId,
      nodeId: currentNode.id,
      active,
    });
  }

  function pickSpecialRewardFromNode(graph: StoryGraph, nodeId: string) {
  // 例: "w1_xxx:GOTO" / "WEEK1:w1_xxx" など混在対策
  const raw = String(nodeId ?? "");
  const baseId = raw.split(":")[0]; // ":GOTO" 等の基底

  const tryIds = Array.from(
    new Set([
      raw,
      baseId,
      raw.includes(":") ? raw.split(":").pop() ?? raw : raw, // "WEEK1:w1_xxx" → "w1_xxx"
    ])
  ).filter(Boolean);

  const findGive = (n: any) => {
    const effects = (n?.effects ?? []) as any[];
    const give = effects.find((e) => e?.type === "GIVE_SPECIAL_CARD" && e?.cardId);
    if (!give) return null;
    return {
      kind: "SPECIAL_CARD" as const,
      cardId: String(give.cardId),
      once: !!give.once,
    };
  };

  // ✅ 重要：GOTO を最大8回まで辿る（無限ループ防止）
  const walk = (startId: string) => {
    let cur = startId;
    for (let i = 0; i < 8; i++) {
      const n = (graph.nodes as any)[cur] as any | undefined;
      if (!n) return null;

      const r = findGive(n);
      if (r) return r;

      if (n.kind === "GOTO" && typeof n.goto === "string" && n.goto) {
        cur = n.goto;
        continue;
      }
      return null;
    }
    return null;
  };

  for (const id of tryIds) {
    const r = walk(id);
    if (r) return r;
  }
  return null;
}

  if (currentNode.kind !== "BATTLE") return;

  // ✅ 同じBATTLEノードで二重発火させない（StrictMode対策）
  if (battleStartOnceRef.current === currentNode.id) return;
  battleStartOnceRef.current = currentNode.id;

  // ★ stageId 吸い上げ（表記揺れ保険込み）
  const rawStage =
    (currentNode as any).stageId ??
    (currentNode as any).stageID ??
    (currentNode as any).stage ??
    (currentNode as any).stageIndex ??
    (currentNode as any).id;

  const stageId = Number.isFinite(Number(rawStage)) ? Number(rawStage) : 0;

  const req: BattleRequest = {
    enemyId: (currentNode as any).enemyId,
    stageId,
    convo: (currentNode as any).convo,
    winGoto: (currentNode as any).winGoto,
    loseGoto: (currentNode as any).loseGoto,
    reward: (currentNode as any).reward,
    pre: ((currentNode as any).pre ?? "none") as BattleRequest["pre"],
  };

  console.log("[Story] CALL onStartBattle", req);

  props.onStartBattle(req, (didWin) => {
    const afterState = resolveBattleOutcome(state, currentNode as any, didWin);

    try {
      localStorage.setItem(
        "icg_last_story_after_battle_v1",
        JSON.stringify({
          storyId: props.storyId,
          afterNodeId: afterState.nodeId,
          t: Date.now(),
        })
      );
    } catch {}

    // ✅ 敗北：セーブしない
    if (!didWin) {
      clearLog();
      lastLoggedNodeIdRef.current = null;
      setState(stepUntilRenderable(graph, afterState, runVisualEffectsNow));
      return;
    }

    // ✅ 勝利：ここだけセーブ
    try {
      saveStoryState(afterState);
    } catch {}

    // ✅ SPECIAL_CARD：勝敗で「遷移先ノード」から拾う（afterStateではない）
const targetNodeId = didWin
  ? String((currentNode as any).winGoto ?? "")
  : String((currentNode as any).loseGoto ?? "");

if (targetNodeId) {
  const r = pickSpecialRewardFromNode(graph, targetNodeId);
  if (r) {
    console.log("[Story] GIVE_SPECIAL_CARD detected from", targetNodeId, r);
    props.onStoryReward?.(r);
  }
}

    clearLog();
    lastLoggedNodeIdRef.current = null;
    setState(stepUntilRenderable(graph, afterState, runVisualEffectsNow));
  });

  // eslint-disable-next-line react-hooks/exhaustive-deps
}, [currentNode?.id, currentNode?.kind, active, props.storyId]);

// Ctrl+F: BATTLE_START_ONCE_RESET
useEffect(() => {
  if (currentNode?.kind !== "BATTLE") {
    battleStartOnceRef.current = null;
  }
}, [currentNode?.id, currentNode?.kind]);

// Ctrl+F: BATTLE_START_ONCE_REF
const battleStartOnceRef = useRef<string | null>(null);

// =========================
// Ctrl+F: END_TO_EFFECT
// END到達時の onEndTo は render中に呼ばない（React警告の犯人）
// =========================
const endToOnceRef = useRef<string | null>(null);

useEffect(() => {
  if (!active) return;
  if (!currentNode) return;

  if (currentNode.kind !== "END") {
    endToOnceRef.current = null;
    return;
  }

  const to = String((currentNode as any).endTo ?? "TITLE") as "TITLE" | "BABEL" | "KARTEKO";
  const sig = `${props.storyId}|${currentNode.id}|${to}`;

  // StrictMode/再レンダ対策：同じENDで二重発火しない
  if (endToOnceRef.current === sig) return;
  endToOnceRef.current = sig;

  // ✅ さらに安全：次tickに逃がす
  const t = window.setTimeout(() => {
    props.onEndTo(to);
  }, 0);

  return () => window.clearTimeout(t);
}, [active, currentNode?.id, currentNode?.kind, props.storyId]);

  if (!currentNode) {
    return (
      <div style={{ color: "#fff", padding: 24 }}>
        Node not found: {state.nodeId}
        <div style={{ marginTop: 12 }}>
          <button
  onClick={() => {
    clearStoryState(props.storyId);
    setState(stepUntilRenderable(graph, createInitialState(props.storyId, graph.start, props.loopCount), () => {}));
  }}
>
  debug clear
</button>
        </div>
      </div>
    );
  }

  // END（遷移は useEffect(END_TO_EFFECT) で行う）
if (currentNode.kind === "END") {
  return <div style={{ color: "#fff", padding: 24 }} />;
}

// CHOICE
if (currentNode.kind === "CHOICE") {
  return (
    <StoryStage
      node={currentNode}
      screenFade={screenFade}
      screenFadeMs={screenFadeMs}
      glitchOn={glitchOn}
      twistOn={twistOn}
      blinkLeft={blinkLeft}
      blinkRight={blinkRight}
      onTap={undefined} // ★CHOICE中は画面タップで進めない
    >

            <AudioGateOverlay />

      {/* ★プロンプト（nextボタンを出さないため StoryTextBox を使わない） */}
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 84,
          zIndex: 40,
          textAlign: "center",
          color: "#fff",
          fontSize: 50,
          fontWeight: 900,
          textShadow: "0 6px 18px rgba(0,0,0,0.65)",
          pointerEvents: "none",
        }}
      >
        {currentNode.prompt}
      </div>

      {/* ★選択肢ボタン（必ず前面に出す） */}
      <div
        style={{
          position: "absolute",
          left: 24,
          right: 24,
          bottom: 250,
          zIndex: 60, 
          display: "flex",
          justifyContent: "center",
          gap: 300,
          pointerEvents: "auto",
        }}
      >
        {currentNode.options.map((o, idx) => (
          <button
            key={idx}
            onClick={async (e) => {
              e.stopPropagation();

              void unlockAudio();
              playTapSE();

              const opt = currentNode.options[idx];

              // ★別週へジャンプ（WEEK1/WEEK2切替）
              if (opt?.gotoStoryId) {
                // まず今の週のセーブは消す（混線防止）
                clearStoryState(props.storyId);

                // ★安全策：jump情報をここで必ず書く（App実装が薄くても動かせる）
                try {
                  localStorage.setItem(
                    "icg_story_jump_v1",
                    JSON.stringify({
                      to: opt.gotoStoryId,
                      nodeId: opt.goto,
                      carry: opt.carry ?? null,
                      bumpLoop: opt.gotoStoryId === "WEEK1",
                      t: Date.now(),
                    })
                  );
                } catch {}

                // App側へ通知（storyId切替はAppが行う必要がある）
                props.onJumpStory?.(opt.gotoStoryId, opt.goto, {
                  bumpLoop: opt.gotoStoryId === "WEEK1",
                  carry: opt.carry ?? null,
                });

                return;
              }

              // ★同一週内の通常分岐：GOTO/EFFECTも含めて「表示できるノード」まで踏む
              try {
                const next = applyChoice(graph, state, currentNode.id, idx);
                const stepped = stepUntilRenderable(graph, next, runVisualEffectsNow);

const nextNode = (graph.nodes as any)[stepped.nodeId] as StoryNode | undefined;
fireAudioInGesture(nextNode);

setState(stepped);

                // 必要なら保存（CHOICE後に復帰しても同じ選択画面に戻らない）
                try {
                  saveStoryState(stepped);
                } catch {}
              } catch (err) {
                console.error("[Story][CHOICE] applyChoice failed:", err, {
                  storyId: props.storyId,
                  choiceNodeId: currentNode.id,
                  optionIndex: idx,
                  goto: opt?.goto,
                });
              }
            }}
            style={{
              fontSize: 40,
              fontWeight: 900,
              padding: "16px 30px",
              borderRadius: 20,
              cursor: "pointer",
              background: "rgba(255,255,255,0.92)",
              border: "2px solid rgba(0,0,0,0.15)",
              boxShadow: "0 10px 24px rgba(0,0,0,0.30)",
            }}
          >
            {o.label}
          </button>
        ))}
      </div>
    </StoryStage>
  );
}

  // BATTLE（useEffectで開始するので表示は待機だけ）
  if (currentNode.kind === "BATTLE") {
    return <div style={{ color: "#fff", padding: 24 }}>戦闘準備中…</div>;
  }

  // ▼▼▼ 目印：BATTLEの下に追加（LINEの前） ▼▼▼

// EFFECT（ここで“画面として”出す）
if (currentNode.kind === "EFFECT") {
  return (
    <StoryStage
      node={currentNode}
      screenFade={screenFade}
      screenFadeMs={screenFadeMs}
      glitchOn={glitchOn}
      twistOn={twistOn}
      blinkLeft={blinkLeft}
      blinkRight={blinkRight}
      onTap={undefined}
    >
      <AudioGateOverlay />

      {null}
    </StoryStage>
    
  );
}

// LINE
if (currentNode.kind === "LINE") {
  const canSkip = !!currentNode.convo;
  const isQuote = currentNode.convo === "quote";
  const isOpeningTitle = currentNode.convo === "opening_title";
  const uiAny = (currentNode as any).ui as any | undefined;

  return (
    <StoryStage
      node={currentNode}
      speaker={currentNode.speaker}
      onTap={goNext}
      screenFade={screenFade}
      screenFadeMs={screenFadeMs}
      glitchOn={glitchOn}
      twistOn={twistOn}
      blinkLeft={blinkLeft}
      blinkRight={blinkRight}
    >
      
            <AudioGateOverlay />

      {/* ★ログパネル（画面上） */}
      {logOpen && (
        <div
          data-stop-tap="1"
          onPointerDown={(e) => e.stopPropagation()}
          onTouchStart={(e) => e.stopPropagation()}
          onClick={(e) => e.stopPropagation()}
          style={{
            position: "absolute",
            left: 12,
            right: 12,
            top: 64,
            maxWidth: 2208 - 600,
            marginLeft: "auto",
            marginRight: "auto",
            zIndex: 40,
            background: "rgba(0,0,0,0.72)",
            borderRadius: 16,
            padding: 14,
            color: "#fff",
            maxHeight: "44%",
            overflow: "auto",
            boxShadow: "0 10px 30px rgba(0,0,0,0.35)",
          }}
        >
          <div style={{ fontWeight: 900, fontSize: 20, marginBottom: 10, opacity: 0.95 }}>
            会話ログ
          </div>

          {storyLog.length === 0 ? (
            <div style={{ opacity: 0.85, fontSize: 20 }}>（ログなし）</div>
          ) : (
            storyLog.map((it, idx) => (
  <div key={idx} style={{ marginBottom: 10, lineHeight: 1.55 }}>
    {(() => {
      const label = SPEAKER_LABEL[it.speaker] ?? it.speaker;
      return label ? (
        <div style={{ fontWeight: 900, fontSize: 20, opacity: 0.95 }}>
          {label}
        </div>
      ) : null;
    })()}
    <div style={{ whiteSpace: "pre-wrap", fontSize: 20, opacity: 0.95 }}>
      {it.text}
    </div>
  </div>
))
          )}
        </div>
      )}

      {/* ★ 最初へボタン */}
      <div style={{ position: "absolute", top: 12, right: 12, zIndex: 30 }}>
        <button
          onClick={(e) => {
  e.stopPropagation();
  props.onGoTitle();
}}
          style={{
            whiteSpace: "nowrap",
            overflow: "visible",
            textOverflow: "clip",
            maxWidth: "none",
            fontSize: 22,
            fontWeight: 800,
            padding: "8px 12px",
            borderRadius: 12,
            cursor: "pointer",
            color: "#fff",
      background: "rgba(0,0,0,0.55)", 
      border: "1px solid rgba(255,255,255,0.35)", 
          }}
        >
          【タイトル画面へ】
        </button>
      </div>

      {isOpeningTitle ? (
        <div
          style={{
            position: "absolute",
            inset: 0,
            zIndex: 20,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            pointerEvents: "none",
          }}
        >
          <img
            src={uiAny?.titleImage}
            alt="opening_title"
            onError={() => console.warn("[TitleImage] load failed:", uiAny?.titleImage)}
            style={{
              width: `${typeof uiAny?.titleWidthPct === "number" ? uiAny.titleWidthPct : 78}%`,
              height: "auto",
              objectFit: "contain",
              transform: `translateY(${typeof uiAny?.titleY === "number" ? uiAny.titleY : 0}px)`,
              opacity: titleOn ? 1 : 0,
              transition: `opacity ${
                typeof uiAny?.titleFadeInMs === "number" ? uiAny.titleFadeInMs : 1200
              }ms ease`,
              filter: "drop-shadow(0 12px 30px rgba(0,0,0,0.55))",
            }}
          />
        </div>
      ) : isQuote ? (
        <div
          style={{
            position: "absolute",
            inset: 0,
            zIndex: 20,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: 48,
            pointerEvents: "none",
          }}
        >
          <div
            style={{
              color: "#fff",
              whiteSpace: "pre-wrap",
              fontSize: 38,
              lineHeight: 1.7,
              textAlign: "left",
              width: "fit-content",
              maxWidth: "90%",
            }}
          >
            {resolveStoryText(currentNode.text)}
          </div>
        </div>
      ) : (
        <div
  data-stop-tap="1"
  onPointerDown={(e) => e.stopPropagation()}
  onTouchStart={(e) => e.stopPropagation()}
  onClick={(e) => e.stopPropagation()}
  style={{ position: "absolute", left: 0, right: 0, bottom: 0, zIndex: 20 }}
>
  <StoryTextBox
    speaker={currentNode.speaker}
    text={resolveStoryText(currentNode.text)}
    onNext={goNext}
    onSkipConvo={skipConvo}
    canSkip={canSkip}

    // ✅ ここがポイント：Tap SEをStoryTextBox側からは鳴らさない
    // （goNext/skipConvo側だけで鳴らして統一する）
    onTapSE={playTapSE}

    typeMs={40}
    revealSignal={revealSignal}
    onAllShownChange={(all) => {
      lineAllShownRef.current = all;
    }}
            topRightSlot={
              <div style={{ display: "flex", gap: 8 }}>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setLogOpen((v) => !v);
                  }}
                  style={{
                    whiteSpace: "nowrap",
                    fontSize: 22,
                    fontWeight: 900,
                    padding: "10px 30px",
                    borderRadius: 10,
                    cursor: "pointer",
                  }}
                >
                  【会話ログ】
                </button>
              </div>
            }
          />
        </div>
      )}
    </StoryStage>
  );
}

  // GOTO/EFFECT が表示に残った場合（基本はadvanceが踏む）
  return (
    <div style={{ color: "#fff", padding: 22 }}>
      …
      <button
        onClick={() => {
          const res = advance(graph, state, { type: "NEXT" });
          if (res.type === "RENDER") setState(res.state);
          if (res.type === "BATTLE") setState(res.state);
          if (res.type === "END") {
  setState(res.state);
  props.onEndTo((res.node as any).endTo ?? "TITLE");
}
        }}
      >
        【next】
      </button>
      <button onClick={() => clearStoryState(props.storyId)}>debug clear</button>
    </div>
  );
}
