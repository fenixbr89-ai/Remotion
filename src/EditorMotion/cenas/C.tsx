// C (cena 3): preto, valores azuis desfocados flutuando, frase branca no meio
import { lerp, outCubic, prog } from "../base";
import { Cam, Fundo, GLOW, INTER, Linha, Safe, Sec, useT, W } from "../ui";

const NUMS: [string, number, number, number, number][] = [
  ["R$ 2.000", 330, 300, 54, 3], ["R$ 900", 40, 380, 40, 4], ["R$ 1.500", 300, 430, 70, 2.5],
  ["R$ 500", -20, 560, 60, 3], ["R$ 2.000", 80, 700, 150, 7], ["R$ 750", 400, 640, 36, 5],
  ["R$ 1.200", 180, 250, 30, 2],
];

export const C: React.FC = () => {
  const t = useT();
  return (
    <Sec style={{ opacity: prog(t, 4.0, 4.08) }}>
      <Fundo style={{ background: "#101010" }} />
      <Safe>
        <Cam s={lerp(1.0, 1.08, prog(t, 4.0, 6.0))} px={270} py={480}>
          {NUMS.map(([s, x, y, f, b], i) => {
            const dir = i % 2 ? 1 : -1, sp = 14 + i * 4;
            const e = outCubic(prog(t, 4.0 + i * 0.05, 4.5 + i * 0.05));
            return (
              <div
                key={i}
                style={{
                  position: "absolute", left: x, top: y, fontFamily: INTER, fontWeight: 700, fontSize: f,
                  color: "#2F7BFF", letterSpacing: "-.04em", filter: `blur(${b}px)`, whiteSpace: "nowrap",
                  opacity: 0.9 * e,
                  transform: `translate(${dir * sp * (t - 4)}px,${-sp * 0.6 * (t - 4) + (1 - e) * 40}px)`,
                }}
              >
                {s}
              </div>
            );
          })}
          <Linha top={460} style={{ fontSize: 40, color: "#fff", fontWeight: 600 }}>
            <W t0={4.02}>num</W> <W t0={4.22}>trabalho</W> <W t0={4.6}>que</W> <W t0={4.76}>vale</W>{" "}
            <W t0={4.92} style={{ color: "#fff", fontWeight: 700, textShadow: GLOW }}>R$ 2.000</W>
          </Linha>
        </Cam>
      </Safe>
    </Sec>
  );
};
