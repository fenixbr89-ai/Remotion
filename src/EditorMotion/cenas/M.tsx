// M (fechamento): gradiente; card do perfil Kayke.hs com a foto oficial; Seguir → Seguindo
import { Img, staticFile } from "remotion";
import { gradiente, inOut, lerp, Mao, outCubic, prog } from "../base";
import { Cam, Fundo, INTER, Safe, Sec, useT } from "../ui";

export const maoM = (t: number): Mao => {
  const en = outCubic(prog(t, 22.75, 23.15)), sa = inOut(prog(t, 23.75, 24.2));
  const bx = 270 + (30 + 322 + 70 - 270) * 0.74, by = 400 + (410 + 59 + 40 - 400) * 0.74;
  return {
    x: lerp(bx + 90, bx, en) + 120 * sa,
    y: lerp(by + 180, by, en) + 200 * sa,
    op: en * (1 - sa),
    clique: Math.sin(Math.PI * prog(t, 23.15, 23.38)),
  };
};

export const M: React.FC = () => {
  const t = useT();
  const ce = outCubic(prog(t, 22.35, 22.85));
  const v = prog(t, 23.25, 23.42);
  return (
    <Sec style={{ opacity: inOut(prog(t, 22.26, 22.56)) }}>
      <Fundo style={{ background: gradiente(t, "vivo") }} />
      <Fundo style={{ background: gradiente(t, "escuro"), opacity: inOut(prog(t, 23.55, 24.1)) }} />
      <Safe>
        <Cam s={lerp(1.0, 1.06, prog(t, 22.28, 25))} px={270} py={500}>
          <div
            style={{
              position: "absolute", left: 30, top: 410, width: 480, height: 180, borderRadius: 36, background: "#fff",
              boxShadow: "0 30px 80px rgba(0,0,0,.45),0 0 60px rgba(0,100,224,.35)", display: "flex", alignItems: "center",
              padding: "0 26px", gap: 20, opacity: ce, filter: ce < 1 ? `blur(${(1 - ce) * 10}px)` : undefined,
              transform: `scale(${lerp(0.85, 1, ce)}) translateY(${Math.sin(t * 1.6) * 4}px)`,
            }}
          >
            <div style={{ width: 112, height: 112, borderRadius: "50%", overflow: "hidden", position: "relative", flex: "none", background: "#ddd" }}>
              <Img src={staticFile("privado/kayke-foto.jpg")} style={{ position: "absolute", width: 200, left: -43, top: -35 }} />
            </div>
            <div style={{ fontFamily: INTER, fontWeight: 700, fontSize: 34, letterSpacing: "-.03em", color: "#111" }}>Kayke.hs</div>
            <div
              style={{
                position: "absolute", left: 322, top: 59, width: 140, height: 62, borderRadius: 31,
                background: `color-mix(in srgb,#E9E7E2 ${v * 100}%,#0064E0)`, color: "#fff", fontFamily: INTER, fontWeight: 700,
                fontSize: 23, display: "flex", alignItems: "center", justifyContent: "center",
                transform: `scale(${1 + 0.1 * Math.sin(Math.PI * prog(t, 23.2, 23.5))})`,
              }}
            >
              <span style={{ opacity: 1 - v }}>Seguir</span>
              <span style={{ position: "absolute", color: "#111", opacity: v }}>Seguindo</span>
            </div>
          </div>
        </Cam>
      </Safe>
    </Sec>
  );
};
