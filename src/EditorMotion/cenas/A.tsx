// A (cena 1): branco, frase montando palavra por palavra, câmera recuando; mãozinha toca
import { AZUL, inCubic, inOut, lerp, Mao, outCubic, prog } from "../base";
import { Cam, Fundo, Linha, Safe, Sec, useT, Frase } from "../ui";

export const maoA = (t: number): Mao => {
  const en = outCubic(prog(t, 1.95, 2.35));
  return {
    x: lerp(470, 330, en),
    y: lerp(760, 590, en),
    op: en * (1 - prog(t, 2.55, 2.6)),
    clique: Math.sin(Math.PI * prog(t, 2.36, 2.52)),
  };
};

export const A: React.FC = () => {
  const t = useT();
  const some = inCubic(prog(t, 2.45, 2.6));
  const s = lerp(1.7, 1.0, inOut(prog(t, 0.1, 2.0))) * lerp(1, 1.04, prog(t, 2.0, 2.6));
  return (
    <Sec style={some > 0 ? { filter: `blur(${10 * some}px)`, transform: `scale(${1 + 0.15 * some})` } : {}}>
      <Fundo style={{ background: "#fff" }} />
      <Safe>
        <Cam s={s} px={270} py={470}>
          <Linha top={395} style={{ fontSize: 58, color: "#111", fontWeight: 700 }}>
            <Frase p={[["Editor,", 0]]} />

          </Linha>
          <Linha top={470} style={{ fontSize: 42, color: "#111" }}>
            <Frase p={[["se", 0.9], ["você", 1.04], ["ainda", 1.22]]} />

          </Linha>
          <Linha top={524} style={{ fontSize: 42, color: AZUL }}>
            <Frase p={[["só", 1.4], ["corta", 1.64], ["vídeo", 2.06]]} />

          </Linha>
        </Cam>
      </Safe>
    </Sec>
  );
};
