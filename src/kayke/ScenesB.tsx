import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { Scene01Content } from "./ScenesA";
import {
  Asset,
  C,
  Center,
  DarkBg,
  LightBg,
  Pop,
  prog,
  SceneWrap,
  springy,
  Typing,
  Words,
} from "./theme";

/* 08–10 — 1°/2°/3° cards on the yellow diagonal ---------------------------- */
type CardProps = {
  n: string;
  icon: string;
  top: string;
  topSize: number;
  main: string[];
  mainColor: string;
  mainSize: number;
  sub?: string;
  first?: boolean;
  speed?: boolean;
};

const CardScene: React.FC<CardProps> = ({
  n,
  icon,
  top,
  topSize,
  main,
  mainColor,
  mainSize,
  sub,
  first,
  speed,
}) => {
  const frame = useCurrentFrame();
  const diag = first ? prog(frame, 0, 12) : 1;
  const flip = interpolate(frame, [0, 12], [first ? 0 : -90, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: springy,
  });
  const cardIn = first ? prog(frame, 4, 12) : 1;
  return (
    <SceneWrap>
      <DarkBg grid shapes={false} />
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <polygon
          points="0,1420 1080,345 1080,1920 0,1920"
          fill={C.yellow}
          transform={`translate(${(1 - diag) * 900} ${(1 - diag) * 900})`}
        />
      </svg>
      {speed
        ? [
            { x: 0, y: 420, w: 420, d: 0 },
            { x: 90, y: 480, w: 300, d: 3 },
            { x: 600, y: 1590, w: 480, d: 2 },
            { x: 420, y: 1660, w: 300, d: 5 },
          ].map((l, i) => {
            const p = ((frame * 3 + l.d * 20) % 60) / 60;
            return (
              <div
                key={i}
                style={{
                  position: "absolute",
                  left: l.x + (p - 0.5) * 300,
                  top: l.y,
                  width: l.w,
                  height: 6,
                  borderRadius: 3,
                  backgroundColor: i < 2 ? "white" : "rgba(255,255,255,0.8)",
                  opacity: Math.sin(p * Math.PI),
                }}
              />
            );
          })
        : null}
      <Pop at={2} from={1.6} style={{ left: 150, top: 600 }}>
        <span style={{ fontSize: 84, fontWeight: 700, color: "white" }}>{n}</span>
      </Pop>
      <div
        style={{
          position: "absolute",
          left: 240,
          top: 660,
          width: 630,
          height: 550,
          perspective: 1400,
          opacity: cardIn,
          translate: `0px ${(1 - cardIn) * 200}px`,
        }}
      >
        <div
          style={{
            width: "100%",
            height: "100%",
            borderRadius: 40,
            background: `linear-gradient(160deg, #2A241B, ${C.card} 55%, #15120E)`,
            border: "2px solid rgba(242,196,12,0.35)",
            boxShadow: "0 50px 80px rgba(0,0,0,0.45)",
            rotate: "-1.5deg",
            transform: `rotateY(${flip + Math.sin(frame / 14) * 9}deg) rotateX(${4 + Math.cos(frame / 18) * 6}deg)`,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 10,
            textAlign: "center",
            lineHeight: 1,
          }}
        >
          <Pop at={6} from={0.2} style={{ position: "relative" }}>
            <Asset name={icon} width={140} />
          </Pop>
          <div style={{ fontSize: topSize, fontWeight: 600, color: "white", marginTop: 6 }}>{top}</div>
          {main.map((m, i) => (
            <Pop key={m} at={9 + i * 3} from={1.3} style={{ position: "relative" }}>
              <div style={{ fontSize: mainSize, fontWeight: 800, color: mainColor }}>{m}</div>
            </Pop>
          ))}
          {sub ? (
            <div style={{ fontSize: 28, fontWeight: 500, color: "#B9B2A6", marginTop: 14, opacity: prog(frame, 14, 10) }}>
              {sub}
            </div>
          ) : null}
        </div>
      </div>
      <Pop at={8} from={0.1} style={{ left: 800, top: 600 }}>
        <div
          style={{
            width: 118,
            height: 118,
            borderRadius: "50%",
            backgroundColor: "#151515",
            border: "4px solid white",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            scale: 1 + Math.max(0, Math.sin(frame / 4)) * 0.06,
          }}
        >
          <svg width={48} height={48} viewBox="0 0 24 24">
            <path d="M7 4.5 L19.5 12 L7 19.5 Z" fill="white" />
          </svg>
        </div>
      </Pop>
    </SceneWrap>
  );
};

export const Scene08: React.FC = () => (
  <CardScene
    first
    n="1°"
    icon="icon_image"
    top="Imagem"
    topSize={60}
    main={["Parada"]}
    mainColor="white"
    mainSize={116}
    sub="Não prende mais ninguém."
  />
);

export const Scene09: React.FC = () => (
  <CardScene
    n="2°"
    icon="icon_hand"
    top="As pessoas"
    topSize={50}
    main={["Passam", "Direto"]}
    mainColor="white"
    mainSize={88}
    sub="Igual você ia fazer com esse vídeo."
  />
);

export const Scene10: React.FC = () => (
  <CardScene
    speed
    n="3°"
    icon="icon_play"
    top="O que segura a atenção é"
    topSize={40}
    main={["Movimento"]}
    mainColor={C.yellow}
    mainSize={100}
  />
);

/* 11 — Vídeo Motion igual esse que você tá vendo agora (phone) ------------- */
export const Scene11: React.FC = () => {
  const frame = useCurrentFrame();
  const up = interpolate(frame, [4, 22], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: springy,
  });
  const lines = [
    { y: 520, x: 860, w: 220 },
    { y: 900, x: 0, w: 260 },
    { y: 1300, x: 820, w: 260 },
    { y: 1560, x: 0, w: 420 },
    { y: 1700, x: 620, w: 380 },
  ];
  return (
    <SceneWrap>
      <LightBg shapes={false} />
      {lines.map((l, i) => {
        const p = ((frame * 2.5 + i * 23) % 70) / 70;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              top: l.y,
              left: l.x - p * 220,
              width: l.w,
              height: 8,
              borderRadius: 4,
              backgroundColor: C.yellow,
              opacity: Math.sin(p * Math.PI) * 0.9,
            }}
          />
        );
      })}
      <Center y={240}>
        <Pop at={0} from={1.4} style={{ position: "relative" }}>
          <span style={{ fontSize: 92, fontWeight: 700, color: C.ink }}>
            <span style={{ color: C.yellow }}>Vídeo</span> Motion
          </span>
        </Pop>
      </Center>
      <Center y={352}>
        <Words
          text="igual esse que você tá vendo agora!"
          at={6}
          stagger={2}
          style={{ fontSize: 40, fontWeight: 600, color: "#333" }}
        />
      </Center>
      <div
        style={{
          position: "absolute",
          left: 300,
          top: 480,
          width: 490,
          height: 1010,
          translate: `0px ${up * 1300}px`,
          rotate: `${-4 + up * -12 + Math.sin(frame / 14) * 1.5}deg`,
          transform: `perspective(1600px) rotateY(${Math.sin(frame / 16) * 14}deg) rotateX(${Math.cos(frame / 20) * 6}deg)`,
          borderRadius: 70,
          border: "16px solid #111",
          backgroundColor: "#111",
          overflow: "hidden",
          boxShadow: "0 60px 90px rgba(0,0,0,0.3)",
        }}
      >
        <div
          style={{
            position: "absolute",
            width: 1080,
            height: 1920,
            left: (458 - 1080) / 2,
            top: (978 - 1920) / 2,
            scale: 0.56,
          }}
        >
          <Scene01Content />
        </div>
        <div
          style={{
            position: "absolute",
            left: 160,
            top: 18,
            width: 140,
            height: 34,
            borderRadius: 20,
            backgroundColor: "#111",
          }}
        />
      </div>
    </SceneWrap>
  );
};

/* 12 — Você parou pra ver esse vídeo -------------------------------------- */
export const Scene12: React.FC = () => {
  const frame = useCurrentFrame();
  const hl = prog(frame, 8, 10);
  return (
    <SceneWrap>
      <LightBg />
      <Center y={900}>
        <div style={{ display: "flex", gap: 20, fontSize: 76, fontWeight: 600, color: C.ink, alignItems: "center" }}>
          <Pop at={0} from={1.3} style={{ position: "relative" }}>
            Você
          </Pop>
          <span style={{ position: "relative", padding: "6px 14px" }}>
            <span
              style={{
                position: "absolute",
                inset: 0,
                backgroundColor: C.yellow,
                borderRadius: 8,
                transformOrigin: "left",
                scale: `${hl} 1`,
              }}
            />
            <Pop at={4} from={1.3} style={{ position: "relative" }}>
              parou
            </Pop>
          </span>
          <Pop at={7} from={1.3} style={{ position: "relative" }}>
            pra ver
          </Pop>
        </div>
      </Center>
      <Center y={1010}>
        <Words text="esse vídeo." at={14} style={{ fontSize: 46, fontWeight: 600, color: "#444" }} />
      </Center>
    </SceneWrap>
  );
};

/* 13 — Imagina o seu cliente parando pra ver: Sua Empresa AQUI -------------- */
export const Scene13: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <SceneWrap>
      <LightBg />
      <Center y={690}>
        <Words
          text="Imagina o seu cliente parando pra ver"
          at={0}
          stagger={2}
          style={{ fontSize: 40, fontWeight: 600, color: "#555" }}
        />
      </Center>
      <Pop at={8} from={0.2} dy={80} style={{ left: 445, top: 780 }}>
        <div style={{ rotate: `${Math.sin(frame / 7) * 4}deg` }}>
          <Asset name="chart" width={190} />
        </div>
      </Pop>
      <Center y={1020}>
        <Typing text="Sua Empresa" at={11} style={{ fontSize: 118, fontWeight: 700, color: C.ink, letterSpacing: -2 }} />
      </Center>
      <Center y={1170}>
        <span
          style={{
            fontSize: 32,
            fontWeight: 700,
            color: C.yellow,
            letterSpacing: interpolate(prog(frame, 18, 14), [0, 1], [40, 18]),
            opacity: prog(frame, 18, 10),
          }}
        >
          AQUI
        </span>
      </Center>
    </SceneWrap>
  );
};

/* 14 — Hoje um vídeo motion sai de R$100 a R$300 ---------------------------- */
export const Scene14: React.FC = () => {
  const frame = useCurrentFrame();
  const count = (to: number, at: number) =>
    Math.round(
      interpolate(frame, [at, at + 16], [0, to], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: (t) => 1 - Math.pow(1 - t, 3),
      }),
    );
  return (
    <SceneWrap>
      <LightBg tint="#F6F3EC" shapes={false} />
      <Pop at={4} from={0.3} dx={-200} style={{ left: 50, top: 200 }}>
        <div style={{ rotate: `${-10 + Math.sin(frame / 9) * 6}deg` }}>
          <Asset name="dollar" width={190} amp={1.4} />
        </div>
      </Pop>
      <Pop at={6} from={0.3} style={{ left: 720, top: 180 }}>
        <div style={{ filter: "blur(4px)", opacity: 0.35, rotate: `${Math.sin(frame / 10) * 8}deg` }}>
          <Asset name="dollar" width={150} />
        </div>
      </Pop>
      <Pop at={8} from={0.3} dx={200} dy={200} style={{ left: 640, top: 1240 }}>
        <div style={{ rotate: `${12 + Math.sin(frame / 8) * 5}deg` }}>
          <Asset name="dollar" width={300} amp={1.6} />
        </div>
      </Pop>
      <Center y={740}>
        <Words text="Hoje, um vídeo motion" at={0} stagger={2} style={{ fontSize: 48, fontWeight: 600, color: C.ink }} />
      </Center>
      <Center y={808}>
        <Words text="sai em média de ↗" at={6} stagger={2} style={{ fontSize: 48, fontWeight: 600, color: C.ink }} />
      </Center>
      <Center y={900}>
        <Pop at={12} from={1.4} style={{ position: "relative" }}>
          <span style={{ fontSize: 130, fontWeight: 800, color: C.yellow }}>R$ {count(100, 12)}</span>
        </Pop>
      </Center>
      <Center y={1050}>
        <span style={{ fontSize: 44, fontWeight: 600, color: C.ink, opacity: prog(frame, 22, 8) }}>a</span>
      </Center>
      <Center y={1110}>
        <Pop at={24} from={1.4} style={{ position: "relative" }}>
          <span style={{ fontSize: 130, fontWeight: 800, color: C.yellow }}>R$ {count(300, 24)}</span>
        </Pop>
      </Center>
    </SceneWrap>
  );
};
