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

  // ✅ Fit厳守（回転しない）
  const scale = Math.min(vw / BASE_W, vh / BASE_H);

  game.style.transform = `scale(${scale})`;
}

const el = document.getElementById("game-root");
if (!el) {
  document.body.innerHTML =
    "<pre style='padding:16px'>FATAL: #game-root not found</pre>";
  throw new Error("game-root not found");
}

applyScale();

// ✅ スマホは値の更新が遅れることがあるので rAF を噛ませて安定化
const onResize = () => requestAnimationFrame(applyScale);

window.addEventListener("resize", onResize);
window.addEventListener("orientationchange", onResize);
window.visualViewport?.addEventListener("resize", onResize);
window.visualViewport?.addEventListener("scroll", onResize); // アドレスバー変動対策

createRoot(el).render(<App />);
