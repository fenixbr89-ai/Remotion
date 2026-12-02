import React from "react";
import { Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { Caption, Paper, expoOut, mola, prog, quartIn, quintOut } from "../clean";
import { Detalhes, FIELDS, Formulario, Home, Lista, Menu, SH, SW, T } from "../scenes/Site";
import { fonts } from "../theme";

const K = 0.6; // escala da tela do site dentro do celular
const BEZEL = 20;
const PW = SW * K + BEZEL * 2; // ~582
const PH = SH * K + BEZEL * 2; // ~1002
const PX = 540 - PW / 2;
const PY = 700;

const clampOpts = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const ip = (f: number, keys: number[], vals: number[]) => {
  // interpolação suave por trechos
  for (let i = 0; i < keys.length - 1; i++) {
    if (f <= keys[i + 1]) {
      const t = prog(f, keys[i], keys[i + 1] - keys[i]);
      const e = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
      return vals[i] + (vals[i + 1] - vals[i]) * e;
    }
  }
  return vals[vals.length - 1];
};

/** Indicador de toque: bolinha discreta + aros no toque. */
const Touch: React.FC<{ path: [number, number, number][]; taps: number[] }> = ({ path, taps }) => {
  const frame = useCurrentFrame();
  const fr = path.map((p) => p[0]);
  const x = ip(frame, fr, path.map((p) => p[1]));
  const y = ip(frame, fr, path.map((p) => p[2]));
  const press = taps.reduce((acc, t) => Math.min(acc, frame >= t - 3 && frame <= t + 5 ? 0.75 : 1), 1);
  return (
    <>
      {taps.map((t) => {
        const a = quintOut(prog(frame, t, 24));
        if (frame < t || a >= 1) return null;
        const tx = ip(t, fr, path.map((p) => p[1]));
        const ty = ip(t, fr, path.map((p) => p[2]));
        return (
          <div
            key={t}
            style={{
              position: "absolute",
              left: tx - 60,
              top: ty - 60,
              width: 120,
              height: 120,
              borderRadius: "50%",
              border: "5px solid #F26A2B",
              scale: 0.4 + a * 1.4,
              opacity: 1 - a,
              zIndex: 50,
            }}
          />
        );
      })}
      <div
        style={{
          position: "absolute",
          left: x - 34,
          top: y - 34,
          width: 68,
          height: 68,
          borderRadius: "50%",
          background: "rgba(255,255,255,.55)",
          border: "4px solid rgba(43,29,22,.55)",
          boxShadow: "0 6px 16px rgba(0,0,0,.25)",
          scale: press,
          opacity: prog(frame, fr[0], 4),
          zIndex: 51,
        }}
      />
    </>
  );
};

/** Tela do WhatsApp (tema claro), em coordenadas da tela 904x1604. */
export const Chat: React.FC<{ at: number }> = ({ at }) => {
  const frame = useCurrentFrame();
  const pop = (s: number, origin: string): React.CSSProperties => ({
    opacity: prog(frame, s, 4),
    scale: 0.5 + 0.5 * mola(prog(frame, s, 22), 7),
    transformOrigin: origin,
  });
  const typing = frame >= at + 70 && frame < at + 104;
  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        background: "#efeae2",
        translate: `${(1 - expoOut(prog(frame, at, 18))) * SW}px 0px`,
        fontFamily: fonts.ui,
        zIndex: 40,
      }}
    >
      <div style={{ background: "#f6f6f6", padding: "40px 34px 26px", display: "flex", gap: 24, alignItems: "center", borderBottom: "1px solid #ddd" }}>
        <span style={{ fontSize: 50, color: "#444" }}>‹</span>
        <div style={{ width: 96, height: 96, borderRadius: "50%", background: "#fff", border: "1px solid #eee", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <Img src={staticFile("img/symbol.png")} style={{ width: 66 }} />
        </div>
        <div>
          <div style={{ fontSize: 44, fontWeight: 800, color: "#111" }}>Real Cestas</div>
          <div style={{ fontSize: 30, color: typing ? "#1f9e57" : "#777" }}>{typing ? "digitando..." : "online"}</div>
        </div>
      </div>
      <div style={{ padding: "40px 34px", display: "grid", gap: 30 }}>
        <div
          style={{
            justifySelf: "end",
            maxWidth: "88%",
            background: "#d9fdd3",
            color: "#111",
            borderRadius: "26px 6px 26px 26px",
            padding: "24px 30px",
            fontSize: 38,
            lineHeight: 1.45,
            boxShadow: "0 2px 2px rgba(0,0,0,.08)",
            ...pop(at + 22, "100% 0%"),
          }}
        >
          Olá! Gostaria de um orçamento 🎄
          <br />
          <b>Nome / Empresa:</b> Exemplo Ltda.
          <br />
          <b>Telefone:</b> (11) 9XXXX-XXXX
          <br />
          <b>E-mail:</b> contato@exemplo.com.br
          <br />
          <b>Observações:</b> 20 Cestas Lealdade para a nossa equipe
          <div style={{ textAlign: "right", fontSize: 26, color: "#667" }}>10:42 ✓✓</div>
        </div>
        {typing ? (
          <div style={{ background: "#fff", borderRadius: "6px 26px 26px 26px", padding: "26px 30px", display: "flex", gap: 12, width: 150 }}>
            {[0, 1, 2].map((i) => (
              <div key={i} style={{ width: 18, height: 18, borderRadius: "50%", background: "#aaa", translate: `0px ${Math.sin((frame - at) / 3 - i) * 6}px` }} />
            ))}
          </div>
        ) : null}
        {frame >= at + 104 ? (
          <div
            style={{
              maxWidth: "86%",
              background: "#fff",
              color: "#111",
              borderRadius: "6px 26px 26px 26px",
              padding: "24px 30px",
              fontSize: 38,
              lineHeight: 1.4,
              boxShadow: "0 2px 2px rgba(0,0,0,.08)",
              ...pop(at + 104, "0% 0%"),
            }}
          >
            Olá! 😊 Recebemos sua solicitação. Nossa equipe já está preparando uma proposta exclusiva para você!
          </div>
        ) : null}
      </div>
    </div>
  );
};

const CHAT = 327; // início do WhatsApp (local)

// E — celular: site → orçamento → WhatsApp (393–927, 534 quadros)
export const Celular: React.FC = () => {
  const frame = useCurrentFrame();
  const inn = expoOut(prog(frame, 0, 22));
  const out = quartIn(prog(frame, 522, 12));
  const sway = Math.sin(frame / 45) * 1.5;
  return (
    <Paper>
      <Caption l1="Entre no nosso" l2="site" at={4} out={40} size2={96} />
      <Caption l1="e escolha a cesta" l2="que mais te agradar" at={46} out={100} size2={80} />
      <Caption l1="São 14 cestas de Natal" l2="e *4 cestas baú*" at={108} out={216} size2={82} />
      <Caption l1="Depois, preencha" l2="seus dados e *envie*" at={226} out={318} size2={82} />
      <Caption l1="Sua solicitação chega" l2="direto no *WhatsApp*" at={330} out={420} size2={82} />
      <Caption l1="e a nossa equipe prepara" l2="uma proposta *exclusiva*" at={428} out={516} size2={76} />

      {/* sombra no chão */}
      <div style={{ position: "absolute", left: 540 - 300, top: PY + PH + 10, width: 600, height: 60, borderRadius: "50%", background: "rgba(120,50,10,.22)", filter: "blur(18px)", opacity: inn * (1 - out) }} />
      <div
        style={{
          position: "absolute",
          left: PX,
          top: PY,
          width: PW,
          height: PH,
          borderRadius: 74,
          background: "linear-gradient(150deg,#3a3a3c,#111 60%)",
          padding: BEZEL,
          boxShadow: "0 50px 90px -20px rgba(120,50,10,.45), inset 0 2px 0 rgba(255,255,255,.25)",
          translate: `0px ${(1 - inn) * 1100 + out * 1100 + Math.sin(frame / 22) * 5}px`,
          rotate: `${sway + (1 - inn) * 8}deg`,
        }}
      >
        <div style={{ position: "relative", width: SW * K, height: SH * K, borderRadius: 56, overflow: "hidden", background: "#fff" }}>
          <div style={{ position: "absolute", width: SW, height: SH, scale: K, transformOrigin: "0 0" }}>
            {frame < T.lista + 14 ? <Home /> : null}
            {frame >= T.menu && frame < T.lista + 14 ? <Menu at={T.menu} tap={T.menuTap} /> : null}
            {frame >= T.lista && frame < T.detalhes + 12 ? <Lista at={T.lista} tap={T.listaTap} /> : null}
            {frame >= T.detalhes && frame < T.form + 14 ? <Detalhes at={T.detalhes} tap={T.detalhesTap} /> : null}
            {frame >= T.form && frame < CHAT + 20 ? <Formulario at={T.form} tap={T.formTap} fields={FIELDS} /> : null}
            {frame >= CHAT ? <Chat at={CHAT} /> : null}
            {frame < CHAT ? (
              <Touch
                path={[
                  [16, 700, 1250],
                  [34, 848, 139],
                  [52, 848, 139],
                  [76, 238, 674],
                  [104, 238, 674],
                  [140, 600, 1100],
                  [154, 338, 699],
                  [180, 338, 699],
                  [212, 338, 1049],
                  [222, 338, 1049],
                  [234, 1100, 1500],
                  [294, 1100, 1500],
                  [306, 444, 1242],
                ]}
                taps={[34, T.menuTap, T.listaTap, T.detalhesTap, T.formTap]}
              />
            ) : null}
            {/* notificação do WhatsApp descendo no topo */}
            <div
              style={{
                position: "absolute",
                left: 30,
                right: 30,
                top: 30,
                zIndex: 60,
                background: "rgba(255,255,255,.96)",
                borderRadius: 34,
                padding: "26px 30px",
                display: "flex",
                gap: 22,
                alignItems: "center",
                boxShadow: "0 18px 40px rgba(0,0,0,.18)",
                fontFamily: fonts.ui,
                translate: `0px ${interpolate(frame, [312, 324, 340, 350], [-260, 0, 0, -260], clampOpts)}px`,
              }}
            >
              <div style={{ width: 76, height: 76, borderRadius: 20, background: "#25D366", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <svg width="50" height="50" viewBox="0 0 64 64">
                  <path d="M22 18c2-1 4 0 5 2l2 5c0 2-1 3-2 4 1 3 5 7 8 8 1-1 2-2 4-2l5 2c2 1 3 3 2 5-1 3-4 5-7 4-9-2-17-10-19-19-1-4 1-7 2-9z" fill="#fff" />
                </svg>
              </div>
              <div>
                <div style={{ fontSize: 30, fontWeight: 800, color: "#111" }}>WhatsApp · Real Cestas</div>
                <div style={{ fontSize: 28, color: "#555" }}>Solicitação de orçamento enviada ✓</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Paper>
  );
};
