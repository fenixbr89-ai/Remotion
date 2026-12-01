import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { COLORS, setPalette } from "./theme";
import {
  SceneCriativo,
  SceneEmpresa,
  SceneNaoBasta,
  ScenePrecisa,
  ScenePreciso,
  SceneQuerVender,
  SceneSeVoce,
} from "./scenes/Opening";
import { SceneCards } from "./scenes/Cards";
import {
  SceneConversao,
  SceneDesenvolvidos,
  SceneEspecialista,
  SceneFortalecer,
  SceneLogoReveal,
  ScenePhones,
} from "./scenes/Middle";
import {
  SceneAltaConversao,
  SceneComCriativos,
  SceneComece,
  SceneOutro,
  SceneSolicite,
  SceneSuaEmpresa,
} from "./scenes/Closing";

export const CRIATIVO_DURATION = 950; // 31.67s @ 30fps

/**
 * Scenes overlap on purpose: each one's exit plays under the next one's entrance,
 * so one scene connects into the next like in the reference.
 */
export const SCENES: { name: string; from: number; dur: number; C: React.FC }[] = [
  { name: "Se você", from: 0, dur: 24, C: SceneSeVoce },
  { name: "Quer vender mais", from: 14, dur: 37, C: SceneQuerVender },
  { name: "O seu criativo", from: 47, dur: 28, C: SceneCriativo },
  { name: "Precisa ter cara de", from: 74, dur: 38, C: ScenePrecisa },
  { name: "Empresa Milionária", from: 112, dur: 45, C: SceneEmpresa },
  { name: "Não basta aparecer", from: 155, dur: 32, C: SceneNaoBasta },
  { name: "É preciso", from: 186, dur: 22, C: ScenePreciso },
  { name: "Cards 1-2-3", from: 205, dur: 142, C: SceneCards },
  { name: "Logo", from: 336, dur: 40, C: SceneLogoReveal },
  { name: "É especialista em", from: 372, dur: 42, C: SceneEspecialista },
  { name: "Celulares", from: 411, dur: 64, C: ScenePhones },
  { name: "Desenvolvidos para", from: 472, dur: 26, C: SceneDesenvolvidos },
  { name: "Aumentar a conversão", from: 495, dur: 46, C: SceneConversao },
  { name: "Fortalecer sua marca", from: 538, dur: 49, C: SceneFortalecer },
  { name: "Sua empresa na frente", from: 584, dur: 79, C: SceneSuaEmpresa },
  { name: "Solicite um orçamento", from: 660, dur: 42, C: SceneSolicite },
  { name: "E comece a vender mais", from: 694, dur: 56, C: SceneComece },
  { name: "Com criativos de", from: 748, dur: 30, C: SceneComCriativos },
  { name: "Alta conversão", from: 777, dur: 33, C: SceneAltaConversao },
  { name: "Logo final", from: 809, dur: 141, C: SceneOutro },
];

export const Criativo: React.FC = () => {
  setPalette("azul");
  return (
  <AbsoluteFill style={{ backgroundColor: COLORS.dark }}>
    {SCENES.map(({ name, from, dur, C }) => (
      <Sequence key={name} name={name} from={from} durationInFrames={dur}>
        <C />
      </Sequence>
    ))}
  </AbsoluteFill>
  );
};
