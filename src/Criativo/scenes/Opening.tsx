import React from "react";
import { AbsoluteFill, Easing, useCurrentFrame } from "remotion";
import { Dollar3D } from "../Coin3D";
import {
  AccentBg,
  Cam,
  Center,
  CircleReveal,
  DarkBg,
  EASE,
  EASE_IN,
  Exit,
  HalftoneDollar,
  iv,
  LightBg,
  LINEAR,
  Pop,
  TypeOn,
} from "../helpers";
import {
  EyeIcon,
  GrowthArrow,
  HandCursor,
  MagnifierIcon,
  PlayIcon,
  StepArrow,
} from "../icons";
import { alpha, COLORS, ON_ACCENT } from "../theme";

/* 1 ─ "Se você 👉"  (0.0s – 0.8s) */
export const SceneSeVoce: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <AccentBg />
      <Cam dur={24} from={1.15} to={1}>
        <Center>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 22,
              fontSize: 96,
              fontWeight: 800,
              color: ON_ACCENT,
              translate: `0px ${iv(f, [0, 10], [40, 0])}px`,
            }}
          >
            <Pop at={0} dur={7} dx={-260} dy={120} blur={18} scaleFrom={1.3}>
              Se
            </Pop>
            <Pop at={1} dur={8} dx={160} dy={-150} blur={22} scaleFrom={1.5}>
              você
            </Pop>
            <Pop at={3} dur={8} dx={140} dy={-60} blur={14} scaleFrom={0.4}>
              <span style={{ display: "inline-block", rotate: "90deg" }}>
                <HandCursor size={90} pressed={0} />
              </span>
            </Pop>
          </div>
        </Center>
      </Cam>
    </AbsoluteFill>
  );
};

/* 2 ─ $ 3D + "Quer Vender mais"  (0.47s – 1.67s) — opens with circle reveal */
export const SceneQuerVender: React.FC = () => {
  const f = useCurrentFrame();
  const spin = iv(f, [2, 16], [-200, 0], Easing.out(Easing.cubic));
  return (
    <CircleReveal start={0} dur={9} maxR={1900}>
      <LightBg />
      <Exit at={31} dur={6} to={0.85} blur={10}>
        <AbsoluteFill
          style={{ scale: iv(f, [0, 16, 36], [1.35, 1.04, 1], EASE) }}
        >
          <HalftoneDollar size={1300} x={-80} y={150} rot={-8} opacity={0.12} />
          <Center>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                translate: "0px -60px",
              }}
            >
              <Dollar3D
                size={250}
                rotY={spin + Math.sin(f / 9) * 10}
                rotX={-6}
                glow={0.8}
              />
              <Pop at={4} dur={8} dy={-30} blur={10}>
                <span style={{ fontSize: 66, fontWeight: 600, color: COLORS.dark }}>
                  Quer
                </span>
              </Pop>
              <div
                style={{
                  fontSize: 104,
                  fontWeight: 800,
                  color: COLORS.accent,
                  lineHeight: 1,
                  marginTop: -4,
                  display: "flex",
                  gap: 26,
                }}
              >
                <Pop at={5} dur={10} dx={-140} dy={40} blur={16} scaleFrom={1.2}>
                  Vender
                </Pop>
                <Pop at={7} dur={10} dx={120} dy={70} blur={16} scaleFrom={1.25}>
                  mais
                </Pop>
              </div>
            </div>
          </Center>
        </AbsoluteFill>
      </Exit>
    </CircleReveal>
  );
};

/* 3 ─ "O seu ↗ criativo ▶"  (1.57s – 2.5s) */
export const SceneCriativo: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ opacity: iv(f, [0, 5], [0, 1], LINEAR) }}>
      <DarkBg />
      <Exit at={21} dur={6} to={0.92} blur={16}>
        <AbsoluteFill style={{ scale: iv(f, [0, 12, 28], [1.35, 1.03, 1], EASE) }}>
          <Center>
            <div style={{ position: "relative", width: 640, height: 260 }}>
              <div
                style={{
                  position: "absolute",
                  left: 30,
                  top: 0,
                  display: "flex",
                  alignItems: "center",
                  gap: 14,
                  fontSize: 54,
                  fontWeight: 600,
                  color: COLORS.white,
                }}
              >
                <Pop at={1} dur={7} dx={-40} blur={10}>
                  O seu
                </Pop>
                <Pop at={3} dur={8} dx={-30} blur={8}>
                  <StepArrow size={92} />
                </Pop>
              </div>
              <Pop
                at={2}
                dur={8}
                blur={8}
                scaleFrom={0.2}
                style={{ position: "absolute", left: 10, top: 112 }}
              >
                <span
                  style={{
                    display: "block",
                    width: 22,
                    height: 22,
                    rotate: "45deg",
                    border: `4px solid ${COLORS.accent}`,
                    background: alpha(COLORS.white, 0.6),
                  }}
                />
              </Pop>
              <TypeOn
                text="criativo"
                at={3}
                speed={1.6}
                blur={12}
                style={{
                  position: "absolute",
                  left: 46,
                  top: 64,
                  fontSize: 140,
                  fontWeight: 800,
                  color: COLORS.accent,
                  lineHeight: 1,
                  letterSpacing: -3,
                }}
              />
              <Pop
                at={2}
                dur={9}
                dx={120}
                dy={-40}
                blur={10}
                scaleFrom={1.4}
                style={{ position: "absolute", right: -20, top: -30 }}
              >
                <PlayIcon size={118} color={COLORS.accent} />
              </Pop>
            </div>
          </Center>
        </AbsoluteFill>
      </Exit>
    </AbsoluteFill>
  );
};

/* 4 ─ "Precisa ter cara de..."  (2.47s – 3.7s) */
export const ScenePrecisa: React.FC = () => {
  const words: { t: string; at: number; accent?: boolean }[] = [
    { t: "Precisa", at: 1 },
    { t: "ter", at: 4 },
    { t: "cara", at: 7, accent: true },
    { t: "de...", at: 10, accent: true },
  ];
  return (
    <AbsoluteFill>
      <DarkBg />
      <Exit at={28} dur={6} to={0.5} blur={6}>
        <Center>
          <div style={{ display: "flex", gap: 18, alignItems: "baseline" }}>
            {words.map((w) => (
              <Pop
                key={w.t}
                at={w.at}
                dur={7}
                dx={160}
                blur={8}
                stretch={1.6}
                stretchY={-0.25}
                style={{
                  fontSize: 62,
                  fontWeight: w.accent ? 800 : 600,
                  color: w.accent ? COLORS.accent : COLORS.white,
                }}
              >
                {w.t}
              </Pop>
            ))}
          </div>
        </Center>
      </Exit>
    </AbsoluteFill>
  );
};

/* 5 ─ "Empresa" camera pan → "$$ Empresa Milionária"  (3.73s – 5.23s) */
export const SceneEmpresa: React.FC = () => {
  const f = useCurrentFrame();
  const partB = iv(f, [12, 17], [0, 1], LINEAR);
  return (
    <AbsoluteFill>
      <DarkBg />
      {/* Part A — giant word panning, like a camera move */}
      <Center style={{ opacity: 1 - partB }}>
        <div
          style={{
            fontSize: 250,
            fontWeight: 800,
            color: COLORS.white,
            whiteSpace: "nowrap",
            translate: `${iv(f, [0, 14], [520, -260], Easing.inOut(Easing.quad))}px ${iv(f, [0, 14], [40, -60])}px`,
            scale: iv(f, [0, 3], [1.4, 1], EASE),
            filter: `blur(${iv(f, [0, 3, 11, 15], [14, 2, 2, 14], LINEAR)}px)`,
            textShadow: `18px 0 30px ${alpha(COLORS.accent, 0.6)}`,
          }}
        >
          <TypeOn text="Empresa" at={0} speed={1.2} blur={14} />
        </div>
      </Center>
      {/* Part B */}
      <Exit at={37} dur={7} to={0.35} blur={12}>
        <AbsoluteFill
          style={{
            opacity: partB,
            scale: iv(f, [12, 20, 45], [1.7, 1.05, 1], EASE),
            filter: `blur(${iv(f, [12, 18], [16, 0], LINEAR)}px)`,
          }}
        >
          <Center>
            <div
              style={{
                position: "relative",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                translate: "0px -20px",
              }}
            >
              <div style={{ display: "flex", marginBottom: -110, marginLeft: 80 }}>
                <Dollar3D size={210} rotY={-18 + Math.sin(f / 10) * 6} glow={0.9} />
                <div style={{ marginLeft: -60 }}>
                  <Dollar3D size={210} rotY={-18 + Math.sin(f / 10 + 1) * 6} glow={0.9} />
                </div>
              </div>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  fontSize: 64,
                  fontWeight: 600,
                  color: COLORS.white,
                  zIndex: 2,
                  textShadow: "0 4px 18px rgba(0,0,0,0.6)",
                }}
              >
                <span style={{ rotate: "200deg", display: "inline-block" }}>
                  <GrowthArrow size={70} color={COLORS.white} />
                </span>
                Empresa
              </div>
              <div
                style={{
                  fontSize: 122,
                  fontWeight: 800,
                  color: COLORS.accent,
                  lineHeight: 1,
                  zIndex: 2,
                  textShadow: `0 0 40px ${alpha(COLORS.accent, 0.45)}`,
                }}
              >
                Milionária
              </div>
            </div>
          </Center>
        </AbsoluteFill>
      </Exit>
    </AbsoluteFill>
  );
};

/* 6 ─ "Não basta Aparecer" inside rings  (5.17s – 6.23s) */
export const SceneNaoBasta: React.FC = () => {
  const f = useCurrentFrame();
  const ring = (d: number, w: number, o: number, delay: number) => (
    <div
      style={{
        position: "absolute",
        width: d,
        height: d,
        borderRadius: "50%",
        border: `${w}px solid ${alpha(COLORS.accent, o)}`,
        scale: iv(f, [delay, delay + 12], [0.2, 1], EASE),
        opacity: iv(f, [delay, delay + 4], [0, 1], LINEAR),
        filter: `blur(${iv(f, [delay, delay + 8], [10, 0], LINEAR)}px)`,
      }}
    />
  );
  return (
    <AbsoluteFill>
      <DarkBg />
      <Exit at={25} dur={7} to={0.7} blur={14}>
        <AbsoluteFill style={{ scale: iv(f, [0, 32], [1.15, 0.95], Easing.out(Easing.quad)) }}>
          <Center>
            {ring(1500, 3, 0.25, 2)}
            {ring(560, 5, 1, 1)}
            <div style={{ position: "relative", width: 560, display: "flex", flexDirection: "column", alignItems: "flex-start", paddingLeft: 30 }}>
              <div style={{ display: "flex", alignItems: "flex-end", gap: 8, color: COLORS.white }}>
                <Pop at={0} dur={7} dx={-120} blur={14} stretch={0.6}>
                  <span style={{ fontSize: 76, fontWeight: 800 }}>Não</span>
                </Pop>
                <Pop at={3} dur={7} dx={-80} blur={10}>
                  <span
                    style={{
                      fontSize: 44,
                      fontWeight: 600,
                      borderBottom: `4px solid ${COLORS.white}`,
                      paddingBottom: 2,
                      marginBottom: 14,
                      display: "inline-block",
                    }}
                  >
                    basta
                  </span>
                </Pop>
                <Pop at={1} dur={9} dx={80} dy={-80} blur={12} scaleFrom={1.6} style={{ marginLeft: 4 }}>
                  <MagnifierIcon size={88} />
                </Pop>
              </div>
              <div style={{ position: "relative", marginTop: -14 }}>
                <TypeOn
                  text="Aparecer"
                  at={2}
                  speed={1.2}
                  blur={14}
                  style={{ fontSize: 124, fontWeight: 800, color: COLORS.accent, lineHeight: 1 }}
                />
                <svg
                  width={220}
                  height={60}
                  viewBox="0 0 220 60"
                  style={{ position: "absolute", right: -30, bottom: -30 }}
                >
                  <path
                    d="M4 30 L50 52 L90 18 L130 46 L170 8 L216 26"
                    fill="none"
                    stroke={COLORS.white}
                    strokeWidth={5}
                    strokeLinejoin="round"
                    strokeDasharray={300}
                    strokeDashoffset={iv(f, [8, 18], [300, 0])}
                  />
                </svg>
              </div>
            </div>
          </Center>
        </AbsoluteFill>
      </Exit>
    </AbsoluteFill>
  );
};

/* 7 ─ "É preciso"  (6.2s – 6.93s) then eye ghost */
export const ScenePreciso: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <DarkBg />
      <Exit at={12} dur={5} to={0.85} blur={6}>
        <Center>
          <div style={{ display: "flex", gap: 22, alignItems: "baseline", fontWeight: 800, fontSize: 78 }}>
            <Pop at={0} dur={6} dy={-40} blur={10} stretchY={0.8}>
              <span style={{ color: COLORS.white }}>É</span>
            </Pop>
            <Pop at={2} dur={8} dx={30} dy={90} blur={14} stretchY={0.6}>
              <span style={{ color: COLORS.accent }}>preciso</span>
            </Pop>
          </div>
        </Center>
      </Exit>
      {/* eye ghost anticipating the next scene */}
      <Center
        style={{
          opacity: iv(f, [14, 18], [0, 0.22], LINEAR),
          scale: iv(f, [14, 22], [0.8, 1.2], EASE_IN),
          filter: "blur(6px)",
        }}
      >
        <EyeIcon size={320} color={COLORS.gray} />
      </Center>
    </AbsoluteFill>
  );
};

