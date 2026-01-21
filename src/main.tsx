import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App";

const BASE_W = 2208;
const BASE_H = 1242;

function applyScale() {
  const game = document.getElementById("game-root") as HTMLDivElement | null;
  if (!game) return;

  const vv = window.visualViewport;
  const vw = vv?.width ?? window.innerWidth;
  const vh = vv?.height ?? window.innerHeight;

  // ✅ 縦を必ず画面に入れる（横では縮めない）
  const scale = vh / BASE_H;

  game.style.transform = `scale(${scale})`;
}

const el =
  (document.getElementById("game-root") as HTMLDivElement | null) ??
  (document.getElementById("root") as HTMLDivElement | null);

if (!el) {
  document.body.innerHTML =
    "<pre style='padding:16px;color:#fff;background:#000'>FATAL: #game-root / #root not found</pre>";
  throw new Error("root element not found");
}

applyScale();

const onResize = () => {
  requestAnimationFrame(() => {
    applyScale();
    requestAnimationFrame(applyScale);
  });
};

window.addEventListener("resize", onResize);
window.addEventListener("orientationchange", onResize);
window.visualViewport?.addEventListener("resize", onResize);
window.visualViewport?.addEventListener("scroll", onResize);

createRoot(el).render(<App />);
