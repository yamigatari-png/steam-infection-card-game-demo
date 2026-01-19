// src/core/rng.ts
// 使い方：const rng = makeRNG(seed); const x = rng(); // 0<=x<1
//        shuffle(array, rng) で決定論シャッフル

export type RNG = () => number;

// 速くて十分な擬似乱数（Mulberry32）
export function makeRNG(seed: number): RNG {
  // seedは32bitへ
  let t = (seed >>> 0) || 0x9e3779b9; // デフォルトも固定
  return function () {
    t += 0x6D2B79F5;
    let r = Math.imul(t ^ (t >>> 15), 1 | t);
    r ^= r + Math.imul(r ^ (r >>> 7), 61 | r);
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
}

// 決定論シャッフル。in-place
export function shuffle<T>(arr: T[], rng: RNG): void {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
}
