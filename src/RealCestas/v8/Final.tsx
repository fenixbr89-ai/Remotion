import React from "react";
import { AbsoluteFill, interpolate, staticFile } from "remotion";
import { Audio } from "@remotion/media";
import { FrameMap, RealCestasV8 } from "./Video";

// Sincronia com a narração (narracao_v8.wav, 38,2s): [quadro real, quadro da animação]
const SYNC: [number, number][] = [
  [0, 0],
  [138, 128], // "a sua família"
  [175, 168], // "seus colaboradores"
  [225, 210], // "e os seus clientes"
  [280, 248], // "Conheça a Real Cestas"
  [349, 318], // "São 14 cestas de Natal"
  [409, 380], // "e 4 cestas baú"
  [463, 430], // "com produtos selecionados..."
  [594, 498], // "Aqui, você faz seu pedido..."
  [733, 616], // "E a nossa equipe prepara..."
  [855, 700], // "Real Cestas."
  [903, 716], // "Há mais de 26 anos..."
  [1016, 812], // "Acesse realcestas.com.br..."
  [1180, 960],
];
export const FINAL_FRAMES = 1180;

const map = (f: number) =>
  interpolate(f, SYNC.map((s) => s[0]), SYNC.map((s) => s[1]), { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

export const RealCestasFinal: React.FC = () => (
  <AbsoluteFill>
    <FrameMap.Provider value={map}>
      <RealCestasV8 />
    </FrameMap.Provider>
    <Audio src={staticFile("audio/narracao_v8.wav")} />
    {/* Trilha: baixa por baixo da voz, sobe no fim e some suavemente */}
    <Audio
      src={staticFile("audio/trilha.wav")}
      volume={(f) =>
        interpolate(f, [0, 12, 1146, 1160, FINAL_FRAMES - 30, FINAL_FRAMES], [0, 0.14, 0.14, 0.32, 0.32, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
      }
    />
  </AbsoluteFill>
);
