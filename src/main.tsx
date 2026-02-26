import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App";

// =========================
// Ctrl+F: CAP_STATUSBAR_IMPORTS
// =========================
import { Capacitor } from "@capacitor/core";
import { StatusBar } from "@capacitor/status-bar";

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

  // ✅ transform の基準点を固定（ズレ防止）
  game.style.transformOrigin = "top left";

  // ✅ 横は縮めないが、余った分は中央寄せする（vw/BASE_W を使う）
  const scaledW = BASE_W * scale;
  const offsetX = Math.max(0, (vw - scaledW) / 2);

  game.style.transform = `translateX(${offsetX}px) scale(${scale})`;
}

// =========================
// Ctrl+F: CAP_STATUSBAR_HIDE
// =========================
async function hideNativeStatusBarOnce() {
  // ブラウザ実行では何もしない（壊さないためのガード）
  if (!Capacitor.isNativePlatform()) return;

  try {
    await StatusBar.hide();
    // console.log("[NativeUI] StatusBar hidden");
  } catch (e) {
    console.warn("[NativeUI] StatusBar.hide failed:", e);
  }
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

// =========================
// Ctrl+F: CAP_STATUSBAR_CALL
// =========================
hideNativeStatusBarOnce();

createRoot(el).render(<App />);

// ✅ 初回マウント直後にもスケール適用（超重要）
requestAnimationFrame(() => {
  applyScale();
  requestAnimationFrame(applyScale);
});

// --- PWA Service Worker register (PROD only) ---
if (import.meta.env.PROD && "serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker
      .register("/sw.js", { scope: "/" })
      .then((reg) => console.log("[SW] registered:", reg.scope))
      .catch((err) => console.warn("[SW] register failed:", err));
  });
} else {
  // ✅ DEVではSWを殺す（過去に登録されてたら解除してキャッシュ汚染を止める）
  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.getRegistrations?.().then((regs) => {
      regs.forEach((r) => r.unregister());
    });
  }
}
