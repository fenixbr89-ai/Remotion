import { linearTiming, TransitionSeries } from "@remotion/transitions";
import React from "react";
import { Easing } from "remotion";
import { Scene01, Scene02, Scene03, Scene04, Scene05, Scene06, Scene07 } from "./ScenesA";
import { Scene08, Scene09, Scene10, Scene11, Scene12, Scene13, Scene14 } from "./ScenesB";
import { Scene15, Scene16, Scene17, Scene18, Scene19, Scene20, Scene21 } from "./ScenesC";
import { fx, FxProps } from "./transitions";

type SceneDef = {
  id: string;
  component: React.FC;
  durationInFrames: number;
  /** Transition into the NEXT scene. */
  next?: FxProps & { frames?: number };
};

/** Scene list — edit `durationInFrames` / `next` here to retime the video (30 fps). */
export const SCENES: SceneDef[] = [
  { id: "C01-ParaDeRolar", component: Scene01, durationInFrames: 48, next: { type: "circle", x: 880, y: 1050 } },
  { id: "C02-VideoMotion", component: Scene02, durationInFrames: 52, next: { type: "zoomThrough" } },
  { id: "C03-SuaEmpresa", component: Scene03, durationInFrames: 46, next: { type: "shrink" } },
  { id: "C04-Gratis", component: Scene04, durationInFrames: 54, next: { type: "whipLeft" } },
  { id: "C05-AteOFinal", component: Scene05, durationInFrames: 58, next: { type: "shrink" } },
  { id: "C06-VagasLimitadas", component: Scene06, durationInFrames: 46, next: { type: "whipUp" } },
  { id: "C07-NaoTaVendendo", component: Scene07, durationInFrames: 52, next: { type: "zoomIn" } },
  { id: "C08-ImagemParada", component: Scene08, durationInFrames: 52, next: { type: "zoomIn" } },
  { id: "C09-PassamDireto", component: Scene09, durationInFrames: 52, next: { type: "flip" } },
  { id: "C10-Movimento", component: Scene10, durationInFrames: 52, next: { type: "circle", x: 860, y: 720 } },
  { id: "C11-Celular", component: Scene11, durationInFrames: 70, next: { type: "whipLeft" } },
  { id: "C12-VoceParou", component: Scene12, durationInFrames: 52, next: { type: "shrink" } },
  { id: "C13-SuaEmpresaAqui", component: Scene13, durationInFrames: 60, next: { type: "zoomThrough" } },
  { id: "C14-Precos", component: Scene14, durationInFrames: 72, next: { type: "zoomIn" } },
  { id: "C15-10Primeiros", component: Scene15, durationInFrames: 92, next: { type: "shrink" } },
  { id: "C16-Vagas", component: Scene16, durationInFrames: 66, next: { type: "whipUp" } },
  { id: "C17-So30", component: Scene17, durationInFrames: 68, next: { type: "flash", frames: 14 } },
  { id: "C18-Comentando", component: Scene18, durationInFrames: 62, next: { type: "circle", x: 540, y: 770 } },
  { id: "C19-MeSegue", component: Scene19, durationInFrames: 70, next: { type: "circle", x: 726, y: 1064, color: "#F2C40C" } },
  { id: "C20-ComentaMotion", component: Scene20, durationInFrames: 64, next: { type: "shrink" } },
  { id: "C21-Logo", component: Scene21, durationInFrames: 78 },
];

const Y = "#F2C40C";
const D = "#0C0C0C";
const L = "#F3F3F3";
/** Background colour of each scene (shown behind it during transitions). */
const BG: Record<string, string> = {
  "C01-ParaDeRolar": Y, "C02-VideoMotion": Y, "C03-SuaEmpresa": D, "C04-Gratis": D,
  "C05-AteOFinal": D, "C06-VagasLimitadas": D, "C07-NaoTaVendendo": D, "C08-ImagemParada": D,
  "C09-PassamDireto": D, "C10-Movimento": D, "C11-Celular": L, "C12-VoceParou": L,
  "C13-SuaEmpresaAqui": L, "C14-Precos": "#F6F3EC", "C15-10Primeiros": L, "C16-Vagas": L,
  "C17-So30": L, "C18-Comentando": Y, "C19-MeSegue": L, "C20-ComentaMotion": Y, "C21-Logo": Y,
};

const DEFAULT_T = 12;
const timing = (frames: number) =>
  linearTiming({ durationInFrames: frames, easing: Easing.bezier(0.65, 0, 0.35, 1) });

export const TOTAL_FRAMES = SCENES.reduce(
  (a, s) => a + s.durationInFrames - (s.next ? s.next.frames ?? DEFAULT_T : 0),
  0,
);

export const KaykeMotion: React.FC = () => (
  <TransitionSeries>
    {SCENES.flatMap((s) => {
      const items = [
        <TransitionSeries.Sequence key={s.id} name={s.id} durationInFrames={s.durationInFrames}>
          <s.component />
        </TransitionSeries.Sequence>,
      ];
      if (s.next) {
        const { frames = DEFAULT_T, ...props } = s.next;
        props.bg = props.bg ?? BG[s.id];
        items.push(
          <TransitionSeries.Transition
            key={`${s.id}-t`}
            presentation={fx(props)}
            timing={timing(frames)}
          />,
        );
      }
      return items;
    })}
  </TransitionSeries>
);
