// H (cenas 9 e 10): preto, ícone neon + "faz um reels aí?" → pílula azul "e começa a fechar" apertada pela mãozinha
import { clamp, inOut, lerp, Mao, outBack, outCubic, prog, spring } from "../base";
import { Cam, Fundo, INTER, Safe, Sec, useLarguras, useT, W } from "../ui";

const aperto = (t: number) => Math.sin(Math.PI * prog(t, 14.05, 14.4));

export const maoH = (t: number): Mao => {
  const k = outCubic(prog(t, 13.85, 14.1));
  return { x: lerp(380, 250, k), y: lerp(640, 520, k), op: prog(t, 13.85, 14.0) * (1 - prog(t, 14.5, 14.65)), clique: aperto(t) };
};

export const H: React.FC = () => {
  const t = useT();
  const larg = useLarguras([{ texto: "faz um reels aí?", font: `600 40px ${INTER}`, ls: -0.035 * 40 }]);
  const w = 70 + 16 + (larg ? larg[0] : 300);
  const pop = spring(t - 12.6, 0.6, 14);
  const largura = lerp(70, w, inOut(prog(t, 12.65, 13.5)));
  const enc = inOut(prog(t, 13.55, 13.78));
  const pe = outBack(clamp(prog(t, 13.72, 14.0)));
  const sai = inOut(prog(t, 14.5, 14.76));
  const ap = aperto(t);
  return (
    <Sec style={{ opacity: prog(t, 12.6, 12.66) }}>
      <Fundo style={{ background: "#121212" }} />
      <Safe>
        <Cam s={lerp(1.0, 1.08, prog(t, 12.6, 14.76))} px={270} py={490}>
          <div
            style={{
              position: "absolute", left: 0, top: 452, display: "flex", alignItems: "center", gap: 16, whiteSpace: "nowrap",
              transform: `translateX(${270 - largura / 2}px) scale(${lerp(1, 0.4, enc)})`,
              transformOrigin: `${largura / 2}px 35px`, opacity: (larg ? 1 : 0) * (1 - prog(t, 13.7, 13.8)),
            }}
          >
            <div
              style={{
                width: 70, height: 70, borderRadius: 22, border: "4px solid #7FB3FF", flex: "none",
                boxShadow: "0 0 16px #0064E0,0 0 34px #0064E0,inset 0 0 14px rgba(0,100,224,.8)",
                display: "flex", alignItems: "center", justifyContent: "center",
                transform: `scale(${clamp(pop, 0, 1.3)})`, opacity: clamp(pop * 2),
              }}
            >
              <svg width={30} height={30} viewBox="0 0 24 24">
                <path d="M8 5l11 7-11 7z" fill="none" stroke="#BBD6FF" strokeWidth={2.4} strokeLinejoin="round" style={{ filter: "drop-shadow(0 0 4px #0064E0)" }} />
              </svg>
            </div>
            <div style={{ fontFamily: INTER, fontWeight: 600, fontSize: 40, letterSpacing: "-.035em", color: "#fff" }}>
              <W t0={12.7}>faz</W> <W t0={12.94}>um</W> <W t0={13.14}>reels</W> <W t0={13.4}>aí?</W>
            </div>
          </div>
          <div
            style={{
              position: "absolute", left: 90, top: 445, width: 360, height: 84, borderRadius: 30, background: "#0064E0",
              color: "#fff", fontFamily: INTER, fontWeight: 600, fontSize: 36, letterSpacing: "-.03em", display: "flex",
              alignItems: "center", justifyContent: "center", whiteSpace: "nowrap", boxShadow: "0 10px 40px rgba(0,100,224,.35)",
              opacity: prog(t, 13.72, 13.8) * (1 - prog(t, 14.66, 14.76)),
              transform: `scale(${lerp(0.2, 1, pe) * lerp(1, 0.25, sai)}) rotate(${-5 * ap}deg) translateX(${120 * sai}px)`,
            }}
          >
            <span>
              <W t0={13.96}>e</W> <W t0={14.0}>começa</W> <W t0={14.16}>a</W> <W t0={14.34}>fechar</W>
            </span>
          </div>
        </Cam>
      </Safe>
    </Sec>
  );
};
