import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { SceneShell, TR_LEN, Transition } from "./camera";
import { C } from "./theme";
import { S1PraVoce, S2DeGraca, S3AteOFinal, S4ImagemEstatica, S5NemVe } from "./scenes/Part1";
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

type SceneDef = { id: string; dur: number; C: React.FC; next: Transition };

// Durations follow the cut points of motion_v6 (the v3.html script).
export const SCENES: SceneDef[] = [
  { id: "pra-voce", dur: 87, C: S1PraVoce, next: "whip" },
  { id: "de-graca", dur: 41, C: S2DeGraca, next: "circle" },
  { id: "ate-o-final", dur: 90, C: S3AteOFinal, next: "zoom" },
  { id: "imagem-estatica", dur: 127, C: S4ImagemEstatica, next: "whip" },
  { id: "nem-ve", dur: 133, C: S5NemVe, next: "zoom" },
  { id: "movimento", dur: 44, C: S6Movimento, next: "circle" },
  { id: "cliente", dur: 213, C: S7Cliente, next: "zoom" },
  { id: "cem-a-trezentos", dur: 153, C: S8CemATrezentos, next: "whip" },
  { id: "de-graca-2", dur: 82, C: S9DeGraca, next: "whip" },
  { id: "segue-comenta", dur: 125, C: S10SegueComenta, next: "zoom" },
  { id: "dez-primeiras", dur: 88, C: S11DezPrimeiras, next: "circle" },
  { id: "trinta-reais", dur: 152, C: S12TrintaReais, next: "whip" },
  { id: "agora", dur: 105, C: S13Agora, next: "none" },
];

export const TOTAL = SCENES.reduce((a, s) => a + s.dur, 0);

export const MotionVertical: React.FC = () => {
  let start = 0;
  return (
    <AbsoluteFill style={{ backgroundColor: C.black }}>
      {SCENES.map((s, i) => {
        const enter: Transition = i === 0 ? "none" : SCENES[i - 1].next;
        const pre = Math.ceil(TR_LEN[enter] / 2);
        const post = Math.ceil(TR_LEN[s.next] / 2);
        const from = start - pre;
        start += s.dur;
        return (
          <Sequence key={s.id} name={s.id} from={from} durationInFrames={pre + s.dur + post} layout="none">
            <SceneShell id={s.id} pre={pre} dur={s.dur} enter={enter} exit={s.next}>
              <s.C />
            </SceneShell>
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};
