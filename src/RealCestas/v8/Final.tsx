import React from "react";
import { AbsoluteFill, interpolate, staticFile } from "remotion";
import { Audio } from "@remotion/media";
import { FrameMap, RealCestasV8 } from "./Video";

// Sincronia com a narração (narracao_v10.wav, 36,4s): [quadro real, quadro da animação]
const SYNC: [number, number][] = [
  [0, 0],
  [114, 128], // "a sua família"
  [146, 168], // "seus colaboradores"
  [182, 210], // "e os seus clientes"
  [225, 248], // "Conheça a Real Cestas"
  [279, 318], // "São 14 modelos de Cesta de Natal"
  [355, 380], // "e 4 modelos de Baú Artesanal"
  [423, 430], // "com produtos selecionados..."
  [538, 498], // "Aqui, você faz seu pedido..."
  [673, 616], // "E a nossa equipe prepara..." (um pouco depois, para "poucos minutos" ficar mais tempo)
  [773, 700], // "Real Cestas."
  [814, 716], // "Há mais de 26 anos..."
  [950, 812], // "Acesse www.realcestasloja.com.br..."
  [1125, 960],
];
export const FINAL_FRAMES = 1125;

const map = (f: number) =>
  interpolate(f, SYNC.map((s) => s[0]), SYNC.map((s) => s[1]), { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

export const RealCestasFinal: React.FC = () => (
  <AbsoluteFill>
    <FrameMap.Provider value={map}>
      <RealCestasV8 />
    </FrameMap.Provider>
    <Audio src={staticFile("audio/narracao_v10.wav")} />
    {/* Trilha: baixa por baixo da voz, sobe no fim e some suavemente */}
    <Audio
      src={staticFile("audio/trilha.wav")}
      volume={(f) =>
        interpolate(f, [0, 12, 1094, 1102, 1108, FINAL_FRAMES], [0, 0.25, 0.25, 0.4, 0.4, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
      }
    />
  </AbsoluteFill>
);
