import React from "react";
import { AbsoluteFill, Sequence, Series, staticFile } from "remotion";
import { Audio } from "@remotion/media";
import { SCENES } from "./theme";
import { Abertura } from "./scenes/Abertura";
import { Assinatura, Conheca, PoucosMinutos, ViuComo } from "./scenes/Marca";
import { Site } from "./scenes/Site";
import { WhatsApp } from "./scenes/WhatsApp";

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
          <PoucosMinutos />
        </Series.Sequence>
        <Series.Sequence name="07–11 Site" durationInFrames={SCENES.site}>
          <Site />
        </Series.Sequence>
        <Series.Sequence name="12 WhatsApp" durationInFrames={SCENES.whatsapp}>
          <WhatsApp />
        </Series.Sequence>
        <Series.Sequence name="13 Viu como é fácil" durationInFrames={SCENES.facil}>
          <ViuComo />
        </Series.Sequence>
        <Series.Sequence name="14 Assinatura" durationInFrames={SCENES.assinatura}>
          <Assinatura />
        </Series.Sequence>
      </Series>

      {/* Narração */}
      <Audio src={staticFile("audio/narracao.wav")} />

      {/* Efeitos sonoros */}
      <Sfx src="glassy.mp3" at={0} volume={0.25} />
      <Sfx src="swipe.mp3" at={s.abertura + 64} volume={0.2} dur={25} />
      <Sfx src="swipe.mp3" at={s.abertura + 136} volume={0.2} dur={25} />
      <Sfx src="swipe.mp3" at={s.abertura + 186} volume={0.2} dur={25} />
      <Sfx src="riser.wav" at={s.conheca - 40} volume={0.25} dur={50} />
      <Sfx src="positive.mp3" at={s.conheca + 8} volume={0.35} />
      <Sfx src="swipe.mp3" at={s.minutos} volume={0.2} dur={25} />
      <Sfx src="swipe.mp3" at={s.site} volume={0.2} dur={25} />
      <Sfx src="click.mp3" at={s.site + 34} volume={0.4} dur={20} />
      <Sfx src="click.mp3" at={s.site + 79} volume={0.4} dur={20} />
      <Sfx src="swipe.mp3" at={s.site + 99} volume={0.18} dur={25} />
      <Sfx src="click.mp3" at={s.site + 157} volume={0.4} dur={20} />
      <Sfx src="click.mp3" at={s.site + 215} volume={0.4} dur={20} />
      <Sfx src="click2.mp3" at={s.site + 308} volume={0.4} dur={25} />
      <Sfx src="msg.mp3" at={s.whatsapp + 28} volume={0.4} dur={40} />
      <Sfx src="msg2.mp3" at={s.whatsapp + 96} volume={0.4} dur={40} />
      <Sfx src="swipe.mp3" at={s.facil} volume={0.2} dur={25} />
      <Sfx src="twinkle.mp3" at={s.assinatura + 150} volume={0.35} dur={57} />
    </AbsoluteFill>
  );
};
