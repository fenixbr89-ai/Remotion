import React from "react";
import { AbsoluteFill, Easing, random, Sequence, useCurrentFrame } from "remotion";
import { Bokeh, IN, IO, Layer, LIN, OUT, Orbit, Rig } from "../camera";
import { Dollar3D } from "../Coin3D";
import {
  Center,
  CircleReveal,
  EASE,
  HalftoneDollar,
  iv,
  LightBg,
  LINEAR,
  Pop,
  TypeOn,
} from "../helpers";
import { BrandMark, GrowthArrow, ShieldIcon, UserIcon } from "../icons";
import { alpha, BRAND, COLORS, FONT } from "../theme";
import { ReelsScreen } from "./Reels";

/* 9 ─ Circle reveal into the brand logo  (11.2s – 12.53s)
 * Camera: zoom-through entry (2.1×), slow settle, then accelerating whip UP. */
export const SceneLogoReveal: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <CircleReveal start={0} dur={9} x="45%" y="56%" maxR={2300}>
      <Rig
        tracks={{
          s: [[3, 2.1], [24, 1, OUT]],
          y: [[25, 0], [37, -170, IN]],
          r: [[3, -2], [20, 0, OUT]],
        }}
      >
        <Layer depth={0.3} bleed={70}>
          <LightBg />
        </Layer>
        <Layer>
          <Center>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
              <div style={{ height: 130 }} />
              <TypeOn
                text={BRAND.name}
                at={1}
                speed={0.7}
                blur={16}
                style={{
                  fontSize: 118,
                  fontWeight: 800,
                  color: COLORS.dark,
                  letterSpacing: -2,
                  marginTop: 10,
                }}
              />
              <div
                style={{
                  fontSize: 24,
                  fontWeight: 600,
                  color: COLORS.accent,
                  letterSpacing: iv(f, [6, 20], [24, 9], EASE),
                  opacity: iv(f, [6, 12], [0, 1], LINEAR),
                  marginTop: 4,
                }}
              >
                {BRAND.tagline}
              </div>
            </div>
          </Center>
        </Layer>
        {/* mark floats in front of the wordmark */}
        <Layer depth={1.2}>
          <Center>
            <div style={{ translate: "0px -95px" }}>
              <BrandMark
                size={130}
                pieceB={iv(f, [3, 8], [0, 1], EASE)}
                pieceA={iv(f, [5, 11], [0, 1], EASE)}
              />
            </div>
          </Center>
        </Layer>
      </Rig>
    </CircleReveal>
  );
};

/* 10 ─ "É especialista em..."  (12.4s – 13.8s)
 * Camera: continues the upward whip (≈330px, decelerating) with a roll kick
 * that settles, holds, then accelerating zoom-out exit. */
export const SceneEspecialista: React.FC = () => {
  const f = useCurrentFrame();
  const dots = f < 17 ? "" : f < 21 ? "." : f < 25 ? ".." : "...";
  return (
    <Rig
      tracks={{
        y: [[2, 340], [27, 0, OUT]],
        r: [[2, 0], [4, 4.2, OUT], [27, 0.5, OUT]],
        s: [[28, 1], [38, 0.5, IN]],
      }}
    >
      <Layer depth={0.3} bleed={70}>
        <LightBg />
      </Layer>
      <Layer>
        <Center>
          <div
            style={{
              display: "flex",
              alignItems: "baseline",
              gap: 16,
              fontSize: 66,
              color: COLORS.dark,
            }}
          >
            <Pop at={0} dur={8} dx={-30} dy={-60} blur={6} stretchY={1.4}>
              <span style={{ fontWeight: 800 }}>É</span>
            </Pop>
            <Pop at={1} dur={9} blur={6} stretchY={1.6} stretch={0.2}>
              <span style={{ position: "relative", fontWeight: 800, display: "inline-block" }}>
                <span
                  style={{
                    position: "absolute",
                    left: -6,
                    top: "16%",
                    height: "72%",
                    width: `${iv(f, [6, 18], [0, 104], Easing.inOut(Easing.cubic))}%`,
                    background: COLORS.accent,
                    borderRadius: 4,
                  }}
                />
                <span style={{ position: "relative" }}>especialista</span>
              </span>
            </Pop>
            <Pop at={3} dur={8} dx={40} dy={60} blur={6} stretchY={1.4}>
              <span style={{ fontWeight: 600 }}>em{dots}</span>
            </Pop>
          </div>
        </Center>
      </Layer>
      <Bokeh
        items={[
          { x: 780, y: 300, d: 300, color: COLORS.accent, o: 0.4 },
          { x: -140, y: 1350, d: 380, color: COLORS.accent, o: 0.3 },
        ]}
        drift={[0, -1.4]}
      />
    </Rig>
  );
};


/* 11 ─ Phone mockups: Faturas → Motion Design → Reels  (13.7s – 15.83s) */
const PHONE_W = 560;
const PHONE_H = 1130;

const Phone: React.FC<{ children: React.ReactNode; style?: React.CSSProperties }> = ({
  children,
  style,
}) => (
  <div
    style={{
      width: PHONE_W,
      height: PHONE_H,
      borderRadius: 78,
      background: "#0A0A0F",
      padding: 14,
      boxShadow: "0 50px 90px rgba(0,0,0,0.25), inset 0 0 0 3px #2A2A33",
      position: "relative",
      ...style,
    }}
  >
    <div
      style={{
        width: "100%",
        height: "100%",
        borderRadius: 66,
        overflow: "hidden",
        position: "relative",
        background: COLORS.white,
      }}
    >
      {children}
      <div
        style={{
          position: "absolute",
          top: 22,
          left: "50%",
          translate: "-50% 0",
          width: 150,
          height: 42,
          borderRadius: 21,
          background: "#0A0A0F",
        }}
      />
    </div>
  </div>
);

const FaturasScreen: React.FC = () => (
  <AbsoluteFill
    style={{
      fontFamily: FONT,
      background: `linear-gradient(180deg, ${COLORS.white}, ${alpha(COLORS.accent, 0.06)})`,
      alignItems: "center",
      paddingTop: 170,
    }}
  >
    <div style={{ fontSize: 46, color: COLORS.gray, fontWeight: 600 }}>Gera</div>
    <div style={{ fontSize: 84, color: COLORS.accent, fontWeight: 800, lineHeight: 1 }}>
      Faturas
    </div>
    <div
      style={{
        marginTop: 50,
        width: 420,
        borderRadius: 22,
        background: COLORS.white,
        boxShadow: "0 10px 40px rgba(0,0,0,0.08)",
        padding: 30,
        textAlign: "left",
      }}
    >
      <div style={{ fontSize: 24, fontWeight: 700, color: COLORS.dark }}>
        Fatura Gerada{" "}
        <span style={{ color: COLORS.accent }}>●</span>
      </div>
      <div style={{ fontSize: 18, color: COLORS.gray, marginTop: 18 }}>Fatura #1287</div>
      <div style={{ fontSize: 44, fontWeight: 700, color: COLORS.dark, marginTop: 6 }}>
        R$ 2.980,00
      </div>
      <div style={{ fontSize: 18, color: COLORS.gray, marginTop: 14 }}>Vencimento</div>
      <div style={{ fontSize: 18, color: COLORS.gray }}>15/06/2026</div>
      <div style={{ height: 10, width: "80%", background: alpha(COLORS.gray, 0.5), borderRadius: 5, marginTop: 26 }} />
      <div style={{ height: 10, width: "55%", background: alpha(COLORS.gray, 0.5), borderRadius: 5, marginTop: 12 }} />
    </div>
  </AbsoluteFill>
);

const LeadsScreen: React.FC = () => {
  const t = useCurrentFrame();
  return (
  <AbsoluteFill
    style={{
      fontFamily: FONT,
      background: alpha(COLORS.accent, 0.08),
      overflow: "hidden",
    }}
  >
    {/* blurred floating circles */}
    {[
      [60, 40, 220],
      [280, 30, 240],
      [380, 560, 180],
    ].map(([x, y, d], i) => (
      <div
        key={i}
        style={{
          position: "absolute",
          left: x + Math.sin((t + i * 10) / 8) * 20,
          top: y + Math.cos((t + i * 10) / 9) * 20,
          width: d,
          height: d,
          borderRadius: "50%",
          border: `44px solid ${alpha(COLORS.accent, 0.35)}`,
          filter: "blur(6px)",
        }}
      />
    ))}
    <div style={{ position: "absolute", left: 50, top: 450 }}>
      <div style={{ fontSize: 40, color: COLORS.dark, fontWeight: 400 }}>
        <TypeOn text="↘ Acompanhe" at={4} speed={1} blur={6} />
      </div>
      <div style={{ fontSize: 52, fontWeight: 700, color: COLORS.accent, lineHeight: 1.1 }}>
        <Pop at={8} dur={8} dx={-80} blur={8}>
          Seus
        </Pop>{" "}
        <Pop at={11} dur={8} dx={-60} blur={8} style={{ color: alpha(COLORS.accent, 0.7) }}>
          Leads
        </Pop>
      </div>
    </div>
    <div style={{ position: "absolute", left: 60, top: 640, display: "flex" }}>
      {[0, 1].map((i) => (
        <Pop key={i} at={3 + i * 3} dur={10} dx={260} blur={8} style={{ marginLeft: i ? -60 : 0 }}>
          <div
            style={{
              width: 220 - i * 30,
              height: 220 - i * 30,
              borderRadius: "50%",
              background: COLORS.accent,
              border: `8px solid ${COLORS.white}`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <UserIcon size={110 - i * 20} color={COLORS.white} />
          </div>
        </Pop>
      ))}
    </div>
  </AbsoluteFill>
  );
};

const Stripe: React.FC<{ top: boolean; f: number }> = ({ top, f }) => {
  const p = iv(f, [0, 10], [0, 1], EASE);
  const clip = top
    ? `polygon(0% 0%, ${100 * p}% 0%, ${100 * p}% ${1.2 * p}%, 0% ${3.2}%)`
    : `polygon(${100 - 100 * p}% 100%, 100% 100%, 100% ${96.6}%, ${100 - 100 * p}% ${98.8 + (1 - p)}%)`;
  return <AbsoluteFill style={{ backgroundColor: COLORS.accent, clipPath: clip }} />;
};

/* Camera (measured): the phone SLAMS in (2.4× → 1 with an accelerating curve),
 * then handheld micro-shake, a slow push-in tilting up, and an accelerating
 * whip LEFT into the next scene. Added: a gentle 3D yaw on the phone. */
export const ScenePhones: React.FC = () => {
  const f = useCurrentFrame();
  const screen = f < 10 ? 0 : f < 32 ? 1 : 2;
  const titles = [
    null,
    { a: "Motion", b: "Design", at: 10 },
    { a: "Reels", b: "Dinâmicos", at: 32 },
  ];
  const title = titles[screen];
  return (
    <Rig
      tracks={{
        s: [[2, 2.4], [9, 1, IN], [27, 1, LIN], [44, 1.1, IO]],
        y: [[27, 0], [44, -80, IO], [61, -100, LIN]],
        x: [[45, 0], [61, -170, IN]],
        // 3D orbit around the phone (refs 2 + 3)
        ry: [[2, -30], [20, 10, OUT], [44, -8, IO]],
        rx: [[2, 14], [20, 0, OUT]],
      }}
      shake={[10, 27, 1.6]}
      dof={5}
    >
      <Layer depth={0.3} bleed={70}>
        <LightBg />
      </Layer>
      {/* accent stripes live on the background plane */}
      <Layer depth={0.6} bleed={10}>
        <Stripe top f={f - 8} />
        <Stripe top={false} f={f - 8} />
      </Layer>
      <Layer>
        {title ? (
          <AbsoluteFill style={{ alignItems: "center", top: 280, fontFamily: FONT }}>
            <div
              key={title.a}
              style={{
                display: "flex",
                gap: 16,
                fontSize: 64,
                fontWeight: 800,
                opacity: screen === 1 ? iv(f, [26, 31], [1, 0.2], LINEAR) : 1,
              }}
            >
              <Pop at={title.at} dur={8} dx={-60} blur={10}>
                <span style={{ color: COLORS.accent }}>{title.a}</span>
              </Pop>
              <Pop at={title.at + 3} dur={8} dx={-40} blur={10}>
                <span style={{ color: COLORS.dark }}>{title.b}</span>
              </Pop>
            </div>
          </AbsoluteFill>
        ) : null}
      </Layer>
      {/* phone slightly closer to the lens than the title */}
      <Layer depth={1.12}>
        <AbsoluteFill
          style={{
            alignItems: "center",
            top: screen === 0 ? 330 : 410,
            opacity: iv(f, [2, 4], [0, 1], LINEAR),
          }}
        >
          <Phone>
            {screen === 0 ? <FaturasScreen /> : null}
            <Sequence from={10} durationInFrames={22}>
              <LeadsScreen />
            </Sequence>
            <Sequence from={32}>
              <ReelsScreen />
            </Sequence>
          </Phone>
        </AbsoluteFill>
      </Layer>
      <Bokeh
        items={[
          { x: -200, y: 300, d: 420, color: COLORS.accent, o: 0.5 },
          { x: 860, y: 1500, d: 360, color: COLORS.accent, o: 0.4 },
        ]}
        depth={2.5}
        drift={[0, -1.2]}
      />
    </Rig>
  );
};

/* 12a ─ "Desenvolvidos para ↗"  (15.73s – 16.6s)
 * Camera: continues the leftward whip (decelerating) with a small roll,
 * then accelerating zoom-out. */
export const SceneDesenvolvidos: React.FC = () => {
  const f = useCurrentFrame();
  const text = "Desenvolvidos para";
  return (
    <Rig
      tracks={{
        x: [[4, 140], [18, 0, OUT]],
        r: [[4, 2.1], [10, 0, OUT]],
        s: [[18, 1], [25, 0.55, IN]],
      }}
    >
      <Layer depth={0.3} bleed={70}>
        <LightBg />
      </Layer>
      <Layer>
        <Center>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <TypeOn
              text={text}
              at={0}
              speed={0.7}
              blur={4}
              style={{ fontSize: 48, fontWeight: 700 }}
              letterStyle={(i) => ({
                color: f - i * 0.7 < 5 ? COLORS.accent : COLORS.dark,
              })}
            />
            <Pop at={10} dur={6} dx={-20} blur={6}>
              <GrowthArrow size={56} />
            </Pop>
          </div>
        </Center>
      </Layer>
    </Rig>
  );
};


/* 12b ─ "Aumentar a ↗ Conversão" with spinning 3D $  (16.5s – 18.03s) */
const Scramble: React.FC<{ text: string; at: number; speed: number }> = ({
  text,
  at,
  speed,
}) => {
  const f = useCurrentFrame();
  const n = Math.floor(iv(f, [at, at + text.length * speed], [0, text.length], LINEAR));
  const chars = "abcdefghijklmnopqrstuvwxyzãç";
  const shown =
    text.slice(0, n) +
    (n < text.length && f >= at
      ? chars[Math.floor(random(`s${f}`) * chars.length)]
      : "");
  return <>{shown}</>;
};

/* Camera (measured): zoom-through entry (1.8×) sinking down into place, a slow
 * continuous ROLL (~+6°) while holding, then accelerating zoom-out.
 * Strong parallax: halftone $ far back, text, small coin, big coin at the lens. */
export const SceneConversao: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Rig
      tracks={{
        s: [[3, 1.8], [19, 1, OUT], [35, 0.97, LIN], [46, 0.6, IN]],
        y: [[3, -85], [19, 0, OUT]],
        r: [[3, -2], [36, 5, LIN]],
        // rack focus: big coin at the lens is sharp first, then the words
        fd: [[3, 1.6], [10, 1.6], [22, 1, IO]],
      }}
      dof={5}
    >
      <Layer depth={0.3} bleed={70}>
        <LightBg />
      </Layer>
      <Layer depth={0.5}>
        <HalftoneDollar size={900} x={-160} y={1000} rot={-10} opacity={0.16} />
        <HalftoneDollar size={700} x={600} y={-120} rot={10} opacity={0.12} />
      </Layer>
      <Layer depth={0.85}>
        <div style={{ position: "absolute", left: 90, top: 190 }}>
          <Dollar3D size={240} rotY={f * 6 + 20} rotZ={-8} glow={0.5} />
        </div>
      </Layer>
      <Layer>
        <Center>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-start",
              translate: "0px -60px",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <span style={{ fontSize: 64, fontWeight: 700, color: COLORS.dark }}>
                <TypeOn text="Aumentar a" at={1} speed={0.6} blur={8} />
              </span>
              <Pop at={6} dur={8} dx={-40} dy={30} blur={8}>
                <GrowthArrow size={88} />
              </Pop>
            </div>
            <div
              style={{
                fontSize: 124,
                fontWeight: 800,
                color: COLORS.accent,
                lineHeight: 1,
                marginTop: -6,
                textShadow: `0 6px 30px ${alpha(COLORS.accent, 0.25)}`,
              }}
            >
              <Scramble text="Conversão" at={4} speed={1.6} />
            </div>
          </div>
        </Center>
      </Layer>
      <Layer depth={1.6}>
        <div style={{ position: "absolute", left: 600, top: 1060 }}>
          <Dollar3D size={560} rotY={-25 + Math.sin(f / 12) * 15} rotZ={6} glow={0.7} />
        </div>
      </Layer>
    </Rig>
  );
};

/* 13 ─ Shield "Fortalecer Sua Marca"  (17.93s – 19.57s)
 * Camera: zoom-through entry (1.75×) rising into place with a small roll,
 * then an accelerating whip UP. */
export const SceneFortalecer: React.FC = () => {
  const f = useCurrentFrame();
  const grayP = iv(f, [0, 6], [0, 1], LINEAR);
  return (
    <Rig
      tracks={{
        s: [[5, 1.75], [27, 1, OUT], [35, 0.985, LIN]],
        y: [[5, 90], [27, 0, OUT], [35, 0, LIN], [47, -170, IN]],
        r: [[5, 2], [27, 0, OUT]],
      }}
    >
      <Layer depth={0.3} bleed={70}>
        <LightBg />
      </Layer>
      {/* small orbs orbiting the shield */}
      <Layer depth={0.9}>
        <Orbit
          count={6}
          rx={470}
          ry={200}
          speed={-2.6}
          tilt={10}
          appear={6}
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
      {/* ring sits behind the shield */}
      <Layer depth={0.8}>
        <Center>
          <div
            style={{
              width: 620,
              height: 620,
              borderRadius: "50%",
              border: `6px solid ${COLORS.accent}`,
              scale: iv(f, [3, 16, 49], [0.4, 1, 1.08], EASE),
              opacity: iv(f, [3, 7], [0, 1], LINEAR),
            }}
          />
        </Center>
      </Layer>
      <Layer>
        <Center>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              translate: "0px -30px",
            }}
          >
            <div
              style={{
                scale: iv(f, [0, 10], [1.6, 1], EASE),
                filter: `grayscale(${1 - grayP}) blur(${iv(f, [0, 7], [12, 0], LINEAR)}px)`,
                opacity: iv(f, [0, 3], [0, 1], LINEAR),
              }}
            >
              <ShieldIcon size={190} />
            </div>
            <Pop at={4} dur={8} blur={8} dy={20}>
              <span style={{ fontSize: 48, fontWeight: 700, color: COLORS.dark }}>Fortalecer</span>
            </Pop>
            <div style={{ display: "flex", gap: 22, marginTop: -10 }}>
              <Pop at={3} dur={9} dx={-200} dy={50} blur={10} scaleFrom={1.3}>
                <span style={{ fontSize: 100, fontWeight: 800, color: COLORS.accent }}>Sua</span>
              </Pop>
              <Pop at={7} dur={9} dx={-120} blur={10}>
                <span style={{ fontSize: 100, fontWeight: 800, color: COLORS.accent }}>Marca</span>
              </Pop>
            </div>
          </div>
        </Center>
      </Layer>
    </Rig>
  );
};
