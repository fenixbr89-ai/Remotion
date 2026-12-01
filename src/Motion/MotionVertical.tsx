import React from "react";
import { AbsoluteFill, Sequence, interpolate, interpolateColors } from "remotion";
import { SceneShell, TR_LEN, Transition } from "./camera";
import { Cap, CaptionColors, CaptionTrack } from "./captions";
import { C, Tone, tone } from "./theme";
import { LocalSfx, S, Sfx, SfxTrack } from "./sfx";
import { S0Hook } from "./scenes/Hook";
import { S3AteOFinal, S4ImagemEstatica, S5NemVe } from "./scenes/Part1";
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
  /**
   * captions, frames relative to the scene start: [at, grey phrase, big line, beats]
   * *word* = italic serif highlight; " | " holds the next words until the next beat
   */
  caps: [number, string, string, number[]][];
};

// Script v3 ("efeito coceira"): the free offer in the first 2s, then the open
// loop "só pra quem assistir até o final"; each caption continues the previous one.
export const SCENES: SceneDef[] = [
  {
    id: "hook",
    dur: 78,
    C: S0Hook,
    tone: "dark",
    next: "zoom",
    push: 0.06,
    caps: [[0, "eu vou fazer um vídeo desse", "pra *você* | de *graça.*", [26, 44]]],
  },
  {
    id: "ate-o-final",
    dur: 96,
    C: S3AteOFinal,
    tone: "dark",
    next: "zoom",
    caps: [[2, "mas atenção: só pra quem assistir", "até o *final.*", [38]]],
  },
  {
    id: "imagem-estatica",
    dur: 100,
    C: S4ImagemEstatica,
    tone: "light",
    next: "whip",
    caps: [[4, "sua empresa não vende porque posta", "imagem *estática.*", [54]]],
  },
  {
    id: "nem-ve",
    dur: 96,
    C: S5NemVe,
    tone: "light",
    next: "zoom",
    caps: [[2, "a pessoa passa o dedo...", "e nem *vê.*", [42]]],
  },
  {
    id: "movimento",
    dur: 46,
    C: S6Movimento,
    tone: "lime",
    next: "circle",
    caps: [[2, "o que vende hoje é", "*movimento.*", [27]]],
  },
  {
    id: "cliente",
    dur: 170,
    C: S7Cliente,
    tone: "dark",
    next: "zoom",
    caps: [[4, "enquanto você posta foto,", "ele posta *vídeo*\n| e leva o *cliente.*", [36, 78]]],
  },
  {
    id: "cem-a-trezentos",
    dur: 130,
    C: S8CemATrezentos,
    tone: "light",
    next: "whip",
    caps: [[4, "isso é um motion. hoje ele sai de", "cem a *trezentos.*", [60]]],
  },
  {
    id: "de-graca",
    dur: 92,
    C: S9DeGraca,
    tone: "dark",
    next: "whip",
    caps: [[2, "mas o seu, eu faço", "de *graça.*", [26]]],
  },
  {
    id: "segue-comenta",
    dur: 130,
    C: S10SegueComenta,
    tone: "light",
    next: "zoom",
    caps: [[2, "é só fazer isso: me segue e", "comenta *MOTION*\n| no meu último *vídeo.*", [26, 54]]],
  },
  {
    id: "dez-primeiras",
    dur: 90,
    C: S11DezPrimeiras,
    tone: "dark",
    next: "circle",
    caps: [[2, "só que vale só pras", "*dez* primeiras.", [28]]],
  },
  {
    id: "trinta-reais",
    dur: 140,
    C: S12TrintaReais,
    tone: "lime",
    next: "whip",
    caps: [[2, "acabou a vaga? relaxa:", "só *trinta* reais.", [52]]],
  },
  {
    id: "agora",
    dur: 180,
    C: S13Agora,
    tone: "lime",
    next: "none",
    caps: [[2, "você chegou até o final. corre:", "segue e comenta *MOTION*\n| no meu último *vídeo.*", [30, 56]]],
  },
];

export const TOTAL = SCENES.reduce((a, s) => a + s.dur, 0);

const STARTS = SCENES.reduce<number[]>((acc, s, i) => [...acc, i === 0 ? 0 : acc[i - 1] + SCENES[i - 1].dur], []);

const CAPS: Cap[] = SCENES.flatMap((s, i) =>
  s.caps.map(([at, phrase, big, beats]) => ({ at: STARTS[i] + at, phrase, big, beats })),
);

/** In-scene sound effects: [scene frame, sound, volume?, skip?, length?]. None on the cuts. */
const SCENE_SFX: Record<string, LocalSfx[]> = {
  hook: [
    [0, "swipe", 0.7, 4, 24],
    [24, "brake", 0.9],
    [28, "pop", 0.8],
    [46, "reward", 0.7, 0, 36],
  ],
  "ate-o-final": [[84, "positive", 0.6, 0, 24]],
  "imagem-estatica": [[58, "denied", 0.5, 0, 30]],
  "nem-ve": [
    [14, "swipeUp", 0.8],
    [20, "pop", 0.6],
    [40, "swipeUp", 0.8],
    [66, "swipeUp", 0.8],
  ],
  movimento: [[6, "glassy", 0.9, 8, 40]],
  cliente: [
    [84, "notify", 0.8],
    [100, "notify", 0.8],
    [116, "notify", 0.8],
  ],
  "cem-a-trezentos": [
    [64, "countStart", 0.7],
    [100, "countEnd", 0.7],
  ],
  "de-graca": [
    [30, "pop", 0.8],
    [60, "reward", 0.7, 0, 36],
  ],
  "segue-comenta": [
    [26, "confirm", 0.8, 0, 15],
    [54, "confirm", 0.8, 0, 15],
    [86, "confirm", 0.8, 0, 15],
  ],
  "dez-primeiras": Array.from({ length: 10 }, (_, i): LocalSfx => [23 + i * 5, "tick", 0.45]),
  "trinta-reais": [
    [8, "strike", 0.7],
    [84, "countEnd", 0.7],
  ],
  agora: [
    [30, "pop", 0.8],
    ...Array.from({ length: 6 }, (_, i): LocalSfx => [41 + i * 3, "key", 0.4]),
    [64, "notify", 0.8],
    [76, "positive", 0.6, 0, 24],
  ],
};

const ELEMENT_SFX: Sfx[] = SCENES.flatMap((s, i) =>
  (SCENE_SFX[s.id] ?? []).map(([at, key, vol, skip, len]) => ({ at: STARTS[i] + at, file: S[key], vol, skip, len })),
);

// a soft tick under each big-word beat, unless another sound is already there
const WORD_SFX: Sfx[] = CAPS.flatMap((c) => c.beats.map((b) => c.at + b))
  .filter((at) => !ELEMENT_SFX.some((e) => Math.abs(e.at - at) <= 4))
  .map((at) => ({ at, file: S.word, vol: 0.35, len: 12 }));

const SFX: Sfx[] = [...ELEMENT_SFX, ...WORD_SFX];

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
      <CaptionTrack caps={CAPS} colorsAt={colorsAt} />
      <SfxTrack items={SFX} />
    </AbsoluteFill>
  );
};
