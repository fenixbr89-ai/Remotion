import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import {
  Asset,
  C,
  Center,
  DarkBg,
  Ghost,
  Pop,
  prog,
  SceneWrap,
  springy,
  Typing,
  Words,
  YellowBg,
} from "./theme";

/* 01 — Para de ROLAR ✋ ---------------------------------------------------- */
export const Scene01Content: React.FC = () => {
  const frame = useCurrentFrame();
  const slam = interpolate(frame, [6, 18], [1.8, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: springy,
  });
  const slamP = prog(frame, 6, 8);
  return (
    <AbsoluteFill>
      <YellowBg />
      <Center y={820}>
        <Words
          text="Para de"
          at={0}
          stagger={3}
          style={{ fontSize: 92, fontWeight: 700, color: C.ink }}
        />
      </Center>
      <Center y={950}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 20,
            scale: slam,
            opacity: slamP,
            filter: slamP < 1 ? `blur(${(1 - slamP) * 16}px)` : undefined,
          }}
        >
          <span style={{ fontSize: 170, fontWeight: 800, color: C.ink, letterSpacing: -4 }}>
            ROLAR
          </span>
          <div
            style={{
              rotate: `${Math.sin(frame / 3.2) * 14}deg`,
              transformOrigin: "50% 90%",
            }}
          >
            <Asset name="hand_stop" width={140} style={{ filter: "drop-shadow(0 14px 18px rgba(0,0,0,0.4))" }} />
          </div>
        </div>
      </Center>
      <Center
        y={1150 + prog(frame, 10, 20) * 40}
        style={{ opacity: prog(frame, 10, 14) }}
      >
        <Ghost>
          <span style={{ fontSize: 170, fontWeight: 800, color: "#5a4a00", letterSpacing: -4 }}>
            ROLAR
          </span>
        </Ghost>
      </Center>
    </AbsoluteFill>
  );
};

export const Scene01: React.FC = () => (
  <SceneWrap>
    <Scene01Content />
  </SceneWrap>
);

/* 02 — Vou criar um Vídeo Motion ------------------------------------------ */
export const Scene02: React.FC = () => {
  const frame = useCurrentFrame();
  const r = interpolate(frame, [0, 14], [560, 820], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: springy,
  });
  return (
    <SceneWrap>
      <YellowBg />
      <div
        style={{
          position: "absolute",
          left: 540 - r,
          top: 1000 - r,
          width: r * 2,
          height: r * 2,
          borderRadius: "50%",
          backgroundColor: "#F4F4F4",
        }}
      />
      <div
        style={{
          position: "absolute",
          left: 540 - 560,
          top: 1000 - 560,
          width: 1120,
          height: 1120,
          borderRadius: "50%",
          border: `3px solid ${C.yellow}`,
          opacity: 0.25 * prog(frame, 8, 12),
          scale: 0.9 + 0.1 * prog(frame, 8, 20),
        }}
      />
      <div
        style={{
          position: "absolute",
          left: 300,
          top: 520,
          opacity: prog(frame, 0, 6),
          transform: `perspective(1200px) rotateY(${interpolate(frame, [0, 22], [540, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: springy })}deg)`,
          scale: interpolate(frame, [0, 22], [2.6, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: springy }),
          filter: frame < 14 ? `blur(${(14 - frame) * 1.2}px)` : undefined,
        }}
      >
        <Asset name="play3d" width={480} amp={1.2} />
      </div>
      <Center y={1150}>
        <Words text="Vou criar um" at={10} style={{ fontSize: 58, fontWeight: 600, color: C.ink }} />
      </Center>
      <Center y={1235}>
        <Pop at={15} from={1.4} style={{ position: "relative" }}>
          <span style={{ fontSize: 118, fontWeight: 700, color: C.yellow, letterSpacing: -2 }}>
            Vídeo Motion
          </span>
        </Pop>
      </Center>
      <Center y={1385} style={{ opacity: prog(frame, 18, 10) }}>
        <Ghost style={{ opacity: 0.18 }}>
          <span style={{ fontSize: 118, fontWeight: 700, color: C.yellow, letterSpacing: -2 }}>
            Vídeo Motion
          </span>
        </Ghost>
      </Center>
    </SceneWrap>
  );
};

/* 03 — pra sua empresa 💼 -------------------------------------------------- */
export const Scene03: React.FC = () => {
  const frame = useCurrentFrame();
  const line = prog(frame, 4, 10);
  return (
    <SceneWrap>
      <DarkBg />
      <div style={{ position: "absolute", left: 150, top: 800, display: "flex", alignItems: "center", gap: 18 }}>
        <Words text="pra sua" at={0} style={{ fontSize: 62, fontWeight: 600, color: "white" }} />
        <svg width={130} height={70} style={{ overflow: "visible" }}>
          <path
            d="M0 60 H60 V12 H118 M104 0 L120 12 L104 24"
            stroke="white"
            strokeWidth={5}
            fill="none"
            strokeDasharray={260}
            strokeDashoffset={260 * (1 - line)}
          />
        </svg>
      </div>
      <div
        style={{
          position: "absolute",
          left: 120,
          top: 920,
          width: 22,
          height: 22,
          border: `4px solid ${C.yellow}`,
          rotate: `${45 + frame * 3}deg`,
          opacity: prog(frame, 6, 8),
        }}
      />
      <div style={{ position: "absolute", left: 150, top: 880, translate: `${(1 - prog(frame, 2, 18)) * 500}px 0px` }}>
        <Typing text="empresa" at={2} speed={1.6} style={{ fontSize: 178, fontWeight: 800, color: C.yellow, letterSpacing: -3 }} />
      </div>
      <Pop at={9} from={0.3} dy={-260} style={{ left: 620, top: 590 }}>
        <div style={{ rotate: `${Math.sin(frame / 6) * 5}deg` }}>
          <Asset name="briefcase" width={340} />
        </div>
      </Pop>
    </SceneWrap>
  );
};

/* 04 — R$0 Totalmente GRÁTIS ---------------------------------------------- */
export const Scene04: React.FC = () => {
  const frame = useCurrentFrame();
  const value = Math.round(interpolate(frame, [0, 16], [300, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: (t) => 1 - Math.pow(1 - t, 3),
  }));
  return (
    <SceneWrap>
      <DarkBg />
      <Center y={720}>
        <Pop at={0} from={1.3} style={{ position: "relative" }}>
          <span style={{ fontSize: 270, fontWeight: 800, color: C.yellow, letterSpacing: -6 }}>
            R${value}
          </span>
        </Pop>
      </Center>
      <Center y={1080}>
        <Pop at={14} dx={-80} style={{ position: "relative" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <Asset name="bolt" width={52} style={{ filter: "none" }} />
            <span style={{ fontSize: 66, fontWeight: 600, color: "white" }}>Totalmente</span>
          </div>
        </Pop>
      </Center>
      <Center y={1170}>
        <Pop at={18} from={1.6} blur={20} style={{ position: "relative" }}>
          <span style={{ fontSize: 210, fontWeight: 800, color: C.yellow, letterSpacing: -4 }}>
            GRÁTIS
          </span>
        </Pop>
      </Center>
    </SceneWrap>
  );
};

/* 05 — Só vale pra quem assistir até o Final ⏰ ----------------------------- */
export const Scene05: React.FC = () => {
  const frame = useCurrentFrame();
  const ring = prog(frame, 0, 18);
  const circ = 2 * Math.PI * 350;
  return (
    <SceneWrap>
      <DarkBg />
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <circle cx={540} cy={1060} r={490} stroke={C.yellow} strokeOpacity={0.18} strokeWidth={3} fill="none" />
        <circle
          cx={540}
          cy={1060}
          r={350}
          stroke={C.yellow}
          strokeWidth={6}
          fill="none"
          strokeDasharray={circ}
          strokeDashoffset={circ * (1 - ring)}
          transform="rotate(-60 540 1060)"
        />
        <path
          d="M440 1300 q25 -20 50 0 t50 0 t50 0 t50 0"
          stroke="white"
          strokeWidth={5}
          fill="none"
          strokeLinecap="round"
          strokeDasharray={260}
          strokeDashoffset={260 * (1 - prog(frame, 20, 12))}
        />
      </svg>
      <Pop at={8} from={0.2} style={{ left: 720, top: 590 }}>
        <div style={{ rotate: `${Math.sin(frame / 1.6) * 6}deg` }}>
          <Asset name="clock" width={250} />
        </div>
      </Pop>
      <Center y={960}>
        <Words text="Só vale" at={2} style={{ fontSize: 80, fontWeight: 700, color: "white" }} />
      </Center>
      <Center y={1052}>
        <Words
          text="pra quem assistir"
          at={8}
          stagger={2}
          style={{ fontSize: 36, fontWeight: 600, color: "white", textDecoration: "underline" }}
        />
      </Center>
      <Center y={1130}>
        <Typing text="até o Final" at={12} style={{ fontSize: 118, fontWeight: 700, color: C.yellow, letterSpacing: -2 }} />
      </Center>
    </SceneWrap>
  );
};

/* 06 — Vagas Limitadas ⚠️ -------------------------------------------------- */
export const Scene06: React.FC = () => {
  const frame = useCurrentFrame();
  const shake = frame > 10 && frame < 26 ? Math.sin(frame * 2.2) * 8 : 0;
  return (
    <SceneWrap>
      <DarkBg />
      <Pop at={0} from={0.3} style={{ left: 390, top: 690 }}>
        <div style={{ rotate: `${shake}deg` }}>
          <Asset name="warning" width={300} />
        </div>
      </Pop>
      <Center y={1020}>
        <Words text="Vagas" at={5} style={{ fontSize: 88, fontWeight: 700, color: "white" }} />
      </Center>
      <Center y={1110}>
        <Typing text="Limitadas" at={8} style={{ fontSize: 150, fontWeight: 800, color: C.yellow, letterSpacing: -3 }} />
      </Center>
    </SceneWrap>
  );
};

/* 07 — Se a sua empresa não tá vendendo? 📉 ------------------------------- */
export const Scene07: React.FC = () => {
  const frame = useCurrentFrame();
  const a = prog(frame, 12, 14);
  return (
    <SceneWrap>
      <DarkBg />
      <div style={{ position: "absolute", left: 150, top: 960 }}>
        <Words
          text="Se a sua empresa"
          at={0}
          stagger={3}
          style={{ fontSize: 64, fontWeight: 600, color: "white", justifyContent: "flex-start" }}
        />
      </div>
      <Pop at={8} dx={-120} style={{ left: 150, top: 1040 }}>
        <span style={{ fontSize: 118, fontWeight: 800, color: C.yellow, letterSpacing: -2 }}>
          não tá
        </span>
      </Pop>
      <Pop at={12} dx={-120} style={{ left: 150, top: 1160 }}>
        <span style={{ fontSize: 118, fontWeight: 800, color: C.yellow, letterSpacing: -2 }}>
          vendendo<span style={{ color: "white" }}>?</span>
        </span>
      </Pop>
      <div
        style={{
          position: "absolute",
          left: 700,
          top: 520,
          opacity: interpolate(a, [0, 0.3], [0, 1]),
          translate: `${(a - 1) * 160}px ${(a - 1) * 160}px`,
          filter: a < 1 ? `blur(${(1 - a) * 12}px)` : undefined,
        }}
      >
        <Asset name="arrow_down" width={290} />
      </div>
    </SceneWrap>
  );
};
