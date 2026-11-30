import React from "react";
import { alpha, COLORS, FONT } from "./theme";

/** Extruded 3D "$" built from stacked layers in CSS 3D space. */
export const Dollar3D: React.FC<{
  size: number;
  rotY: number; // degrees
  rotX?: number;
  rotZ?: number;
  depth?: number;
  glow?: number;
  style?: React.CSSProperties;
}> = ({ size, rotY, rotX = 0, rotZ = 0, depth = 14, glow = 0.5, style }) => {
  const layers = 24;
  const thick = (size * depth) / 100;
  return (
    <div
      style={{
        width: size * 0.7,
        height: size,
        perspective: size * 6,
        ...style,
      }}
    >
      <div
        style={{
          position: "relative",
          width: "100%",
          height: "100%",
          transformStyle: "preserve-3d",
          transform: `rotateX(${rotX}deg) rotateY(${rotY}deg) rotateZ(${rotZ}deg)`,
        }}
      >
        {new Array(layers).fill(0).map((_, i) => {
          const z = thick / 2 - (i / (layers - 1)) * thick;
          const isFront = i === 0;
          const isBack = i === layers - 1;
          return (
            <div
              key={i}
              style={{
                position: "absolute",
                inset: 0,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontFamily: FONT,
                fontWeight: 800,
                fontSize: size,
                lineHeight: 1,
                transform: `translateZ(${z}px)`,
                color:
                  isFront || isBack ? COLORS.accent : COLORS.accentDark,
                ...(isFront || isBack
                  ? {
                      backgroundImage: `linear-gradient(160deg, ${COLORS.accentLight} 0%, ${COLORS.accent} 45%, ${COLORS.accentDark} 100%)`,
                      WebkitBackgroundClip: "text",
                      backgroundClip: "text",
                      color: "transparent",
                    }
                  : {}),
                textShadow:
                  isFront && glow > 0
                    ? `0 0 ${size * 0.25}px ${alpha(COLORS.accent, glow * 0.6)}`
                    : undefined,
                backfaceVisibility: "visible",
              }}
            >
              $
            </div>
          );
        })}
      </div>
    </div>
  );
};
