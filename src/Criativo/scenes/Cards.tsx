import React from "react";
import { AbsoluteFill, Easing, Sequence, useCurrentFrame } from "remotion";
import { Center, EASE, iv, LINEAR, Pop, TypeOn } from "../helpers";
import { EyeIcon, SpinBadge, TargetIcon, UserIcon } from "../icons";
import { alpha, COLORS, FONT } from "../theme";

/* 8 ─ Three numbered cards on a diagonal split background (6.83s – 11.37s) */

type CardDef = {
  n: string;
  icon: React.ReactNode;
  top: string;
  topSmall?: boolean;
  big: string;
  sub: string;
};

const CARDS: CardDef[] = [
  {
    n: "1º",
    icon: <EyeIcon size={120} />,
    top: "Prender",
    big: "Atenção",
    sub: "Faça o público querer\ncontinuar assistindo.",
  },
  {
    n: "2º",
    icon: <TargetIcon size={110} />,
    top: "Gerar",
    big: "Interesse",
    sub: "Narrativa e design\ntrabalhando juntos.",
  },
  {
    n: "3º",
    icon: <UserIcon size={104} />,
    top: "Convencer quem está",
    topSmall: true,
    big: "Assistindo",
    sub: "Aumente sua taxa\nde conversão.",
  },
];

// local frame windows for each card
const PHASES = [
  { start: 0, end: 40 },
  { start: 40, end: 82 },
  { start: 82, end: 140 },
];

const Card: React.FC<{
  def: CardDef;
  len: number;
  last: boolean;
  ordinalColor: string;
}> = ({ def, len, last, ordinalColor }) => {
  // t = frames since this card started (Sequence-local)
  const t = useCurrentFrame();
  const out = last ? 0 : iv(t, [len - 4, len], [0, 1], LINEAR);
  const enter = iv(t, [0, 9], [0, 1], EASE);
  const scale = 1.5 - 0.5 * enter - out * 0.15;
  const blur = iv(t, [0, 7], [14, 0], LINEAR) + out * 10;
  const tracking = iv(t, [2, 16], [14, 0.5], EASE);
  return (
    <div
      style={{
        position: "relative",
        width: 740,
        scale,
        filter: `blur(${blur}px)`,
        opacity: iv(t, [0, 3], [0, 1], LINEAR),
        translate: `${iv(t, [0, 9], [-60, 0])}px ${iv(t, [0, 9], [-80, 0])}px`,
      }}
    >
      <div
        style={{
          position: "relative",
          height: 600,
          borderRadius: 26,
          background: `linear-gradient(170deg, ${COLORS.darkCard} 0%, ${COLORS.dark} 100%)`,
          border: `3px solid ${alpha(COLORS.gray, 0.55)}`,
          boxShadow: "0 40px 80px rgba(0,0,0,0.45), 0 0 0 1px rgba(0,0,0,0.6)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: FONT,
          color: COLORS.white,
          textAlign: "center",
        }}
      >
        <Pop at={1} dur={8} blur={10} scaleFrom={1.5}>
          {def.icon}
        </Pop>
        <div
          style={{
            fontSize: def.topSmall ? 42 : 80,
            fontWeight: 700,
            lineHeight: 1,
            marginTop: 20,
          }}
        >
          <Pop at={1} dur={7} blur={10} dx={-30}>
            {def.top}
          </Pop>
        </div>
        <TypeOn
          text={def.big}
          at={5}
          speed={1.1}
          blur={12}
          style={{
            fontSize: 112,
            fontWeight: 800,
            lineHeight: 1.05,
            letterSpacing: -2,
          }}
        />
        <div
          style={{
            fontSize: 34,
            fontWeight: 400,
            color: COLORS.gray,
            whiteSpace: "pre-line",
            lineHeight: 1.1,
            marginTop: 18,
            letterSpacing: tracking,
            opacity: iv(t, [3, 9], [0, 1], LINEAR),
          }}
        >
          {def.sub}
        </div>
      </div>
      {/* ordinal */}
      <div
        style={{
          position: "absolute",
          left: -34,
          top: -64,
          fontFamily: FONT,
          fontWeight: 800,
          fontSize: 96,
          color: ordinalColor,
        }}
      >
        <Pop at={2} dur={7} dy={-40} blur={10}>
          {def.n}
        </Pop>
      </div>
      {/* rotating badge */}
      <div style={{ position: "absolute", right: -44, top: -48 }}>
        <Pop at={2} dur={8} scaleFrom={0.3} blur={8}>
          <SpinBadge size={130} rot={t * 3} />
        </Pop>
      </div>
    </div>
  );
};

export const SceneCards: React.FC = () => {
  const f = useCurrentFrame();
  const phase = f < PHASES[1].start ? 0 : f < PHASES[2].start ? 1 : 2;
  const t = f - PHASES[phase].start;

  // dark "whip" flash between cards
  const flash = Math.max(
    iv(f, [36, 40, 44], [0, 0.6, 0], LINEAR),
    iv(f, [78, 82, 86], [0, 0.6, 0], LINEAR),
  );

  // diagonal split background — the dark wedge rotates differently in each phase
  let darkPoly: string;
  if (phase === 0) {
    const yl = iv(t, [0, 40], [62, 86], Easing.out(Easing.quad));
    const yr = iv(t, [0, 40], [58, 30], Easing.out(Easing.quad));
    const xl = iv(t, [0, 40], [0, -4]);
    darkPoly = `polygon(${xl}% ${yl}%, 100% ${yr}%, 100% 100%, 0% 100%)`;
  } else if (phase === 1) {
    // dark everywhere except a bright triangle bottom-right
    const xr = iv(t, [0, 40], [70, 100], Easing.out(Easing.quad));
    const yb = iv(t, [0, 40], [12, 6]);
    darkPoly = `polygon(0% 0%, 100% 0%, 100% ${yb}%, ${100 - xr}% 100%, 0% 100%)`;
  } else {
    const yl = iv(t, [0, 50], [48, 44]);
    const yr = iv(t, [0, 50], [70, 62]);
    darkPoly = `polygon(0% 0%, 100% 0%, 100% ${yr}%, 0% ${yl}%)`;
  }

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.accent, overflow: "hidden" }}>
      {/* faint concentric rings on the accent area */}
      {[700, 1100, 1500].map((d, i) => (
        <div
          key={d}
          style={{
            position: "absolute",
            width: d,
            height: d,
            left: 540 - d / 2 + Math.sin(f / 20 + i) * 20,
            top: 900 - d / 2,
            borderRadius: "50%",
            border: `60px solid ${alpha(COLORS.white, 0.05)}`,
          }}
        />
      ))}
      <AbsoluteFill
        style={{
          backgroundColor: COLORS.dark,
          clipPath: darkPoly,
        }}
      />
      <AbsoluteFill
        style={{ scale: iv(t, [0, 45], [1.04, 1], Easing.out(Easing.quad)) }}
      >
        {PHASES.map((p, i) => (
          <Sequence key={i} from={p.start} durationInFrames={p.end - p.start}>
            <Center>
              <Card
                def={CARDS[i]}
                len={p.end - p.start}
                last={i === 2}
                ordinalColor={i === 0 ? COLORS.dark : COLORS.accent}
              />
            </Center>
          </Sequence>
        ))}
      </AbsoluteFill>
      <AbsoluteFill style={{ backgroundColor: COLORS.dark, opacity: flash }} />
    </AbsoluteFill>
  );
};
