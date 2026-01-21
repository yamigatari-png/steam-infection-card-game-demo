import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App";

/**
 * ゲームの設計解像度（あなたが最初から使っている基準）
 */
const BASE_W = 2208;
const BASE_H = 1242;

/**
 * Fit（全体表示）だが、
 * - スマホで「小さすぎ」を避けるため
 * - devicePixelRatio / visualViewport を考慮する
 */
function applyScale() {
  const game = document.getElementById("game-root");
  if (!game) return;

  // visualViewport があればそれを優先（モバイルで超重要）
  const vw = window.visualViewport?.width ?? window.innerWidth;
  const vh = window.visualViewport?.height ?? window.innerHeight;

  // Fit の基本スケール
  let scale = Math.min(vw / BASE_W, vh / BASE_H);

  /**
   * ★ ここが「小さすぎ」を減らす現実策 ★
   * スマホ横画面では 0.9 未満に落とさない
   * （全部見せる前提なので 1.0 以上にはしない）
   */
  const MIN_SCALE = 0.9;
  if (scale < MIN_SCALE) scale = MIN_SCALE;

  game.style.transform = `scale(${scale})`;
}

const el = document.getElementById("game-root");
if (!el) {
  document.body.innerHTML =
    "<pre style='padding:16px'>FATAL: #game-root not found</pre>";
  throw new Error("game-root not found");
}

// 初回
applyScale();

// 各種イベント
window.addEventListener("resize", applyScale);
window.addEventListener("orientationchange", applyScale);
window.visualViewport?.addEventListener("resize", applyScale);

createRoot(el).render(<App />);
