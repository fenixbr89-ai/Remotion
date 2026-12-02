import React from "react";
import { AbsoluteFill, Sequence, Series, staticFile } from "remotion";
import { Audio } from "@remotion/media";
import { SCENES } from "./theme";
import { Abertura, Conheca, Facil, Final, Minutos } from "./scenes4/Cenas";
import { Celular } from "./scenes4/Celular";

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
    <AbsoluteFill style={{ background: "#fff" }}>
      <Series>
        <Series.Sequence name="01–04 Abertura" durationInFrames={SCENES.abertura}>
          <Abertura />
        </Series.Sequence>
        <Series.Sequence name="05 Conheça a Real Cestas" durationInFrames={SCENES.conheca}>
          <Conheca />
        </Series.Sequence>
        <Series.Sequence name="06 Poucos minutos" durationInFrames={SCENES.minutos}>
          <Minutos />
        </Series.Sequence>
        <Series.Sequence name="07–12 Celular: site e WhatsApp" durationInFrames={SCENES.celular}>
          <Celular />
        </Series.Sequence>
        <Series.Sequence name="13 Viu como é fácil" durationInFrames={SCENES.facil}>
          <Facil />
        </Series.Sequence>
        <Series.Sequence name="14 Assinatura" durationInFrames={SCENES.final}>
          <Final />
        </Series.Sequence>
      </Series>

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
      <Sfx src="msg.mp3" at={s.celular + 314} volume={0.35} dur={40} />
      <Sfx src="msg2.mp3" at={s.celular + 327 + 104} volume={0.35} dur={40} />
      <Sfx src="confirm.mp3" at={s.facil + 14} volume={0.25} dur={40} />
      <Sfx src="twinkle.mp3" at={s.final + 150} volume={0.3} dur={57} />
    </AbsoluteFill>
  );
};
