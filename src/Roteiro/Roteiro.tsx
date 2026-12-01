import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { COLORS, setPalette } from "../Criativo/theme";
import {
  S01Hook,
  S02DeGraca,
  S03Atencao,
  S04NaoVendendo,
  S05Estatica,
  S06NaoVende,
  S07PassaDedo,
  S08Movimento,
} from "./Part1";
import {
  S09FotoVideo,
  S10LevaCliente,
  S11IssoMotion,
  S12Preco,
  S13Gratis,
  S14SegueComenta,
  S15DezVagas,
  S16Relaxa,
  S17Corre,
} from "./Part2";

/**
 * One scene per sentence of the script. `dur` is in frames (30fps) and is the
 * time the narration needs for that line (~3 words/s). If you record the
 * voice-over, adjust these numbers to match it.
 */
export const ROTEIRO: { name: string; dur: number; C: React.FC }[] = [
  { name: "Eu vou fazer um vídeo desse pra você", dur: 70, C: S01Hook },
  { name: "De graça", dur: 34, C: S02DeGraca },
  { name: "Mas atenção: só pra quem assistir até o final", dur: 80, C: S03Atencao },
  { name: "Sua empresa não tá vendendo", dur: 56, C: S04NaoVendendo },
  { name: "porque você só tá postando imagem estática", dur: 72, C: S05Estatica },
  { name: "E imagem estática não vende mais", dur: 54, C: S06NaoVende },
  { name: "A pessoa passa o dedo e nem vê", dur: 62, C: S07PassaDedo },
  { name: "O que vende hoje é movimento", dur: 60, C: S08Movimento },
  { name: "Enquanto você posta foto, o concorrente posta vídeo", dur: 84, C: S09FotoVideo },
  { name: "e leva o cliente que podia ser seu", dur: 62, C: S10LevaCliente },
  { name: "Isso é um motion", dur: 48, C: S11IssoMotion },
  { name: "E hoje ele sai de 100 a 300 reais", dur: 84, C: S12Preco },
  { name: "Mas eu vou fazer o seu de graça", dur: 60, C: S13Gratis },
  { name: "É só me seguir e comentar MOTION", dur: 116, C: S14SegueComenta },
  { name: "Só pras dez primeiras pessoas", dur: 68, C: S15DezVagas },
  { name: "Se acabou, relaxa: R$ 30", dur: 116, C: S16Relaxa },
  { name: "Corre, me segue e comenta agora", dur: 100, C: S17Corre },
];

export const ROTEIRO_DURATION = ROTEIRO.reduce((a, s) => a + s.dur, 0);

export const Roteiro: React.FC = () => {
  setPalette("amarelo");
  let from = 0;
  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.dark }}>
      {ROTEIRO.map(({ name, dur, C }) => {
        const start = from;
        from += dur;
        return (
          <Sequence key={name} name={name} from={start} durationInFrames={dur}>
            <C />
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};
