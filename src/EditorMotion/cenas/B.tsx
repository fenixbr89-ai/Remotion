// B (cena 2): gradiente azul, "R$ 50" brilhando letra por letra, texto pequeno embaixo, mãozinha passeando
import { gradiente, lerp, Mao, outCubic, prog } from "../base";
import { Cam, Fundo, Linha, Safe, Sec, useT, W } from "../ui";

export const maoB = (t: number): Mao => {
  const k = prog(t, 2.7, 4.0);
  return {
    x: lerp(300, 380, k) + 18 * Math.sin(t * 3),
    y: lerp(560, 545, k) + 6 * Math.cos(t * 4),
    op: prog(t, 2.7, 2.9) * (1 - prog(t, 3.95, 4.02)),
    clique: Math.sin(Math.PI * prog(t, 3.35, 3.5)),
  };
};

export const B: React.FC = () => {
  const t = useT();
  return (
    <Sec style={{ opacity: prog(t, 2.56, 2.66) }}>
      <Fundo style={{ background: gradiente(t, "vivo") }} />
      <Safe>
        <Cam s={lerp(1.0, 1.12, prog(t, 2.56, 4.05))} px={270} py={450}>
          <Linha top={400} style={{ fontSize: 110, color: "#fff", fontWeight: 700, letterSpacing: "-.04em" }}>
            {"R$ 50".split("").map((c, i) => {
              const x = outCubic(prog(t, 2.62 + i * 0.09, 2.95 + i * 0.09));
              return (
                <span
                  key={i}
                  style={{
                    display: "inline-block",
                    whiteSpace: "pre",
                    textShadow: "0 0 20px rgba(160,205,255,.9),0 0 50px rgba(0,100,224,.9)",
                    opacity: x,
                    filter: x < 1 ? `blur(${(1 - x) * 12}px)` : undefined,
                    transform: `scale(${lerp(1.4, 1, x)})`,
                  }}
                >
                  {c}
                </span>
              );
            })}
          </Linha>
          <Linha top={520} style={{ fontSize: 30, color: "rgba(255,255,255,.92)", fontWeight: 500 }}>
            <W t0={2.66}>tá</W> <W t0={2.76}>cobrando</W> <W t0={3.1}>50</W> <W t0={3.5}>reais</W>
          </Linha>
        </Cam>
      </Safe>
    </Sec>
  );
};
