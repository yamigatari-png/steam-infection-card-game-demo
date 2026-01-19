import { useMemo } from "react";
import type * as React from "react"; // ← 型名前空間として正しく読む

// withBase は assets.ts の実装を全体で統一して使用
import { cardImagePathByType, MISSING_REL, withBase } from "./assets";


/** ===== 画像マッピング（日本語名→パス） =====
 * ORGANS 配列の日本語と一致させてください。
 * 画像は public/organs/ に置く想定。
 */
const ORG_ICON_SRC: Record<string, string> = {
  "肺・気管支": withBase("organs/肺・気管支.png"),
  "耳・鼻": withBase("organs/耳・鼻.png"),
  "咽頭・頸部": withBase("organs/咽頭・頸部.png"),
  "中枢神経": withBase("organs/中枢神経.png"),
  "心臓": withBase("organs/心臓.png"),
  "血液": withBase("organs/血液.png"),
  "骨・関節・筋肉": withBase("organs/骨・関節・筋肉.png"),
  "皮膚": withBase("organs/皮膚.png"),
  "眼": withBase("organs/眼.png"),
  "腸管": withBase("organs/腸管.png"),
  "肝胆道": withBase("organs/肝胆道.png"),
  "尿路": withBase("organs/尿路.png"),
  "子宮・付属器": withBase("organs/子宮・付属器.png"),
};

/** 小さなカードサムネ（既存の CardThumb を置き換えてもOK） */
function MiniCard({
  card,
  selected,
  onClick,
}: {
  card: any;
  selected?: boolean;
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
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

  // 相対パス → BASE_URL 付与
  const rel = cardImagePathByType(card);
  const src = withBase(rel);

  return (
    <button
      onClick={onClick}
      className={[
        "px-2 py-2 rounded border text-xs flex flex-col items-center w-28",
        bg,
        selected ? "ring-2 ring-blue-500" : "",
      ].join(" ")}
      title={card?.name}
    >
      <img
  src={src}
  alt={card?.name}
  className="w-24 h-36 object-contain rounded bg-white"
  onError={(e) => {
    const el = e.currentTarget as HTMLImageElement;
    const tried = (el.getAttribute("data-tried") || "").split(",");
    const base = withBase(cardImagePathByType(card).replace(/\.(png|webp|jpe?g)$/i, ""));
    const candidates = [`${base}.png`, `${base}.webp`, `${base}.jpg`];

    // 次の拡張子を試す
    const next = candidates.find((c) => !tried.includes(c));
    if (next) {
      tried.push(next);
      el.setAttribute("data-tried", tried.join(","));
      el.src = next;
    } else {
      el.src = withBase(MISSING_REL);
    }
  }}
/>

      <span className="mt-1 text-[11px] text-center leading-tight px-1">
        {card?.name}
      </span>
    </button>
  );
}

/** シンプル棒ゲージ（IS/コスト用） */
function Bar({
  label,
  value,
  max = 12,
}: {
  label: string;
  value: number;
  max?: number;
}) {
  const w = Math.max(0, Math.min(100, (value / max) * 100));
  return (
    <div className="w-full">
      <div className="flex justify-between text-[11px] mb-1">
        <span className="opacity-70">{label}</span>
        <span className="font-semibold">{value}</span>
      </div>
      <div className="w-full h-2 rounded bg-slate-200 overflow-hidden">
        <div className="h-full bg-slate-800" style={{ width: `${w}%` }} />
      </div>
    </div>
  );
}

/** 感染テーブル 1 行（臓器アイコン＋感染名/枚数＋臓器作用の重症化） */
function InfectionRow({
  organ,
  infections,
  organSeverities,
}: {
  organ: string;
  infections: { name: string; count: number }[];
  organSeverities: string[]; // その臓器に作用する重症化（膿瘍化/ESBL/カルバペネマーゼなど）
}) {
  return (
    <div className="grid grid-cols-[32px,1fr,1fr] gap-2 items-center text-xs py-1">
      <img
  src={ORG_ICON_SRC[organ]}
  alt={organ}
  className="w-8 h-8 object-contain"
  onError={(e) => {
    (e.currentTarget as HTMLImageElement).src = withBase("organs/unknown.png");
  }}
/>

      <div className="truncate">
        {infections.length === 0 ? (
          <span className="opacity-50">感染なし</span>
        ) : (
          <div className="flex gap-2 flex-wrap">
            {infections.map((x, i) => (
              <span key={i} className="px-2 py-0.5 rounded border bg-white">
                {x.name}
                {x.count > 1 && <b className="ml-1">×{x.count}</b>}
              </span>
            ))}
          </div>
        )}
      </div>
      <div className="text-[11px] opacity-80 truncate">
        {organSeverities.length > 0 ? organSeverities.join(" / ") : ""}
      </div>
    </div>
  );
}

/** 重症化バッジ（上部帯：左=相手、右=自分） */
function SeverityBadge({ name }: { name: string }) {
  return (
    <span className="px-2 py-1 rounded-full border bg-white text-xs">
      {name}
    </span>
  );
}

/** 伏せカードの枚数ピル */
function FacedownPill({
  count,
  onClick,
}: {
  count: number;
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
}) {

  return (
    <button
      onClick={onClick}
      className="px-2 py-1 rounded-full border bg-white text-xs hover:shadow"
      title="伏せカード一覧を開く"
    >
      伏せ {count} 枚
    </button>
  );
}

/** ===== メイン UI（スライド1～4土台） ===== */
export default function GameBattleUI({
  game,
  youIndex,
  ORGANS,                 // ← 追加：App 側から受け取る
  onTapLogAdvance,
  onSelectHand,
  onOpenFacedownPanel,
}: {
  game: any;
  youIndex: 0 | 1;
  ORGANS: string[];       // ← 追加
  onTapLogAdvance?: React.MouseEventHandler<HTMLDivElement>;
  onSelectHand?: (i: number) => void;
  onOpenFacedownPanel?: React.MouseEventHandler<HTMLButtonElement>;
}) {

  const you = game.players[youIndex];
  const opp = game.players[(1 - youIndex) as 0 | 1];

  /** 感染テーブル表示対象の臓器（感染がある臓器のみ） */
  const infectedOrgansYou: string[] = useMemo(() => {
  return (ORGANS ?? []).filter(
    (o: string) => (you.field[o]?.infections?.length ?? 0) > 0
  );
}, [ORGANS, you]);

const infectedOrgansOpp: string[] = useMemo(() => {
  return (ORGANS ?? []).filter(
    (o: string) => (opp.field[o]?.infections?.length ?? 0) > 0
  );
}, [ORGANS, opp]);

  return (
    <div
      className="w-full h-full bg-gradient-to-b from-slate-50 to-slate-100 p-2 md:p-3"
      onClick={onTapLogAdvance}
    >
      {/* ===== 上帯：重症化一覧（左：相手 / 右：自分） ===== */}
      {(you.severityZone?.length ?? 0) + (opp.severityZone?.length ?? 0) > 0 && (
        <div className="grid grid-cols-2 gap-2 mb-2">
          <div className="flex flex-wrap gap-1 justify-start">
            {opp.severityZone?.map((c: any, i: number) => (
              <SeverityBadge key={i} name={c.name} />
            ))}
          </div>
          <div className="flex flex-wrap gap-1 justify-end">
            {you.severityZone?.map((c: any, i: number) => (
              <SeverityBadge key={i} name={c.name} />
            ))}
          </div>
        </div>
      )}

      {/* ===== プレイヤー帯（左:自分 / 右:相手） ===== */}
      <div className="grid grid-cols-2 gap-2 items-start mb-2">
        {/* 自分 */}
        <div className="rounded-2xl border bg-white p-2 shadow-sm">
          <div className="flex items-center justify-between">
            <div className="font-bold">{you.name}</div>
            <div className="text-xs opacity-70">手札 {you.hand.length} / 山 {you.deck.length}</div>
          </div>
          <div className="grid grid-cols-2 gap-2 mt-2">
            <Bar label="IS" value={you.IS ?? 0} max={12} />
            <Bar label="コスト" value={you.cost ?? 0} max={6} />
          </div>
        </div>
        {/* 相手 */}
        <div className="rounded-2xl border bg-white p-2 shadow-sm">
          <div className="flex items-center justify-between">
            <div className="font-bold">{opp.name}</div>
            <div className="text-xs opacity-70">手札 ? / 山 ?</div>
          </div>
          <div className="grid grid-cols-2 gap-2 mt-2">
            <Bar label="IS" value={opp.IS ?? 0} max={12} />
            <Bar label="コスト" value={opp.cost ?? 0} max={6} />
          </div>
        </div>
      </div>

      {/* ===== 感染表（左に自分の表、右に相手の表） ===== */}
      <div className="grid grid-cols-2 gap-2 mb-2">
        {/* 相手の感染表（上に配置） */}
        <div className="rounded-2xl border bg-white p-2 shadow-sm">
          <div className="text-sm font-semibold mb-1">相手の感染中臓器</div>
          {infectedOrgansOpp.length === 0 ? (
            <div className="text-xs opacity-60">感染なし</div>
          ) : (
            infectedOrgansOpp.map((o: string) => {
              const infs = groupByName(opp.field[o]?.infections ?? []);
              const sev = (opp.field[o]?.states ?? [])
                .filter((s: any) => ["SEV_ABSCESS", "SEV_ESBL", "SEV_CARBAPENEMASE"].includes(s.id))
                .map((s: any) => s.name);
              return (
                <InfectionRow
                  key={o}
                  organ={o}
                  infections={infs}
                  organSeverities={sev}
                />
              );
            })
          )}
          {/* 相手の伏せ（右肩に） */}
          {opp.facedown?.length > 0 && (
            <div className="mt-2 flex justify-end">
              <FacedownPill count={opp.facedown.length} onClick={() => {}} />
            </div>
          )}
        </div>

        {/* 自分の感染表（下に配置） */}
        <div className="rounded-2xl border bg-white p-2 shadow-sm">
          <div className="text-sm font-semibold mb-1">自分の感染中臓器</div>
          {infectedOrgansYou.length === 0 ? (
            <div className="text-xs opacity-60">感染なし</div>
          ) : (
            infectedOrgansYou.map((o: string) => {
              const infs = groupByName(you.field[o]?.infections ?? []);
              const sev = (you.field[o]?.states ?? [])
                .filter((s: any) => ["SEV_ABSCESS", "SEV_ESBL", "SEV_CARBAPENEMASE"].includes(s.id))
                .map((s: any) => s.name);
              return (
                <InfectionRow
                  key={o}
                  organ={o}
                  infections={infs}
                  organSeverities={sev}
                />
              );
            })
          )}
          {/* 自分の伏せ（右下 / 押すと一覧→発動モーダルへ） */}
          {you.facedown?.length > 0 && (
            <div className="mt-2 flex justify-end">
              <FacedownPill
                count={you.facedown.length}
                onClick={onOpenFacedownPanel ?? (() => {})}
              />
            </div>
          )}
        </div>
      </div>

      {/* ===== 相手の手札（裏表示） ===== */}
      {opp.hand && (
        <div className="rounded-2xl border bg-white p-2 shadow-sm mb-2">
          <div className="text-sm opacity-70">相手の手札</div>
          <div className="flex gap-1 flex-wrap mt-1">
            {Array.from({ length: opp.hand.length || 0 }).map((_, i) => (
              <div
                key={i}
                className="w-16 h-10 rounded border bg-slate-100/70"
                title="相手手札（非公開）"
              />
            ))}
          </div>
        </div>
      )}

      {/* ===== 自分の手札（タップで拡大/提出モーダルへ） ===== */}
      <div className="rounded-2xl border bg-white p-2 shadow-sm mb-2">
        <div className="flex items-center justify-between">
          <div className="text-sm font-semibold">自分の手札</div>
          {/* 右端：自分の伏せの枚数 */}
          <FacedownPill
  count={you.facedown?.length ?? 0}
  onClick={(e) => onOpenFacedownPanel?.(e)}
/>
        </div>
        <div className="mt-1 flex gap-1 flex-wrap">
          {(you.hand ?? []).map((c: any, i: number) => (
  <MiniCard
    key={i}
    card={c}
    onClick={(e) => {
      e.stopPropagation();
      onSelectHand?.(i);
    }}
  />
))}
        </div>
      </div>

      {/* ===== ログ（最新だけ常時表示 / 画面タップで前進） ===== */}
      <div className="rounded-2xl border bg-white p-2 shadow-sm">
        <div className="text-sm font-semibold mb-1">ログ</div>
        <div className="h-24 overflow-hidden text-sm">
          {/* 最新だけ見せる仕様：最後の1行 */}
          <div className="border-l-2 pl-2 border-slate-200">
            {game.log?.length ? game.log[game.log.length - 1] : "—"}
          </div>
        </div>
        <div className="text-[11px] opacity-60 mt-1">
          画面タップで次のメッセージ/行動へ進む
        </div>
      </div>
    </div>
  );
}

/** ユーティリティ：[{name}, ...] を {name, count}[] に集計 */
function groupByName(cards: any[]): { name: string; count: number }[] {
  const m = new Map<string, number>();
  for (const c of cards) {
    const k = c?.name ?? "？";
    m.set(k, (m.get(k) ?? 0) + 1);
  }
  return Array.from(m.entries()).map(([name, count]) => ({ name, count }));
}
