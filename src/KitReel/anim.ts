import { Easing, interpolate, spring } from "remotion";
import { FPS } from "./theme";

export const clamp = {
  extrapolateLeft: "clamp",
  extrapolateRight: "clamp",
} as const;

export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

// Mola com ultrapassagem pequena (razão de amortecimento ~0,7)
export const SOFT = { damping: 17, stiffness: 170, mass: 0.9 };
export const SNAPPY = { damping: 18, stiffness: 230, mass: 0.8 };
export const CALM = { damping: 22, stiffness: 120, mass: 1 };

export const sp = (frame: number, start: number, config = SOFT) =>
  spring({ frame: frame - start, fps: FPS, config });

export type Motion = {
  x: number;
  y: number;
  blur: number;
  opacity: number;
  p: number;
};

// Entrada: desliza com desfoque proporcional à velocidade, desacelera com leve overshoot e assenta nítido.
export const slideIn = (
  frame: number,
  start: number,
  { dx = 0, dy = 0, blurK = 0.55, maxBlur = 22, config = SOFT } = {},
): Motion => {
  const p = sp(frame, start, config);
  const pp = sp(frame - 1, start, config);
  const dist = Math.hypot(dx, dy);
  const blur = Math.min(maxBlur, Math.abs(p - pp) * dist * blurK);
  const opacity = interpolate(frame - start, [0, 5], [0, 1], clamp);
  return { x: (1 - p) * dx, y: (1 - p) * dy, blur, opacity, p };
};

// Saída: acelera, borra e voa para fora.
export const flyOut = (
  frame: number,
  start: number,
  dur: number,
  { dx = 0, dy = 0, blurK = 0.5, maxBlur = 30 } = {},
): Motion => {
  const e = (f: number) =>
    interpolate(f, [start, start + dur], [0, 1], {
      ...clamp,
      easing: Easing.in(Easing.cubic),
    });
  const q = e(frame);
  const qp = e(frame - 1);
  const dist = Math.hypot(dx, dy);
  const blur = Math.min(maxBlur, Math.abs(q - qp) * dist * blurK);
  const opacity = interpolate(frame, [start + dur * 0.5, start + dur], [1, 0], clamp);
  return { x: q * dx, y: q * dy, blur, opacity, p: q };
};

export const motionStyle = (m: Motion, extra = ""): React.CSSProperties => ({
  transform: `translate(${m.x}px, ${m.y}px) ${extra}`,
  filter: m.blur > 0.05 ? `blur(${m.blur.toFixed(2)}px)` : undefined,
  opacity: m.opacity,
});

// Interpolação por trechos com easing suave em cada trecho (câmera contínua, sem tremida).
export const keyframes = (frame: number, keys: [number, number][]) => {
  if (frame <= keys[0][0]) return keys[0][1];
  for (let i = 0; i < keys.length - 1; i++) {
    const [f0, v0] = keys[i];
    const [f1, v1] = keys[i + 1];
    if (frame <= f1) {
      return interpolate(frame, [f0, f1], [v0, v1], {
        ...clamp,
        easing: Easing.inOut(Easing.sin),
      });
    }
  }
  return keys[keys.length - 1][1];
};

export const mixColor = (a: string, b: string, t: number) => {
  const pa = [1, 3, 5].map((i) => parseInt(a.slice(i, i + 2), 16));
  const pb = [1, 3, 5].map((i) => parseInt(b.slice(i, i + 2), 16));
  const c = pa.map((v, i) => Math.round(lerp(v, pb[i], Math.min(1, Math.max(0, t)))));
  return `rgb(${c[0]}, ${c[1]}, ${c[2]})`;
};
