// K (cenas 14 a 16): gradiente claro → escuro → vivo; palavras trocam no lugar; "comprar." grande com luz vazando
import { gradiente, inCubic, inOut, lerp, prog } from "../base";
import { Cam, Fundo, Linha, Safe, Sec, useT, W } from "../ui";

export const K: React.FC = () => {
  const t = useT();
  const modo = t < 20.3 ? "claro" : t < 21.1 ? "escuro" : "vivo";
  const luz = prog(t, 21.15, 21.6);
  const fundo =
    `radial-gradient(40% 30% at ${20 + 10 * Math.sin(t)}% ${20 + 6 * Math.cos(t)}%, rgba(230,240,255,${0.85 * luz}), transparent 70%),` +
    gradiente(t, modo);
  const troca = (a: number, b: number): React.CSSProperties => {
    const o = 1 - inOut(prog(t, a, b));
    return { opacity: o, filter: o < 1 ? `blur(${(1 - o) * 10}px)` : undefined };
  };
  const sai = inCubic(prog(t, 22.1, 22.36));
  const linha = { color: "#fff", fontWeight: 600 } as const;
  return (
    <Sec style={{ opacity: prog(t, 18.73, 18.85), filter: sai > 0 ? `blur(${sai * 10}px)` : undefined }}>
      <Fundo style={{ background: fundo }} />
      <Safe>
        <Cam s={lerp(1.0, 1.1, prog(t, 18.73, 22.36))} px={270} py={480}>
          <Linha top={470} style={{ fontSize: 34, ...linha, ...troca(19.62, 19.74) }}>
            <W t0={18.9}>é</W> <W t0={18.98}>fazer</W> <W t0={19.22}>o</W> <W t0={19.34}>cliente</W>
          </Linha>
          <Linha top={470} style={{ fontSize: 40, ...linha, ...troca(20.36, 20.48) }}>
            <W t0={19.72}>entender,</W>
          </Linha>
          <Linha top={470} style={{ fontSize: 40, ...linha, ...troca(21.05, 21.18) }}>
            <W t0={20.46}>querer</W>
          </Linha>
          <Linha top={430} style={{ fontSize: 38, ...linha }}>
            <W t0={20.74}>e</W>
          </Linha>
          <Linha top={470} style={{ fontSize: 96, fontWeight: 700, letterSpacing: "-.045em" }}>
            <W
              t0={21.18}
              filtro="drop-shadow(0 0 18px rgba(61,139,255,.9))"
              style={{
                background: "linear-gradient(90deg,#fff 0%,#fff 35%,#7FB3FF 70%,#3D8BFF 100%)",
                WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent",
              }}
            >
              comprar.
            </W>
          </Linha>
        </Cam>
      </Safe>
    </Sec>
  );
};
