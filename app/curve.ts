// Геометрия кривой обучения. Все точки лежат на одной функции,
// поэтому узлы-годы и прогресс совпадают с нарисованной линией.

export const W = 1000;
export const H = 400;
const PAD_X = 64;
const TOP = 40;
const BOTTOM = 56;
const SAMPLES = 160;

const logistic = (t: number) => 1 / (1 + Math.exp(-7 * (t - 0.55)));
const shape = (t: number) =>
  (logistic(t) - logistic(0)) / (logistic(1) - logistic(0));

/** Точка кривой при t от 0 (сейчас) до 1 (конец 2031). */
export function point(t: number) {
  return {
    x: PAD_X + (W - 2 * PAD_X) * t,
    y: H - BOTTOM - (H - TOP - BOTTOM) * shape(t),
  };
}

const samples = Array.from({ length: SAMPLES + 1 }, (_, i) => point(i / SAMPLES));

export const CURVE_PATH = samples
  .map((p, i) => `${i === 0 ? "M" : "L"}${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
  .join(" ");

// Накопленная длина дуги: прогресс рисуется по длине линии, а не по оси X.
const arc: number[] = [0];
for (let i = 1; i < samples.length; i++) {
  arc.push(
    arc[i - 1] +
      Math.hypot(samples[i].x - samples[i - 1].x, samples[i].y - samples[i - 1].y),
  );
}
const ARC_TOTAL = arc[arc.length - 1];

/** Доля длины кривой (0..1), соответствующая позиции t. */
export function arcAt(t: number) {
  const clamped = Math.min(1, Math.max(0, t));
  const f = clamped * SAMPLES;
  const i = Math.min(SAMPLES - 1, Math.floor(f));
  const length = arc[i] + (arc[i + 1] - arc[i]) * (f - i);
  return length / ARC_TOTAL;
}

export const BASELINE = { x1: PAD_X, x2: W - PAD_X, y: H - BOTTOM };
