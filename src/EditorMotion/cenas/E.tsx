// E (cena 5): grafite, palavras em fila com a câmera andando; "caro" em azul neon
import { clamp, inOut, lerp, prog, triEm } from "../base";
import { Fundo, GLOW, INTER, Safe, Sec, useLarguras, useT, W } from "../ui";

const PAL: [string, number][] = [["paga", 7.42], ["caro", 7.72], ["por", 8.04], ["motion.", 8.16]];
const FONT = `600 46px ${INTER}`;
const LS = -0.035 * 46;

export const E: React.FC = () => {
  const t = useT();
  // posição (esquerda) e largura de cada palavra na fila
  const larg = useLarguras([
    ...PAL.map(([p]) => ({ texto: p, font: FONT, ls: LS })),
    ...PAL.map((_, i) => ({ texto: PAL.slice(0, i).map(([p]) => p + " ").join(""), font: FONT, ls: LS })),
  ]);
  let tx = 0;
  if (larg) {
    const n = PAL.length;
    const centro = (i: number) => (i === 0 ? 0 : larg[n + i]) + larg[i] / 2;
    let ult = 0;
    PAL.forEach(([, t0], i) => { if (t >= t0 - 0.05) ult = i; });
    const k2 = (t - 7.42) / 1.2;
    tx = 270 - lerp(centro(0), Math.max(centro(0), centro(ult) - 70), clamp(k2 * 1.2)) - 40 * k2;
  }
  return (
    <Sec
      style={{
        opacity: prog(t, 7.4, 7.47),
        // o fundo escuro vira um play gigante que encolhe até o play do player (como na referência)
        clipPath: t > 8.56 ? `path("${triEm(lerp(1300, 88.8, inOut(prog(t, 8.56, 8.92))), 270, 440.8)}")` : undefined,
      }}
    >
      <Fundo style={{ background: "#1d1d1d" }} />
      <Safe>
        <div
          style={{
            position: "absolute", left: 0, top: 470, whiteSpace: "nowrap", fontSize: 46, fontWeight: 600,
            letterSpacing: "-.035em", color: "#fff", transform: `translateX(${tx}px)`, opacity: larg ? 1 : 0,
          }}
        >
          <W t0={7.42}>paga</W> <W t0={7.72} style={{ color: "#3D8BFF", textShadow: GLOW }}>caro</W>{" "}
          <W t0={8.04}>por</W> <W t0={8.16}>motion.</W>
        </div>
      </Safe>
    </Sec>
  );
};
