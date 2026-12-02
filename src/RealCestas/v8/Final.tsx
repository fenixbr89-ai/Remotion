import React from "react";
import { AbsoluteFill, Sequence, interpolate, staticFile } from "remotion";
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

const Sfx: React.FC<{ src: string; at: number; volume: number; dur?: number }> = ({ src, at, volume, dur = 45 }) => (
  <Sequence from={at} durationInFrames={dur} layout="none">
    <Audio src={staticFile(`sfx/${src}`)} volume={volume} />
  </Sequence>
);

export const RealCestasFinal: React.FC = () => (
  <AbsoluteFill>
    <FrameMap.Provider value={map}>
      <RealCestasV8 />
    </FrameMap.Provider>
    <Audio src={staticFile("audio/narracao_v8.wav")} />
    <Sfx src="glassy.mp3" at={6} volume={0.18} />
    <Sfx src="swipe.mp3" at={130} volume={0.12} dur={25} />
    <Sfx src="swipe.mp3" at={168} volume={0.12} dur={25} />
    <Sfx src="swipe.mp3" at={216} volume={0.12} dur={25} />
    <Sfx src="positive.mp3" at={282} volume={0.2} />
    <Sfx src="swipe.mp3" at={330} volume={0.12} dur={25} />
    <Sfx src="msg.mp3" at={725} volume={0.22} dur={40} />
    <Sfx src="twinkle.mp3" at={1020} volume={0.18} dur={80} />
  </AbsoluteFill>
);
