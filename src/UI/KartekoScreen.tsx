// src/UI/KartekoScreen.tsx
import React, { useMemo } from "react";
import { STAGES } from "../config/stages";

const LS_KARTEKO_UNLOCKED = "regulea_karteko_unlocked_v1";

type Lang = "ja" | "en";

function safeJsonParse<T>(raw: string | null, fallback: T): T {
  try {
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

const baseUrl = (p: string) => import.meta.env.BASE_URL + p.replace(/^\//, "");

export function KartekoScreen(props: {
  lang: Lang;
  onBack: () => void;
  onSelectStage: (stageId: number) => void;
}) {
  const unlocked = useMemo(() => {
    return safeJsonParse<number[]>(localStorage.getItem(LS_KARTEKO_UNLOCKED), []);
  }, []);

  const list = useMemo(() => {
    const unlockedSet = new Set(unlocked);
    const byId = new Map<number, (typeof STAGES)[number]>();

    for (const s of STAGES) {
      if (!unlockedSet.has(s.id)) continue;

      if (byId.has(s.id)) {
        console.warn("[KARTEKO] duplicate stage id in STAGES:", s.id, {
          first: byId.get(s.id),
          dup: s,
        });
        continue;
      }
      byId.set(s.id, s);
    }

    return Array.from(byId.values()).sort((a, b) => a.id - b.id);
  }, [unlocked]);

  return (
    <div style={{ position: "absolute", inset: 0, padding: 24, overflow: "auto" }}>
      <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", gap: 12 }}>
        <div style={{ fontSize: 28, fontWeight: 900 }}>
          {props.lang === "en" ? "Chart Room" : "カルテ庫"}
        </div>
        <button
          onClick={props.onBack}
          style={{
            padding: "10px 14px",
            borderRadius: 12,
            border: "1px solid rgba(255,255,255,0.18)",
            background: "rgba(255,255,255,0.08)",
            color: "#fff",
            fontWeight: 900,
            cursor: "pointer",
          }}
        >
          {props.lang === "en" ? "Back" : "戻る"}
        </button>
      </div>

      <div style={{ opacity: 0.8, marginTop: 8, marginBottom: 18 }}>
        {props.lang === "en"
          ? "You can rematch defeated opponents (click their portrait)."
          : "倒した相手と再戦できます（立ち絵をクリック）"}
      </div>

      {list.length === 0 ? (
        <div style={{ marginTop: 40, opacity: 0.85 }}>
          {props.lang === "en"
            ? "There are no opponents available for rematch yet."
            : "まだ再戦できる相手がいません。"}
        </div>
      ) : (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: 18,
          }}
        >
          {list.map((st) => {
            const img = baseUrl(st.oppAvatar);
            const name =
  props.lang === "en"
    ? (st.oppNameEn ?? st.oppName ?? st.name ?? `Stage ${st.id}`)
    : (st.oppName ?? st.name ?? `Stage ${st.id}`);
            return (
              <button
                key={st.id}
                onClick={() => props.onSelectStage(st.id)}
                style={{
                  textAlign: "left",
                  borderRadius: 16,
                  border: "1px solid rgba(255,255,255,0.14)",
                  background: "rgba(255,255,255,0.06)",
                  padding: 14,
                  cursor: "pointer",
                }}
              >
                <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
                  <img
                    src={img}
                    alt={name}
                    style={{
                      width: 88,
                      height: 88,
                      objectFit: "cover",
                      borderRadius: 14,
                      boxShadow: "0 10px 30px rgba(0,0,0,0.45)",
                      flex: "0 0 auto",
                    }}
                    draggable={false}
                  />
                  <div style={{ minWidth: 0 }}>
                    <div style={{ fontSize: 18, fontWeight: 900, lineHeight: 1.2 }}>{name}</div>
                    <div style={{ opacity: 0.75, marginTop: 6 }}>Stage {st.id}</div>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}