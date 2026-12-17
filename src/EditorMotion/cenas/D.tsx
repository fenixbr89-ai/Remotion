// D (cena 4): off-white com cantos azuis, órbitas girando em volta de "software"
import { lerp, outCubic, prog } from "../base";
import { Cam, Fundo, Linha, Safe, Sec, useT, W } from "../ui";

export const D: React.FC = () => {
  const t = useT();
  const a = t * 0.4;
  const fundo = `radial-gradient(55% 40% at ${100 + 4 * Math.sin(a)}% ${4 * Math.cos(a)}%, rgba(0,100,224,.75), rgba(0,100,224,0) 70%),
    radial-gradient(60% 45% at ${4 * Math.cos(a)}% ${100 - 4 * Math.sin(a)}%, rgba(0,64,220,.8), rgba(0,100,224,0) 70%), #F4F2ED`;
  // órbitas entram grandes e encolhem girando
  const e = outCubic(prog(t, 6.5, 7.15));
  const ang = (t - 6.5) * 1.1;
  return (
    <Sec style={{ opacity: prog(t, 5.93, 6.02) }}>
      <Fundo style={{ background: fundo }} />
      <Safe>
        <Cam s={lerp(1.0, 1.1, prog(t, 5.93, 7.46))} px={270} py={490}>
          <svg width={540} height={960} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
            <g transform={`translate(270,490) scale(${lerp(2.6, 1, e)})`} opacity={prog(t, 6.5, 6.65)}>
              <circle r={150} fill="none" stroke="#0064E0" strokeOpacity={0.45} strokeWidth={1.5} />
              <circle r={240} fill="none" stroke="#0064E0" strokeOpacity={0.35} strokeWidth={1.5} />
              {Array.from({ length: 5 }, (_, i) => {
                const q = ang + (i * 2 * Math.PI) / 5;
                return <circle key={`a${i}`} r={9} fill="#0B1A4A" cx={150 * Math.cos(q)} cy={150 * Math.sin(q)} />;
              })}
              {Array.from({ length: 6 }, (_, i) => {
                const q = -ang * 0.7 + (i * 2 * Math.PI) / 6 + 0.3;
                return <circle key={`b${i}`} r={11} fill="#0B1A4A" cx={240 * Math.cos(q)} cy={240 * Math.sin(q)} />;
              })}
            </g>
          </svg>
          <Linha top={448} style={{ fontSize: 24, color: "#222", fontWeight: 500 }}>
            <W t0={6.02}>Empresa</W> <W t0={6.5}>de</W> <W t0={6.62}>app</W> <W t0={6.9}>e</W>
          </Linha>
          <Linha top={478} style={{ fontSize: 62, color: "#111", fontWeight: 700 }}>
            {"software".split("").map((c, i) => {
              const x = outCubic(prog(t, 7.04 + i * 0.045, 7.3 + i * 0.045));
              return (
                <span
                  key={i}
                  style={{
                    display: "inline-block",
                    opacity: x,
                    filter: x < 1 ? `blur(${(1 - x) * 8}px)` : undefined,
                    transform: `translateY(${(1 - x) * 12}px) scale(${lerp(0.6, 1, x)})`,
                    color: `color-mix(in srgb,#111 ${x * 100}%,#9aa)`,
                  }}
                >
                  {c}
                </span>
              );
            })}
          </Linha>
        </Cam>
      </Safe>
    </Sec>
  );
};
