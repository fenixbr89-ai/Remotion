// G (cena 8): gradiente azul, palavras pequenas brancas; "isso," brilhando; escurece no fim
import { gradiente, inOut, lerp, prog } from "../base";
import { Cam, Fundo, INTER, Linha, Safe, Sec, useLarguras, useT, W, Frase } from "../ui";

export const G: React.FC = () => {
  const t = useT();
  const larg = useLarguras([
    { texto: "Quem", font: `600 36px ${INTER}`, ls: -0.035 * 36 },
    { texto: "Quem aprende ", font: `600 36px ${INTER}`, ls: -0.035 * 36 },
    { texto: "isso,", font: `600 45px ${INTER}`, ls: -0.035 * 45 },
  ]);
  const e = inOut(prog(t, 10.9, 11.25));
  const tr = inOut(prog(t, 12.05, 12.2));
  let tx = 0;
  if (larg) {
    const base = 270 - (larg[1] + larg[2]) / 2;
    tx = lerp(270 - larg[0] / 2, base, inOut(prog(t, 11.3, 11.9)));
  }
  return (
    <Sec
      style={{
        opacity: e, // o play gigante (mesma cor) já cobriu a tela; o gradiente só acende por cima
        filter: `brightness(${1 - 0.45 * prog(t, 12.45, 12.62)})`,
      }}
    >
      <Fundo style={{ background: gradiente(t, "vivo") }} />
      <Safe>
        <Cam s={lerp(1.0, 1.1, prog(t, 10.9, 12.66))} px={270} py={480}>
          <div
            style={{
              position: "absolute", left: 0, top: 470, whiteSpace: "nowrap", fontSize: 36, fontWeight: 600,
              letterSpacing: "-.035em", color: "#fff", transform: `translateX(${tx}px)`,
              opacity: larg ? 1 - tr : 0, filter: tr ? `blur(${tr * 10}px)` : undefined,
            }}
          >
            <W t0={11.26}>Quem</W> <W t0={11.4}>aprende</W>{" "}
            <W t0={11.76} style={{ fontSize: "1.25em", textShadow: "0 0 16px rgba(160,205,255,.95),0 0 40px rgba(0,100,224,.9)" }}>isso,</W>
          </div>
          <Linha top={470} style={{ fontSize: 36, color: "#fff", fontWeight: 600 }}>
            <Frase p={[["sai", 12.2], ["do...", 12.36]]} />

          </Linha>
        </Cam>
      </Safe>
    </Sec>
  );
};
