import React from "react";
import { AbsoluteFill, Easing, useCurrentFrame } from "remotion";
import { Bokeh, IN, IO, Layer, LIN, OUT, Orbit, Rig } from "../Criativo/camera";
import {
  AccentBg,
  Center,
  DarkBg,
  DarkVignette,
  iv,
  LightBg,
  LINEAR,
  Pop,
  TypeOn,
} from "../Criativo/helpers";
import { HandCursor, PlayIcon } from "../Criativo/icons";
import { alpha, COLORS, FONT, ON_ACCENT } from "../Criativo/theme";
import { Feed, Phone, ProgressBar, Stamp, Words } from "./ui";

const Dot = (c: string = COLORS.accent, d = 56) => (
  <div
    style={{
      width: d,
      height: d,
      borderRadius: d / 2,
      background: `radial-gradient(circle at 35% 30%, ${COLORS.accentLight}, ${c} 60%, ${COLORS.accentDark})`,
      boxShadow: `0 0 26px ${alpha(COLORS.accent, 0.6)}`,
    }}
  />
);

/* 1 ─ "Eu vou fazer um vídeo desse pra você."
 * Camera: rolled entry (ref 1 opening) settling, then hand flies toward the lens. */
export const S01Hook: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Rig
      tracks={{
        s: [[0, 1.6], [16, 1, OUT], [58, 1.06, LIN], [70, 0.5, IN]],
        y: [[0, -220], [16, 0, OUT]],
        r: [[0, -20], [16, 0, OUT]],
      }}
    >
      <Layer depth={0.35} bleed={80}>
        <AccentBg />
      </Layer>
      <Layer>
        <Center>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6, translate: "0px -60px" }}>
            <Words words={["Eu", "vou", "fazer"]} at={0} step={4} size={88} color={ON_ACCENT} />
            <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
              <Words words={["um", { t: "vídeo", c: COLORS.white }, "desse"]} at={12} step={4} size={88} color={ON_ACCENT} />
              <Pop at={18} dur={8} scaleFrom={0.3} blur={8}>
                <PlayIcon size={96} color={COLORS.white} />
              </Pop>
            </div>
            <Words words={["pra", { t: "você", c: COLORS.white, big: true }]} at={26} step={5} size={88} color={ON_ACCENT} />
          </div>
        </Center>
      </Layer>
      {/* the pointing hand comes toward the lens (big parallax) */}
      <Layer depth={1.4}>
        <Center>
          <div
            style={{
              translate: `${iv(f, [30, 44], [260, 230])}px ${iv(f, [30, 44], [520, 300])}px`,
              scale: `${iv(f, [30, 46, 70], [0.4, 1.5, 1.7])}`,
              opacity: iv(f, [30, 34], [0, 1], LINEAR),
              rotate: "-25deg",
            }}
          >
            <HandCursor size={150} />
          </div>
        </Center>
      </Layer>
      <Bokeh
        items={[
          { x: -150, y: 80, d: 360, color: alpha(COLORS.white, 0.28) },
          { x: 820, y: 1480, d: 440, color: alpha(COLORS.dark, 0.2) },
        ]}
      />
    </Rig>
  );
};

/* 2 ─ "De graça."
 * Camera: push-in with roll settle (ref 3), then accelerating whip UP. */
export const S02DeGraca: React.FC = () => (
  <Rig
    tracks={{
      s: [[0, 0.55], [12, 1, OUT], [26, 1.04, LIN]],
      r: [[0, 12], [12, 0, OUT]],
      y: [[24, 0], [34, -200, IN]],
    }}
  >
    <Layer depth={0.3} bleed={80}>
      <LightBg />
    </Layer>
    <Layer depth={0.9}>
      <Orbit count={7} rx={470} ry={170} speed={4} appear={2} render={() => Dot()} />
    </Layer>
    <Layer>
      <Center>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", fontFamily: FONT }}>
          <Pop at={0} dur={6} dy={-30} blur={8}>
            <span style={{ fontSize: 80, fontWeight: 700, color: COLORS.dark }}>De</span>
          </Pop>
          <TypeOn
            text="GRAÇA"
            at={2}
            speed={1.3}
            blur={16}
            style={{ fontSize: 240, fontWeight: 800, color: COLORS.accent, letterSpacing: -8, lineHeight: 0.9 }}
          />
        </div>
      </Center>
    </Layer>
    <Bokeh items={[{ x: 760, y: 160, d: 300, color: COLORS.accent, o: 0.5 }, { x: -140, y: 1450, d: 380, color: COLORS.accent, o: 0.4 }]} />
  </Rig>
);

/* 3 ─ "Mas atenção: só pra quem assistir até o final."
 * Camera: continues the upward whip, slow push-in while the bar fills, zoom-out exit. */
export const S03Atencao: React.FC = () => {
  const f = useCurrentFrame();
  const bar = iv(f, [34, 72], [0, 1], Easing.inOut(Easing.cubic));
  const pulse = (f % 18) / 18;
  return (
    <Rig
      tracks={{
        y: [[0, 380], [14, 0, OUT]],
        s: [[0, 1.1], [14, 1, OUT], [70, 1.08, LIN], [80, 0.5, IN]],
        r: [[0, 3], [14, 0, OUT]],
      }}
    >
      <Layer depth={0.35} bleed={80}>
        <DarkBg vignette={false} />
      </Layer>
      <DarkVignette />
      <Layer depth={0.7}>
        <Center>
          {[0, 1].map((i) => (
            <div
              key={i}
              style={{
                position: "absolute",
                translate: "0px -330px",
                width: 260,
                height: 260,
                borderRadius: "50%",
                border: `4px solid ${alpha(COLORS.accent, 0.6 * (1 - ((pulse + i * 0.5) % 1)))}`,
                scale: `${1 + ((pulse + i * 0.5) % 1) * 1.2}`,
                opacity: iv(f, [2, 6], [0, 1], LINEAR),
              }}
            />
          ))}
        </Center>
      </Layer>
      <Layer>
        <Center>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 26 }}>
            <Pop at={0} dur={8} scaleFrom={1.8} blur={12}>
              <svg width={170} height={150} viewBox="0 0 100 88">
                <path d="M50 4 L96 84 L4 84 Z" fill={COLORS.accent} stroke={COLORS.accent} strokeWidth={6} strokeLinejoin="round" />
                <rect x={45} y={30} width={10} height={30} rx={4} fill={COLORS.dark} />
                <circle cx={50} cy={71} r={6} fill={COLORS.dark} />
              </svg>
            </Pop>
            <Words words={["Mas", { t: "atenção:", a: true }]} at={3} step={4} size={96} />
            <Words words={["só", "pra", "quem", "assistir"]} at={14} step={3} size={64} />
            <Words words={[{ t: "até", a: true }, { t: "o", a: true }, { t: "final", a: true }]} at={26} step={3} size={84} />
            <div style={{ marginTop: 30, opacity: iv(f, [30, 36], [0, 1], LINEAR) }}>
              <ProgressBar p={bar} />
            </div>
          </div>
        </Center>
      </Layer>
    </Rig>
  );
};

/* 4 ─ "Sua empresa não tá vendendo"
 * Camera: zoom-through entry (2.2×), then accelerating whip LEFT. */
export const S04NaoVendendo: React.FC = () => {
  const f = useCurrentFrame();
  const draw = iv(f, [8, 30], [0, 1], Easing.inOut(Easing.cubic));
  return (
    <Rig
      tracks={{
        s: [[0, 2.2], [18, 1, OUT]],
        x: [[44, 0], [56, -200, IN]],
        rx: [[0, 18], [18, 0, OUT]],
      }}
    >
      <Layer depth={0.3} bleed={80}>
        <LightBg />
      </Layer>
      <Layer>
        <Center>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 40 }}>
            <Words words={["Sua", "empresa"]} at={0} step={3} size={92} color={COLORS.dark} />
            <Words words={[{ t: "não", a: true }, { t: "tá", a: true }, { t: "vendendo", a: true }]} at={7} step={3} size={92} />
            <div
              style={{
                width: 760,
                height: 420,
                borderRadius: 32,
                background: COLORS.white,
                boxShadow: "0 30px 80px rgba(0,0,0,0.12)",
                padding: 36,
                fontFamily: FONT,
                opacity: iv(f, [4, 10], [0, 1], LINEAR),
              }}
            >
              <div style={{ fontSize: 30, fontWeight: 700, color: "#556" }}>Vendas do mês</div>
              <div style={{ fontSize: 76, fontWeight: 800, color: COLORS.dark }}>
                {Math.round(iv(f, [8, 30], [128, 3]))}
                <span style={{ fontSize: 34, color: "#FF3B4E", marginLeft: 16 }}>▼ {Math.round(iv(f, [8, 30], [0, 97]))}%</span>
              </div>
              <svg width={688} height={210} viewBox="0 0 688 210" style={{ marginTop: 6 }}>
                <path
                  d="M0 30 L90 50 L170 40 L260 90 L340 80 L430 130 L520 120 L600 170 L688 195"
                  fill="none"
                  stroke="#FF3B4E"
                  strokeWidth={8}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  pathLength={1}
                  strokeDasharray="1 1"
                  strokeDashoffset={1 - draw}
                />
              </svg>
            </div>
          </div>
        </Center>
      </Layer>
    </Rig>
  );
};

/* 5 ─ "porque você só tá postando imagem estática."
 * Camera: keeps travelling left (decelerating), orbits the tilted phone, zoom-out exit. */
export const S05Estatica: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Rig
      tracks={{
        x: [[0, 320], [16, 0, OUT]],
        ry: [[0, -30], [40, -12, OUT]],
        rx: [[0, 10], [40, 4, OUT]],
        s: [[60, 1], [72, 0.5, IN]],
      }}
      dof={4}
    >
      <Layer depth={0.3} bleed={80}>
        <LightBg />
      </Layer>
      <Layer depth={1.05}>
        <AbsoluteFill style={{ alignItems: "center", top: 600 }}>
          <Phone w={520} h={1050}>
            <Feed scroll={iv(f, [0, 72], [0, 120], LINEAR)} dim />
          </Phone>
        </AbsoluteFill>
      </Layer>
      {/* "frozen" badge floating in front of the phone */}
      <Layer depth={1.3}>
        <Center>
          <div style={{ translate: "250px 160px" }}>
            <Pop at={20} dur={8} scaleFrom={0.3} blur={8}>
              <div
                style={{
                  width: 150,
                  height: 150,
                  borderRadius: 40,
                  background: COLORS.dark,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 16,
                  boxShadow: "0 20px 50px rgba(0,0,0,0.35)",
                }}
              >
                <div style={{ width: 22, height: 70, borderRadius: 6, background: COLORS.white }} />
                <div style={{ width: 22, height: 70, borderRadius: 6, background: COLORS.white }} />
              </div>
            </Pop>
          </div>
        </Center>
      </Layer>
      <Layer>
        <AbsoluteFill style={{ alignItems: "center", top: 210 }}>
          <Words words={["porque", "você", "só", "tá", "postando"]} at={0} step={3} size={60} color={COLORS.dark} />
          <div style={{ marginTop: 10 }}>
            <Words words={[{ t: "imagem", a: true }, { t: "estática", a: true }]} at={14} step={4} size={104} />
          </div>
        </AbsoluteFill>
      </Layer>
    </Rig>
  );
};

/* 6 ─ "E imagem estática não vende mais."
 * Camera: zoom-through entry with roll, a hard SHAKE when the stamp lands. */
export const S06NaoVende: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Rig
      tracks={{
        s: [[0, 2], [14, 1, OUT], [22, 1.08, OUT], [44, 1.02, LIN], [54, 0.45, IN]],
        r: [[0, -6], [14, 0, OUT], [22, 2, OUT], [30, 0, OUT]],
      }}
      shake={[20, 30, 9]}
    >
      <Layer depth={0.35} bleed={80}>
        <DarkBg vignette={false} />
      </Layer>
      <DarkVignette />
      <Layer>
        <Center>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 30, translate: "0px -40px" }}>
            <div style={{ position: "relative" }}>
              <Words words={["E", "imagem", "estática"]} at={0} step={3} size={92} />
              <div
                style={{
                  position: "absolute",
                  left: -20,
                  right: -20,
                  top: "52%",
                  height: 14,
                  borderRadius: 7,
                  background: "#FF3B4E",
                  rotate: "-4deg",
                  scale: `${iv(f, [12, 20], [0, 1])} 1`,
                  transformOrigin: "left center",
                }}
              />
            </div>
            <Stamp text="NÃO VENDE MAIS" at={20} size={86} />
          </div>
        </Center>
      </Layer>
    </Rig>
  );
};

/* 7 ─ "A pessoa passa o dedo e nem vê."
 * Camera: follows the swipe — drifting up with each flick, then a whip UP. */
export const S07PassaDedo: React.FC = () => {
  const f = useCurrentFrame();
  // three flicks: scroll jumps fast then eases
  const flick = (s: number) => iv(f, [s, s + 8], [0, 1], Easing.out(Easing.cubic));
  const scroll = (flick(8) + flick(22) + flick(36)) * 900;
  const vel = Math.abs(scroll - (flick(7) + flick(21) + flick(35)) * 900);
  const handY = 260;
  const cycle = [8, 22, 36].reduce((acc, s) => (f >= s - 6 ? s : acc), 8);
  const hp = iv(f, [cycle - 6, cycle + 4], [0, 1], Easing.inOut(Easing.quad));
  return (
    <Rig
      tracks={{
        s: [[0, 1.5], [12, 1, OUT]],
        y: [[0, 0], [14, -30, OUT], [28, -60, OUT], [42, -90, OUT], [52, -90, LIN], [62, -320, IN]],
      }}
    >
      <Layer depth={0.3} bleed={80}>
        <LightBg />
      </Layer>
      <Layer>
        <AbsoluteFill style={{ alignItems: "center", top: 560 }}>
          <Phone w={520} h={1050}>
            <div style={{ position: "absolute", inset: 0, filter: `blur(${Math.min(14, vel * 0.08)}px)` }}>
              <Feed scroll={scroll} />
            </div>
          </Phone>
        </AbsoluteFill>
      </Layer>
      <Layer depth={1.3}>
        <AbsoluteFill>
          <div
            style={{
              position: "absolute",
              left: 600,
              top: 1300 + handY - hp * 420,
              opacity: iv(f, [4, 8, 46, 50], [0, 1, 1, 0], LINEAR),
            }}
          >
            <HandCursor size={170} pressed={hp > 0.1 && hp < 0.9 ? 1 : 0} />
          </div>
        </AbsoluteFill>
      </Layer>
      <Layer>
        <AbsoluteFill style={{ alignItems: "center", top: 220 }}>
          <Words words={["A", "pessoa", "passa", "o", "dedo"]} at={0} step={3} size={70} color={COLORS.dark} />
          <div style={{ marginTop: 6 }}>
            <Words words={[{ t: "e", a: true }, { t: "nem", a: true }, { t: "vê.", a: true }]} at={22} step={4} size={110} />
          </div>
        </AbsoluteFill>
      </Layer>
    </Rig>
  );
};

/* 8 ─ "O que vende hoje é movimento."
 * Camera: continues the upward whip, then a long lateral TRAVELLING across a
 * giant word with motion trails + reflection (ref 3), push-in exit. */
export const S08Movimento: React.FC = () => {
  const word = (o: number, b: number, k: number) => (
    <div
      style={{
        position: "absolute",
        fontSize: 300,
        fontWeight: 800,
        color: COLORS.white,
        whiteSpace: "nowrap",
        letterSpacing: -10,
        opacity: o,
        filter: b ? `blur(${b}px)` : undefined,
        translate: `${k}px 0px`,
      }}
    >
      MOVIMENTO
    </div>
  );
  return (
    <Rig
      tracks={{
        y: [[0, 360], [12, 0, OUT]],
        x: [[6, 1100], [42, -520, IO]],
        s: [[0, 1.2], [12, 1, OUT], [50, 1, LIN], [60, 1.9, IN]],
      }}
      blur={0.45}
    >
      <Layer depth={0.3} bleed={90}>
        <AccentBg />
      </Layer>
      {/* far line of text (barely moves: it's far away) */}
      <Layer depth={0.08}>
        <Center>
          <div style={{ translate: "0px -330px" }}>
            <Words words={["O", "que", "vende", "hoje", "é"]} at={0} step={3} size={72} color={ON_ACCENT} />
          </div>
        </Center>
      </Layer>
      <Layer>
        <Center>
          {word(0.18, 10, 160)}
          {word(0.35, 5, 80)}
          {word(1, 0, 0)}
          {/* reflection */}
          <div
            style={{
              position: "absolute",
              top: "50%",
              marginTop: 140,
              fontSize: 300,
              fontWeight: 800,
              color: COLORS.white,
              whiteSpace: "nowrap",
              letterSpacing: -10,
              transform: "scaleY(-1)",
              opacity: 0.15,
              filter: "blur(4px)",
              WebkitMaskImage: "linear-gradient(to top, #000 0%, transparent 70%)",
              maskImage: "linear-gradient(to top, #000 0%, transparent 70%)",
            }}
          >
            MOVIMENTO
          </div>
        </Center>
      </Layer>
      <Bokeh items={[{ x: 200, y: 200, d: 320, color: alpha(COLORS.white, 0.25) }, { x: 1300, y: 1400, d: 420, color: alpha(COLORS.dark, 0.2) }]} depth={2.4} />
    </Rig>
  );
};
