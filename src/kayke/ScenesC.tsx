import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import {
  Asset,
  C,
  Center,
  LightBg,
  PlayIcon,
  Pointer,
  Pop,
  prog,
  SceneWrap,
  springy,
  Words,
  YellowBg,
} from "./theme";

const Ring: React.FC<{
  cy: number;
  r: number;
  color: string;
  width?: number;
  at?: number;
  opacity?: number;
}> = ({ cy, r, color, width = 4, at = 0, opacity = 1 }) => {
  const frame = useCurrentFrame();
  const p = prog(frame, at, 18);
  const circ = 2 * Math.PI * r;
  return (
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
      <circle
        cx={540}
        cy={cy}
        r={r * (0.92 + 0.08 * p)}
        stroke={color}
        strokeWidth={width}
        strokeOpacity={opacity}
        fill="none"
        strokeDasharray={circ}
        strokeDashoffset={circ * (1 - p)}
        transform={`rotate(-90 540 ${cy})`}
      />
    </svg>
  );
};

/* 15 — Os 10 primeiros GRÁTIS ---------------------------------------------- */
export const Scene15: React.FC = () => {
  const frame = useCurrentFrame();
  const strike = prog(frame, 14, 10);
  const hl = prog(frame, 40, 10);
  return (
    <SceneWrap>
      <LightBg />
      <Ring cy={990} r={390} color={C.yellow} width={5} />
      <Pop at={2} from={0.2} dy={-120} style={{ left: 425, top: 505 }}>
        <div style={{ position: "relative", rotate: `${Math.sin(frame / 8) * 5}deg` }}>
          <Asset name="shield" width={230} />
          <div
            style={{
              position: "absolute",
              inset: 0,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              paddingBottom: 30,
              fontSize: 100,
              fontWeight: 800,
              color: C.yellow,
              letterSpacing: -4,
            }}
          >
            10
          </div>
        </div>
      </Pop>
      <Center y={905}>
        <div style={{ position: "relative", fontSize: 38, fontWeight: 600, color: "#888", opacity: prog(frame, 6, 8) }}>
          R$ 100 – R$ 300
          <div
            style={{
              position: "absolute",
              left: -6,
              top: "52%",
              height: 5,
              width: `${strike * 104}%`,
              backgroundColor: "#E0322B",
              rotate: "-4deg",
              borderRadius: 3,
            }}
          />
        </div>
      </Center>
      <Center y={965}>
        <Words text="Os 10 primeiros" at={16} style={{ fontSize: 54, fontWeight: 700, color: C.ink }} />
      </Center>
      <Center y={1035}>
        <Pop at={22} from={1.6} blur={20} style={{ position: "relative" }}>
          <span style={{ fontSize: 150, fontWeight: 800, color: C.yellow, letterSpacing: -2 }}>GRÁTIS</span>
        </Pop>
      </Center>
      <Center y={1420}>
        <Words text="que me seguirem e comentarem" at={32} stagger={2} style={{ fontSize: 44, fontWeight: 600, color: C.ink }} />
      </Center>
      <Center y={1490}>
        <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 54, fontWeight: 700, color: C.ink, opacity: prog(frame, 38, 8) }}>
          <span style={{ position: "relative", padding: "4px 12px" }}>
            <span
              style={{
                position: "absolute",
                inset: 0,
                backgroundColor: C.yellow,
                borderRadius: 6,
                transformOrigin: "left",
                scale: `${hl} 1`,
              }}
            />
            <span style={{ position: "relative", fontWeight: 800 }}>MOTION</span>
          </span>
          no meu último vídeo
        </div>
      </Center>
    </SceneWrap>
  );
};

/* 16 — Sua vaga / Vaga 9/10, 8/10, 7/10 / Só 10. --------------------------- */
const VagaPill: React.FC<{ label: string; y: number; at: number; fade: number }> = ({ label, y, at, fade }) => (
  <Pop at={at} from={0.8} dy={60} style={{ left: 190, top: y }}>
    <div
      style={{
        width: 700,
        height: 110,
        borderRadius: 22,
        backgroundColor: "#E4E4E4",
        display: "flex",
        alignItems: "center",
        gap: 24,
        paddingLeft: 30,
        opacity: fade,
      }}
    >
      <div style={{ width: 56, height: 56, borderRadius: 14, backgroundColor: "#BDBDBD" }} />
      <span style={{ fontSize: 44, fontWeight: 600, color: "#555" }}>{label}</span>
    </div>
  </Pop>
);

export const Scene16: React.FC = () => {
  const frame = useCurrentFrame();
  const click = 26;
  const press = frame >= click && frame < click + 6 ? 0.94 : 1;
  const pointer = interpolate(frame, [10, click], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: springy,
  });
  const hl = prog(frame, 30, 8);
  return (
    <SceneWrap>
      <LightBg />
      <VagaPill label="Vaga 9 / 10" y={790} at={4} fade={0.9} />
      <VagaPill label="Vaga 8 / 10" y={960} at={7} fade={0.6} />
      <VagaPill label="Vaga 7 / 10" y={1130} at={10} fade={0.3} />
      <Pop at={0} from={0.5} style={{ left: 150, top: 610 }}>
        <div
          style={{
            width: 780,
            height: 150,
            borderRadius: 26,
            backgroundColor: C.yellow,
            boxShadow: "0 24px 40px rgba(242,196,12,0.35)",
            display: "flex",
            alignItems: "center",
            gap: 28,
            paddingLeft: 34,
            scale: press,
          }}
        >
          <div style={{ width: 76, height: 76, borderRadius: 18, backgroundColor: C.ink, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <PlayIcon size={40} />
          </div>
          <div style={{ display: "flex", flexDirection: "column", lineHeight: 1 }}>
            <span style={{ fontSize: 62, fontWeight: 700, color: C.ink }}>Sua vaga</span>
            <span style={{ fontSize: 24, fontWeight: 500, color: "#4a3d00", marginTop: 6 }}>só 10 vagas grátis</span>
          </div>
        </div>
      </Pop>
      {frame >= click ? (
        <div
          style={{
            position: "absolute",
            left: 860 - 60,
            top: 650 - 60,
            width: 120,
            height: 120,
            borderRadius: "50%",
            border: `5px solid ${C.ink}`,
            opacity: 1 - prog(frame, click, 12),
            scale: 0.4 + prog(frame, click, 12) * 0.9,
          }}
        />
      ) : null}
      <div style={{ position: "absolute", left: 840 + pointer * 200, top: 612 + pointer * 400, opacity: prog(frame, 8, 6) }}>
        <Pointer size={150} />
      </div>
      <Center y={1400}>
        <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 64, fontWeight: 700, color: C.ink, opacity: prog(frame, 28, 8) }}>
          Só
          <span style={{ position: "relative", padding: "0 10px", marginRight: -14 }}>
            <span style={{ position: "absolute", inset: 0, backgroundColor: C.yellow, borderRadius: 6, transformOrigin: "left", scale: `${hl} 1` }} />
            <span style={{ position: "relative" }}>10</span>
          </span>
          <span>.</span>
        </div>
      </Center>
    </SceneWrap>
  );
};

/* 17 — Passou disso: só R$ 30 ---------------------------------------------- */
export const Scene17: React.FC = () => {
  const frame = useCurrentFrame();
  const big = interpolate(frame, [0, 16], [1.5, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: springy,
  });
  const p = prog(frame, 0, 10);
  return (
    <SceneWrap>
      <LightBg shapes={false} />
      <Center y={430}>
        <span
          style={{
            fontSize: 640,
            fontWeight: 700,
            color: "transparent",
            WebkitTextStroke: `6px ${C.yellow}`,
            letterSpacing: -20,
            scale: big * (1 + frame * 0.0015),
            opacity: p,
            filter: p < 1 ? `blur(${(1 - p) * 20}px)` : undefined,
            display: "inline-block",
          }}
        >
          30
        </span>
      </Center>
      <Pop at={12} from={0.4} dy={60} style={{ left: 200, top: 840 }}>
        <div
          style={{
            width: 680,
            height: 150,
            borderRadius: 24,
            backgroundColor: C.yellow,
            boxShadow: "0 24px 40px rgba(0,0,0,0.12)",
            display: "flex",
            alignItems: "center",
            gap: 26,
            paddingLeft: 34,
            lineHeight: 1,
          }}
        >
          <div style={{ width: 74, height: 74, borderRadius: 16, backgroundColor: C.ink, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <PlayIcon size={38} />
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontSize: 28, fontWeight: 600, color: "#4a3d00" }}>Passou disso:</span>
            <span style={{ fontSize: 62, fontWeight: 800, color: C.ink }}>só R$ 30</span>
          </div>
        </div>
      </Pop>
      <Center y={1430}>
        <Words text="e nem isso vai durar muito." at={24} stagger={3} style={{ fontSize: 42, fontWeight: 600, color: "#555" }} />
      </Center>
    </SceneWrap>
  );
};

/* 18 — Enquanto você pensa, alguém já tá comentando ------------------------ */
export const Scene18: React.FC = () => {
  const frame = useCurrentFrame();
  const pulse = 1 + Math.sin(frame / 6) * 0.015;
  return (
    <SceneWrap>
      <YellowBg />
      <div style={{ position: "absolute", inset: 0, scale: pulse }}>
        <Ring cy={960} r={380} color="white" width={5} />
      </div>
      <Pop at={4} from={0.2} dy={80} style={{ left: 435, top: 660 }}>
        <div style={{ rotate: `${Math.sin(frame / 5) * 6}deg` }}>
          <Asset name="chat" width={210} style={{ filter: "drop-shadow(0 18px 22px rgba(0,0,0,0.35))" }} />
        </div>
      </Pop>
      <Center y={900}>
        <Words text="Enquanto você pensa," at={8} stagger={3} style={{ fontSize: 50, fontWeight: 600, color: C.ink }} />
      </Center>
      <Center y={968}>
        <Words text="alguém já tá" at={14} stagger={3} style={{ fontSize: 62, fontWeight: 700, color: C.ink }} />
      </Center>
      <Center y={1042}>
        <Pop at={20} from={1.5} style={{ position: "relative" }}>
          <span style={{ fontSize: 66, fontWeight: 800, color: "white" }}>
            comentando
            <span style={{ opacity: Math.floor(frame / 5) % 4 > 0 ? 1 : 0 }}>.</span>
            <span style={{ opacity: Math.floor(frame / 5) % 4 > 1 ? 1 : 0 }}>.</span>
            <span style={{ opacity: Math.floor(frame / 5) % 4 > 2 ? 1 : 0 }}>.</span>
          </span>
        </Pop>
      </Center>
    </SceneWrap>
  );
};

/* 19 — Corre, me segue @kayke.hs [Seguir] ✈️ ------------------------------- */
export const Scene19: React.FC = () => {
  const frame = useCurrentFrame();
  const click = 30;
  const followed = frame >= click + 2;
  const pointer = interpolate(frame, [14, click], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: springy,
  });
  const dash = prog(frame, 0, 30);
  const plane = prog(frame, 6, 20);
  return (
    <SceneWrap>
      <LightBg shapes={false} />
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <path
          d="M680 120 C 820 240, 980 230, 1080 300"
          stroke={C.yellow}
          strokeWidth={6}
          fill="none"
          strokeDasharray="18 16"
          strokeDashoffset={-frame * 2}
          opacity={dash}
        />
        <path
          d="M120 1260 C 200 1400, 60 1520, 160 1640 C 230 1720, 320 1660, 260 1580"
          stroke={C.yellow}
          strokeWidth={6}
          fill="none"
          strokeDasharray="18 16"
          strokeDashoffset={frame * 2}
          opacity={dash}
        />
      </svg>
      <Center y={740}>
        <Words text="Corre, me segue" at={0} stagger={3} style={{ fontSize: 70, fontWeight: 600, color: C.ink }} />
      </Center>
      <Center y={830}>
        <Pop at={6} from={1.5} style={{ position: "relative" }}>
          <span style={{ fontSize: 112, fontWeight: 800, color: C.yellow, letterSpacing: -2 }}>@kayke.hs</span>
        </Pop>
      </Center>
      <Pop at={12} from={0.5} style={{ left: 290, top: 1000 }}>
        <div
          style={{
            width: 500,
            height: 128,
            borderRadius: 64,
            backgroundColor: followed ? C.ink : C.yellow,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "0 16px",
            scale: frame >= click && frame < click + 5 ? 0.93 : 1,
          }}
        >
          <div style={{ width: 96, height: 96, borderRadius: "50%", backgroundColor: followed ? C.yellow : C.ink, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <PlayIcon size={44} color={followed ? C.ink : "white"} />
          </div>
          <span style={{ fontSize: 50, fontWeight: 700, color: followed ? "white" : C.ink }}>
            {followed ? "Seguindo" : "Seguir"}
          </span>
          <div style={{ width: 96, height: 96, borderRadius: "50%", backgroundColor: followed ? C.yellow : C.ink, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 64, fontWeight: 700, color: followed ? C.ink : C.yellow, lineHeight: 1 }}>
            {followed ? "✓" : "+"}
          </div>
        </div>
      </Pop>
      <div style={{ position: "absolute", left: 706 + pointer * 250, top: 1028 + pointer * 350, opacity: prog(frame, 12, 6) }}>
        <Pointer size={140} />
      </div>
      <div
        style={{
          position: "absolute",
          left: 680 + (1 - plane) * -500 + Math.sin(frame / 8) * 10,
          top: 1290 + (1 - plane) * 300 + Math.cos(frame / 8) * 10,
          opacity: plane,
          rotate: `${(1 - plane) * 30}deg`,
        }}
      >
        <Asset name="plane" width={270} />
      </div>
    </SceneWrap>
  );
};

/* 20 — Comenta MOTION ⬇ ---------------------------------------------------- */
const Comment: React.FC<{ text: string; x: number; y: number; at: number; rot: number }> = ({ text, x, y, at, rot }) => {
  const frame = useCurrentFrame();
  return (
    <Pop at={at} from={0.3} style={{ left: x, top: y + Math.sin((frame + at * 7) / 10) * 10 }}>
      <div
        style={{
          rotate: `${rot}deg`,
          display: "flex",
          alignItems: "center",
          gap: 14,
          padding: "14px 30px 14px 16px",
          borderRadius: 40,
          backgroundColor: "white",
          boxShadow: "0 14px 26px rgba(0,0,0,0.15)",
        }}
      >
        <div style={{ width: 42, height: 42, borderRadius: "50%", backgroundColor: "#BDBDBD" }} />
        <span style={{ fontSize: 30, fontWeight: 600, color: C.ink }}>{text}</span>
      </div>
    </Pop>
  );
};

export const Scene20: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <SceneWrap>
      <YellowBg />
      <Ring cy={960} r={390} color="white" width={4} opacity={0.75} />
      <Center y={810}>
        <Words text="Comenta" at={2} style={{ fontSize: 66, fontWeight: 700, color: C.ink }} />
      </Center>
      <Center y={880}>
        <Pop at={6} from={1.8} blur={22} style={{ position: "relative" }}>
          <span style={{ fontSize: 190, fontWeight: 800, color: "white", letterSpacing: -3 }}>MOTION</span>
        </Pop>
      </Center>
      <Pop at={12} from={0.3} style={{ left: 474, top: 1110 + Math.abs(Math.sin(frame / 5)) * 26 }}>
        <Asset name="arrow_dn2" width={132} />
      </Pop>
      <Comment text="motion" x={70} y={450} at={14} rot={-6} />
      <Comment text="MOTION" x={600} y={580} at={18} rot={4} />
      <Comment text="motion!!" x={100} y={1400} at={22} rot={4} />
      <Comment text="quero motion" x={560} y={1500} at={26} rot={-5} />
    </SceneWrap>
  );
};

/* 21 — kayke.hs MOTION DESIGN ---------------------------------------------- */
export const Scene21: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const fadeOut = interpolate(frame, [durationInFrames - 18, durationInFrames], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const tw = prog(frame, 10, 14);
  return (
    <SceneWrap exit={0}>
      <YellowBg />
      <div style={{ position: "absolute", inset: 0, opacity: fadeOut }}>
        <Pop at={0} from={0.1} style={{ left: 465, top: 755 }}>
          <div
            style={{
              width: 150,
              height: 150,
              borderRadius: 34,
              backgroundColor: C.ink,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              rotate: `${interpolate(frame, [0, 14], [-90, 0], { extrapolateRight: "clamp", easing: springy })}deg`,
            }}
          >
            <PlayIcon size={80} />
          </div>
        </Pop>
        <Center y={960}>
          <div style={{ overflow: "hidden", fontSize: 112, fontWeight: 700, color: C.ink, padding: "0 6px" }}>
            <div style={{ clipPath: `inset(0 ${(1 - tw) * 100}% 0 0)`, filter: tw < 1 ? `blur(${(1 - tw) * 6}px)` : undefined }}>
              kayke.hs
            </div>
          </div>
        </Center>
        <Center y={1100}>
          <span
            style={{
              fontSize: 30,
              fontWeight: 700,
              color: C.ink,
              letterSpacing: interpolate(prog(frame, 18, 18), [0, 1], [30, 12]),
              opacity: prog(frame, 18, 10),
            }}
          >
            MOTION DESIGN
          </span>
        </Center>
      </div>
    </SceneWrap>
  );
};
