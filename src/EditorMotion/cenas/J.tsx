// J (cena 13): off-white, "Não é sobre efeito bonito" pequeno, fantasma maior passando, bolinha azul riscando
import { AZUL, inCubic, lerp, prog } from "../base";
import { Cam, Fundo, Linha, Safe, Sec, useT, W } from "../ui";

export const J: React.FC = () => {
  const t = useT();
  const fe = prog(t, 17.85, 18.6);
  const dt = (t - 17.22) / 1.55;
  const x = 270 + 230 * Math.sin(dt * 4.1), y = 560 + 90 * Math.sin(dt * 6.3 + 1);
  const vx = (230 * 4.1 * Math.cos(dt * 4.1)) / 1.55, vy = (90 * 6.3 * Math.cos(dt * 6.3 + 1)) / 1.55;
  const v = Math.hypot(vx, vy), ang = (Math.atan2(vy, vx) * 180) / Math.PI;
  const s = inCubic(prog(t, 18.7, 18.8));
  const destaque = { color: AZUL, fontWeight: 700 } as const;
  return (
    <Sec style={{ opacity: 1 - s }}>
      <Fundo style={{ background: "#F7F6F3" }} />
      <Safe>
        <Cam s={lerp(1.0, 1.12, prog(t, 17.22, 18.8))} px={270} py={480}>
          <Linha
            top={420}
            style={{
              fontSize: 80, color: "rgba(0,100,224,.35)", fontWeight: 700, filter: "blur(3px)",
              opacity: Math.sin(Math.PI * fe) * 0.9, transform: `translateX(${lerp(-30, 40, fe)}px) scale(${lerp(1.1, 0.9, fe)})`,
            }}
          >
            {t < 18.2 ? "efeito" : "bonito"}
          </Linha>
          <Linha top={468} style={{ fontSize: 34, color: "#222", fontWeight: 500 }}>
            <W t0={17.26}>Não</W> <W t0={17.42}>é</W> <W t0={17.54}>sobre</W> <W t0={17.72} style={destaque}>efeito</W>{" "}
            <W t0={18.1} style={destaque}>bonito</W>
          </Linha>
          <div
            style={{
              position: "absolute", left: 0, top: 0, width: 24, height: 24, borderRadius: "50%", background: AZUL,
              filter: `blur(${2 + v / 400}px)`, opacity: prog(t, 17.3, 17.4),
              transform: `translate(${x - 12}px,${y - 12}px) rotate(${ang}deg) scaleX(${1 + v / 500})`,
            }}
          />
        </Cam>
      </Safe>
    </Sec>
  );
};
