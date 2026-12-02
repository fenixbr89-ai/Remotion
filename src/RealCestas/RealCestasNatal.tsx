import React from "react";
import { AbsoluteFill, Sequence, staticFile } from "remotion";
import { Audio } from "@remotion/media";
import { SCENES } from "./theme";
import { RealCestasV5 } from "./v5/Video";

// Início (em frames) de cada bloco, para posicionar os efeitos sonoros
const order = Object.keys(SCENES) as (keyof typeof SCENES)[];
const start = Object.fromEntries(
  order.map((k, i) => [k, order.slice(0, i).reduce((a, key) => a + SCENES[key], 0)]),
) as Record<keyof typeof SCENES, number>;

const Sfx: React.FC<{ src: string; at: number; volume?: number; dur?: number }> = ({
  src,
  at,
  volume = 0.3,
  dur = 45,
}) => (
  <Sequence from={at} durationInFrames={dur} layout="none" name={`SFX ${src}`}>
    <Audio src={staticFile(`sfx/${src}`)} volume={volume} />
  </Sequence>
);

export const RealCestasNatal: React.FC = () => {
  const s = start;
  return (
    <AbsoluteFill style={{ background: "#f5f5f7" }}>
      <RealCestasV5 />

      {/* Narração */}
      <Audio src={staticFile("audio/narracao.wav")} />

      {/* Efeitos sonoros (volume baixo, por baixo da narração) */}
      <Sfx src="glassy.mp3" at={8} volume={0.22} />
      <Sfx src="open1.mp3" at={s.abertura + 120} volume={0.25} dur={25} />
      <Sfx src="open1.mp3" at={s.abertura + 156} volume={0.25} dur={25} />
      <Sfx src="open1.mp3" at={s.abertura + 194} volume={0.25} dur={25} />
      <Sfx src="positive.mp3" at={s.conheca + 6} volume={0.3} />
      <Sfx src="open1.mp3" at={s.minutos + 4} volume={0.22} dur={25} />
      <Sfx src="swipe.mp3" at={s.celular} volume={0.2} dur={25} />
      <Sfx src="click.mp3" at={s.celular + 34} volume={0.35} dur={20} />
      <Sfx src="click.mp3" at={s.celular + 79} volume={0.35} dur={20} />
      <Sfx src="click.mp3" at={s.celular + 157} volume={0.35} dur={20} />
      <Sfx src="click.mp3" at={s.celular + 215} volume={0.35} dur={20} />
      <Sfx src="click2.mp3" at={s.celular + 308} volume={0.35} dur={25} />
      <Sfx src="click.mp3" at={s.final + 100} volume={0.35} dur={20} />
      <Sfx src="msg.mp3" at={s.celular + 314} volume={0.35} dur={40} />
      <Sfx src="msg2.mp3" at={s.celular + 327 + 104} volume={0.35} dur={40} />
      <Sfx src="confirm.mp3" at={s.facil + 14} volume={0.25} dur={40} />
      <Sfx src="twinkle.mp3" at={s.final + 150} volume={0.3} dur={57} />
    </AbsoluteFill>
  );
};
