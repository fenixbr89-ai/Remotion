import React from "react";
import { AbsoluteFill, Easing, random, useCurrentFrame } from "remotion";
import {
  AccentBg,
  Center,
  EASE,
  EASE_IN,
  Exit,
  iv,
  LightBg,
  LINEAR,
  Pop,
  TypeOn,
} from "../helpers";
import {
  BrandMark,
  DollarCircle,
  GrowthArrow,
  HandCursor,
  MoneyBag,
  PaperPlane,
} from "../icons";
import { alpha, BRAND, COLORS, FONT, ON_ACCENT } from "../theme";

/* 14 ─ "Sua Empresa na frente da concorrência" + big outlined 1  (19.47s – 22.1s) */
const HighlightCard: React.FC<{ typed: number }> = ({ typed }) => (
  <div
    style={{
      width: 600,
      height: 150,
      borderRadius: 24,
      background: COLORS.accent,
      display: "flex",
      alignItems: "center",
      gap: 22,
      padding: "0 26px",
      boxShadow: `0 20px 50px ${alpha(COLORS.accent, 0.35)}`,
      fontFamily: FONT,
    }}
  >
    <div
      style={{
        width: 100,
        height: 100,
        borderRadius: 20,
        background: COLORS.dark,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexShrink: 0,
      }}
    >
      <BrandMark size={62} color={COLORS.white} />
    </div>
    <div style={{ color: ON_ACCENT, overflow: "hidden", whiteSpace: "nowrap" }}>
      <div style={{ fontSize: 50, fontWeight: 800, lineHeight: 1 }}>
        {"Sua Empresa".slice(0, Math.ceil(11 * typed))}
      </div>
      <div style={{ fontSize: 24, fontWeight: 400, marginTop: 6 }}>
        {"na frente da concorrência".slice(0, Math.ceil(25 * typed))}
      </div>
    </div>
  </div>
);

const GrayItem: React.FC = () => (
  <div
    style={{
      width: 500,
      height: 112,
      borderRadius: 18,
      background: "#D9DDE4",
      display: "flex",
      alignItems: "center",
      gap: 18,
      padding: "0 20px",
      fontFamily: FONT,
      boxShadow: "0 6px 16px rgba(0,0,0,0.06)",
    }}
  >
    <div style={{ width: 64, height: 64, borderRadius: 14, background: "#B5BBC6" }} />
    <div>
      <div style={{ fontSize: 38, fontWeight: 700, color: "#4A5060" }}>Concorrência</div>
      <div style={{ width: 210, height: 8, borderRadius: 4, background: "#B5BBC6", marginTop: 6 }} />
    </div>
  </div>
);

export const SceneSuaEmpresa: React.FC = () => {
  const f = useCurrentFrame();
  const enter = iv(f, [0, 16], [0, 1], EASE);
  const p2 = iv(f, [36, 44], [0, 1], EASE);
  const scroll = iv(f, [0, 36], [260, -40], Easing.out(Easing.quad));
  return (
    <AbsoluteFill>
      <LightBg />
      <AbsoluteFill
        style={{
          scale: iv(f, [36, 79], [1.12, 0.96], Easing.out(Easing.quad)),
          translate: `${iv(f, [72, 79], [0, -200], EASE_IN)}px 0px`,
          filter: `blur(${iv(f, [71, 79], [0, 16], LINEAR)}px)`,
          opacity: iv(f, [72, 79], [1, 0], LINEAR),
        }}
      >
        {/* big outlined "1" */}
        <Center>
          <svg
            width={980}
            height={1400}
            viewBox="0 0 98 140"
            style={{ position: "absolute", translate: "60px 40px" }}
          >
            <path
              d="M30 6 L64 6 L64 118 L86 118 L86 136 L22 136 L22 118 L42 118 L42 34 C38 40 30 44 18 44 L18 26 C26 24 30 18 30 6 Z"
              fill="none"
              stroke={COLORS.accent}
              strokeWidth={0.45}
              pathLength={1}
              strokeDasharray="1 1"
              strokeDashoffset={iv(f, [38, 62], [1, 0], Easing.inOut(Easing.cubic))}
            />
          </svg>
        </Center>
        {/* particles burst */}
        <Center>
          {new Array(36).fill(0).map((_, i) => {
            const a = random(`a${i}`) * Math.PI * 2;
            const d = 120 + random(`d${i}`) * 520;
            const p = iv(f, [37, 60], [0, 1], Easing.out(Easing.cubic));
            const s = 4 + random(`s${i}`) * 10;
            return (
              <div
                key={i}
                style={{
                  position: "absolute",
                  width: s,
                  height: s,
                  borderRadius: 2,
                  background: COLORS.accent,
                  translate: `${Math.cos(a) * d * p}px ${Math.sin(a) * d * p}px`,
                  opacity: f < 37 ? 0 : iv(f, [37, 40, 62], [0, 1, 0], LINEAR),
                  rotate: `${p * 180}deg`,
                }}
              />
            );
          })}
        </Center>
        <Center>
          <div
            style={{
              position: "relative",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              translate: `${(1 - enter) * 300}px ${(1 - enter) * 380 + p2 * -40}px`,
              scale: 0.55 + enter * 0.45 - p2 * 0.15,
              filter: `blur(${iv(f, [0, 8], [12, 0], LINEAR)}px)`,
              opacity: iv(f, [0, 4], [0, 1], LINEAR),
            }}
          >
            <div style={{ position: "relative", height: 150 }}>
              <div style={{ position: "absolute", top: 150, left: 50, height: 760, overflow: "hidden", opacity: 1 - p2 }}>
                <div style={{ display: "flex", flexDirection: "column", gap: 18, translate: `0px ${scroll}px` }}>
                  {[0, 1, 2, 3, 4, 5].map((i) => (
                    <GrayItem key={i} />
                  ))}
                </div>
              </div>
              <div style={{ rotate: `${iv(f, [36, 40, 50], [0, -7, 0], EASE)}deg`, position: "relative", zIndex: 2 }}>
                <HighlightCard typed={iv(f, [4, 22], [0.3, 1], LINEAR)} />
              </div>
              <div style={{ position: "absolute", right: 60, top: -50, zIndex: 3, opacity: 1 - p2 }}>
                <HandCursor size={78} pressed={iv(f, [4, 8], [0, 1], LINEAR)} />
              </div>
            </div>
          </div>
        </Center>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* 15 ─ "Solicite um Orçamento"  (22.0s – 23.4s) */
const DashedDraw: React.FC<{ d: string; p: number; id: string }> = ({ d, p, id }) => (
  <>
    <defs>
      <mask id={id}>
        <path d={d} stroke="#fff" strokeWidth={14} fill="none" pathLength={1} strokeDasharray={`${p} 1`} />
      </mask>
    </defs>
    <path
      d={d}
      stroke={COLORS.accent}
      strokeWidth={5}
      fill="none"
      strokeDasharray="18 16"
      strokeLinecap="round"
      mask={`url(#${id})`}
    />
  </>
);

export const SceneSolicite: React.FC = () => {
  const f = useCurrentFrame();
  const p = iv(f, [2, 22], [0, 1], Easing.inOut(Easing.quad));
  const word = "Orçamento";
  const n = Math.floor(iv(f, [4, 18], [0, word.length], LINEAR));
  const chars = "abcdefghijklmnopq";
  const shownWord = word.slice(0, n) + (n < word.length && f >= 4 ? chars[Math.floor(random(`o${f}`) * chars.length)] : "");
  const dots = Math.floor(iv(f, [5, 18], [1, 8], LINEAR));
  return (
    <AbsoluteFill>
      <LightBg />
      <AbsoluteFill
        style={{
          scale: iv(f, [0, 10, 42], [1.2, 1.02, 0.98], EASE),
          filter: `blur(${iv(f, [0, 4], [10, 0], LINEAR) + iv(f, [32, 40], [0, 14], LINEAR)}px)`,
          opacity: iv(f, [0, 3], [0, 1], LINEAR) * iv(f, [34, 41], [1, 0], LINEAR),
        }}
      >
        <svg width={1080} height={1920} style={{ position: "absolute" }}>
          <DashedDraw id="pathTop" d="M300 520 C420 680 700 700 1080 470" p={p} />
          <DashedDraw
            id="pathBottom"
            d="M60 1100 C120 1400 420 1300 520 1520 C600 1720 360 1820 340 1650 C320 1500 640 1420 860 1330"
            p={p}
          />
        </svg>
        <Center>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", translate: "0px -60px" }}>
            <div style={{ display: "flex", alignItems: "flex-start", gap: 10 }}>
              <Pop at={0} dur={7} dy={-30} blur={10}>
                <span style={{ fontSize: 64, fontWeight: 700, color: COLORS.dark }}>Solicite</span>
              </Pop>
              <Pop at={2} dur={7} dx={30} dy={-30} blur={10}>
                <span style={{ fontSize: 50, fontWeight: 700, color: COLORS.dark }}>um</span>
              </Pop>
            </div>
            <div style={{ fontSize: 104, fontWeight: 800, color: COLORS.accent, lineHeight: 1, marginTop: -6, minHeight: 104 }}>
              {shownWord}
            </div>
            <Pop at={1} dur={9} blur={10} scaleFrom={0.6} style={{ marginTop: 40 }}>
              <div
                style={{
                  height: 120,
                  borderRadius: 60,
                  background: COLORS.accent,
                  display: "flex",
                  alignItems: "center",
                  padding: "0 14px",
                  gap: 16,
                }}
              >
                <div style={{ width: 90, height: 90, borderRadius: 45, background: COLORS.dark, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <BrandMark size={52} color={COLORS.white} />
                </div>
                <div style={{ fontSize: 40, fontWeight: 800, color: COLORS.dark, letterSpacing: 4, minWidth: 40 }}>
                  {"·".repeat(dots)}
                </div>
                <div style={{ scale: `${1 - iv(f, [16, 19, 23], [0, 0.12, 0], LINEAR)}` }}>
                  <DollarCircle size={90} />
                </div>
              </div>
            </Pop>
          </div>
        </Center>
        {/* cursor */}
        <div
          style={{
            position: "absolute",
            left: iv(f, [0, 16], [820, 640], EASE),
            top: iv(f, [0, 16], [1180, 1000], EASE),
            opacity: iv(f, [0, 4], [0, 1], LINEAR),
          }}
        >
          <HandCursor size={90} pressed={iv(f, [16, 19, 23], [0, 1, 0], LINEAR)} />
        </div>
        {/* paper plane */}
        <div
          style={{
            position: "absolute",
            left: iv(f, [0, 42], [660, 720], LINEAR),
            top: iv(f, [0, 42], [1230, 1180], LINEAR),
            scale: iv(f, [0, 8], [0.5, 1], EASE),
            opacity: iv(f, [0, 4], [0, 1], LINEAR),
          }}
        >
          <PaperPlane size={150} />
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* 16 ─ "E comece a vender mais" in a ring  (23.13s – 25.0s) */
export const SceneComece: React.FC = () => {
  const f = useCurrentFrame();
  const words = [
    { w: "E", at: 4 },
    { w: "comece", at: 7 },
    { w: "a", at: 12 },
    { w: "vender", at: 15 },
    { w: "mais", at: 20 },
  ];
  return (
    <AbsoluteFill style={{ opacity: iv(f, [0, 7], [0, 1], LINEAR) }}>
      <AccentBg />
      <Exit at={42} dur={10} to={0.25} blur={6}>
        <Center>
          <div
            style={{
              position: "absolute",
              width: 900,
              height: 900,
              borderRadius: "50%",
              border: `4px solid ${alpha(COLORS.white, 0.9)}`,
              scale: iv(f, [4, 16, 56], [0.45, 0.95, 1.05], EASE),
              opacity: iv(f, [4, 8], [0, 1], LINEAR),
            }}
          />
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
            <div
              style={{
                scale: iv(f, [3, 10], [1.8, 1], EASE),
                opacity: iv(f, [3, 6], [0, 1], LINEAR),
                filter: `blur(${iv(f, [3, 9], [10, 0], LINEAR)}px)`,
              }}
            >
              <MoneyBag size={100} color={ON_ACCENT} />
            </div>
            <div style={{ display: "flex", gap: 14, alignItems: "baseline", marginTop: 6 }}>
              {words.map((w) => (
                <Pop key={w.w} at={w.at} dur={8} dx={50} blur={8}>
                  <span
                    style={{
                      fontSize: 60,
                      fontWeight: 700,
                      color: f - w.at < 6 ? alpha(COLORS.white, 0.85) : ON_ACCENT,
                    }}
                  >
                    {w.w}
                  </span>
                </Pop>
              ))}
            </div>
          </div>
        </Center>
      </Exit>
    </AbsoluteFill>
  );
};

/* 17 ─ "Com criativos de"  (24.93s – 25.93s) */
export const SceneComCriativos: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <AccentBg />
      <Exit at={22} dur={7} to={0.6} blur={6}>
        <Center>
          <div style={{ display: "flex", gap: 16, fontSize: 64, fontWeight: 700 }}>
            <Pop at={0} dur={6} dx={-160} blur={10} stretch={0.5}>
              <span style={{ color: ON_ACCENT }}>Com</span>
            </Pop>
            <Pop at={2} dur={9} dx={-20} blur={6}>
              <span style={{ color: f < 9 ? alpha(COLORS.white, 0.7) : ON_ACCENT }}>criativos</span>
            </Pop>
            <Pop at={9} dur={8} dx={-20} blur={6}>
              <span style={{ color: f < 15 ? alpha(COLORS.white, 0.7) : ON_ACCENT }}>de</span>
            </Pop>
          </div>
        </Center>
      </Exit>
    </AbsoluteFill>
  );
};

/* 18 ─ "Alta conversão" ring  (25.9s – 27.0s) */
export const SceneAltaConversao: React.FC = () => {
  const f = useCurrentFrame();
  const flicker = f < 4 ? COLORS.white : f < 7 ? COLORS.white : f < 10 ? alpha(COLORS.white, 0.6) : ON_ACCENT;
  return (
    <AbsoluteFill>
      <AccentBg />
      <AbsoluteFill
        style={{
          opacity: iv(f, [24, 31], [1, 0], LINEAR),
          filter: `blur(${iv(f, [25, 31], [0, 8], LINEAR)}px)`,
        }}
      >
        <Center
          style={{
            scale: iv(f, [0, 7, 33], [1.6, 1, 0.95], EASE),
            filter: `blur(${iv(f, [0, 5], [10, 0], LINEAR)}px)`,
          }}
        >
          <div
            style={{
              position: "absolute",
              width: 620,
              height: 620,
              borderRadius: "50%",
              border: `4px solid ${alpha(COLORS.white, 0.9)}`,
              scale: iv(f, [0, 10, 33], [0.8, 1, 1.06], EASE),
            }}
          />
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", lineHeight: 0.9 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <span style={{ fontSize: 112, fontWeight: 800, color: ON_ACCENT }}>Alta</span>
              <GrowthArrow size={84} color={ON_ACCENT} />
            </div>
            <span style={{ fontSize: 112, fontWeight: 800, color: flicker }}>conversão</span>
          </div>
        </Center>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* 19 ─ Logo build outro  (26.97s – 31.67s) */
export const SceneOutro: React.FC = () => {
  const f = useCurrentFrame();
  const lines = iv(f, [2, 6, 10, 13], [0, 1, 1, 0], LINEAR);
  const textIn = iv(f, [42, 52], [0, 1], EASE);
  return (
    <AbsoluteFill>
      <AccentBg />
      {/* subtle dotted texture */}
      <AbsoluteFill
        style={{
          backgroundImage: `radial-gradient(${alpha(COLORS.dark, 0.06)} 1.5px, transparent 2px)`,
          backgroundSize: "18px 18px",
          opacity: iv(f, [20, 40], [0, 1], LINEAR),
        }}
      />
      <AbsoluteFill style={{ opacity: iv(f, [108, 138], [1, 0], LINEAR) }}>
        <Center>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              translate: `0px ${iv(f, [0, 141], [10, -10], LINEAR)}px`,
              scale: iv(f, [0, 141], [1.04, 1], LINEAR),
            }}
          >
            <div style={{ position: "relative", translate: `0px ${-20 * textIn}px` }}>
              {/* build lines */}
              <div style={{ position: "absolute", left: 40, top: 20, width: 6, height: 60, background: ON_ACCENT, opacity: lines, scale: `1 ${lines}` }} />
              <div style={{ position: "absolute", left: 80, top: 50, width: 6, height: 60, background: ON_ACCENT, opacity: lines, scale: `1 ${lines}` }} />
              <BrandMark
                size={150}
                color={ON_ACCENT}
                pieceB={iv(f, [8, 16], [0, 1], EASE)}
                pieceA={iv(f, [12, 24], [0, 1], EASE)}
              />
            </div>
            <div
              style={{
                height: 130,
                display: "flex",
                alignItems: "center",
                fontFamily: FONT,
              }}
            >
              <TypeOn
                text={BRAND.name}
                at={42}
                speed={1}
                blur={10}
                style={{ fontSize: 110, fontWeight: 800, color: ON_ACCENT, letterSpacing: -2 }}
              />
            </div>
            <div
              style={{
                fontSize: 24,
                fontWeight: 600,
                color: ON_ACCENT,
                letterSpacing: iv(f, [52, 70], [22, 9], EASE),
                opacity: iv(f, [52, 60], [0, 1], LINEAR),
                filter: `blur(${iv(f, [52, 60], [6, 0], LINEAR)}px)`,
              }}
            >
              {BRAND.tagline}
            </div>
          </div>
        </Center>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
