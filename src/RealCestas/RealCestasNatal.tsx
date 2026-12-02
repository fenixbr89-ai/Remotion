import React from "react";
import { AbsoluteFill, Sequence, Series, staticFile } from "remotion";
import { Audio } from "@remotion/media";
import { SCENES } from "./theme";
import { Clientes, Colaboradores, Familia, NesteNatal } from "./scenes/Abertura";
import { Assinatura, Conheca, PoucosMinutos, ViuComo } from "./scenes/Marca";
import { SiteDetalhes, SiteHome, SiteLista, SiteMenu, SiteOrcamento } from "./scenes/Site";
import { WhatsApp } from "./scenes/WhatsApp";

// Início (em frames) de cada cena, para posicionar os efeitos sonoros
const order = Object.keys(SCENES) as (keyof typeof SCENES)[];
const start = Object.fromEntries(
  order.map((k, i) => [k, order.slice(0, i).reduce((a, key) => a + SCENES[key], 0)]),
) as Record<keyof typeof SCENES, number>;

const Sfx: React.FC<{ src: string; at: number; volume?: number; dur?: number }> = ({
  src,
  at,
  volume = 0.35,
  dur = 60,
}) => (
  <Sequence from={at} durationInFrames={dur} layout="none" name={`SFX ${src}`}>
    <Audio src={staticFile(`sfx/${src}`)} volume={volume} />
  </Sequence>
);

export const RealCestasNatal: React.FC = () => {
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Series>
        <Series.Sequence name="01 Neste Natal" durationInFrames={SCENES.natal}>
          <NesteNatal />
        </Series.Sequence>
        <Series.Sequence name="02 Família" durationInFrames={SCENES.familia}>
          <Familia />
        </Series.Sequence>
        <Series.Sequence name="03 Colaboradores" durationInFrames={SCENES.colaboradores}>
          <Colaboradores />
        </Series.Sequence>
        <Series.Sequence name="04 Clientes" durationInFrames={SCENES.clientes}>
          <Clientes />
        </Series.Sequence>
        <Series.Sequence name="05 Conheça a Real Cestas" durationInFrames={SCENES.conheca}>
          <Conheca />
        </Series.Sequence>
        <Series.Sequence name="06 Poucos minutos" durationInFrames={SCENES.minutos}>
          <PoucosMinutos />
        </Series.Sequence>
        <Series.Sequence name="07 Site" durationInFrames={SCENES.site}>
          <SiteHome />
        </Series.Sequence>
        <Series.Sequence name="08 Menu" durationInFrames={SCENES.menu}>
          <SiteMenu />
        </Series.Sequence>
        <Series.Sequence name="09 Lista" durationInFrames={SCENES.lista}>
          <SiteLista />
        </Series.Sequence>
        <Series.Sequence name="10 Detalhes" durationInFrames={SCENES.detalhes}>
          <SiteDetalhes />
        </Series.Sequence>
        <Series.Sequence name="11 Orçamento" durationInFrames={SCENES.orcamento}>
          <SiteOrcamento />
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
      <Sfx src="glassy.mp3" at={0} volume={0.3} />
      <Sfx src="swipe.mp3" at={start.familia} volume={0.25} dur={30} />
      <Sfx src="swipe.mp3" at={start.colaboradores} volume={0.25} dur={30} />
      <Sfx src="swipe.mp3" at={start.clientes} volume={0.25} dur={30} />
      <Sfx src="riser.wav" at={start.conheca - 70} volume={0.3} dur={80} />
      <Sfx src="positive.mp3" at={start.conheca + 6} volume={0.4} />
      <Sfx src="swipe.mp3" at={start.minutos} volume={0.25} dur={30} />
      <Sfx src="swipe.mp3" at={start.site} volume={0.25} dur={30} />
      <Sfx src="click.mp3" at={start.menu + 34} volume={0.5} dur={30} />
      <Sfx src="click.mp3" at={start.lista + 58} volume={0.5} dur={30} />
      <Sfx src="click.mp3" at={start.detalhes + 44} volume={0.5} dur={30} />
      <Sfx src="open1.mp3" at={start.orcamento} volume={0.25} dur={40} />
      <Sfx src="click.mp3" at={start.orcamento + 80} volume={0.5} dur={30} />
      <Sfx src="msg.mp3" at={start.whatsapp + 24} volume={0.45} dur={50} />
      <Sfx src="msg2.mp3" at={start.whatsapp + 96} volume={0.45} dur={50} />
      <Sfx src="swipe.mp3" at={start.facil} volume={0.25} dur={30} />
      <Sfx src="twinkle.mp3" at={start.assinatura + 150} volume={0.4} dur={57} />
    </AbsoluteFill>
  );
};
