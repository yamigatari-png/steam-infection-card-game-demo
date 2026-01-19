// src/sound/seManager.ts
export type SEKey =
  | "play_infection"  // 感染カードを場に出した
  | "select_card"     // カードをクリックで選択した
  | "block_card"      // アレルギー / 病原体隔離 / ワクチンで無効化
  | "use_assist";     // アシストカードを使った

// public 配下の SE ファイルへのパス
const seMap: Record<SEKey, string> = {
  play_infection: "/se/infection.wav",
  select_card: "/se/select.wav",
  block_card: "/se/block.wav",
  use_assist: "/se/assist.wav",
};

// 1種類ごとに Audio をキャッシュ
const audioCache: Partial<Record<SEKey, HTMLAudioElement>> = {};

export function playSE(key: SEKey) {
  try {
    const src = seMap[key];
    if (!src) return;

    let audio = audioCache[key];

    if (!audio) {
      audio = new Audio(src);
      audioCache[key] = audio;
    } else {
      // 連続で鳴らす場合のため、頭出し
      audio.currentTime = 0;
    }

    // 再生。一部ブラウザで失敗することがあるので catch して握りつぶす
    audio.play().catch(() => {});
  } catch {
    // 音が鳴らなくてもゲームが止まらないようにする
  }
}
