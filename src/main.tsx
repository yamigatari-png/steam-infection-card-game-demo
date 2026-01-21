// src/main.tsx
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App";

const BASE_W = 2208;
const BASE_H = 1242;

function applyScale() {
  const game = document.getElementById("game-root") as HTMLDivElement | null;
  if (!game) return;

  const vw = window.visualViewport?.width ?? window.innerWidth;
  const vh = window.visualViewport?.height ?? window.innerHeight;

  // ✅ 縦持ち判定（ここが重要）
  const isPortrait = vh > vw;

  // 縦持ちは 90°回転して “横(16:9)” として扱う
  // 回転後の見かけの幅/高さが入れ替わるので計算も入れ替える
  const fitW = isPortrait ? vh : vw;
  const fitH = isPortrait ? vw : vh;

  const scale = Math.min(fitW / BASE_W, fitH / BASE_H);

  if (isPortrait) {
    // ✅ 90°回転 + Fit
    // rotate(90deg) すると座標系が回るので translate で中央に戻す
    game.style.transform = `rotate(90deg) scale(${scale})`;
  } else {
    // ✅ 通常 Fit
    game.style.transform = `scale(${scale})`;
  }
}

const el = document.getElementById("game-root");
if (!el) {
  document.body.innerHTML =
    "<pre style='padding:16px'>FATAL: #game-root not found</pre>";
  throw new Error("game-root not found");
}

applyScale();
window.addEventListener("resize", applyScale);
window.addEventListener("orientationchange", applyScale);
window.visualViewport?.addEventListener("resize", applyScale);

createRoot(el).render(<App />);
