import type {
  TransitionPresentation,
  TransitionPresentationComponentProps,
} from "@remotion/transitions";
import React from "react";
import { AbsoluteFill, interpolate } from "remotion";
import { C } from "./theme";

export type FxType =
  | "circle" // incoming scene revealed by a circle growing from (x, y)
  | "zoomThrough" // camera flies through the outgoing scene
  | "shrink" // outgoing collapses to the centre, incoming slams in
  | "whipLeft"
  | "whipUp"
  | "flip" // 3D card flip
  | "zoomIn" // incoming starts as a blurry close-up and pulls back
  | "flash"; // yellow light-leak dissolve

export type FxProps = {
  type: FxType;
  x?: number;
  y?: number;
  color?: string;
  /** Background colour of the outgoing scene, painted behind it while it moves. */
  bg?: string;
};

const cl = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const blur = (v: number) => (v > 0.3 ? `blur(${v}px)` : undefined);

const Fx: React.FC<TransitionPresentationComponentProps<FxProps>> = ({
  children,
  presentationDirection,
  presentationProgress: p,
  passedProps,
}) => {
  const entering = presentationDirection === "entering";
  const { type, x = 540, y = 960, color = "#F4F4F4", bg = "#0C0C0C" } = passedProps;
  let style: React.CSSProperties = {};
  let overlay: React.ReactNode = null;

  switch (type) {
    case "circle": {
      if (entering) {
        const r = interpolate(p, [0, 1], [0, 2300]);
        style = { clipPath: `circle(${r}px at ${x}px ${y}px)` };
        // soft blurred disc riding the edge, like the reference
        overlay = (
          <div
            style={{
              position: "absolute",
              left: x - r,
              top: y - r,
              width: r * 2,
              height: r * 2,
              borderRadius: "50%",
              backgroundColor: color,
              opacity: interpolate(p, [0, 0.5, 1], [1, 0.6, 0]),
              filter: "blur(30px)",
            }}
          />
        );
      } else {
        style = { scale: 1 + p * 0.25, filter: blur(p * 10) };
      }
      break;
    }
    case "zoomThrough": {
      style = entering
        ? {
            opacity: interpolate(p, [0.35, 0.7], [0, 1], cl),
            scale: interpolate(p, [0, 1], [0.55, 1]),
            filter: blur((1 - p) * 26),
          }
        : {
            scale: 1 + p * 2.2,
            opacity: 1 - p,
            filter: blur(p * 34),
          };
      break;
    }
    case "shrink": {
      style = entering
        ? {
            opacity: interpolate(p, [0.35, 0.55], [0, 1], cl),
            scale: interpolate(p, [0.35, 1], [1.7, 1], cl),
            filter: blur(interpolate(p, [0.35, 1], [22, 0], cl)),
          }
        : {
            scale: interpolate(p, [0, 0.55], [1, 0.05], cl),
            opacity: interpolate(p, [0.3, 0.55], [1, 0], cl),
            filter: blur(p * 24),
          };
      break;
    }
    case "whipLeft":
    case "whipUp": {
      const horiz = type === "whipLeft";
      const d = entering ? (1 - p) : -p;
      const amount = horiz ? 1080 : 1920;
      style = {
        translate: horiz ? `${d * amount}px 0px` : `0px ${d * amount}px`,
        filter: blur(Math.sin(p * Math.PI) * 28),
        scale: 1 + Math.sin(p * Math.PI) * 0.08,
      };
      break;
    }
    case "flip": {
      const deg = entering ? interpolate(p, [0, 1], [100, 0]) : interpolate(p, [0, 1], [0, -100]);
      const visible = entering ? p >= 0.5 : p < 0.5;
      style = {
        transform: `perspective(1600px) rotateY(${deg}deg) scale(${1 - Math.sin(p * Math.PI) * 0.25})`,
        opacity: visible ? 1 : 0,
        filter: blur(Math.sin(p * Math.PI) * 10),
      };
      break;
    }
    case "zoomIn": {
      style = entering
        ? {
            opacity: interpolate(p, [0.2, 0.55], [0, 1], cl),
            scale: interpolate(p, [0, 1], [2.6, 1]),
            filter: blur((1 - p) * 30),
          }
        : {
            filter: `brightness(${1 - p * 0.7}) ${blur(p * 12) ?? ""}`,
            scale: 1 - p * 0.15,
          };
      break;
    }
    case "flash": {
      if (entering) {
        style = { opacity: interpolate(p, [0.45, 0.6], [0, 1], cl) };
        overlay = (
          <AbsoluteFill
            style={{
              backgroundColor: C.yellow,
              opacity: interpolate(p, [0, 0.5, 1], [0, 0.95, 0]),
            }}
          />
        );
      } else {
        style = { scale: 1 + p * 0.15, filter: blur(p * 16) };
      }
      break;
    }
  }

  return (
    <AbsoluteFill style={entering ? undefined : { backgroundColor: bg }}>
      <AbsoluteFill style={style}>{children}</AbsoluteFill>
      {overlay}
    </AbsoluteFill>
  );
};

export const fx = (props: FxProps): TransitionPresentation<FxProps> => ({
  component: Fx,
  props,
});
