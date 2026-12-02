import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { Glass, LightBg, Title, enter, pop } from "../components";
import { colors } from "../theme";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

// 01 — "Neste Natal"
export const NesteNatal: React.FC = () => {
  const frame = useCurrentFrame();
  const ghost = (i: number, top: number) => (
    <Title
      key={i}
      style={{
        top,
        fontSize: 70,
        color: "rgba(140,50,10,.16)",
        filter: "blur(1.5px)",
        opacity: interpolate(frame, [i * 3, i * 3 + 12], [0, 1], clamp),
        translate: `0px ${interpolate(frame, [0, 63], [30, -30])}px`,
      }}
    >
      Neste Natal
    </Title>
  );
  return (
    <LightBg>
      {[640, 720, 800].map((t, i) => ghost(i, t))}
      {[1090, 1170].map((t, i) => ghost(i + 3, t))}
      <Title style={{ top: 905, fontSize: 120, ...enter(frame, 4, 16) }}>
        Neste <span style={{ color: colors.red }}>Natal</span>
      </Title>
    </LightBg>
  );
};

// 02 — "presenteie a sua família"
export const Familia: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <LightBg>
      <Title style={{ top: 560, fontSize: 70, ...enter(frame, 0, 12) }}>presenteie</Title>
      <Title style={{ top: 640, fontSize: 86, ...enter(frame, 6, 14) }}>
        a sua <span style={{ color: colors.red }}>família</span>
      </Title>
      <Glass
        src="img/mock_tres.png"
        style={{
          left: 100,
          top: 820,
          width: 880,
          height: 540,
          ...pop(frame, 10, 22),
          translate: `0px ${Math.sin(frame / 18) * 8}px`,
        }}
      />
    </LightBg>
  );
};

// 03 — "seus colaboradores"
export const Colaboradores: React.FC = () => {
  const frame = useCurrentFrame();
  const slide = (from: number) =>
    interpolate(frame, [0, 16], [from, 0], { ...clamp, easing: Easing.bezier(0.16, 1, 0.3, 1) });
  return (
    <LightBg>
      <Title style={{ top: 600, fontSize: 84, ...enter(frame, 2, 12) }}>
        seus <span style={{ color: colors.red }}>colaboradores</span>
      </Title>
      <Glass
        src="img/mock_verde.png"
        style={{ left: 110, top: 800, width: 420, height: 470, rotate: "-3deg", translate: `${slide(-700)}px 0px` }}
      />
      <Glass
        src="img/mock_vermelha.png"
        style={{ left: 570, top: 900, width: 410, height: 460, rotate: "3deg", translate: `${slide(700)}px 0px` }}
      />
      <Glass
        blur
        src="img/mock_vermelha.png"
        style={{ left: -80, top: 1420, width: 300, height: 330, translate: `0px ${-frame * 1.5}px` }}
      />
      <Title
        style={{
          top: 1480,
          fontSize: 70,
          color: "rgba(140,50,10,.18)",
          filter: "blur(1.5px)",
          opacity: interpolate(frame, [20, 34], [0, 1], clamp),
        }}
      >
        e clientes
      </Title>
    </LightBg>
  );
};

// 04 — "e seus clientes"
export const Clientes: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <LightBg>
      <Glass
        src="img/mock_verde.png"
        style={{ left: 40, top: 300, width: 400, height: 440, rotate: "-4deg", ...pop(frame, 0, 18) }}
      />
      <Glass
        blur
        src="img/mock_vermelha.png"
        style={{ left: 780, top: 260, width: 340, height: 400, translate: `0px ${-frame}px` }}
      />
      <Title style={{ top: 860, fontSize: 92, ...enter(frame, 2, 12) }}>
        e seus <span style={{ color: colors.red }}>clientes</span>
      </Title>
      <Glass
        cover
        src="img/shot_18extravaganza.jpg"
        style={{ left: 460, top: 1060, width: 560, height: 440, rotate: "3deg", ...pop(frame, 8, 20) }}
      />
      <Glass
        blur
        src="img/mock_verde.png"
        style={{ left: -60, top: 1250, width: 400, height: 380, translate: `0px ${-frame * 1.2}px` }}
      />
    </LightBg>
  );
};
