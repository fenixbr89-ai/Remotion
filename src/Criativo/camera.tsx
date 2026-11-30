import React, { createContext, useContext, useId } from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";

/**
 * Virtual camera.
 *
 * Values describe how the WORLD is transformed on screen (what the reference
 * footage measures): x/y = world offset in px (1080x1920 space), s = zoom,
 * r = roll in degrees, rx/ry = 3D tilt in degrees.
 *
 * Each property has its own keyframe track: [frame, value, easingIntoThisKey?]
 */
export type Ease = (t: number) => number;
export type Track = [number, number, Ease?][];
/** fd = focus distance, expressed as the layer depth that is sharp (rack focus). */
export type CamTracks = Partial<Record<"x" | "y" | "s" | "r" | "rx" | "ry" | "fd", Track>>;
export type CamState = {
  x: number; y: number; s: number; r: number; rx: number; ry: number; fd: number;
  /** depth-of-field strength (px of blur per unit of depth away from focus) */
  dof: number;
};

/** Strong deceleration — the "settle" every scene entrance uses. */
export const OUT: Ease = Easing.bezier(0.16, 1, 0.3, 1);
/** Exponential acceleration — whips and zoom-out exits. */
export const IN: Ease = Easing.bezier(0.7, 0, 0.84, 0);
export const IO: Ease = Easing.bezier(0.65, 0, 0.35, 1);
export const LIN: Ease = Easing.linear;

const DEFAULTS: CamState = { x: 0, y: 0, s: 1, r: 0, rx: 0, ry: 0, fd: 1, dof: 0 };

const sampleTrack = (track: Track | undefined, f: number, def: number, log: boolean) => {
  if (!track || track.length === 0) return def;
  if (f <= track[0][0]) return track[0][1];
  for (let i = 1; i < track.length; i++) {
    const [f1, v1, e] = track[i];
    const [f0, v0] = track[i - 1];
    if (f <= f1) {
      if (f1 === f0) return v1;
      const t = interpolate(f, [f0, f1], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: e ?? OUT,
      });
      // zoom is interpolated in log space so it feels linear to the eye
      return log ? Math.exp(Math.log(v0) + (Math.log(v1) - Math.log(v0)) * t) : v0 + (v1 - v0) * t;
    }
  }
  return track[track.length - 1][1];
};

export const sampleCam = (t: CamTracks, f: number): CamState => ({
  x: sampleTrack(t.x, f, DEFAULTS.x, false),
  y: sampleTrack(t.y, f, DEFAULTS.y, false),
  s: sampleTrack(t.s, f, DEFAULTS.s, true),
  r: sampleTrack(t.r, f, DEFAULTS.r, false),
  rx: sampleTrack(t.rx, f, DEFAULTS.rx, false),
  ry: sampleTrack(t.ry, f, DEFAULTS.ry, false),
  fd: sampleTrack(t.fd, f, DEFAULTS.fd, false),
  dof: 0,
});

const CamCtx = createContext<CamState>(DEFAULTS);
export const useCamera = () => useContext(CamCtx);

/**
 * Camera rig. Applies roll + 3D tilt to the whole shot, motion blur derived
 * from the camera's velocity (directional for pans/whips, radial-ish for zooms),
 * and provides the camera state to <Layer>s for parallax.
 */
export const Rig: React.FC<{
  tracks: CamTracks;
  children: React.ReactNode;
  /** motion blur strength, 0 = off */
  blur?: number;
  perspective?: number;
  /** add subtle handheld micro-shake between these frames */
  shake?: [number, number, number?];
  /** depth of field: blur px per unit of depth away from the focus plane */
  dof?: number;
}> = ({ tracks, children, blur = 1, perspective = 1600, shake, dof = 0 }) => {
  const f = useCurrentFrame();
  const c = sampleCam(tracks, f);
  c.dof = dof;
  const p = sampleCam(tracks, f - 1);

  if (shake && f >= shake[0] && f <= shake[1]) {
    const amp = shake[2] ?? 2;
    c.x += Math.sin(f * 1.7) * amp + Math.sin(f * 0.6) * amp * 0.6;
    c.y += Math.cos(f * 1.3) * amp + Math.sin(f * 0.9) * amp * 0.5;
  }

  const id = "mb" + useId().replace(/[^a-zA-Z0-9]/g, "");
  const bx = Math.min(60, Math.abs(c.x - p.x) * 0.45 * blur);
  const by = Math.min(60, Math.abs(c.y - p.y) * 0.45 * blur);
  const bz = Math.min(22, Math.abs(Math.log(c.s / p.s)) * 70 * blur);
  const filters: string[] = [];
  if (bx > 0.4 || by > 0.4) filters.push(`url(#${id})`);
  if (bz > 0.4) filters.push(`blur(${bz.toFixed(2)}px)`);
  // whips and fast zooms "bloom" a little, like the light flash in the references
  const speed = Math.hypot(c.x - p.x, c.y - p.y) + Math.abs(Math.log(c.s / p.s)) * 900;
  const bloom = Math.min(0.35, speed / 500) * blur;
  if (bloom > 0.02) filters.push(`brightness(${(1 + bloom).toFixed(3)}) saturate(${(1 - bloom * 0.6).toFixed(3)})`);

  return (
    <CamCtx.Provider value={c}>
      <AbsoluteFill style={{ overflow: "hidden" }}>
        <svg width={0} height={0} style={{ position: "absolute" }}>
          <filter id={id} x="-20%" y="-20%" width="140%" height="140%" colorInterpolationFilters="sRGB">
            <feGaussianBlur stdDeviation={`${bx.toFixed(2)} ${by.toFixed(2)}`} />
          </filter>
        </svg>
        <AbsoluteFill
          style={{
            perspective,
            filter: filters.length ? filters.join(" ") : undefined,
          }}
        >
          <AbsoluteFill
            style={{
              transform: `rotateX(${c.rx}deg) rotateY(${c.ry}deg) rotateZ(${c.r}deg)`,
              transformStyle: "preserve-3d",
            }}
          >
            {children}
          </AbsoluteFill>
        </AbsoluteFill>
      </AbsoluteFill>
    </CamCtx.Provider>
  );
};

/**
 * Parallax layer. depth < 1 = far away (moves/zooms less), depth > 1 = close
 * to the lens (moves/zooms more). `bleed` oversizes the layer so backgrounds
 * never show their edges when the camera zooms out or pans.
 */
export const Layer: React.FC<{
  depth?: number;
  bleed?: number;
  children: React.ReactNode;
  style?: React.CSSProperties;
}> = ({ depth = 1, bleed = 0, children, style }) => {
  const c = useCamera();
  const s = Math.pow(c.s, depth);
  const defocus = c.dof * Math.abs(depth - c.fd);
  return (
    <AbsoluteFill
      style={{
        inset: bleed ? `-${bleed}%` : 0,
        width: "auto",
        height: "auto",
        transform: `translate(${c.x * depth}px, ${c.y * depth}px) scale(${s})`,
        filter: defocus > 0.3 ? `blur(${defocus.toFixed(2)}px)` : undefined,
        ...style,
      }}
    >
      {children}
    </AbsoluteFill>
  );
};

/**
 * Out-of-focus shapes right in front of the lens (foreground bokeh).
 * They live on a very close layer so they fly past fast and stay soft.
 */
export const Bokeh: React.FC<{
  items: { x: number; y: number; d: number; color: string; o?: number; round?: boolean }[];
  depth?: number;
  softness?: number;
  drift?: [number, number];
}> = ({ items, depth = 2.2, softness = 18, drift = [0, -0.6] }) => {
  const f = useCurrentFrame();
  return (
    <Layer depth={depth}>
      {items.map((b, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            left: b.x + drift[0] * f,
            top: b.y + drift[1] * f,
            width: b.d,
            height: b.d,
            borderRadius: b.round === false ? b.d * 0.28 : "50%",
            background: b.color,
            opacity: b.o ?? 0.85,
            filter: `blur(${softness}px)`,
          }}
        />
      ))}
    </Layer>
  );
};

/**
 * Objects orbiting a center in 3D (ellipse seen in perspective). Items in
 * front get bigger and out of focus, items behind get smaller and dimmer.
 */
export const Orbit: React.FC<{
  count: number;
  rx: number;
  ry: number;
  speed?: number; // degrees per frame
  phase?: number;
  tilt?: number; // degrees
  render: (i: number) => React.ReactNode;
  appear?: number;
}> = ({ count, rx, ry, speed = 2, phase = 0, tilt = -12, render, appear = 0 }) => {
  const f = useCurrentFrame();
  const t = Math.max(0, f - appear);
  const items = new Array(count).fill(0).map((_, i) => {
    const a = ((phase + (i * 360) / count + t * speed) * Math.PI) / 180;
    const z = Math.sin(a); // -1 back … +1 front
    return { i, x: Math.cos(a) * rx, y: z * ry, z };
  });
  items.sort((a, b) => a.z - b.z);
  const pop = interpolate(t, [0, 12], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: OUT });
  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", rotate: `${tilt}deg` }}>
      {items.map(({ i, x, y, z }) => (
        <div
          key={i}
          style={{
            position: "absolute",
            transform: `translate(${x * pop}px, ${y * pop}px) scale(${(0.75 + z * 0.35) * pop})`,
            filter: `blur(${Math.max(0, z) * 6 + Math.max(0, -z) * 2.5}px)`,
            opacity: (0.55 + (z + 1) * 0.225) * pop,
            zIndex: Math.round((z + 1) * 100),
          }}
        >
          <div style={{ rotate: `${-tilt}deg` }}>{render(i)}</div>
        </div>
      ))}
    </AbsoluteFill>
  );
};
