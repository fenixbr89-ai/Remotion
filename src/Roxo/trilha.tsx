// Som da versão roxo: narração do Kayke + um whoosh em cada subida da câmera e o clique no Seguir
import { Sequence, staticFile } from "remotion";
import { Audio } from "@remotion/media";
import { SAI } from "./cenas";

const FPS = 30;
const WHOOSH = ["whoosh-transicao.mp3", "whoosh-best.wav"];

const EFEITOS: [string, number, number, number][] = [
  ...SAI.filter((s) => s < 30).map((s, i): [string, number, number, number] => [WHOOSH[i % 2], Math.max(0, s - 0.06), 0.28, 0.7]),
  ["clique-seguir.mp3", 23.25, 0.55, 1.0],
];

export const TrilhaRoxo: React.FC = () => (
  <>
    <Audio src={staticFile("privado/narracao.wav")} />
    {EFEITOS.map(([arq, em, vol, corte], i) => {
      const dur = Math.round(corte * FPS);
      return (
        <Sequence key={i} from={Math.round(em * FPS)} durationInFrames={dur} name={`sfx ${arq}`} layout="none">
          <Audio src={staticFile(`privado/sfx/${arq}`)} volume={(f) => vol * Math.min(1, Math.max(0, (dur - f) / (0.3 * FPS)))} />
        </Sequence>
      );
    })}
  </>
);
