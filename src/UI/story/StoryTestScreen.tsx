import React, { useState } from "react";
import { StoryPlayer } from "./StoryPlayer";

type Lang = "ja" | "en";

export function StoryTestScreen() {
const [lang, setLang] = useState<Lang>("ja");
  // ===== Ctrl+F: const [mode, setMode] =====
const [mode, setMode] = useState<"STORY" | "BATTLE" | "REWARD">("STORY");

// 報酬カード（3枚）
const [rewardCards, setRewardCards] = useState<any[]>([]);

// Battle結果コールバックを「報酬画面で押した瞬間」に呼ぶため保持
const [pendingBattleResult, setPendingBattleResult] =
  useState<null | ((didWin: boolean) => void)>(null);

// 敗北メッセージ用（あなたの実装に合わせて後で差し替え可）
const playerName = "あなた";

  const [audioUnlocked, setAudioUnlocked] = useState(false);

  const unlockAudio = async () => {
    try {
      // iOS/Chrome対策：ユーザー操作の“同期タイミング”で一回鳴らす（無音でもOK）
      const a = new Audio();
      a.src = "data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA="; // 超短い無音wav
      await a.play();
      a.pause();
    } catch {}
    setAudioUnlocked(true);
  };

  // まだ解禁してない間は「タップして開始」画面を出す
  if (!audioUnlocked) {
    return (
      <div
        style={{
          width: "100%", height: "100%",
          background: "#000",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "#fff",
          fontSize: 24,
          cursor: "pointer",
        }}
        onClick={unlockAudio}
      >
        {lang === "en"
  ? "Tap to start (enable audio)"
  : "画面をタップして開始（音声有効化）"}
      </div>
    );
  }

  return (
    <div style={{ width: "100%", height: "100%", background: "#000" }}>
{mode === "STORY" ? (
  <StoryPlayer
  lang={lang}
    storyId="WEEK1"
    loopCount={1}
    onStartBattle={(req, onResult) => {
      console.log("start battle:", req);

      setPendingBattleResult(() => onResult);
      setMode("BATTLE");

      setTimeout(() => {
        const didWin = true; // テスト

        if (!didWin) {
          setMode("STORY");
          onResult(false);
          setPendingBattleResult(null);
          return;
        }

        const cards = [
          { id: "REWARD_001", name: "報酬カードA", isNew: true },
          { id: "REWARD_002", name: "報酬カードB", isNew: true },
          { id: "REWARD_003", name: "報酬カードC", isNew: true },
        ];

        setRewardCards(cards);
        setMode("REWARD");
      }, 1000);
    }}
    onEndTo={(to) => {
      console.log("END TO:", to);
      alert(`END TO: ${to}`);
    }}
    onGoTitle={() => {}}
  />
) : mode === "BATTLE" ? (
  <div style={{ color: "#fff", padding: 24 }}>（仮）戦闘画面テスト中…</div>
) : (
  // ===== REWARD =====
  <div style={{ color: "#fff", padding: 24 }}>
    <div style={{ fontSize: 28, fontWeight: 900, marginBottom: 16 }}>
      {lang === "en" ? "Card Rewards" : "カード獲得"}
    </div>

    <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
      {rewardCards.map((c) => (
        <div
          key={c.id}
          style={{
            position: "relative",
            width: 220,
            height: 320,
            border: "1px solid rgba(255,255,255,0.25)",
            borderRadius: 12,
            padding: 12,
            background: "rgba(255,255,255,0.06)",
          }}
        >
          {/* NEWアイコン：左上 */}
          {c.isNew ? (
            <div
              style={{
                position: "absolute",
                top: 8,
                left: 8,
                background: "#ff0",
                color: "#000",
                fontWeight: 900,
                padding: "2px 8px",
                borderRadius: 8,
                fontSize: 16,
              }}
            >
              NEW
            </div>
          ) : null}

          <div style={{ marginTop: 44, fontSize: 20, fontWeight: 900 }}>
            {c.name}
          </div>
          <div style={{ opacity: 0.7, marginTop: 6 }}>{c.id}</div>

          {/* ここにカード画像を貼るなら、あなたの cardImagePathByType 等に接続 */}
        </div>
      ))}
    </div>

    <div style={{ marginTop: 18, display: "flex", gap: 12 }}>
      <button
        style={{ fontSize: 20, padding: "10px 16px", fontWeight: 900 }}
        onClick={() => {
          // TODO: ここで「獲得カードをデッキ/所持カードへ反映」「NEW既読化」「オートセーブ」
          // ストーリーへ戻して “勝利” を通知
          pendingBattleResult?.(true);
          setPendingBattleResult(null);
          setMode("STORY");
        }}
      >
        {lang === "en" ? "Claim" : "受け取る"}
      </button>
    </div>
  </div>
)}
    </div>
  );
}
