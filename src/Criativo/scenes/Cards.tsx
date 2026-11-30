import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame } from "remotion";
import { Bokeh, CamTracks, IN, IO, Layer, LIN, OUT, Rig } from "../camera";
import { Center, EASE, iv, LINEAR, Pop, TypeOn } from "../helpers";
import { EyeIcon, SpinBadge, TargetIcon, UserIcon } from "../icons";
import { alpha, COLORS, FONT } from "../theme";

/* 8 ─ Three numbered cards on a diagonal split background (6.83s – 11.5s)
 *
 * Camera (measured): every card is a zoom-through. The new card arrives at
 * 1.9–2.7× (so big its dark body fills the frame — that's the "dark flash"
 * seen in the reference), decelerates to rest while drifting up, keeps a slow
 * zoom-out, then an accelerating zoom-out cuts to the next card.
 * Added: a 3D tilt on arrival so the cards feel like physical planes. */

type CardDef = {
  n: string;
  icon: React.ReactNode;
  top: string;
  topSmall?: boolean;
  big: string;
  sub: string;
  ordinalColor: string;
  len: number;
  tracks: CamTracks;
  bg: (t: number) => string; // clip-path polygon of the dark area
};

const CARDS: CardDef[] = [
  {
    n: "1º",
    icon: <EyeIcon size={120} />,
    top: "Prender",
    big: "Atenção",
    sub: "Faça o público querer\ncontinuar assistindo.",
    ordinalColor: COLORS.dark,
    len: 43,
    tracks: {
      s: [[2, 1.9], [24, 1, OUT], [35, 0.975, LIN], [42, 0.86, IN]],
      y: [[2, 60], [20, 0, OUT]],
      rx: [[2, 28], [20, 0, OUT]],
      ry: [[2, -14], [22, 0, OUT]],
    },
    bg: (t) => {
      const yl = iv(t, [0, 43], [62, 86]);
      const yr = iv(t, [0, 43], [58, 30]);
      return `polygon(0% ${yl}%, 100% ${yr}%, 100% 100%, 0% 100%)`;
    },
  },
  {
    n: "2º",
    icon: <TargetIcon size={110} />,
    top: "Gerar",
    big: "Interesse",
    sub: "Narrativa e design\ntrabalhando juntos.",
    ordinalColor: COLORS.accent,
    len: 37,
    tracks: {
      s: [[0, 2.7], [17, 1, OUT], [27, 0.98, LIN], [36, 0.86, IN]],
      y: [[0, 95], [17, 0, OUT]],
      rx: [[0, -22], [17, 0, OUT]],
      ry: [[0, 16], [19, 0, OUT]],
      r: [[0, -1.3], [6, 0, OUT]],
    },
    bg: (t) => {
      const xr = iv(t, [0, 37], [70, 100]);
      const yb = iv(t, [0, 37], [12, 6]);
      return `polygon(0% 0%, 100% 0%, 100% ${yb}%, ${100 - xr}% 100%, 0% 100%)`;
    },
  },
  {
    n: "3º",
    icon: <UserIcon size={104} />,
    top: "Convencer quem está",
    topSmall: true,
    big: "Assistindo",
    sub: "Aumente sua taxa\nde conversão.",
    ordinalColor: COLORS.accent,
    len: 62,
    tracks: {
      s: [[0, 2.3], [25, 1, OUT], [46, 0.97, LIN], [56, 0.86, IN]],
      y: [[0, 125], [25, 0, OUT]],
      rx: [[0, 20], [20, 0, OUT]],
      ry: [[0, -12], [22, 0, OUT]],
      r: [[0, 0.6], [4, -0.5, IO], [10, 0, OUT]],
    },
    bg: (t) => {
      const yl = iv(t, [0, 60], [48, 44]);
      const yr = iv(t, [0, 60], [70, 62]);
      return `polygon(0% 0%, 100% 0%, 100% ${yr}%, 0% ${yl}%)`;
    },
  },
];

const CardShot: React.FC<{ def: CardDef }> = ({ def }) => {
  const t = useCurrentFrame();
  const tracking = iv(t, [2, 16], [14, 0.5], EASE);
  return (
    <Rig tracks={def.tracks} perspective={1300}>
      {/* background plane: far away */}
      <Layer depth={0.45} bleed={80}>
        <AbsoluteFill style={{ backgroundColor: COLORS.accent }} />
        {[700, 1100, 1500].map((d, i) => (
          <Center key={d}>
            <div
              style={{
                position: "absolute",
                width: d,
                height: d,
                translate: `${Math.sin(t / 20 + i) * 20}px 0px`,
                borderRadius: "50%",
                border: `60px solid ${alpha(COLORS.white, 0.05)}`,
              }}
            />
          </Center>
        ))}
        <AbsoluteFill style={{ backgroundColor: COLORS.dark, clipPath: def.bg(t) }} />
      </Layer>
      {/* the card */}
      <Layer>
        <Center>
          <div
            style={{
              width: 740,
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
              style={{ fontSize: 112, fontWeight: 800, lineHeight: 1.05, letterSpacing: -2 }}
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
        </Center>
      </Layer>
      {/* ordinal + badge float slightly in front of the card */}
      <Layer depth={1.15}>
        <Center>
          <div style={{ position: "relative", width: 740, height: 600 }}>
            <div
              style={{
                position: "absolute",
                left: -40,
                top: -70,
                fontFamily: FONT,
                fontWeight: 800,
                fontSize: 96,
                color: def.ordinalColor,
              }}
            >
              <Pop at={2} dur={7} dy={-40} blur={10}>
                {def.n}
              </Pop>
            </div>
            <div style={{ position: "absolute", right: -50, top: -55 }}>
              <Pop at={2} dur={8} scaleFrom={0.3} blur={8}>
                <SpinBadge size={130} rot={t * 3} />
              </Pop>
            </div>
          </div>
        </Center>
      </Layer>
      <Bokeh
        items={[
          { x: -170, y: 1480, d: 420, color: alpha(COLORS.white, 0.12), round: false },
          { x: 840, y: 90, d: 300, color: alpha(COLORS.accent, 0.55) },
        ]}
        depth={2.4}
      />
    </Rig>
  );
};

export const SceneCards: React.FC = () => {
  let start = 0;
  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.dark }}>
      {CARDS.map((def) => {
        const from = start;
        start += def.len;
        return (
          <Sequence key={def.n} from={from} durationInFrames={def.len}>
            <CardShot def={def} />
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};

export const CARDS_DURATION = CARDS.reduce((a, c) => a + c.len, 0);
