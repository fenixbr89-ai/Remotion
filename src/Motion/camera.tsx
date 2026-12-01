import React, { createContext, useContext } from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { W } from "./theme";

/**
 * Camera language taken from the SaveClip references:
 *  - whip:   horizontal whip-pan, both scenes travel together with a
 *            directional (horizontal-only) blur and a short exposure flash.
 *  - zoom:   the camera pushes into the outgoing scene until it blows out,
 *            the next scene pulls back into place from a slight over-scale.
 *  - circle: iris reveal, next scene opens from the centre in a circle.
 *  - none:   first / last scene.
 * During the hold every scene gets a slow, straight push-in (no rotation).
 */
export type Transition = "whip" | "zoom" | "circle" | "none";

export const TR_LEN: Record<Transition, number> = {
  whip: 12,
  zoom: 12,
  circle: 14,
  none: 0,
};

const SceneFrameCtx = createContext<{ frame: number; dur: number }>({
  frame: 0,
  dur: 1,
});

/** Frame relative to the nominal start of the scene (negative while the
 * incoming transition is still playing). */
export const useSceneFrame = () => useContext(SceneFrameCtx).frame;
export const useSceneDur = () => useContext(SceneFrameCtx).dur;

const ease = Easing.bezier(0.7, 0, 0.3, 1);

/** Horizontal / vertical gaussian blur through an SVG filter. CSS blur() is
 * isotropic, the references use a directional motion blur. */
export const DirBlur: React.FC<{
  id: string;
  x: number;
  y: number;
  style?: React.CSSProperties;
  children: React.ReactNode;
}> = ({ id, x, y, style, children }) => {
  const active = x > 0.2 || y > 0.2;
  return (
    <AbsoluteFill
      style={{
        ...style,
        filter: active ? `url(#${id}) ${style?.filter ?? ""}`.trim() : style?.filter,
      }}
    >
      {active ? (
        <svg width={0} height={0} style={{ position: "absolute" }}>
          <filter
            id={id}
            x="-30%"
            y="-30%"
            width="160%"
            height="160%"
            colorInterpolationFilters="sRGB"
          >
            <feGaussianBlur stdDeviation={`${x.toFixed(2)} ${y.toFixed(2)}`} />
          </filter>
        </svg>
      ) : null}
      {children}
    </AbsoluteFill>
  );
};

export const SceneShell: React.FC<{
  id: string;
  pre: number; // frames rendered before the nominal start (incoming transition)
  dur: number;
  enter: Transition;
  exit: Transition;
  push?: number;
  children: React.ReactNode;
}> = ({ id, pre, dur, enter, exit, push = 0.035, children }) => {
  const f = useCurrentFrame() - pre;

  // incoming transition window: [-len/2, len/2]
  const inLen = TR_LEN[enter];
  const pIn = inLen ? interpolate(f, [-inLen / 2, inLen / 2], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) : 1;
  const outLen = TR_LEN[exit];
  const pOut = outLen
    ? interpolate(f, [dur - outLen / 2, dur + outLen / 2], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
    : 0;

  let tx = 0;
  let scale = 1 + push * Math.min(Math.max(f / dur, 0), 1); // slow push-in
  let blurX = 0;
  const blurY = 0;
  let iso = 0;
  let opacity = 1;
  let bright = 1;
  let clip: string | undefined;

  // ---- incoming
  if (pIn < 1) {
    const e = ease(pIn);
    if (enter === "whip") {
      tx += W * (1 - e);
      blurX += 70 * Math.sin(Math.PI * pIn);
      bright += 0.25 * Math.sin(Math.PI * pIn);
    } else if (enter === "zoom") {
      scale *= interpolate(e, [0, 1], [1.3, 1]);
      iso += 22 * (1 - e);
      opacity *= interpolate(pIn, [0, 0.45], [0, 1], { extrapolateRight: "clamp" });
    } else if (enter === "circle") {
      clip = `circle(${(e * 1250).toFixed(1)}px at 50% 50%)`;
      scale *= interpolate(e, [0, 1], [1.12, 1]);
    }
  }

  // ---- outgoing
  if (pOut > 0) {
    const e = ease(pOut);
    if (exit === "whip") {
      tx -= W * e;
      blurX += 70 * Math.sin(Math.PI * pOut);
      bright += 0.25 * Math.sin(Math.PI * pOut);
    } else if (exit === "zoom") {
      scale *= interpolate(e, [0, 1], [1, 3.2]);
      iso += 24 * e;
      bright += 0.6 * e;
      opacity *= interpolate(pOut, [0.55, 1], [1, 0], { extrapolateLeft: "clamp" });
    } else if (exit === "circle") {
      scale *= interpolate(e, [0, 1], [1, 1.08]);
    }
  }

  const filters = [iso > 0.2 ? `blur(${iso.toFixed(2)}px)` : "", bright !== 1 ? `brightness(${bright.toFixed(3)})` : ""]
    .filter(Boolean)
    .join(" ");

  return (
    <SceneFrameCtx.Provider value={{ frame: f, dur }}>
      <AbsoluteFill style={{ clipPath: clip, opacity, overflow: "hidden" }}>
        <DirBlur id={`cam-${id}`} x={blurX} y={blurY} style={{ filter: filters || undefined }}>
          <AbsoluteFill style={{ transform: `translateX(${tx.toFixed(2)}px) scale(${scale.toFixed(4)})` }}>
            {children}
          </AbsoluteFill>
        </DirBlur>
      </AbsoluteFill>
    </SceneFrameCtx.Provider>
  );
};
