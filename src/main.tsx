import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";

const BASE_W = 2208;
const BASE_H = 1242;

function applyScale() {
  const game = document.getElementById("game-root");
  if (!game) return;

  const vw = window.innerWidth;
  const vh = window.innerHeight;

  const scale = Math.min(vw / BASE_W, vh / BASE_H);

  game.style.transform = `scale(${scale})`;
}

const el = document.getElementById("game-root");
if (!el) {
  document.body.innerHTML =
    "<pre style='padding:16px'>FATAL: #game-root not found. Check index.html</pre>";
  throw new Error("game-root not found");
}

applyScale();
window.addEventListener("resize", applyScale);
window.addEventListener("orientationchange", applyScale);

createRoot(el).render(<App />);
