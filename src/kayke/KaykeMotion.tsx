import { Audio } from "@remotion/media";
import { linearTiming, TransitionPresentation, TransitionSeries } from "@remotion/transitions";
import { flip } from "@remotion/transitions/flip";
import { iris } from "@remotion/transitions/iris";
import React from "react";
import { AbsoluteFill, Easing, Sequence, staticFile } from "remotion";
import { FlashOverlay } from "./FlashOverlay";
import { refTransition } from "./RefTransitions";
import { C01ParaDeRolar } from "./scenes/C01ParaDeRolar";
import { C02VideoMotion } from "./scenes/C02VideoMotion";
import { C03SuaEmpresa } from "./scenes/C03SuaEmpresa";
import { C04Gratis } from "./scenes/C04Gratis";
import { C05AteOFinal } from "./scenes/C05AteOFinal";
import { C06VagasLimitadas } from "./scenes/C06VagasLimitadas";
import { C07NaoTaVendendo } from "./scenes/C07NaoTaVendendo";
import { C08ImagemParada } from "./scenes/C08ImagemParada";
import { C09PassamDireto } from "./scenes/C09PassamDireto";
import { C10Movimento } from "./scenes/C10Movimento";
import { C11Celular } from "./scenes/C11Celular";
import { C12VoceParou } from "./scenes/C12VoceParou";
import { C13SuaEmpresaAqui } from "./scenes/C13SuaEmpresaAqui";
import { C14Precos } from "./scenes/C14Precos";
import { C15DezPrimeiros } from "./scenes/C15DezPrimeiros";
import { C16Vagas } from "./scenes/C16Vagas";
import { C17So30 } from "./scenes/C17So30";
import { C18Comentando } from "./scenes/C18Comentando";
import { C19MeSegue } from "./scenes/C19MeSegue";
import { C20ComentaMotion } from "./scenes/C20ComentaMotion";
import { C21Logo } from "./scenes/C21Logo";

const T = 14; // transition length in frames
const ease = Easing.bezier(0.65, 0, 0.35, 1);

/** Scenes in order. `cut` = how this scene hands over to the next one. */
export const SCENES = [
  { id: "C01-ParaDeRolar", component: C01ParaDeRolar, durationInFrames: 48, cut: "transition" },
  { id: "C02-VideoMotion", component: C02VideoMotion, durationInFrames: 52, cut: "transition" },
  { id: "C03-SuaEmpresa", component: C03SuaEmpresa, durationInFrames: 46, cut: "transition" },
  { id: "C04-Gratis", component: C04Gratis, durationInFrames: 54, cut: "transition" },
  { id: "C05-AteOFinal", component: C05AteOFinal, durationInFrames: 58, cut: "transition" },
  { id: "C06-VagasLimitadas", component: C06VagasLimitadas, durationInFrames: 46, cut: "transition" },
  { id: "C07-NaoTaVendendo", component: C07NaoTaVendendo, durationInFrames: 52, cut: "transition" },
  { id: "C08-ImagemParada", component: C08ImagemParada, durationInFrames: 52, cut: "transition" },
  { id: "C09-PassamDireto", component: C09PassamDireto, durationInFrames: 52, cut: "transition" },
  { id: "C10-Movimento", component: C10Movimento, durationInFrames: 52, cut: "transition" },
  { id: "C11-Celular", component: C11Celular, durationInFrames: 70, cut: "transition" },
  { id: "C12-VoceParou", component: C12VoceParou, durationInFrames: 52, cut: "transition" },
  { id: "C13-SuaEmpresaAqui", component: C13SuaEmpresaAqui, durationInFrames: 60, cut: "transition" },
  { id: "C14-Precos", component: C14Precos, durationInFrames: 72, cut: "transition" },
  { id: "C15-10Primeiros", component: C15DezPrimeiros, durationInFrames: 92, cut: "transition" },
  { id: "C16-Vagas", component: C16Vagas, durationInFrames: 66, cut: "transition" },
  { id: "C17-So30", component: C17So30, durationInFrames: 62, cut: "overlay" },
  { id: "C18-Comentando", component: C18Comentando, durationInFrames: 56, cut: "transition" },
  { id: "C19-MeSegue", component: C19MeSegue, durationInFrames: 70, cut: "transition" },
  { id: "C20-ComentaMotion", component: C20ComentaMotion, durationInFrames: 64, cut: "transition" },
  { id: "C21-Logo", component: C21Logo, durationInFrames: 78, cut: "end" },
] as const;

/** Transition used after scene i (index = scene index). */
 
const Y = "#F2C40C";
const D = "#0C0C0C";
const L = "#F3F3F3";
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const PRESENTATIONS: (TransitionPresentation<any> | null)[] = [
  iris({ width: 1080, height: 1920 }), // 01 → 02
  refTransition({ type: "zoomInto", bg: Y }), // 02 → 03
  refTransition({ type: "whip", dir: "left", bg: D }), // 03 → 04
  refTransition({ type: "focus", bg: D }), // 04 → 05
  refTransition({ type: "zoomInto", bg: D }), // 05 → 06
  refTransition({ type: "whip", dir: "up", bg: D }), // 06 → 07
  refTransition({ type: "focus", bg: D }), // 07 → 08
  flip({ direction: "from-right" }), // 08 → 09
  flip({ direction: "from-right" }), // 09 → 10
  iris({ width: 1080, height: 1920 }), // 10 → 11
  refTransition({ type: "whip", dir: "left", bg: L }), // 11 → 12
  refTransition({ type: "focus", bg: L }), // 12 → 13
  refTransition({ type: "zoomInto", bg: L }), // 13 → 14
  refTransition({ type: "whip", dir: "up", bg: "#F6F3EC" }), // 14 → 15
  refTransition({ type: "focus", bg: L }), // 15 → 16
  refTransition({ type: "zoomInto", bg: L }), // 16 → 17
  null, // 17 → 18: hard cut under a yellow flash overlay
  iris({ width: 1080, height: 1920 }), // 18 → 19
  iris({ width: 1080, height: 1920 }), // 19 → 20
  refTransition({ type: "focus", bg: Y }), // 20 → 21
];

/** Frame where each scene starts on the main timeline. */
const starts: number[] = [];
SCENES.reduce((acc, s, i) => {
  starts[i] = acc;
  return acc + s.durationInFrames - (s.cut === "transition" ? T : 0);
}, 0);

export const TOTAL_FRAMES = SCENES.reduce((a, s) => a + s.durationInFrames - (s.cut === "transition" ? T : 0), 0);

/** Sound design: [file, frame, volume]. */
const SFX: [string, number, number][] = [
  ["impact", starts[0] + 6, 0.8],
  ...SCENES.slice(0, -1).map((s, i): [string, number, number] => [
    i % 2 === 0 ? "whoosh" : "swish",
    starts[i] + s.durationInFrames - T - 4,
    0.55,
  ]),
  ["pop", starts[1] + 4, 0.6],
  ["impact", starts[3] + 18, 0.7],
  ["ding", starts[5] + 12, 0.35],
  ["pop", starts[7] + 6, 0.5],
  ["pop", starts[12] + 8, 0.5],
  ["ding", starts[14] + 22, 0.35],
  ["click", starts[15] + 26, 0.9],
  ["click", starts[18] + 30, 0.9],
  ["pop", starts[19] + 14, 0.5],
  ["pop", starts[19] + 22, 0.5],
  ["ding", starts[20] + 12, 0.4],
];

export const KaykeMotion: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#0C0C0C" }}>
    <TransitionSeries>
      {SCENES.flatMap((s, i) => {
        const items: React.ReactNode[] = [
          <TransitionSeries.Sequence key={s.id} name={s.id} durationInFrames={s.durationInFrames}>
            {/* Inner Sequence so useVideoConfig().durationInFrames is the scene's own length */}
            <Sequence durationInFrames={s.durationInFrames} layout="none">
              <s.component />
            </Sequence>
          </TransitionSeries.Sequence>,
        ];
        const presentation = PRESENTATIONS[i];
        if (s.cut === "transition" && presentation) {
          items.push(
            <TransitionSeries.Transition
              key={`${s.id}-t`}
              presentation={presentation}
              timing={linearTiming({ durationInFrames: T, easing: ease })}
            />,
          );
        } else if (s.cut === "overlay") {
          items.push(
            <TransitionSeries.Overlay key={`${s.id}-o`} durationInFrames={16}>
              <FlashOverlay />
            </TransitionSeries.Overlay>,
          );
        }
        return items;
      })}
    </TransitionSeries>
    {SFX.map(([file, from, volume], i) => (
      <Sequence key={i} name={`SFX ${file}`} from={Math.max(0, from)} layout="none">
        <Audio src={staticFile(`sfx/${file}.wav`)} volume={volume} />
      </Sequence>
    ))}
  </AbsoluteFill>
);
