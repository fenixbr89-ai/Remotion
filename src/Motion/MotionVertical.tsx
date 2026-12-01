import React from "react";
import { AbsoluteFill, Audio, Sequence, interpolate, interpolateColors, staticFile } from "remotion";
import { SceneShell, TR_LEN, Transition } from "./camera";
import { Cap, CaptionColors, CaptionTrack } from "./captions";
import { C, FPS, Tone, tone } from "./theme";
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
  cemCount,
} from "./scenes/Part2";

type SceneDef = {
  id: string;
  C: React.FC;
  tone: Tone;
  next: Transition;
  push?: number;
  /**
   * caption, in SECONDS from the start of this scene:
   * [phrase starts, phrase ends, grey phrase, big line, beats]
   * The grey phrase types while it is spoken; each beat is when the narrator
   * says that part of the big line. *word* = italic serif; " | " = next beat.
   */
  cap: [number, number, string, string, number[]];
};

// Script v3 ("efeito coceira") timed to narracao_unica.wav (one take, normal
// conversational read). Word times come from a speech-to-text pass (Vosk);
// every cut sits in the breath between two sentences.
const NARRATION = "narracao_unica.wav";
const CUTS = [0, 3.29, 6.47, 9.6, 11.72, 13.97, 17.6, 21.75, 23.85, 27.8, 29.7, 32.65];
const END = 37.56 + 1.5; // narration length + a short hold on the last card

const SCENE_DEFS: SceneDef[] = [
  { id: "hook", C: S0Hook, tone: "dark", next: "zoom", push: 0.06,
    cap: [0.09, 1.4, "eu vou fazer um vídeo desse", "pra *você* | de *graça.*", [1.53, 2.34]] },
  { id: "ate-o-final", C: S3AteOFinal, tone: "dark", next: "zoom",
    cap: [0.19, 2.01, "mas atenção: só pra quem assistir", "até o *final.*", [2.03]] },
  { id: "imagem-estatica", C: S4ImagemEstatica, tone: "light", next: "whip",
    cap: [0.28, 2.03, "sua empresa não vende porque posta", "imagem *estática.*", [2.05]] },
  { id: "nem-ve", C: S5NemVe, tone: "light", next: "zoom",
    cap: [0.09, 1.3, "a pessoa passa o dedo...", "e nem *vê.*", [1.32]] },
  { id: "movimento", C: S6Movimento, tone: "lime", next: "circle",
    cap: [0.25, 1.38, "o que vende hoje é", "*movimento.*", [1.39]] },
  { id: "cliente", C: S7Cliente, tone: "dark", next: "zoom",
    cap: [0.16, 1.33, "enquanto você posta foto,", "ele posta *vídeo*\n| e leva o *cliente.*", [1.66, 2.62]] },
  { id: "cem-a-trezentos", C: S8CemATrezentos, tone: "light", next: "whip",
    cap: [0.22, 2.6, "isso é um motion. hoje ele sai de", "cem a *trezentos.*", [2.65]] },
  { id: "de-graca", C: S9DeGraca, tone: "dark", next: "whip",
    cap: [0.09, 1.2, "mas o seu, eu faço", "de *graça.*", [1.26]] },
  { id: "segue-comenta", C: S10SegueComenta, tone: "light", next: "zoom",
    cap: [0.18, 1.95, "é só fazer isso: me segue e", "comenta *MOTION*\n| no meu último *vídeo.*", [2.01, 2.94]] },
  { id: "dez-primeiras", C: S11DezPrimeiras, tone: "dark", next: "circle",
    cap: [0.22, 1.05, "só que vale só pras", "*dez* primeiras.", [1.09]] },
  { id: "trinta-reais", C: S12TrintaReais, tone: "lime", next: "whip",
    cap: [0.21, 1.8, "acabou a vaga? relaxa:", "só *trinta* reais.", [1.89]] },
  { id: "agora", C: S13Agora, tone: "lime", next: "none",
    cap: [0.2, 2.25, "você chegou até o final. corre:", "segue e comenta *MOTION*\n| no meu último *vídeo.*", [2.39, 3.86]] },
];

const sec = (t: number) => Math.round(t * FPS);

const STARTS = CUTS.map(sec);

export const SCENES = SCENE_DEFS.map((s, i) => ({
  ...s,
  dur: (i + 1 < CUTS.length ? sec(CUTS[i + 1]) : sec(END)) - STARTS[i],
}));

export const TOTAL = sec(END);

const CAPS: Cap[] = SCENES.map((s, i) => {
  const [t0, t1, phrase, big, beats] = s.cap;
  return {
    at: STARTS[i] + sec(t0),
    phrase,
    big,
    beats: beats.map((b) => sec(b) - sec(t0)),
    cps: phrase.length / Math.max(sec(t1) - sec(t0), 1),
  };
});

/** One soft tick each time the "trezentos" counter passes another 25. */
function counterTicks(): LocalSfx[] {
  const out: LocalSfx[] = [];
  let last = -10;
  for (let f = 10; f < 101; f++) {
    if (Math.floor(cemCount(f).b / 25) !== Math.floor(cemCount(f - 1).b / 25) && f - last >= 3) {
      out.push([f, "tick", 0.25]);
      last = f;
    }
  }
  return out;
}

/** In-scene sound effects: [scene frame, sound, volume?, skip?, length?]. None on the cuts. */
const SCENE_SFX: Record<string, LocalSfx[]> = {
  hook: [
    [0, "swipe", 0.5, 4, 24],
    [46, "pop", 0.5],
  ],
  "ate-o-final": [[82, "positive", 0.4, 0, 24]],
  "nem-ve": [[12, "pop", 0.4]],
  cliente: [
    [79, "notify", 0.5],
    [88, "notify", 0.5],
    [97, "notify", 0.5],
  ],
  // light ticks that follow the rolling numbers (they slow down with them)
  "cem-a-trezentos": [...counterTicks(), [101, "countEnd", 0.4]],
  "de-graca": [[10, "pop", 0.5]],
  "segue-comenta": [
    [34, "confirm", 0.5, 0, 15],
    [60, "confirm", 0.5, 0, 15],
    [95, "confirm", 0.5, 0, 15],
  ],
  "dez-primeiras": Array.from({ length: 10 }, (_, i): LocalSfx => [7 + i * 3, "tick", 0.3]),
  "trinta-reais": [
    [8, "strike", 0.45],
    [75, "countEnd", 0.45],
  ],
  agora: [
    [72, "pop", 0.5],
    ...Array.from({ length: 6 }, (_, i): LocalSfx => [91 + i * 3, "key", 0.3]),
    [110, "notify", 0.5],
    [118, "positive", 0.4, 0, 24],
  ],
};

// effects sit under the voice
const SFX: Sfx[] = SCENES.flatMap((s, i) =>
  (SCENE_SFX[s.id] ?? []).map(([at, key, vol, skip, len]) => ({ at: STARTS[i] + at, file: S[key], vol, skip, len })),
);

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
      <Audio src={staticFile(`narracao/${NARRATION}`)} />
    </AbsoluteFill>
  );
};
