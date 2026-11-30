import { AbsoluteFill, Interactive, interpolate, useCurrentFrame, useVideoConfig } from "remotion";

/** Yellow light flash played over a hard cut (stands in for lightLeak(), which needs WebGPU). */
export const FlashOverlay: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  return (
    <AbsoluteFill>
      <Interactive.Div
        name="Flash amarelo"
        style={{
          position: "absolute",
          inset: 0,
          background: "radial-gradient(circle at 70% 30%, #FFF3B0 0%, #F2C40C 45%, #E3A000 100%)",
          opacity: interpolate(frame, [0, 0.5 * durationInFrames, durationInFrames], [0, 0.95, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
        }}
      />
    </AbsoluteFill>
  );
};
