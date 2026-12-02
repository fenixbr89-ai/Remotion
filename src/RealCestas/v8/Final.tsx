import React from "react";
import { AbsoluteFill, interpolate, staticFile } from "remotion";
import { Audio } from "@remotion/media";
import { FrameMap, RealCestasV8 } from "./Video";

// Sincronia com a narração (narracao_v9.wav, 39,9s): [quadro real, quadro da animação]
const SYNC: [number, number][] = [
  [0, 0],
  [129, 128], // "a sua família"
  [165, 168], // "seus colaboradores"
  [206, 210], // "e os seus clientes"
  [259, 248], // "Conheça a Real Cestas"
  [334, 318], // "São 14 modelos de Cesta de Natal"
  [417, 380], // "e 4 modelos de Baú Artesanal"
  [492, 430], // "com produtos selecionados..."
  [627, 498], // "Aqui, você faz seu pedido..."
  [772, 616], // "E a nossa equipe prepara..." (um pouco depois, para "poucos minutos" ficar mais tempo)
  [869, 700], // "Real Cestas."
  [913, 716], // "Há mais de 26 anos..."
  [1062, 812], // "Acesse realcestas.com.br..."
  [1222, 960],
];
export const FINAL_FRAMES = 1222;

const map = (f: number) =>
  interpolate(f, SYNC.map((s) => s[0]), SYNC.map((s) => s[1]), { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

export const RealCestasFinal: React.FC = () => (
  <AbsoluteFill>
    <FrameMap.Provider value={map}>
      <RealCestasV8 />
    </FrameMap.Provider>
    <Audio src={staticFile("audio/narracao_v9.wav")} />
    {/* Trilha: baixa por baixo da voz, sobe no fim e some suavemente */}
    <Audio
      src={staticFile("audio/trilha.wav")}
      volume={(f) =>
        interpolate(f, [0, 12, 1188, 1196, 1202, FINAL_FRAMES], [0, 0.25, 0.25, 0.4, 0.4, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
      }
    />
  </AbsoluteFill>
);
