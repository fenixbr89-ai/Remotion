// I (cenas 11 e 12): card escuro com checklist; notificação do contrato com emojis; íris branca
import { clamp, inCubic, inOut, lerp, Mao, outCubic, prog, spring } from "../base";
import { Cam, Fundo, INTER, Safe, Sec, useT } from "../ui";

const ITENS: [string, number][] = [["startup", 14.76], ["infoprodutor", 15.48], ["empresa", 16.36]];

export const maoI = (t: number): Mao => {
  const mEn = outCubic(prog(t, 16.75, 16.95));
  return { x: lerp(360, 280, mEn), y: lerp(620, 470, mEn), op: mEn * (1 - prog(t, 17.15, 17.2)), clique: Math.sin(Math.PI * prog(t, 16.95, 17.08)) };
};

// íris branca que nasce do ponto do toque (fica por cima de tudo)
export const Iris: React.FC<{ t: number }> = ({ t }) => {
  if (!(t > 17.0 && t < 17.42)) return null;
  const ie = inCubic(prog(t, 17.0, 17.3));
  return (
    <div
      style={{
        position: "absolute", left: 270, top: 425, width: 100, height: 100, margin: "-50px 0 0 -50px", borderRadius: "50%",
        background: "#F7F6F3", zIndex: 70, boxShadow: "0 0 30px rgba(255,255,255,.6)",
        transform: `scale(${lerp(0.4, 24, ie)})`, filter: `blur(${lerp(0, 6, ie)}px)`,
      }}
    />
  );
};

const Emoji: React.FC<{ e: string; t0: number; i: number; style: React.CSSProperties }> = ({ e, t0, i, style }) => {
  const t = useT();
  const s = spring(t - t0, 0.55, 13);
  return (
    <div
      style={{
        position: "absolute", fontFamily: "'Noto Color Emoji'", ...style, opacity: clamp(s * 2),
        transform: `scale(${clamp(s, 0, 1.3)}) rotate(${(i ? -1 : 1) * 10 * Math.sin(t * 5)}deg)`,
      }}
    >
      {e}
    </div>
  );
};

export const I: React.FC = () => {
  const t = useT();
  const ce = outCubic(prog(t, 14.7, 15.1));
  const ne = outCubic(prog(t, 16.62, 16.9));
  return (
    <Sec style={{ opacity: prog(t, 14.7, 14.78) }}>
      <Fundo style={{ background: "radial-gradient(60% 40% at 50% 46%, #1a1a1a, #0b0b0b 70%)" }} />
      <Safe>
        <Cam s={lerp(1.0, 1.15, prog(t, 14.7, 17.3))} px={270} py={475}>
          {/* card nasce pequeno (quadrado) e cresce */}
          <div
            style={{
              position: "absolute", left: 150, top: 350, width: 240, height: 250, borderRadius: 22,
              background: "linear-gradient(160deg,#2a2a2a,#1b1b1b)", border: "1.5px solid #3a3a3a",
              boxShadow: "0 30px 60px rgba(0,0,0,.6)", transform: `scale(${lerp(0.25, 1, ce)})`, opacity: clamp(ce * 3),
              filter: ne > 0 ? `blur(${3 * ne}px) brightness(${1 - 0.3 * ne})` : undefined,
            }}
          >
            <div style={{ position: "absolute", right: 22, top: 12, fontFamily: INTER, fontWeight: 700, fontSize: 26, color: "#3D8BFF", letterSpacing: 2 }}>···</div>
            <div style={{ position: "absolute", left: 24, top: 60, fontFamily: INTER, fontWeight: 600, fontSize: 26, letterSpacing: "-.03em", color: "#fff" }}>
              {ITENS.map(([nome, t0], i) => (
                <div key={nome} style={{ display: "flex", alignItems: "center", gap: 10, height: 40, opacity: prog(t, 14.9 + i * 0.07, 15.1 + i * 0.07) }}>
                  <svg width={26} height={26} viewBox="0 0 24 24">
                    <circle cx={12} cy={12} r={9} fill="none" stroke="#555" strokeWidth={2} opacity={1 - prog(t, t0, t0 + 0.1)} />
                    <path d="M5 12.5l4.5 4.5L19 7.5" stroke="#3D8BFF" strokeWidth={3} fill="none" strokeLinecap="round" strokeLinejoin="round" strokeDasharray={22} strokeDashoffset={22 * (1 - inOut(prog(t, t0, t0 + 0.25)))} />
                  </svg>
                  <span>{nome.slice(0, Math.round(nome.length * prog(t, t0 - 0.05, t0 + 0.35)))}</span>
                </div>
              ))}
            </div>
            <div style={{ position: "absolute", left: 30, right: 30, bottom: 28, height: 2, background: "#0064E0", transformOrigin: "0 50%", transform: `scaleX(${inOut(prog(t, 15.0, 16.5))})` }} />
          </div>
          {/* notificação do contrato */}
          <div
            style={{
              position: "absolute", left: 50, top: 395, width: 440, height: 96, borderRadius: 24, background: "rgba(30,30,30,.92)",
              border: "1.5px solid #444", boxShadow: "0 20px 50px rgba(0,0,0,.6)", display: "flex", alignItems: "center", gap: 16, padding: "0 22px",
              opacity: ne, transform: `translateY(${(1 - ne) * -40}px) scale(${lerp(0.9, 1, ne)})`,
            }}
          >
            <div style={{ width: 40, height: 50, borderRadius: 6, background: "#eee", position: "relative", flex: "none" }}>
              <div style={{ position: "absolute", left: 8, right: 8, top: 14, height: 3, background: "#bbb" }} />
              <div style={{ position: "absolute", left: 8, right: 8, top: 22, height: 3, background: "#bbb" }} />
              <div style={{ position: "absolute", left: 8, right: 14, top: 30, height: 3, background: "#bbb" }} />
            </div>
            <div style={{ fontFamily: INTER, fontWeight: 600, fontSize: 22, color: "#fff", lineHeight: 1.2, letterSpacing: "-.02em" }}>
              Contrato assinado no valor
              <br />
              de <span style={{ color: "#3D8BFF" }}>R$ 2.000</span>
            </div>
            <div style={{ position: "absolute", right: 18, bottom: 10, fontFamily: INTER, fontWeight: 500, fontSize: 14, color: "#888" }}>agora</div>
          </div>
          <Emoji e="🤑" t0={16.72} i={0} style={{ left: 440, top: 350, fontSize: 52 }} />
          <Emoji e="😏" t0={16.8} i={1} style={{ left: 30, top: 470, fontSize: 46 }} />
        </Cam>
      </Safe>
    </Sec>
  );
};
