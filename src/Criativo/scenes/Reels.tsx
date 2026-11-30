import React from "react";
import { AbsoluteFill, OffthreadVideo, staticFile, useCurrentFrame } from "remotion";
import { iv, LINEAR, Pop } from "../helpers";
import { alpha, COLORS, FONT, REELS_VIDEO } from "../theme";

/** Screen content of the "Reels Dinâmicos" phone: your video (or placeholder) + animated captions. */
export const ReelsScreen: React.FC = () => {
  const t = useCurrentFrame();
  const lines: { w: string; at: number; accent?: boolean }[][] = [
    [{ w: "relaxa", at: 0 }],
    [
      { w: "que", at: 2 },
      { w: "não", at: 3 },
      { w: "vou", at: 4 },
    ],
    [
      { w: "te", at: 6, accent: true },
      { w: "vender", at: 8, accent: true },
      { w: "nada", at: 11, accent: true },
      { w: "não", at: 14, accent: true },
    ],
  ];
  return (
    <AbsoluteFill style={{ fontFamily: FONT }}>
      {REELS_VIDEO ? (
        <OffthreadVideo
          src={staticFile(REELS_VIDEO)}
          muted
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
      ) : (
        <AbsoluteFill
          style={{
            background: `linear-gradient(180deg, #6FA8E8 0%, #A9CDF2 38%, #3E78B0 52%, #1E4466 100%)`,
          }}
        >
          <AbsoluteFill
            style={{
              background: `radial-gradient(circle at ${60 + Math.sin(t / 10) * 10}% 20%, rgba(255,255,255,0.45), transparent 45%)`,
            }}
          />
          <AbsoluteFill
            style={{
              alignItems: "center",
              justifyContent: "center",
              gap: 20,
              paddingBottom: 200,
              color: alpha(COLORS.white, 0.85),
              fontSize: 26,
              fontWeight: 700,
              letterSpacing: 4,
            }}
          >
            <div
              style={{
                width: 120,
                height: 120,
                borderRadius: 60,
                background: alpha(COLORS.white, 0.25),
                border: `3px solid ${alpha(COLORS.white, 0.8)}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <svg width={46} height={46} viewBox="0 0 10 10">
                <path d="M2 1 L9 5 L2 9 Z" fill={COLORS.white} />
              </svg>
            </div>
            SEU VÍDEO AQUI
          </AbsoluteFill>
        </AbsoluteFill>
      )}
      {/* captions */}
      <AbsoluteFill
        style={{
          justifyContent: "flex-end",
          alignItems: "center",
          paddingBottom: 230,
          textAlign: "center",
          opacity: iv(t, [0, 2], [0, 1], LINEAR),
        }}
      >
        {lines.map((line, li) => (
          <div key={li} style={{ display: "flex", gap: 10, lineHeight: 1 }}>
            {line.map((w) => (
              <Pop key={w.w + w.at} at={w.at} dur={5} dy={14} blur={5} scaleFrom={1.3}>
                <span
                  style={{
                    fontSize: li === 2 ? 46 : 44,
                    fontWeight: 800,
                    fontStyle: w.accent ? "italic" : "normal",
                    color: w.accent ? COLORS.accent : COLORS.white,
                    WebkitTextStroke: w.accent ? `1.5px ${COLORS.white}` : undefined,
                    textShadow: "0 3px 10px rgba(0,0,0,0.6)",
                  }}
                >
                  {w.w}
                </span>
              </Pop>
            ))}
          </div>
        ))}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
