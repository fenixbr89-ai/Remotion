// Som: narração do Kayke + efeitos nos mesmos momentos da referência (sem música)
import { Sequence, staticFile } from "remotion";
import { Audio } from "@remotion/media";
import { FPS } from "./base";

// [arquivo, momento (s), volume, corte (s) opcional — com fade de 0,3 s no fim]
const EFEITOS: [string, number, number, number?][] = [
  ["pop-cascata-1.mp3", 0.9, 0.18], ["pop-cascata-1.mp3", 1.4, 0.18],
  ["clique-maozinha.mp3", 2.42, 0.5], ["whoosh-transicao.mp3", 2.5, 0.35], ["click-mouse.wav", 3.4, 0.5],
  ["whoosh-best.wav", 3.92, 0.22, 0.9], ["coins.mp3", 4.9, 0.25, 1.0],
  ["whoosh-transicao.mp3", 5.88, 0.35], ["whoosh-circulo.mp3", 6.48, 0.35],
  ["whoosh-digital.wav", 7.36, 0.2], ["shine.wav", 7.7, 0.18, 1.0],
  ["whoosh-pops.wav", 8.52, 0.2, 0.9], ["click-ui.wav", 9.3, 0.25, 0.4], ["clique-maozinha.mp3", 10.82, 0.5],
  ["whoosh-boom.mp3", 10.88, 0.2, 1.2],
  ["whoosh-transicao.mp3", 12.56, 0.3], ["pop-elemento.mp3", 12.62, 0.4], ["pop-pilula-cta.mp3", 13.72, 0.4],
  ["click-button.mp3", 14.12, 0.22],
  ["pop-elemento.mp3", 14.72, 0.35], ["ding-check.mp3", 14.76, 0.28], ["ding-check.mp3", 15.48, 0.28],
  ["ding-check.mp3", 16.36, 0.28],
  ["iphone.mp3", 16.62, 0.9, 1.2], ["clique-maozinha.mp3", 16.98, 0.5], ["whoosh-circulo.mp3", 17.0, 0.4],
  ["swoosh-scan.mp3", 17.35, 0.3], ["whoosh-transicao.mp3", 18.68, 0.35], ["magic-shine.wav", 21.15, 0.3, 1.4],
  ["whoosh-transicao.mp3", 22.22, 0.3], ["clique-seguir.mp3", 23.25, 0.55],
];

export const Trilha: React.FC<{ comEfeitos?: boolean }> = ({ comEfeitos = true }) => (
  <>
    <Audio src={staticFile("privado/narracao.wav")} />
    {comEfeitos &&
      EFEITOS.map(([arq, em, vol, corte], i) => {
        const dur = corte ? Math.round(corte * FPS) : undefined;
        return (
          <Sequence key={i} from={Math.round(em * FPS)} durationInFrames={dur} name={`sfx ${arq}`} layout="none">
            <Audio
              src={staticFile(`privado/sfx/${arq}`)}
              volume={(f) => (dur ? vol * Math.min(1, Math.max(0, (dur - f) / (0.3 * FPS))) : vol)}
            />
          </Sequence>
        );
      })}
  </>
);
