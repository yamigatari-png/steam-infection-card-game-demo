import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App";

const BASE_W = 2208;
const BASE_H = 1242;

function applyScale() {
  const game = document.getElementById("game-root");
  if (!game) return;

  const vw = window.visualViewport?.width ?? window.innerWidth;
  const vh = window.visualViewport?.height ?? window.innerHeight;

  // ✅ Fit厳守：必ず縦横とも入る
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
window.addEventListener("resize", applyScale);
window.addEventListener("orientationchange", applyScale);
window.visualViewport?.addEventListener("resize", applyScale);

createRoot(el).render(<App />);
