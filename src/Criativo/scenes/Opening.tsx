import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame } from "remotion";
import { Bokeh, IN, IO, Layer, LIN, OUT, Orbit, Rig } from "../camera";
import { Dollar3D } from "../Coin3D";
import {
  AccentBg,
  Center,
  CircleReveal,
  DarkBg,
  DarkVignette,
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

/*
 * Camera values below were measured from the reference with optical flow
 * (per-frame zoom / pan / roll) and are expressed in each scene's local frames.
 */

/* 1 ─ "Se você 👉"  (0.0s – 0.8s)
 * Camera: enters rolled -25° and 1.5× high above, rolls + settles down while
 * zooming out; then accelerating zoom-out into the white bubble. */
export const SceneSeVoce: React.FC = () => (
  <Rig
    tracks={{
      s: [[0, 1.5], [12, 1, OUT], [18, 0.62, IN]],
      y: [[0, -245], [12, 0, OUT]],
      r: [[0, -25], [12, 0, OUT]],
    }}
  >
    <Layer depth={0.4} bleed={70}>
      <AccentBg />
    </Layer>
    <Layer>
      <Center>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 22,
            fontSize: 96,
            fontWeight: 800,
            color: ON_ACCENT,
          }}
        >
          <Pop at={0} dur={7} dx={-260} dy={120} blur={18} scaleFrom={1.3}>
            Se
          </Pop>
          <Pop at={1} dur={8} dx={160} dy={-150} blur={22} scaleFrom={1.5}>
            você
          </Pop>
        </div>
      </Center>
    </Layer>
    {/* the pointing hand sits closer to the lens → more parallax */}
    <Layer depth={1.35}>
      <Center>
        <div style={{ translate: "300px 0px" }}>
          <Pop at={3} dur={8} dx={140} dy={-60} blur={14} scaleFrom={0.4}>
            <span style={{ display: "inline-block", rotate: "90deg" }}>
              <HandCursor size={90} />
            </span>
          </Pop>
        </div>
      </Center>
    </Layer>
    {/* foreground bokeh flying past the lens (ref 2) */}
    <Bokeh
      items={[
        { x: -160, y: 60, d: 360, color: alpha(COLORS.white, 0.3) },
        { x: 820, y: 1480, d: 440, color: alpha(COLORS.dark, 0.22) },
        { x: 900, y: 260, d: 160, color: alpha(COLORS.white, 0.25) },
      ]}
    />
  </Rig>
);

/* 2 ─ $ 3D + "Quer Vender mais"  (0.47s – 1.7s)
 * Camera: very strong zoom-out entry (2.8× → 1), then an accelerating whip
 * UP that hands over to the next scene. */
export const SceneQuerVender: React.FC = () => {
  const f = useCurrentFrame();
  const spin = iv(f, [2, 16], [-200, 0]);
  return (
    <CircleReveal start={0} dur={9} maxR={1900}>
      <Rig
        tracks={{
          s: [[0, 2.8], [26, 1, OUT]],
          y: [[26, 0], [35, -150, IN]],
          // rack focus: the coin is sharp first, then focus pulls to the words
          fd: [[0, 1.25], [12, 1.25], [24, 1, IO]],
        }}
        dof={7}
      >
        <Layer depth={0.3} bleed={70}>
          <LightBg />
        </Layer>
        <Layer depth={0.55}>
          <HalftoneDollar size={1300} x={-80} y={150} rot={-8} opacity={0.12} />
        </Layer>
        <Layer>
          <Center>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                translate: "0px 90px",
              }}
            >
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
        </Layer>
        {/* the coin floats in front of the words */}
        <Layer depth={1.25}>
          <Center>
            <div style={{ translate: "0px -150px" }}>
              <Dollar3D
                size={250}
                rotY={spin + Math.sin(f / 9) * 10}
                rotX={-6}
                glow={0.8}
              />
            </div>
          </Center>
        </Layer>
        <Bokeh
          items={[
            { x: 760, y: 180, d: 280, color: COLORS.accent, o: 0.55 },
            { x: -120, y: 1420, d: 400, color: COLORS.accent, o: 0.45 },
          ]}
        />
      </Rig>
    </CircleReveal>
  );
};

/* 3 ─ "O seu ↗ criativo ▶"  (1.57s – 2.5s)
 * Camera: continues the upward whip (decelerating), then whips LEFT. */
export const SceneCriativo: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ opacity: iv(f, [0, 4], [0, 1], LINEAR) }}>
      <Rig
        tracks={{
          y: [[0, 230], [20, 0, OUT]],
          s: [[0, 1.12], [20, 1, OUT]],
          x: [[20, 0], [28, -180, IN]],
        }}
      >
        <Layer depth={0.35} bleed={70}>
          <DarkBg vignette={false} />
        </Layer>
        <DarkVignette />
        <Layer>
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
            </div>
          </Center>
        </Layer>
        <Layer depth={1.3}>
          <Center>
            <div style={{ translate: "290px -110px" }}>
              <Pop at={2} dur={9} dx={120} dy={-40} blur={10} scaleFrom={1.4}>
                <PlayIcon size={118} color={COLORS.accent} />
              </Pop>
            </div>
          </Center>
        </Layer>
      </Rig>
    </AbsoluteFill>
  );
};

/* 4 ─ "Precisa ter cara de..."  (2.47s – 3.73s)
 * Camera: arrives still travelling left (decelerating) with a zoom-out,
 * holds, then the accelerating zoom-out exit. */
export const ScenePrecisa: React.FC = () => {
  const words: { t: string; at: number; accent?: boolean }[] = [
    { t: "Precisa", at: 1 },
    { t: "ter", at: 4 },
    { t: "cara", at: 7, accent: true },
    { t: "de...", at: 10, accent: true },
  ];
  return (
    <Rig
      tracks={{
        x: [[0, 330], [22, 0, OUT]],
        s: [[0, 1.35], [22, 1, OUT], [26, 0.99, LIN], [37, 0.42, IN]],
      }}
    >
      <Layer depth={0.35} bleed={70}>
        <DarkBg vignette={false} />
      </Layer>
      <DarkVignette />
      <Layer>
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
      </Layer>
    </Rig>
  );
};

/* 5 ─ "Empresa" lateral travelling → "$$ Empresa Milionária"  (3.73s – 5.23s) */
const EmpresaTravelling: React.FC = () => (
  // Camera: ~1000px lateral travelling across the giant word, decelerating,
  // with a little roll jitter.
  <Rig
    tracks={{
      x: [[1, 640], [19, -400, OUT]],
      s: [[0, 1.25], [4, 1, OUT]],
      r: [[2, 1.4], [4, -0.3], [7, 1], [12, 0, OUT]],
    }}
  >
    <Layer depth={0.35} bleed={90}>
      <DarkBg />
    </Layer>
    <Layer>
      <Center>
        <div
          style={{
            fontSize: 250,
            fontWeight: 800,
            color: COLORS.white,
            whiteSpace: "nowrap",
            textShadow: `18px 0 30px ${alpha(COLORS.accent, 0.6)}`,
          }}
        >
          <TypeOn text="Empresa" at={0} speed={1.2} blur={14} />
        </div>
        {/* mirror reflection on a glossy floor (ref 3) */}
        <div
          style={{
            position: "absolute",
            top: "50%",
            marginTop: 120,
            fontSize: 250,
            fontWeight: 800,
            color: COLORS.white,
            whiteSpace: "nowrap",
            transform: "scaleY(-1)",
            opacity: 0.16,
            filter: "blur(4px)",
            WebkitMaskImage: "linear-gradient(to top, #000 0%, transparent 70%)",
            maskImage: "linear-gradient(to top, #000 0%, transparent 70%)",
          }}
        >
          <TypeOn text="Empresa" at={0} speed={1.2} blur={14} />
        </div>
      </Center>
    </Layer>
  </Rig>
);

const EmpresaMilionaria: React.FC = () => {
  const f = useCurrentFrame();
  return (
    // Camera: zoom-through entry (2.9× → 1) with a -3° roll settle, then
    // accelerating zoom-out exit.
    <Rig
      tracks={{
        s: [[0, 2.9], [16, 1, OUT], [17, 0.99, LIN], [24, 0.55, IN]],
        r: [[0, -3], [16, 0, OUT]],
      }}
    >
      <Layer depth={0.35} bleed={70}>
        <DarkBg vignette={false} />
      </Layer>
      <DarkVignette />
      {/* coins behind the text: further away */}
      <Layer depth={0.8}>
        <Center>
          <div style={{ display: "flex", translate: "40px -150px" }}>
            <Dollar3D size={210} rotY={-18 + Math.sin(f / 10) * 6} glow={0.9} />
            <div style={{ marginLeft: -60 }}>
              <Dollar3D size={210} rotY={-18 + Math.sin(f / 10 + 1) * 6} glow={0.9} />
            </div>
          </div>
        </Center>
      </Layer>
      <Layer>
        <Center>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              translate: "0px 30px",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                fontSize: 64,
                fontWeight: 600,
                color: COLORS.white,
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
                textShadow: `0 0 40px ${alpha(COLORS.accent, 0.45)}`,
              }}
            >
              Milionária
            </div>
          </div>
        </Center>
      </Layer>
    </Rig>
  );
};

export const SceneEmpresa: React.FC = () => (
  <AbsoluteFill>
    <Sequence durationInFrames={20}>
      <EmpresaTravelling />
    </Sequence>
    <Sequence from={20}>
      <EmpresaMilionaria />
    </Sequence>
  </AbsoluteFill>
);

/* 6 ─ "Não basta Aparecer" inside rings  (5.17s – 6.23s)
 * Camera: zoom-through entry (1.9×) drifting down with +5° roll, a slow
 * downward drift, then an accelerating whip UP. */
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
        scale: iv(f, [delay, delay + 12], [0.2, 1]),
        opacity: iv(f, [delay, delay + 4], [0, 1], LINEAR),
      }}
    />
  );
  return (
    <Rig
      tracks={{
        s: [[2, 1.9], [17, 1, OUT]],
        y: [[2, -96], [17, 0, OUT], [24, 30, IO], [32, -220, IN]],
        r: [[2, -5], [17, 0, OUT]],
      }}
    >
      <Layer depth={0.35} bleed={70}>
        <DarkBg vignette={false} />
      </Layer>
      <DarkVignette />
      {/* outer ring far behind, inner ring on the text plane */}
      <Layer depth={0.6}>
        <Center>{ring(1500, 3, 0.25, 2)}</Center>
      </Layer>
      <Layer>
        <Center>
          {ring(560, 5, 1, 1)}
          <div
            style={{
              position: "relative",
              width: 560,
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-start",
              paddingLeft: 30,
            }}
          >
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
      </Layer>
      {/* orbs orbiting the ring in 3D: front ones grow and go soft (ref 3) */}
      <Layer>
        <Orbit
          count={5}
          rx={430}
          ry={150}
          speed={3.2}
          appear={3}
          render={() => (
                <div
                  style={{
                    width: 64,
                    height: 64,
                    borderRadius: 32,
                    background: `radial-gradient(circle at 35% 30%, ${COLORS.accentLight}, ${COLORS.accent} 60%, ${COLORS.accentDark})`,
                    boxShadow: `0 0 30px ${alpha(COLORS.accent, 0.6)}`,
                  }}
                />
              )}
        />
      </Layer>
      {/* magnifier floats closer to the lens */}
      <Layer depth={1.3}>
        <Center>
          <div style={{ translate: "170px -90px" }}>
            <Pop at={1} dur={9} dx={80} dy={-80} blur={12} scaleFrom={1.6}>
              <MagnifierIcon size={88} />
            </Pop>
          </div>
        </Center>
      </Layer>
    </Rig>
  );
};

/* 7 ─ "É preciso"  (6.2s – 6.93s)
 * Camera: continues the upward whip (decelerating) with a 15% punch-in,
 * then accelerating zoom-out exit. */
export const ScenePreciso: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Rig
      tracks={{
        y: [[3, 420], [13, 0, OUT]],
        s: [[3, 1.15], [7, 1, OUT], [12, 1, LIN], [19, 0.48, IN]],
        r: [[3, -1.7], [8, 0, OUT]],
      }}
    >
      <Layer depth={0.35} bleed={70}>
        <DarkBg vignette={false} />
      </Layer>
      <DarkVignette />
      <Layer>
        <Center>
          <div
            style={{
              display: "flex",
              gap: 22,
              alignItems: "baseline",
              fontWeight: 800,
              fontSize: 78,
            }}
          >
            <Pop at={0} dur={6} dy={-40} blur={10} stretchY={0.8}>
              <span style={{ color: COLORS.white }}>É</span>
            </Pop>
            <Pop at={2} dur={8} dx={30} dy={90} blur={14} stretchY={0.6}>
              <span style={{ color: COLORS.accent }}>preciso</span>
            </Pop>
          </div>
        </Center>
      </Layer>
      {/* eye ghost anticipating the next scene, far behind */}
      <Layer depth={0.5}>
        <Center
          style={{
            opacity: iv(f, [14, 18], [0, 0.22], LINEAR),
            filter: "blur(6px)",
          }}
        >
          <EyeIcon size={320} color={COLORS.gray} />
        </Center>
      </Layer>
    </Rig>
  );
};
