import type { TransitionPresentation, TransitionPresentationComponentProps } from "@remotion/transitions";
import React from "react";
import { AbsoluteFill, interpolate } from "remotion";

/**
 * Camera-style transitions modelled on the reference videos:
 * - whip: fast pan with heavy motion blur
 * - focus: outgoing scene drops out of focus, incoming racks into focus
 * - zoomInto: camera flies into the outgoing scene, incoming pulls back from a close-up
 */
type RefProps = {
  type: "whip" | "focus" | "zoomInto";
  dir?: "left" | "up";
  /** Background colour of the outgoing scene, shown behind it while it moves. */
  bg: string;
};

const cl = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

const RefTransition: React.FC<TransitionPresentationComponentProps<RefProps>> = ({
  children,
  presentationDirection,
  presentationProgress: p,
  passedProps: { type, dir = "left", bg },
}) => {
  const entering = presentationDirection === "entering";
  let style: React.CSSProperties = {};
  if (type === "whip") {
    const d = entering ? 1 - p : -p;
    const amount = dir === "left" ? 1080 : 1920;
    style = {
      translate: dir === "left" ? `${d * amount}px 0px` : `0px ${d * amount}px`,
      scale: 1 + Math.sin(p * Math.PI) * 0.18,
      rotate: `${Math.sin(p * Math.PI) * (dir === "left" ? -6 : 4)}deg`,
      filter: `blur(${Math.sin(p * Math.PI) * 40}px)`,
    };
  } else if (type === "focus") {
    style = entering
      ? {
          opacity: interpolate(p, [0.35, 0.65], [0, 1], cl),
          scale: interpolate(p, [0.35, 1], [1.12, 1], cl),
          filter: `blur(${interpolate(p, [0.35, 1], [28, 0], cl)}px)`,
        }
      : {
          scale: interpolate(p, [0, 0.65], [1, 0.94], cl),
          filter: `blur(${interpolate(p, [0, 0.65], [0, 28], cl)}px)`,
        };
  } else {
    style = entering
      ? {
          opacity: interpolate(p, [0.3, 0.6], [0, 1], cl),
          scale: interpolate(p, [0.3, 1], [2.2, 1], cl),
          filter: `blur(${interpolate(p, [0.3, 1], [24, 0], cl)}px)`,
        }
      : {
          scale: interpolate(p, [0, 0.6], [1, 3], cl),
          opacity: interpolate(p, [0.3, 0.6], [1, 0], cl),
          filter: `blur(${interpolate(p, [0, 0.6], [0, 24], cl)}px)`,
        };
  }
  return (
    <AbsoluteFill style={entering ? undefined : { backgroundColor: bg }}>
      <AbsoluteFill style={style}>{children}</AbsoluteFill>
    </AbsoluteFill>
  );
};

export const refTransition = (props: RefProps): TransitionPresentation<RefProps> => ({
  component: RefTransition,
  props,
});
