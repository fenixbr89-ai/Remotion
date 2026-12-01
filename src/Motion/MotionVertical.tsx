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
} from "./scenes/Part2";

type SceneDef = {
  id: string;
  /** narration file for this scene (public/narracao); the scene lasts as long as it */
  voice: string;
  /** extra frames held after the narration ends */
  hold?: number;
  C: React.FC;
  tone: Tone;
  next: Transition;
  push?: number;
  /**
   * caption, in SECONDS of this scene's narration:
   * [phrase starts, phrase ends, grey phrase, big line, beats]
   * The grey phrase types while it is spoken; each beat is when the narrator
   * says that part of the big line. *word* = italic serif; " | " = next beat.
   */
  cap: [number, number, string, string, number[]];
};

// Script v3 ("efeito coceira"), now timed to the recorded narration
// (Narracao_Motion_completa.zip, natural version, one file per scene).
// Beats come from the pauses measured in each file.
const SCENE_DEFS: SceneDef[] = [
  {
    id: "hook",
    voice: "cena01_gancho.wav",
    C: S0Hook,
    tone: "dark",
    next: "zoom",
    push: 0.06,
    cap: [0.21, 1.67, "eu vou fazer um vídeo desse", "pra *você* | de *graça.*", [1.8, 2.25]],
  },
  {
    id: "ate-o-final",
    voice: "cena02_coceira.wav",
    C: S3AteOFinal,
    tone: "dark",
    next: "zoom",
    cap: [0.34, 3.9, "mas atenção: só pra quem assistir", "até o *final.*", [4.09]],
  },
  {
    id: "imagem-estatica",
    voice: "cena03_problema.wav",
    C: S4ImagemEstatica,
    tone: "light",
    next: "whip",
    cap: [0.27, 2.27, "sua empresa não vende porque posta", "imagem *estática.*", [2.36]],
  },
  {
    id: "nem-ve",
    voice: "cena04_dor.wav",
    C: S5NemVe,
    tone: "light",
    next: "zoom",
    cap: [0.37, 2.43, "a pessoa passa o dedo...", "e nem *vê.*", [2.94]],
  },
  {
    id: "movimento",
    voice: "cena05_virada.wav",
    C: S6Movimento,
    tone: "lime",
    next: "circle",
    cap: [0.28, 1.23, "o que vende hoje é", "*movimento.*", [1.95]],
  },
  {
    id: "cliente",
    voice: "cena06_comparacao.wav",
    C: S7Cliente,
    tone: "dark",
    next: "zoom",
    cap: [0.27, 2.42, "enquanto você posta foto,", "ele posta *vídeo*\n| e leva o *cliente.*", [2.68, 4.91]],
  },
  {
    id: "cem-a-trezentos",
    voice: "cena07_valor.wav",
    C: S8CemATrezentos,
    tone: "light",
    next: "whip",
    cap: [0.26, 2.96, "isso é um motion. hoje ele sai de", "cem a *trezentos.*", [3.13]],
  },
  {
    id: "de-graca",
    voice: "cena08_presente.wav",
    C: S9DeGraca,
    tone: "dark",
    next: "whip",
    cap: [0.25, 2.38, "mas o seu, eu faço", "de *graça.*", [2.87]],
  },
  {
    id: "segue-comenta",
    voice: "cena09_instrucao.wav",
    C: S10SegueComenta,
    tone: "light",
    next: "zoom",
    cap: [0.25, 2.11, "é só fazer isso: me segue e", "comenta *MOTION*\n| no meu último *vídeo.*", [2.39, 3.55]],
  },
  {
    id: "dez-primeiras",
    voice: "cena10_escassez.wav",
    hold: 6,
    C: S11DezPrimeiras,
    tone: "dark",
    next: "circle",
    cap: [0.05, 1.37, "só que vale só pras", "*dez* primeiras.", [1.46]],
  },
  {
    id: "trinta-reais",
    voice: "cena11_alivio.wav",
    C: S12TrintaReais,
    tone: "lime",
    next: "whip",
    cap: [0.31, 2.89, "acabou a vaga? relaxa:", "só *trinta* reais.", [3.59]],
  },
  {
    id: "agora",
    voice: "cena12_cta.wav",
    hold: 45,
    C: S13Agora,
    tone: "lime",
    next: "none",
    cap: [0.28, 3.04, "você chegou até o final. corre:", "segue e comenta *MOTION*\n| no meu último *vídeo.*", [3.31, 4.45]],
  },
];

// narration length of each scene file, in seconds (measured with ffprobe)
const VOICE_SEC: Record<string, number> = {
  "cena01_gancho.wav": 3.44,
  "cena02_coceira.wav": 5.44,
  "cena03_problema.wav": 3.88,
  "cena04_dor.wav": 3.96,
  "cena05_virada.wav": 2.96,
  "cena06_comparacao.wav": 6.6,
  "cena07_valor.wav": 4.72,
  "cena08_presente.wav": 3.84,
  "cena09_instrucao.wav": 4.88,
  "cena10_escassez.wav": 2.24,
  "cena11_alivio.wav": 4.92,
  "cena12_cta.wav": 5.68,
};

const sec = (t: number) => Math.round(t * FPS);

export const SCENES = SCENE_DEFS.map((s) => ({ ...s, dur: sec(VOICE_SEC[s.voice]) + (s.hold ?? 0) }));

export const TOTAL = SCENES.reduce((a, s) => a + s.dur, 0);

const STARTS = SCENES.reduce<number[]>((acc, s, i) => [...acc, i === 0 ? 0 : acc[i - 1] + SCENES[i - 1].dur], []);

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

/** In-scene sound effects: [scene frame, sound, volume?, skip?, length?]. None on the cuts. */
const SCENE_SFX: Record<string, LocalSfx[]> = {
  hook: [
    [0, "swipe", 0.5, 4, 24],
    [24, "brake", 0.6],
    [55, "pop", 0.5],
    [68, "reward", 0.45, 0, 36],
  ],
  "ate-o-final": [[150, "positive", 0.4, 0, 24]],
  "imagem-estatica": [[71, "denied", 0.35, 0, 30]],
  "nem-ve": [
    [14, "swipeUp", 0.5],
    [20, "pop", 0.4],
    [40, "swipeUp", 0.5],
    [66, "swipeUp", 0.5],
  ],
  movimento: [[36, "glassy", 0.6, 8, 40]],
  cliente: [
    [147, "notify", 0.5],
    [160, "notify", 0.5],
    [173, "notify", 0.5],
  ],
  "cem-a-trezentos": [
    [94, "countStart", 0.45],
    [130, "countEnd", 0.45],
  ],
  "de-graca": [
    [30, "pop", 0.5],
    [88, "reward", 0.45, 0, 36],
  ],
  "segue-comenta": [
    [44, "confirm", 0.5, 0, 15],
    [72, "confirm", 0.5, 0, 15],
    [110, "confirm", 0.5, 0, 15],
  ],
  "dez-primeiras": Array.from({ length: 10 }, (_, i): LocalSfx => [9 + i * 4, "tick", 0.3]),
  "trinta-reais": [
    [10, "strike", 0.45],
    [128, "countEnd", 0.45],
  ],
  agora: [
    [100, "pop", 0.5],
    ...Array.from({ length: 6 }, (_, i): LocalSfx => [115 + i * 3, "key", 0.3]),
    [136, "notify", 0.5],
    [150, "positive", 0.4, 0, 24],
  ],
};

// effects sit under the voice: kept quieter than before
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
      {SCENES.map((s, i) => (
        <Sequence key={`voice-${s.id}`} name={`voz ${s.voice}`} from={STARTS[i]} durationInFrames={sec(VOICE_SEC[s.voice])} layout="none">
          <Audio src={staticFile(`narracao/${s.voice}`)} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
