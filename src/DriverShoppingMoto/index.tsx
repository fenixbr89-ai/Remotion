import React from "react";
import { AbsoluteFill, Sequence, staticFile } from "remotion";
import { Audio } from "@remotion/media";
import { TRANSICAO } from "./Cena";
import {
  C01Sonho,
  C02Entrada,
  C03Driver,
  C04Moto,
  C05Trabalho,
  C06Caucao,
  C07Preco1,
  C08Preco2,
  C09Plano,
  C10Sua,
  C11Whats,
} from "./cenas";

// Início de cada cena, em segundos, encaixado nas pausas da narração
// (narracao.wav). Cada cena começa logo depois que a frase anterior termina.
const INICIOS_S = [0, 2.48, 4.91, 7.77, 10.25, 11.52, 14.03, 18.8, 21.84, 24.12, 26.07];
const FIM_S = 29.6;
const FPS = 30;
const LISTA: { nome: string; C: React.FC<{ dur: number }> }[] = [
  { nome: "sonho", C: C01Sonho },
  { nome: "entrada", C: C02Entrada },
  { nome: "driver", C: C03Driver },
  { nome: "moto", C: C04Moto },
  { nome: "trabalho", C: C05Trabalho },
  { nome: "caucao", C: C06Caucao },
  { nome: "preco1", C: C07Preco1 },
  { nome: "preco2", C: C08Preco2 },
  { nome: "plano", C: C09Plano },
  { nome: "sua", C: C10Sua },
  { nome: "whats", C: C11Whats },
];
const quadro = (s: number) => Math.round(s * FPS);
export const CENAS = LISTA.map((c, i) => ({
  ...c,
  dur:
    i < LISTA.length - 1
      ? quadro(INICIOS_S[i + 1]) - quadro(INICIOS_S[i]) + TRANSICAO
      : quadro(FIM_S) - quadro(INICIOS_S[i]),
}));

export const inicios = INICIOS_S.map(quadro);

export const DURACAO_TOTAL =
  inicios[inicios.length - 1] + CENAS[CENAS.length - 1].dur;

export const DriverShoppingMoto: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#0A0A0A" }}>
    {CENAS.map(({ nome, dur, C }, i) => (
      <Sequence key={nome} name={`${i + 1} ${nome}`} from={inicios[i]} durationInFrames={dur}>
        <C dur={dur} />
      </Sequence>
    ))}
    <Audio src={staticFile("driver-shopping/narracao.wav")} />
  </AbsoluteFill>
);
