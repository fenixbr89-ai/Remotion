// H (cenas 9 e 10), igual à referência:
// 9  — ícone neon torto balançando + "faz um" crescendo (empurra o ícone); a fileira encolhe
// 10 — nasce a pílula grande "reels aí?" e assenta com quique; a mãozinha desce e empurra pela lateral:
//      vira balão de mensagem inclinado que volta ao lugar enquanto "e começa a fechar" é digitado;
//      no fim encolhe até virar o quadradinho escuro de onde nasce o card da cena seguinte.
import { clamp, inCubic, inOut, lerp, Mao, outCubic, prog, spring } from "../base";
import { Cam, Frase, Fundo, INTER, Safe, Sec, useT } from "../ui";

const T_ENC = 12.98; //  fileira encolhe
const T_PIL = 13.06; //  pílula nasce
const T_TOQ = 13.62; //  mãozinha empurra
const T_FIM = 14.58; //  vira quadradinho
const CY = 487; //       centro vertical da cena (palco)

// empurrão: a pílula salta para a direita e volta devagar
const empurra = (t: number) => {
  const tau = t - T_TOQ;
  if (tau < 0) return 0;
  return 120 * outCubic(prog(tau, 0, 0.07)) * Math.exp(-4.2 * Math.max(0, tau - 0.07));
};
const giro = (t: number) => {
  const tau = t - T_TOQ;
  if (tau < 0) return 0;
  return 8 * outCubic(prog(tau, 0, 0.06)) * Math.exp(-5 * Math.max(0, tau - 0.06)) * Math.cos(Math.max(0, tau - 0.06) * 9);
};
const largBalao = (t: number) => lerp(lerp(330, 450, clamp(spring(t - T_TOQ, 0.62, 15), 0, 1.1)), 104, fim(t));
const fim = (t: number) => inOut(prog(t, T_FIM, T_FIM + 0.12));

// do palco (dentro da área segura) para a tela
const vx = (x: number) => 270 + (x - 270) * 0.74;
const vy = (y: number) => 400.3 + (y - 400.3) * 0.74;

export const maoH = (t: number): Mao => {
  // desce do canto superior direito até o topo da pílula
  const k = inOut(prog(t, 13.14, 13.56));
  let x = lerp(450, vx(330), k), y = lerp(250, vy(CY - 58) - 64, k);
  // no toque vai para a lateral esquerda da pílula e acompanha o empurrão
  const g = outCubic(prog(t, T_TOQ - 0.04, T_TOQ + 0.04));
  const lx = vx(270 + empurra(t) - largBalao(t) / 2 + 16), ly = vy(CY + 10);
  x = lerp(x, lx, g);
  y = lerp(y, ly, g);
  return {
    x, y,
    op: prog(t, 13.14, 13.26) * (1 - prog(t, T_FIM - 0.06, T_FIM + 0.02)),
    clique: Math.sin(Math.PI * prog(t, T_TOQ - 0.06, T_TOQ + 0.12)) * 0.9,
  };
};

export const H: React.FC = () => {
  const t = useT();

  // ---- cena 9: fileira ícone + palavras ----
  const pop = spring(t - 12.6, 0.55, 15);
  const encolhe = inCubic(prog(t, T_ENC, T_ENC + 0.1));
  const rotIcone = -14 + 9 * Math.sin((t - 12.6) * 7);

  // ---- cena 10: pílula / balão ----
  const nasce = spring(t - T_PIL, 0.5, 17);
  const balao = t >= T_TOQ;
  const f = fim(t);
    const escPil = (balao ? 1 - 0.05 * Math.sin(Math.PI * prog(t, T_TOQ, T_TOQ + 0.14)) : lerp(1.5, 1, nasce)) * lerp(1, 0.55, f);
  const corPil = `color-mix(in srgb,#2a2a2a ${f * 100}%,#0A7CFF)`;

  return (
    <Sec style={{ opacity: prog(t, 12.6, 12.66) }}>
      <Fundo style={{ background: "#121212" }} />
      <Safe>
        <Cam s={lerp(1.0, 1.06, prog(t, 12.6, 14.76))} px={270} py={CY}>
          {/* cena 9 */}
          {t < T_ENC + 0.12 && (
            <div
              style={{
                position: "absolute", left: -200, right: -200, top: CY - 45, height: 90, display: "flex",
                alignItems: "center", justifyContent: "center", gap: 14, whiteSpace: "nowrap",
                transform: `scale(${lerp(1.25, 1, inOut(prog(t, 12.6, 13.0))) * lerp(1, 0.35, encolhe)})`, opacity: 1 - prog(t, T_ENC + 0.06, T_ENC + 0.12),
              }}
            >
              <div
                style={{
                  width: 84, height: 84, borderRadius: 26, border: "5px solid #7FB3FF", flex: "none",
                  boxShadow: "0 0 16px #0064E0,0 0 34px #0064E0,inset 0 0 14px rgba(0,100,224,.8)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  transform: `scale(${clamp(pop, 0, 1.3)}) rotate(${rotIcone}deg)`, opacity: clamp(pop * 2),
                  filter: pop < 0.6 ? `blur(${(0.6 - pop) * 8}px)` : undefined,
                }}
              >
                <svg width={36} height={36} viewBox="0 0 24 24">
                  <path d="M8 5l11 7-11 7z" fill="none" stroke="#BBD6FF" strokeWidth={2.4} strokeLinejoin="round" style={{ filter: "drop-shadow(0 0 4px #0064E0)" }} />
                </svg>
              </div>
              <div style={{ fontFamily: INTER, fontWeight: 600, fontSize: 54, letterSpacing: "-.035em", color: "#fff" }}>
                <Frase p={[["faz", 12.7], ["um", 12.94]]} />
              </div>
            </div>
          )}

          {/* cena 10 */}
          {t >= T_PIL && (
            <div style={{ position: "absolute", left: -200, right: -200, top: CY - 58, height: 116, display: "flex", justifyContent: "center" }}>
              <div
                style={{
                  position: "relative", height: 116, width: balao ? largBalao(t) : undefined,
                  minWidth: balao ? undefined : lerp(330, 0, outCubic(prog(t, T_PIL + 0.06, T_PIL + 0.4))),
                  padding: balao ? 0 : "0 46px", display: "flex", alignItems: "center",
                  transform: `translateX(${empurra(t) * (1 - f)}px) translateY(${(475 - CY) * f}px) scale(${escPil}) rotate(${giro(t)}deg)`,
                  opacity: clamp(prog(t, T_PIL, T_PIL + 0.05)),
                  filter: t < T_PIL + 0.08 ? `blur(${(1 - prog(t, T_PIL, T_PIL + 0.08)) * 6}px)` : undefined,
                }}
              >
                <div
                  style={{
                    position: "absolute", inset: 0, background: corPil,
                    borderRadius: balao ? `${lerp(34, 14, f)}px ${lerp(34, 14, f)}px ${lerp(10, 14, f)}px ${lerp(34, 14, f)}px` : 52,
                    boxShadow: `0 10px 40px rgba(0,100,224,${0.35 * (1 - f)})`,
                  }}
                />
                {/* rabinho do balão */}
                {balao && (
                  <div style={{ position: "absolute", right: -11, bottom: 0, width: 24, height: 24, background: corPil, clipPath: "polygon(0 0, 100% 100%, 0 100%)", opacity: 1 - f }} />
                )}
                <div
                  style={{
                    position: balao ? "absolute" : "relative", left: balao ? 30 : undefined, whiteSpace: "nowrap",
                    fontFamily: INTER, fontWeight: 600, letterSpacing: "-.03em", color: "#fff",
                    fontSize: balao ? 40 : 66, opacity: 1 - prog(t, T_FIM - 0.02, T_FIM + 0.06),
                  }}
                >
                  {balao ? (
                    <Frase p={[["e", T_TOQ + 0.03], ["começa", 13.96], ["a", 14.16], ["fechar", 14.34]]} />
                  ) : (
                    <Frase p={[["reels", 13.14], ["aí?", 13.4]]} />
                  )}
                </div>
              </div>
            </div>
          )}
        </Cam>
      </Safe>
    </Sec>
  );
};
