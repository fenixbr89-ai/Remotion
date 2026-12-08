import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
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

// Tabela de cenas (duração em frames a 30 fps). Quando chegar a narração,
// ajustar as durações para cada cena começar logo depois da frase anterior.
export const CENAS: { nome: string; dur: number; C: React.FC<{ dur: number }> }[] = [
  { nome: "sonho", dur: 96, C: C01Sonho },
  { nome: "entrada", dur: 96, C: C02Entrada },
  { nome: "driver", dur: 96, C: C03Driver },
  { nome: "moto", dur: 100, C: C04Moto },
  { nome: "trabalho", dur: 84, C: C05Trabalho },
  { nome: "caucao", dur: 96, C: C06Caucao },
  { nome: "preco1", dur: 100, C: C07Preco1 },
  { nome: "preco2", dur: 96, C: C08Preco2 },
  { nome: "plano", dur: 96, C: C09Plano },
  { nome: "sua", dur: 90, C: C10Sua },
  { nome: "whats", dur: 130, C: C11Whats },
];

export const inicios = CENAS.reduce<number[]>((acc, c, i) => {
  acc.push(i === 0 ? 0 : acc[i - 1] + CENAS[i - 1].dur - TRANSICAO);
  return acc;
}, []);

export const DURACAO_TOTAL =
  inicios[inicios.length - 1] + CENAS[CENAS.length - 1].dur;

export const DriverShoppingMoto: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#0A0A0A" }}>
    {CENAS.map(({ nome, dur, C }, i) => (
      <Sequence key={nome} name={`${i + 1} ${nome}`} from={inicios[i]} durationInFrames={dur}>
        <C dur={dur} />
      </Sequence>
    ))}
  </AbsoluteFill>
);
