// F (cenas 6 e 7): play com a palavra dentro → player com barra; mãozinha arrasta; play gira; cresce e é clicado
import { clamp, inOut, lerp, Mao, outBack, outCubic, prog, tri } from "../base";
import { Cam, Fundo, INTER, Safe, Sec, useT } from "../ui";

const scrub = (t: number) => inOut(prog(t, 9.55, 10.35));

export const maoF = (t: number): Mao => {
  const sc = scrub(t);
  const bx = 270 + (150 + 240 * sc - 270) * 0.74, by = 400 + (564 - 400) * 0.74;
  const mEn = outCubic(prog(t, 9.25, 9.55));
  let mx = lerp(bx + 60, bx, mEn), my = lerp(by + 120, by, mEn);
  const vai = inOut(prog(t, 10.4, 10.7));
  mx = lerp(mx, 300, vai);
  my = lerp(my, 430, vai);
  return { x: mx, y: my, op: mEn * (1 - prog(t, 10.95, 11.0)), clique: Math.sin(Math.PI * prog(t, 10.75, 10.92)) };
};

export const F: React.FC = () => {
  const t = useT();
  const en = outBack(clamp(prog(t, 8.56, 8.95))); // 1) entra girando grande com a palavra dentro
  const enc = inOut(prog(t, 9.05, 9.4)); //           2) encolhe para dentro do player
  const cresce = inOut(prog(t, 10.45, 10.95)); //     3) cresce e é clicado
  const r = lerp(lerp(30, 120, en), 46, enc) + 260 * cresce;
  const rot = lerp(-120, 0, outCubic(prog(t, 8.56, 9.0)));
  // gira conforme a mãozinha arrasta (▶ ◀ ▲ ▼ ▶)
  const giro = [0, 180, -90, 90, 0];
  const fase = prog(t, 9.55, 10.35) * 4, fi = Math.min(3, Math.floor(fase)), fr = inOut(clamp((fase - fi) * 2.2));
  const rotScrub = t > 9.55 && t < 10.4 ? lerp(giro[fi], giro[fi + 1], fr) : 0;
  const d = tri(r);
  const cor = cresce > 0 ? `color-mix(in srgb,#0040DC ${cresce * 100}%,#0064E0)` : enc > 0.5 ? "#0064E0" : "#0E0E0E";
  const m = outCubic(prog(t, 9.15, 9.5));
  const opUI = m * (1 - cresce);
  const sc = scrub(t);
  return (
    <Sec>
      <Fundo style={{ background: "#F4F2ED" }} />
      <Safe>
        <Cam s={lerp(1.0, 1.06, prog(t, 9.2, 10.6))} px={270} py={470}>
          <div style={{ position: "absolute", left: 150, top: 380, width: 240, height: 150, border: "2px solid #d8d4cc", borderRadius: 4, opacity: opUI, transform: `scale(${lerp(1.15, 1, m)})` }} />
          <div style={{ position: "absolute", left: 150, top: 560, width: 240, height: 8, borderRadius: 4, background: "#e2ded6", overflow: "hidden", opacity: opUI }}>
            <div style={{ position: "absolute", inset: 0, background: "linear-gradient(90deg,#0040DC,#0064E0)", transformOrigin: "0 50%", transform: `scaleX(${sc})` }} />
          </div>
          <div style={{ position: "absolute", left: 150, top: 554, width: 20, height: 20, marginLeft: -10, borderRadius: "50%", background: "#111", opacity: opUI, transform: `translateX(${240 * sc}px)` }} />
          <div style={{ position: "absolute", left: 400, top: 550, fontFamily: INTER, fontWeight: 600, fontSize: 22, color: sc >= 1 ? "#0064E0" : "#111", letterSpacing: "-.02em", opacity: opUI }}>
            {`0:${String(Math.round(sc * 20)).padStart(2, "0")}`}
          </div>
          <svg width={200} height={200} viewBox="-100 -100 200 200" style={{ position: "absolute", left: 170, top: 355, overflow: "visible", transformOrigin: "100px 100px", transform: `rotate(${rot + rotScrub}deg)` }}>
            <defs>
              <clipPath id="F-clip"><path d={d} /></clipPath>
            </defs>
            <path d={d} fill={cor} />
            <g clipPath="url(#F-clip)">
              <text x={lerp(60, -20, prog(t, 8.7, 9.1))} y={14} textAnchor="middle" fontFamily={INTER} fontWeight={700} fontSize={40} fill="#fff" letterSpacing={-1.5} opacity={1 - prog(t, 9.0, 9.15)}>
                explica
              </text>
            </g>
          </svg>
        </Cam>
      </Safe>
    </Sec>
  );
};
