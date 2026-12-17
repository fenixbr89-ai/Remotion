// Lado a lado: nosso vídeo (esquerda) x referência (direita), cena por cena.
// A referência é acelerada/desacelerada em cada trecho para caber no tempo da nossa cena.
import { AbsoluteFill, Sequence, staticFile, useCurrentFrame } from "remotion";
import { Video } from "@remotion/media";
import { FPS } from "./base";
import { Palco } from "./index";
import { Trilha } from "./trilha";
import { INTER } from "./ui";

// [nome, nosso início, nosso fim, início na referência, fim na referência] (s)
export const PARES: [string, number, number, number, number][] = [
  ["1 frase", 0, 2.58, 0, 2.9], ["2 R$ 50", 2.58, 4.02, 3.0, 4.1], ["3 valores", 4.02, 5.95, 4.17, 5.4],
  ["4 órbitas", 5.95, 7.42, 5.5, 8.2], ["5 fila", 7.42, 8.58, 8.33, 10.0], ["6-7 play", 8.58, 10.95, 10.17, 12.17],
  ["8 quem", 10.95, 12.62, 12.33, 14.3], ["9-10 reels/pílula", 12.62, 14.72, 14.5, 16.8],
  ["11-12 checklist", 14.72, 17.25, 17.0, 20.4], ["13 efeito bonito", 17.25, 18.75, 20.5, 22.2],
  ["14-16 comprar", 18.75, 22.3, 22.33, 25.6], ["17 perfil", 22.3, 25.0, 25.6, 26.9],
];

const Rotulo: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const p = PARES.find(([, a, b]) => t >= a && t < b) ?? PARES[PARES.length - 1];
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: 16, textAlign: "center", fontFamily: INTER, fontWeight: 700, fontSize: 26, color: "#fff", textShadow: "0 2px 8px #000", zIndex: 99 }}>
      Cena {p[0]} · nosso {t.toFixed(2)} s
    </div>
  );
};

export const Comparacao: React.FC = () => (
  <AbsoluteFill style={{ background: "#000" }}>
    <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, transform: "scale(.5)", transformOrigin: "0 0" }}>
      <Palco />
    </div>
    <div style={{ position: "absolute", left: 540, top: 0, width: 540, height: 960, overflow: "hidden" }}>
      {PARES.map(([nome, a, b, ra, rb]) => (
        <Sequence key={nome} from={Math.round(a * FPS)} durationInFrames={Math.round((b - a) * FPS)} name={`ref ${nome}`}>
          <Video
            src={staticFile("privado/referencia.mp4")}
            trimBefore={Math.round(ra * FPS)}
            playbackRate={(rb - ra) / (b - a)}
            muted
            style={{ width: 540, height: 960, objectFit: "cover" }}
          />
        </Sequence>
      ))}
    </div>
    <Rotulo />
    <Trilha comEfeitos={false} />
  </AbsoluteFill>
);
