import React from "react";
import { Series } from "remotion";
import { Scene01, Scene02, Scene03, Scene04, Scene05, Scene06, Scene07 } from "./ScenesA";
import { Scene08, Scene09, Scene10, Scene11, Scene12, Scene13, Scene14 } from "./ScenesB";
import { Scene15, Scene16, Scene17, Scene18, Scene19, Scene20, Scene21 } from "./ScenesC";

/** Scene list — edit `durationInFrames` here to retime the video (30 fps). */
export const SCENES: { id: string; component: React.FC; durationInFrames: number }[] = [
  { id: "C01-ParaDeRolar", component: Scene01, durationInFrames: 40 },
  { id: "C02-VideoMotion", component: Scene02, durationInFrames: 42 },
  { id: "C03-SuaEmpresa", component: Scene03, durationInFrames: 36 },
  { id: "C04-Gratis", component: Scene04, durationInFrames: 46 },
  { id: "C05-AteOFinal", component: Scene05, durationInFrames: 50 },
  { id: "C06-VagasLimitadas", component: Scene06, durationInFrames: 38 },
  { id: "C07-NaoTaVendendo", component: Scene07, durationInFrames: 46 },
  { id: "C08-ImagemParada", component: Scene08, durationInFrames: 44 },
  { id: "C09-PassamDireto", component: Scene09, durationInFrames: 44 },
  { id: "C10-Movimento", component: Scene10, durationInFrames: 42 },
  { id: "C11-Celular", component: Scene11, durationInFrames: 62 },
  { id: "C12-VoceParou", component: Scene12, durationInFrames: 44 },
  { id: "C13-SuaEmpresaAqui", component: Scene13, durationInFrames: 52 },
  { id: "C14-Precos", component: Scene14, durationInFrames: 64 },
  { id: "C15-10Primeiros", component: Scene15, durationInFrames: 84 },
  { id: "C16-Vagas", component: Scene16, durationInFrames: 58 },
  { id: "C17-So30", component: Scene17, durationInFrames: 60 },
  { id: "C18-Comentando", component: Scene18, durationInFrames: 54 },
  { id: "C19-MeSegue", component: Scene19, durationInFrames: 62 },
  { id: "C20-ComentaMotion", component: Scene20, durationInFrames: 56 },
  { id: "C21-Logo", component: Scene21, durationInFrames: 72 },
];

export const TOTAL_FRAMES = SCENES.reduce((a, s) => a + s.durationInFrames, 0);

export const KaykeMotion: React.FC = () => (
  <Series>
    {SCENES.map((s) => (
      <Series.Sequence key={s.id} name={s.id} durationInFrames={s.durationInFrames}>
        <s.component />
      </Series.Sequence>
    ))}
  </Series>
);
