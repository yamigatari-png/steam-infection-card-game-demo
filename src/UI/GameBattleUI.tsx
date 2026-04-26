import { useMemo } from "react";
import type * as React from "react";

import { cardImagePathByType, MISSING_REL, withBase, toUrl } from "./assets";

import type { Organ } from "../types/game";
import { getOrganLabel } from "../types/game";

type Lang = "ja" | "en";

/** =========================
 * UI 全体倍率（ここだけ触る）
 * ========================= */
const Z = 1.4;

/** ===== 画像マッピング（日本語名→パス） ===== */
const ORG_ICON_SRC: Record<string, string> = {
  "肺・気管支": withBase("organs/肺・気管支.webp"),
  "耳・鼻": withBase("organs/耳・鼻.webp"),
  "咽頭・頸部": withBase("organs/咽頭・頸部.webp"),
  "中枢神経": withBase("organs/中枢神経.webp"),
  "心臓": withBase("organs/心臓.webp"),
  "血液": withBase("organs/血液.webp"),
  "骨/関節/筋肉": withBase("organs/骨・関節・筋肉.webp"),
  "皮膚": withBase("organs/皮膚.webp"),
  "眼": withBase("organs/眼.webp"),
  "腸管": withBase("organs/腸管.webp"),
  "肝胆道": withBase("organs/肝胆道.webp"),
  "尿路": withBase("organs/尿路.webp"),
  "生殖器": withBase("organs/生殖器.webp"),
};

/** ===== MiniCard ===== */
function MiniCard({
  card,
  onClick,
  lang,
}: {
  card: any;
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
  lang: "ja" | "en";
}) {
  const type = card?.type as "infection" | "antibiotic" | "state" | "assist";
  const bg =
    type === "infection"
      ? "bg-emerald-50 border-emerald-200"
      : type === "antibiotic"
      ? "bg-indigo-50 border-indigo-200"
      : type === "state"
      ? "bg-amber-50 border-amber-200"
      : "bg-teal-50 border-teal-200";

  const src = cardImagePathByType(card, lang);
  const label = lang === "en" ? (card?.name_en ?? card?.name) : card?.name;

  return (
    <button
      onClick={onClick}
      title={label}
      className={bg}
      style={{
        width: 112 * Z,
        padding: 8 * Z,
        borderRadius: 12 * Z,
        borderWidth: 1,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        fontSize: 11 * Z,
      }}
    >
      <img
        src={src}
        alt={label}
        style={{
          width: 96 * Z,
          height: 144 * Z,
          objectFit: "contain",
          background: "#fff",
          borderRadius: 8 * Z,
        }}
        onError={(e) => {
          const el = e.currentTarget;
          el.src = toUrl(MISSING_REL);
        }}
      />
      <div
        style={{
          marginTop: 4 * Z,
          textAlign: "center",
          lineHeight: 1.2,
        }}
      >
        {label}
      </div>
    </button>
  );
}

/** ===== Bar ===== */
function Bar({ label, value, max = 12 }: { label: string; value: number; max?: number }) {
  const w = Math.max(0, Math.min(100, (value / max) * 100));
  return (
    <div style={{ width: "100%" }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          fontSize: 11 * Z,
          marginBottom: 4 * Z,
        }}
      >
        <span style={{ opacity: 0.7 }}>{label}</span>
        <span style={{ fontWeight: 700 }}>{value}</span>
      </div>
      <div
        style={{
          height: 8 * Z,
          borderRadius: 4 * Z,
          background: "#e5e7eb",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            width: `${w}%`,
            height: "100%",
            background: "#1f2937",
          }}
        />
      </div>
    </div>
  );
}

/** ===== InfectionRow ===== */
function InfectionRow({
  organ,
  infections,
  organSeverities,
  lang,
}: {
  organ: string;
  infections: { name: string; count: number }[];
  organSeverities: string[];
  lang: Lang;
}) {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: `${32 * Z}px 1fr 1fr`,
        gap: 8 * Z,
        alignItems: "center",
        fontSize: 11 * Z,
        padding: `${4 * Z}px 0`,
      }}
    >
      <img
        src={ORG_ICON_SRC[organ]}
        alt={getOrganLabel(organ as Organ, lang)}
        style={{
          width: 32 * Z,
          height: 32 * Z,
          objectFit: "contain",
        }}
      />
      <div>
        {infections.length === 0 ? (
          <span style={{ opacity: 0.5 }}>
  {lang === "en" ? "No infection" : "感染なし"}
</span>
        ) : (
          infections.map((x, i) => (
            <span
              key={i}
              style={{
                display: "inline-block",
                padding: `${2 * Z}px ${6 * Z}px`,
                borderRadius: 6 * Z,
                border: "1px solid #ccc",
                background: "#fff",
                marginRight: 4 * Z,
              }}
            >
              {x.name}
              {x.count > 1 && `×${x.count}`}
            </span>
          ))
        )}
      </div>
      <div style={{ opacity: 0.8 }}>{organSeverities.join(" / ")}</div>
    </div>
  );
}

/** ===== SeverityBadge ===== */
function SeverityBadge({ name }: { name: string }) {
  return (
    <span
      style={{
        padding: `${4 * Z}px ${8 * Z}px`,
        borderRadius: 999,
        border: "1px solid #ccc",
        background: "#fff",
        fontSize: 11 * Z,
      }}
    >
      {name}
    </span>
  );
}

/** ===== FacedownPill ===== */
function FacedownPill({
  count,
  onClick,
  lang,
}: {
  count: number;
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
  lang: Lang;
}) {
  return (
    <button
      onClick={onClick}
      style={{
        padding: `${4 * Z}px ${8 * Z}px`,
        borderRadius: 999,
        border: "1px solid #ccc",
        background: "#fff",
        fontSize: 11 * Z,
      }}
    >
      {lang === "en" ? `Face-down ${count}` : `伏せ ${count} 枚`}
    </button>
  );
}

// Ctrl+F: FacedownRow_HORIZONTAL
function FacedownRow({
  cards,
  onPick,
  lang,
}: {
  cards: any[];
  onPick?: (i: number) => void;
  lang: Lang;
}) {
  return (
    <div
      onWheelCapture={(e) => {
        // PCホイールでも横スクロールにする（縦へ逃がさない）
        e.preventDefault();
        e.stopPropagation();
        (e.currentTarget as HTMLDivElement).scrollLeft += e.deltaY;
      }}
      style={{
        marginTop: 10 * Z,
        display: "flex",
        gap: 8 * Z,

        flexWrap: "nowrap",
        overflowX: "auto",
        overflowY: "hidden",

        height: 190 * Z, // ★固定（縦に伸びない）
        alignItems: "flex-start",

        WebkitOverflowScrolling: "touch",
        overscrollBehaviorX: "contain",
        overscrollBehaviorY: "none",

        paddingBottom: 6 * Z,
      }}
    >
      {cards.map((c, i) => (
        <div key={i} style={{ flex: "0 0 auto" }}>
          <MiniCard card={c} onClick={() => onPick?.(i)} lang={lang}/>
        </div>
      ))}
    </div>
  );
}

/** ===== Main ===== */
export default function GameBattleUI({
  game,
  youIndex,
  ORGANS,
  onTapLogAdvance,
  onSelectHand,
  onOpenFacedownPanel,
  lang,
}: {
  game: any;
  youIndex: 0 | 1;
  ORGANS: string[];
  onTapLogAdvance?: React.MouseEventHandler<HTMLDivElement>;
  onSelectHand?: (i: number) => void;
  onOpenFacedownPanel?: React.MouseEventHandler<HTMLButtonElement>;
  lang: Lang;
}) {
  const you = game.players[youIndex];
  const opp = game.players[(1 - youIndex) as 0 | 1];

  const infectedOrgansYou = useMemo(
    () => ORGANS.filter((o) => (you.field[o]?.infections?.length ?? 0) > 0),
    [ORGANS, you]
  );
  const infectedOrgansOpp = useMemo(
    () => ORGANS.filter((o) => (opp.field[o]?.infections?.length ?? 0) > 0),
    [ORGANS, opp]
  );

  return (
    <div
  style={{
    transform: `scale(${Z})`,
    transformOrigin: "top left",
    width: `${100 / Z}%`,
    height: `${100 / Z}%`,
    padding: 12 * Z,
    background: "linear-gradient(to bottom, #f8fafc, #e5e7eb)",
    color: "#111",
    touchAction: "manipulation",
    WebkitTapHighlightColor: "transparent",
  }}
  onPointerDown={(e) => {
    if (!onTapLogAdvance) return;
    const t = e.target as HTMLElement | null;
    if (t?.closest?.("button")) return;
    onTapLogAdvance(e as any);
  }}
>
      {/* 重症化 */}
      {(you.severityZone?.length ?? 0) + (opp.severityZone?.length ?? 0) > 0 && (
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 * Z, marginBottom: 8 * Z }}>
          <div>{opp.severityZone?.map((c: any, i: number) => <SeverityBadge key={i} name={c.name} />)}</div>
          <div style={{ textAlign: "right" }}>
            {you.severityZone?.map((c: any, i: number) => <SeverityBadge key={i} name={c.name} />)}
          </div>
        </div>
      )}

      {/* プレイヤー帯 */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 * Z, marginBottom: 8 * Z }}>
        {[you, opp].map((p, idx) => (
          <div
            key={idx}
            style={{
              border: "1px solid #ddd",
              borderRadius: 16 * Z,
              padding: 8 * Z,
              background: "#fff",
            }}
          >
            <div style={{ fontWeight: 700, fontSize: 14 * Z }}>{p.name}</div>
            <div style={{ marginTop: 6 * Z }}>
              <Bar label="IS" value={p.IS ?? 0} />
              <Bar label={lang === "en" ? "Cost" : "コスト"} value={p.cost ?? 0} max={6} />
            </div>
          </div>
        ))}
      </div>

      {/* 感染表 */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 * Z }}>
        <div>
          {infectedOrgansOpp.map((o) => (
            <InfectionRow
              key={o}
              organ={o}
              infections={groupByName(opp.field[o]?.infections ?? [], lang)}
              organSeverities={(opp.field[o]?.states ?? []).map((s: any) => s.name)}
              lang={lang}
            />
          ))}
        </div>
        <div>
          {infectedOrgansYou.map((o) => (
            <InfectionRow
              key={o}
              organ={o}
              infections={groupByName(opp.field[o]?.infections ?? [], lang)}
              organSeverities={(you.field[o]?.states ?? []).map((s: any) => s.name)}
              lang={lang}
            />
          ))}
        </div>
      </div>

      {/* 伏せカード（横スクロール） */}
      {(you.facedown ?? []).length > 0 && (
        <div style={{ marginTop: 12 * Z }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              fontWeight: 700,
              fontSize: 13 * Z,
            }}
          >
            <span>{lang === "en" ? "Face-down Cards" : "伏せカード"}</span>
            <FacedownPill
              count={(you.facedown ?? []).length}
              onClick={onOpenFacedownPanel}
              lang={lang}
            />
          </div>

          <FacedownRow
            cards={you.facedown ?? []}
            onPick={(i) => {
              // 必要ならここで選択処理
              // onSelectFacedown?.(i)
            }}
            lang={lang}
          />
        </div>
      )}

      {/* 手札 */}
      <div style={{ marginTop: 12 * Z }}>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8 * Z }}>
          {(you.hand ?? []).map((c: any, i: number) => (
            <MiniCard key={i} card={c} onClick={() => onSelectHand?.(i)} lang={lang}/>
          ))}
        </div>
      </div>
    </div>
  );
}

function groupByName(cards: any[], lang: Lang): { name: string; count: number }[] {
  const m = new Map<string, number>();
  for (const c of cards) {
    const k =
  lang === "en"
    ? (c?.name_en ?? c?.name ?? "Unknown")
    : (c?.name ?? "？");
    m.set(k, (m.get(k) ?? 0) + 1);
  }
  return Array.from(m.entries()).map(([name, count]) => ({ name, count }));
}
