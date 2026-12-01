import React from "react";
import { AbsoluteFill, Sequence, interpolate, interpolateColors } from "remotion";
import { SceneShell, TR_LEN, Transition } from "./camera";
import { CaptionColors, CaptionTrack, Chunk } from "./captions";
import { C, Tone, tone } from "./theme";
import { S0Hook } from "./scenes/Hook";
import { S1PraVoce, S3AteOFinal, S4ImagemEstatica, S5NemVe } from "./scenes/Part1";
import { S6Movimento } from "./scenes/Movimento";
import {
  S10SegueComenta,
  S11DezPrimeiras,
  S12TrintaReais,
  S13Agora,
  S7Cliente,
  S8CemATrezentos,
  S9DeGraca,
} from "./scenes/Part2";

type SceneDef = {
  id: string;
  dur: number;
  C: React.FC;
  tone: Tone;
  next: Transition;
  push?: number;
  /** caption chunks, frames relative to the scene start; *word* = italic serif */
  lines: [number, string][];
};

// Script v2: hook first, every line continues the previous one.
export const SCENES: SceneDef[] = [
  {
    id: "hook",
    dur: 54,
    C: S0Hook,
    tone: "dark",
    next: "whip",
    push: 0.06,
    lines: [
      [-2, "você ia passar *direto,*"],
      [28, "mas *parou.*"],
    ],
  },
  {
    id: "movimento",
    dur: 46,
    C: S6Movimento,
    tone: "lime",
    next: "circle",
    lines: [
      [2, "por causa do"],
      [29, "*movimento.*"],
    ],
  },
  {
    id: "pra-voce",
    dur: 120,
    C: S1PraVoce,
    tone: "dark",
    next: "zoom",
    push: 0.05,
    lines: [
      [4, "e eu vou fazer"],
      [30, "um vídeo desse"],
      [58, "pra *você*"],
      [88, "de *graça.*"],
    ],
  },
  {
    id: "ate-o-final",
    dur: 96,
    C: S3AteOFinal,
    tone: "dark",
    next: "zoom",
    lines: [
      [2, "mas *atenção:*"],
      [26, "só pra quem assistir"],
      [56, "até o *final.*"],
    ],
  },
  {
    id: "imagem-estatica",
    dur: 100,
    C: S4ImagemEstatica,
    tone: "light",
    next: "whip",
    lines: [
      [4, "sua empresa não vende"],
      [32, "porque posta"],
      [56, "imagem *estática.*"],
    ],
  },
  {
    id: "nem-ve",
    dur: 96,
    C: S5NemVe,
    tone: "light",
    next: "zoom",
    lines: [
      [2, "a pessoa passa o dedo..."],
      [44, "e nem *vê.*"],
    ],
  },
  {
    id: "cliente",
    dur: 170,
    C: S7Cliente,
    tone: "dark",
    next: "zoom",
    lines: [
      [4, "enquanto você posta *foto,*"],
      [40, "o concorrente posta *vídeo*"],
      [80, "e leva o *cliente.*"],
    ],
  },
  {
    id: "cem-a-trezentos",
    dur: 130,
    C: S8CemATrezentos,
    tone: "light",
    next: "whip",
    lines: [
      [4, "isso é um *motion.*"],
      [36, "hoje ele sai de"],
      [64, "cem a *trezentos.*"],
    ],
  },
  {
    id: "de-graca",
    dur: 92,
    C: S9DeGraca,
    tone: "dark",
    next: "whip",
    lines: [
      [2, "mas o *seu,*"],
      [28, "eu faço de *graça.*"],
    ],
  },
  {
    id: "segue-comenta",
    dur: 130,
    C: S10SegueComenta,
    tone: "light",
    next: "zoom",
    lines: [
      [2, "é só fazer isso:"],
      [26, "me *segue*"],
      [54, "comenta *MOTION*"],
      [86, "e eu faço o *seu.*"],
    ],
  },
  {
    id: "dez-primeiras",
    dur: 90,
    C: S11DezPrimeiras,
    tone: "dark",
    next: "circle",
    lines: [
      [2, "só que vale só pras"],
      [30, "*dez* primeiras."],
    ],
  },
  {
    id: "trinta-reais",
    dur: 140,
    C: S12TrintaReais,
    tone: "lime",
    next: "whip",
    lines: [
      [2, "acabou a *vaga?*"],
      [30, "relaxa:"],
      [54, "sai por *trinta* reais."],
    ],
  },
  {
    id: "agora",
    dur: 150,
    C: S13Agora,
    tone: "lime",
    next: "none",
    lines: [
      [2, "*corre:*"],
      [24, "segue e comenta"],
      [52, "*agora.*"],
    ],
  },
];

export const TOTAL = SCENES.reduce((a, s) => a + s.dur, 0);

const STARTS = SCENES.reduce<number[]>((acc, s, i) => [...acc, i === 0 ? 0 : acc[i - 1] + SCENES[i - 1].dur], []);

const CHUNKS: Chunk[] = SCENES.flatMap((s, i) => s.lines.map(([at, text]) => ({ at: STARTS[i] + at, text })));

/** Caption colours follow the background and blend across each transition. */
const colorsAt = (frame: number): CaptionColors => {
  let i = 0;
  while (i < SCENES.length - 1 && frame >= STARTS[i + 1]) i++;
  const cur = tone(SCENES[i].tone);
  const pick = (t: ReturnType<typeof tone>) => [t.big, t.italic, t.phrase];
  // blend with the neighbour inside the transition window around a boundary
  const blend = (a: ReturnType<typeof tone>, b: ReturnType<typeof tone>, p: number): CaptionColors => {
    const [x, y] = [pick(a), pick(b)];
    return {
      big: interpolateColors(p, [0, 1], [x[0], y[0]]),
      italic: interpolateColors(p, [0, 1], [x[1], y[1]]),
      phrase: interpolateColors(p, [0, 1], [x[2], y[2]]),
    };
  };
  const nextStart = STARTS[i + 1];
  if (i < SCENES.length - 1 && frame > nextStart - 6) {
    return blend(cur, tone(SCENES[i + 1].tone), interpolate(frame, [nextStart - 6, nextStart + 6], [0, 1]));
  }
  if (i > 0 && frame < STARTS[i] + 6) {
    return blend(tone(SCENES[i - 1].tone), cur, interpolate(frame, [STARTS[i] - 6, STARTS[i] + 6], [0, 1]));
  }
  return { big: cur.big, italic: cur.italic, phrase: cur.phrase };
};

export const MotionVertical: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: C.black }}>
      {SCENES.map((s, i) => {
        const enter: Transition = i === 0 ? "none" : SCENES[i - 1].next;
        const pre = Math.ceil(TR_LEN[enter] / 2);
        const post = Math.ceil(TR_LEN[s.next] / 2);
        return (
          <Sequence key={s.id} name={s.id} from={STARTS[i] - pre} durationInFrames={pre + s.dur + post} layout="none">
            <SceneShell id={s.id} pre={pre} dur={s.dur} enter={enter} exit={s.next} push={s.push}>
              <s.C />
            </SceneShell>
          </Sequence>
        );
      })}
      <CaptionTrack chunks={CHUNKS} colorsAt={colorsAt} />
    </AbsoluteFill>
  );
};
