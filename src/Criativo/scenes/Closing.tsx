import React from "react";
import { AbsoluteFill, Easing, random, useCurrentFrame } from "remotion";
import { Bokeh, IN, IO, Layer, LIN, OUT, Rig } from "../camera";
import {
  AccentBg,
  Center,
  EASE,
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
import { alpha, BRAND, COLORS, FONT } from "../theme";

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
    <div style={{ color: COLORS.onAccent, overflow: "hidden", whiteSpace: "nowrap" }}>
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

/* Camera (measured): continues the upward whip and PUSHES IN (0.62× → 1) with a
 * -9° roll settle; when the competitors vanish it "bounces" (fast zoom-out to
 * 0.66, punch back in with a roll wobble), drifts, then an accelerating
 * push-in exit. Parallax: outlined "1" far back, card + particles up front. */
export const SceneSuaEmpresa: React.FC = () => {
  const f = useCurrentFrame();
  const p2 = iv(f, [36, 44], [0, 1], EASE);
  const scroll = iv(f, [0, 36], [260, -40], Easing.out(Easing.quad));
  return (
    <AbsoluteFill style={{ opacity: iv(f, [75, 79], [1, 0], LINEAR) }}>
      <Rig
        tracks={{
          s: [[5, 0.62], [34, 1, OUT], [39, 0.66, IN], [44, 0.9, OUT], [52, 0.79, IO], [59, 0.82, IO], [65, 0.82, LIN], [79, 1.25, IN]],
          y: [[5, 380], [34, 0, OUT]],
          x: [[5, 90], [34, 0, OUT]],
          r: [[5, -9], [22, 0, OUT], [39, 0, LIN], [41, -4, OUT], [44, 0.5, IO], [52, -2, IO], [60, 0, IO]],
          // the list arrives as a plane lying back in 3D, then stands up (ref 3)
          rx: [[5, 30], [30, 0, OUT]],
          ry: [[5, -12], [30, 0, OUT]],
        }}
        dof={4}
      >
        <Layer depth={0.3} bleed={80}>
          <LightBg />
        </Layer>
        {/* big outlined "1" — far plane */}
        <Layer depth={0.7}>
          <Center>
            <svg width={980} height={1400} viewBox="0 0 98 140" style={{ translate: "60px 40px" }}>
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
        </Layer>
        {/* competitor list */}
        <Layer>
          <Center>
            <div style={{ position: "relative", width: 600, height: 150, translate: "0px -60px" }}>
              <div
                style={{
                  position: "absolute",
                  top: 150,
                  left: 50,
                  height: 760,
                  overflow: "hidden",
                  opacity: 1 - p2,
                }}
              >
                <div style={{ display: "flex", flexDirection: "column", gap: 18, translate: `0px ${scroll}px` }}>
                  {[0, 1, 2, 3, 4, 5].map((i) => (
                    <GrayItem key={i} />
                  ))}
                </div>
              </div>
            </div>
          </Center>
        </Layer>
        {/* your company card — slightly in front */}
        <Layer depth={1.1}>
          <Center>
            <div
              style={{
                translate: "0px -60px",
                rotate: `${iv(f, [36, 40, 50], [0, -7, 0], EASE)}deg`,
                opacity: iv(f, [3, 6], [0, 1], LINEAR),
              }}
            >
              <HighlightCard typed={iv(f, [4, 22], [0.3, 1], LINEAR)} />
            </div>
          </Center>
        </Layer>
        {/* particles + cursor right at the lens */}
        <Layer depth={1.4}>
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
                    translate: `${Math.cos(a) * d * p}px ${Math.sin(a) * d * p - 60}px`,
                    opacity: f < 37 ? 0 : iv(f, [37, 40, 62], [0, 1, 0], LINEAR),
                    rotate: `${p * 180}deg`,
                  }}
                />
              );
            })}
            <div style={{ position: "absolute", translate: "200px -120px", opacity: 1 - p2 }}>
              <HandCursor size={78} pressed={iv(f, [4, 8], [0, 1], LINEAR)} />
            </div>
          </Center>
        </Layer>
      </Rig>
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

/* Camera (measured): lands with a jolt (roll wobble + small drop), holds,
 * then an accelerating whip UP while the accent color floods in. */
export const SceneSolicite: React.FC = () => {
  const f = useCurrentFrame();
  const p = iv(f, [2, 22], [0, 1], Easing.inOut(Easing.quad));
  const word = "Orçamento";
  const n = Math.floor(iv(f, [4, 18], [0, word.length], LINEAR));
  const chars = "abcdefghijklmnopq";
  const shownWord =
    word.slice(0, n) +
    (n < word.length && f >= 4 ? chars[Math.floor(random(`o${f}`) * chars.length)] : "");
  const dots = Math.floor(iv(f, [5, 18], [1, 8], LINEAR));
  return (
    <AbsoluteFill style={{ opacity: iv(f, [0, 3], [0, 1], LINEAR) * iv(f, [36, 41], [1, 0], LINEAR) }}>
      <Rig
        tracks={{
          s: [[0, 1.15], [8, 1, OUT]],
          y: [[5, -55], [14, 0, OUT], [28, -40, LIN], [40, -180, IN]],
          r: [[5, 0], [7, -4, OUT], [10, -1.5, IO], [13, -3, IO], [18, 0, OUT]],
        }}
      >
        <Layer depth={0.3} bleed={70}>
          <LightBg />
        </Layer>
        <Layer depth={0.7}>
          <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}>
            <DashedDraw id="pathTop" d="M300 520 C420 680 700 700 1080 470" p={p} />
            <DashedDraw
              id="pathBottom"
              d="M60 1100 C120 1400 420 1300 520 1520 C600 1720 360 1820 340 1650 C320 1500 640 1420 860 1330"
              p={p}
            />
          </svg>
        </Layer>
        <Layer>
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
        </Layer>
        <Layer depth={1.3}>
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
        </Layer>
        <Layer depth={1.5}>
          <div
            style={{
              position: "absolute",
              left: iv(f, [0, 42], [660, 740], LINEAR),
              top: iv(f, [0, 42], [1230, 1170], LINEAR),
              scale: iv(f, [0, 8], [0.5, 1], EASE),
              opacity: iv(f, [0, 4], [0, 1], LINEAR),
            }}
          >
            <PaperPlane size={150} />
          </div>
        </Layer>
      </Rig>
    </AbsoluteFill>
  );
};

/* 16 ─ "E comece a vender mais" in a ring  (23.13s – 25.0s)
 * Camera: zoom-through entry (2.1×) rising into place with a roll kick, a slow
 * roll drift while holding, then accelerating zoom-out with a final roll. */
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
      <Rig
        tracks={{
          s: [[7, 2.1], [25, 1, OUT], [40, 0.98, LIN], [53, 0.4, IN]],
          y: [[7, 90], [25, 0, OUT]],
          r: [[7, 1], [10, -2, IO], [25, 0, OUT], [40, -2.5, LIN], [53, -6, IN]],
        }}
      >
        <Layer depth={0.3} bleed={80}>
          <AccentBg />
        </Layer>
        <Layer depth={0.8}>
          <Center>
            <div
              style={{
                width: 900,
                height: 900,
                borderRadius: "50%",
                border: `4px solid ${alpha(COLORS.white, 0.9)}`,
                scale: iv(f, [4, 16, 56], [0.45, 0.95, 1.05], EASE),
                opacity: iv(f, [4, 8], [0, 1], LINEAR),
              }}
            />
          </Center>
        </Layer>
        <Layer>
          <Center>
            <div style={{ display: "flex", gap: 14, alignItems: "baseline", translate: "0px 50px" }}>
              {words.map((w) => (
                <Pop key={w.w} at={w.at} dur={8} dx={50} blur={8}>
                  <span
                    style={{
                      fontSize: 60,
                      fontWeight: 700,
                      color: f - w.at < 6 ? alpha(COLORS.white, 0.85) : COLORS.onAccent,
                    }}
                  >
                    {w.w}
                  </span>
                </Pop>
              ))}
            </div>
          </Center>
        </Layer>
        <Layer depth={1.25}>
          <Center>
            <div
              style={{
                translate: "0px -60px",
                scale: iv(f, [3, 10], [1.8, 1], EASE),
                opacity: iv(f, [3, 6], [0, 1], LINEAR),
              }}
            >
              <MoneyBag size={100} color={COLORS.onAccent} />
            </div>
          </Center>
        </Layer>
      </Rig>
    </AbsoluteFill>
  );
};

/* 17 ─ "Com criativos de"  (24.93s – 25.93s)
 * Camera: zoom-through entry (1.95×) with a +6° roll jolt, accelerating zoom-out exit. */
export const SceneComCriativos: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Rig
      tracks={{
        // push-in + lateral travelling across the words (ref 3)
        s: [[3, 0.6], [16, 1, OUT], [20, 1.02, LIN], [29, 0.45, IN]],
        x: [[3, 560], [18, 0, OUT]],
        r: [[3, 6], [9, 0, OUT]],
      }}
    >
      <Layer depth={0.3} bleed={80}>
        <AccentBg />
      </Layer>
      <Layer>
        <Center>
          <div style={{ display: "flex", gap: 16, fontSize: 64, fontWeight: 700 }}>
            <Pop at={0} dur={6} dx={-160} blur={10} stretch={0.5}>
              <span style={{ color: COLORS.onAccent }}>Com</span>
            </Pop>
            <Pop at={2} dur={9} dx={-20} blur={6}>
              <span style={{ color: f < 9 ? alpha(COLORS.white, 0.7) : COLORS.onAccent }}>criativos</span>
            </Pop>
            <Pop at={9} dur={8} dx={-20} blur={6}>
              <span style={{ color: f < 15 ? alpha(COLORS.white, 0.7) : COLORS.onAccent }}>de</span>
            </Pop>
          </div>
        </Center>
      </Layer>
    </Rig>
  );
};

/* 18 ─ "Alta conversão" ring  (25.9s – 27.0s)
 * Camera: zoom-through entry (1.9×), then holds still and fades. */
export const SceneAltaConversao: React.FC = () => {
  const f = useCurrentFrame();
  const flicker = f < 7 ? COLORS.white : f < 10 ? alpha(COLORS.white, 0.6) : COLORS.onAccent;
  return (
    <Rig
      tracks={{
        // push-in with a big roll settle (ref 3)
        s: [[3, 0.5], [18, 1, OUT], [33, 1.04, LIN]],
        r: [[3, -22], [18, 0, OUT]],
      }}
    >
      <Layer depth={0.3} bleed={80}>
        <AccentBg />
      </Layer>
      <AbsoluteFill style={{ opacity: iv(f, [24, 31], [1, 0], LINEAR) }}>
        <Layer depth={0.8}>
          <Center>
            <div
              style={{
                width: 620,
                height: 620,
                borderRadius: "50%",
                border: `4px solid ${alpha(COLORS.white, 0.9)}`,
                scale: iv(f, [0, 10, 33], [0.8, 1, 1.06], EASE),
              }}
            />
          </Center>
        </Layer>
        <Layer>
          <Center>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", lineHeight: 0.9 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <span style={{ fontSize: 112, fontWeight: 800, color: COLORS.onAccent }}>Alta</span>
                <GrowthArrow size={84} color={COLORS.onAccent} />
              </div>
              <span style={{ fontSize: 112, fontWeight: 800, color: flicker }}>conversão</span>
            </div>
          </Center>
        </Layer>
      </AbsoluteFill>
    </Rig>
  );
};

/* 19 ─ Logo build outro  (26.97s – 31.67s)
 * Camera (measured): rolls ~20° and wobbles in scale while the mark builds,
 * then tilts up (≈110px) to make room as the wordmark appears, then holds. */
export const SceneOutro: React.FC = () => {
  const f = useCurrentFrame();
  const lines = iv(f, [2, 6, 10, 13], [0, 1, 1, 0], LINEAR);
  return (
    <AbsoluteFill>
      <Rig
        tracks={{
          r: [[4, -16], [12, -4, IO], [16, 2, IO], [34, 0, OUT]],
          s: [[4, 1.25], [10, 0.98, OUT], [14, 1.08, IO], [34, 1, OUT], [141, 0.96, LIN]],
          y: [[0, 110], [38, 110, LIN], [66, 0, OUT]],
          // focus stays on the mark while it builds, then pulls to the wordmark
          fd: [[0, 1.15], [38, 1.15], [56, 1, IO]],
        }}
        dof={6}
      >
        <Layer depth={0.3} bleed={80}>
          <AccentBg />
          <AbsoluteFill
            style={{
              backgroundImage: `radial-gradient(${alpha(COLORS.dark, 0.06)} 1.5px, transparent 2px)`,
              backgroundSize: "18px 18px",
              opacity: iv(f, [20, 40], [0, 1], LINEAR),
            }}
          />
        </Layer>
        <AbsoluteFill style={{ opacity: iv(f, [108, 138], [1, 0], LINEAR) }}>
          <Layer>
            <Center>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
                <div style={{ height: 150 }} />
                <div style={{ height: 130, display: "flex", alignItems: "center", fontFamily: FONT }}>
                  <TypeOn
                    text={BRAND.name}
                    at={42}
                    speed={1}
                    blur={10}
                    style={{ fontSize: 110, fontWeight: 800, color: COLORS.onAccent, letterSpacing: -2 }}
                  />
                </div>
                <div
                  style={{
                    fontSize: 24,
                    fontWeight: 600,
                    color: COLORS.onAccent,
                    letterSpacing: iv(f, [52, 70], [22, 9], EASE),
                    opacity: iv(f, [52, 60], [0, 1], LINEAR),
                    filter: `blur(${iv(f, [52, 60], [6, 0], LINEAR)}px)`,
                  }}
                >
                  {BRAND.tagline}
                </div>
              </div>
            </Center>
          </Layer>
          {/* the mark sits closer to the lens */}
          <Layer depth={1.15}>
            <Center>
              <div style={{ position: "relative", translate: "0px -95px" }}>
                <div style={{ position: "absolute", left: 40, top: 20, width: 6, height: 60, background: COLORS.onAccent, opacity: lines, scale: `1 ${lines}` }} />
                <div style={{ position: "absolute", left: 80, top: 50, width: 6, height: 60, background: COLORS.onAccent, opacity: lines, scale: `1 ${lines}` }} />
                <BrandMark
                  size={150}
                  color={COLORS.onAccent}
                  pieceB={iv(f, [8, 16], [0, 1], EASE)}
                  pieceA={iv(f, [12, 24], [0, 1], EASE)}
                />
              </div>
            </Center>
          </Layer>
        </AbsoluteFill>
        <Bokeh
          items={[
            { x: -180, y: 1350, d: 420, color: alpha(COLORS.white, 0.25) },
            { x: 820, y: 180, d: 300, color: alpha(COLORS.white, 0.2) },
          ]}
          drift={[0, -0.8]}
        />
      </Rig>
    </AbsoluteFill>
  );
};
