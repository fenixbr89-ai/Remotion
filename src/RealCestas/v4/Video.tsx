import React from "react";
import { AbsoluteFill, Easing, Img, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import { Detalhes, FIELDS, Formulario, Home, Lista, Menu, SH, SW, T } from "../scenes/Site";
import { Chat } from "../scenes4/Celular";
import { fonts } from "../theme";
import { Card, Glossy, I, Item, OR, Pointer, Reveal, Stage, Title, blurIn, clamp, eInOut, lin } from "./kit";

// Janelas escuras/claras do vídeo (quadros absolutos, 30fps)
const DARK_KEYS: [number, number][] = [
  [0, 1], [232, 1], [242, 0], [300, 0], [310, 1], [386, 1], [396, 0], [920, 0], [928, 1], [974, 1], [984, 0],
];

const Win: React.FC<{ f: number; a: number; b: number; children: React.ReactNode }> = ({ f, a, b, children }) =>
  f >= a - 2 && f <= b + 12 ? <>{children}</> : null;

const At: React.FC<{ x?: number; y: number; children: React.ReactNode; style?: React.CSSProperties }> = ({ x = 540, y, children, style }) => (
  <div style={{ position: "absolute", left: x, top: y, width: 0, height: 0, display: "flex", justifyContent: "center", ...style }}>
    <div style={{ flex: "none", display: "flex", flexDirection: "column", alignItems: "center" }}>{children}</div>
  </div>
);

const Trio: React.FC<{ w: number }> = ({ w }) => (
  <Img src={staticFile("img/mock_tres.png")} style={{ width: w, display: "block", filter: "drop-shadow(0 36px 40px rgba(0,0,0,.35))" }} />
);

const float = (f: number, amp = 8, sp = 22) => ({ translate: `0px ${Math.sin(f / sp) * amp}px` });

/** Ícone branco com o símbolo da Real Cestas e linhas laranja irradiando (abertura da marca). */
const BrandTile: React.FC<{ size: number; lines?: number }> = ({ size, lines }) => (
  <div style={{ position: "relative" }}>
    {lines !== undefined ? (
      <svg width={1400} height={1400} viewBox="-700 -700 1400 1400" style={{ position: "absolute", left: size / 2 - 700, top: size / 2 - 700, overflow: "visible" }}>
        {new Array(16).fill(0).map((_, i) => {
          const a = (i / 16) * Math.PI * 2;
          const c = Math.cos(a), s = Math.sin(a);
          const bend = (i % 2 ? 1 : -1) * 120;
          const d = `M ${c * 190} ${s * 190} Q ${c * 420 - s * bend} ${s * 420 + c * bend} ${c * 700} ${s * 700}`;
          return <path key={i} d={d} fill="none" stroke="#F26A2B" strokeOpacity={0.55} strokeWidth={3} strokeDasharray={700} strokeDashoffset={700 * (1 - lines)} />;
        })}
      </svg>
    ) : null}
    <div
      style={{
        position: "relative",
        width: size,
        height: size,
        borderRadius: size * 0.27,
        background: "linear-gradient(160deg,#ffffff 0%,#f6f1ec 100%)",
        boxShadow: `0 ${size * 0.14}px ${size * 0.3}px rgba(140,60,20,.22), 0 0 0 3px rgba(242,106,43,.85), 0 0 ${size * 0.25}px rgba(242,106,43,.45), inset 0 2px 0 #fff`,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Img src={staticFile("img/symbol.png")} style={{ width: size * 0.62 }} />
    </div>
  </div>
);

// ---------------- celular (site + WhatsApp) ----------------
const K = 0.58;
const ip = (f: number, keys: number[], vals: number[]) => {
  for (let i = 0; i < keys.length - 1; i++) {
    if (f <= keys[i + 1]) {
      return interpolate(f, [keys[i], keys[i + 1]], [vals[i], vals[i + 1]], { ...clamp, easing: eInOut });
    }
  }
  return vals[vals.length - 1];
};
const PATH: [number, number, number][] = [
  [16, 760, 1300], [34, 848, 139], [52, 848, 139], [76, 238, 674], [104, 238, 674], [140, 600, 1100], [154, 338, 699],
  [180, 338, 699], [212, 338, 1049], [224, 338, 1049], [240, 760, 1450], [294, 760, 1450], [306, 444, 1242], [330, 600, 1500],
];
const TAPS = [34, T.menuTap, T.listaTap, T.detalhesTap, T.formTap];

const PhoneScreen: React.FC = () => {
  const f = useCurrentFrame(); // local (0 = início do site)
  const px = ip(f, PATH.map((p) => p[0]), PATH.map((p) => p[1]));
  const py = ip(f, PATH.map((p) => p[0]), PATH.map((p) => p[2]));
  const press = TAPS.some((t) => f >= t - 2 && f <= t + 4) ? 0.82 : 1;
  return (
    <div style={{ position: "absolute", width: SW, height: SH, scale: K, transformOrigin: "0 0" }}>
      {f < T.lista + 14 ? <Home /> : null}
      {f >= T.menu && f < T.lista + 14 ? <Menu at={T.menu} tap={T.menuTap} /> : null}
      {f >= T.lista && f < T.detalhes + 12 ? <Lista at={T.lista} tap={T.listaTap} /> : null}
      {f >= T.detalhes && f < T.form + 14 ? <Detalhes at={T.detalhes} tap={T.detalhesTap} /> : null}
      {f >= T.form && f < 347 ? <Formulario at={T.form} tap={T.formTap} fields={FIELDS} /> : null}
      {f >= 327 ? <Chat at={327} /> : null}
      <div style={{ position: "absolute", left: 0, top: 0, width: SW, height: SH, scale: 1.7, transformOrigin: `${px}px ${py}px` }}>
        <Pointer x={px} y={py} press={press} opacity={lin(f, 12, 18, 0, 1) * lin(f, 318, 326, 1, 0)} />
      </div>
    </div>
  );
};

const Phone: React.FC<{ f: number }> = ({ f }) => {
  // f = quadro absoluto
  const inn = lin(f, 393, 420, 0, 1);
  const out = lin(f, 806, 818, 0, 1, Easing.in(Easing.quad));
  const W = SW * K;
  const H = SH * K;
  return (
    <div style={{ position: "absolute", inset: 0, perspective: 2200 }}>
      <div
        style={{
          position: "absolute",
          left: 540 - W / 2 - 16,
          top: 470,
          width: W + 32,
          height: H + 32,
          borderRadius: 78,
          background: "#0c0b0b",
          padding: 16,
          boxShadow: "0 0 0 4px #F26A2B, 0 0 50px rgba(242,106,43,.55), 0 60px 90px -20px rgba(60,20,0,.45)",
          rotate: `${-3 + Math.sin(f / 70) * 1.2}deg`,
          transform: `rotateY(${-14 + (1 - inn) * -30 + Math.sin(f / 55) * 3}deg) rotateX(${6 + (1 - inn) * 20}deg)`,
          translate: `0px ${(1 - inn) * 300 + out * 80}px`,
          opacity: inn * (1 - out),
          filter: inn < 1 || out > 0 ? `blur(${(1 - inn) * 20 + out * 24}px)` : undefined,
        }}
      >
        <div style={{ position: "relative", width: W, height: H, borderRadius: 62, overflow: "hidden", background: "#fff" }}>
          <Sequence from={393} layout="none">
            <PhoneScreen />
          </Sequence>
        </div>
      </div>
    </div>
  );
};

const Count: React.FC<{ f: number; at: number; n: number; label: string; out: number; top: number; icon: React.ReactNode }> = ({ f, at, n, label, out, top, icon }) => {
  const v = Math.round(lin(f, at + 4, at + 34, 0, n));
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top, display: "flex", justifyContent: "center", ...blurIn(f, at, out) }}>
      <Card dark={false} w={700} style={{ display: "flex", alignItems: "center", gap: 26, padding: "22px 30px" }}>
        <Glossy size={92}>{icon}</Glossy>
        <div style={{ fontFamily: fonts.inter, fontWeight: 800, fontSize: 84, letterSpacing: "-0.05em", color: OR, width: 110 }}>{v}</div>
        <div style={{ fontFamily: fonts.inter, fontWeight: 700, fontSize: 40, letterSpacing: "-0.03em", color: "#1b1715" }}>{label}</div>
      </Card>
    </div>
  );
};

export const RealCestasV4: React.FC = () => {
  const f = useCurrentFrame();
  const dark = interpolate(f, DARK_KEYS.map((k) => k[0]), DARK_KEYS.map((k) => k[1]), { ...clamp, easing: eInOut });
  const pct = Math.round(lin(f, 322, 366, 0, 100));
  const pop = (at: number) => interpolate(f, [at, at + 12], [0, 1], { ...clamp, easing: Easing.out(Easing.back(2.2)) });

  return (
    <AbsoluteFill>
      <Stage dark={dark} />

      {/* 1 — Neste Natal, presenteie quem faz parte da sua história */}
      <Win f={f} a={0} b={116}>
        <At y={470}>
          <div style={{ ...blurIn(f, 2, 106, 18, 60), ...float(f) }}>
            <Glossy size={330}>{I.gift}</Glossy>
          </div>
        </At>
        <At x={760} y={420}>
          <div style={{ ...blurIn(f, 10, 106), ...float(f, 10, 18) }}>
            <Glossy size={110}>{I.star}</Glossy>
          </div>
        </At>
        <Title small="neste natal," big="presenteie" foot="quem faz parte da sua *história*" at={8} out={106} top={900} dark bigSize={150} />
      </Win>

      {/* 2 — a família, os colaboradores e os clientes */}
      <Win f={f} a={118} b={236}>
        <Title small="presentes para" big="quem *importa*" at={118} out={226} top={210} dark />
        <At y={480}>
          <div style={{ ...blurIn(f, 120, 226, 18, 50), ...float(f, 6) }}>
            <Trio w={820} />
          </div>
        </At>
        <div style={{ position: "absolute", left: 0, right: 0, top: 1000, display: "flex", flexDirection: "column", alignItems: "center", gap: 22, perspective: 1600 }}>
          {[
            { at: 124, icon: I.house, t: "Família", s: "quem está sempre com você" },
            { at: 158, icon: I.team, t: "Colaboradores", s: "a equipe que faz acontecer" },
            { at: 192, icon: I.shake, t: "Clientes", s: "quem confia no seu trabalho" },
          ].map((c) => (
            <div key={c.t} style={{ ...blurIn(f, c.at, 226, 14, 50), transform: "rotateX(8deg)" }}>
              <Card dark>
                <Item dark icon={c.icon} title={c.t} sub={c.s} check={pop(c.at + 10)} />
              </Card>
            </div>
          ))}
        </div>
      </Win>

      {/* 3 — Conheça a Real Cestas (claro) */}
      <Win f={f} a={244} b={300}>
        <div style={{ position: "absolute", left: 0, right: 0, top: 330, textAlign: "center" }}>
          <Reveal text="conheça a" at={246} out={296} size={44} weight={500} color="#4a4440" tracking="-0.02em" />
        </div>
        <At y={410}>
          <div style={blurIn(f, 250, 296, 16, 30)}>
            <Img src={staticFile("img/logo_h.png")} style={{ width: 760, display: "block" }} />
          </div>
        </At>
        <At y={830}>
          <div style={{ ...blurIn(f, 254, 296, 18, 40), ...float(f, 6) }}>
            <BrandTile size={330} lines={lin(f, 262, 292, 0, 1)} />
          </div>
        </At>
      </Win>

      {/* 4 — Aqui, você faz seu pedido em poucos minutos (escuro) */}
      <Win f={f} a={309} b={390}>
        <Title small="aqui, você faz seu pedido" big="em poucos *minutos*" at={312} out={380} top={300} dark />
        <At y={760}>
          <div style={{ ...blurIn(f, 316, 380, 16, 50), perspective: 1600 }}>
            <Card dark w={780} style={{ transform: "rotateX(8deg)", padding: "34px 40px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
                <Glossy size={70}>{I.clock}</Glossy>
                <div style={{ fontSize: 32, fontWeight: 600, color: "#d9cfc8" }}>seu pedido</div>
              </div>
              <div style={{ fontSize: 170, fontWeight: 800, letterSpacing: "-0.06em", color: "#fff", lineHeight: 1, margin: "18px 0 22px" }}>
                {pct}%
              </div>
              <div style={{ height: 22, borderRadius: 11, background: "rgba(255,255,255,.12)", overflow: "hidden" }}>
                <div style={{ width: `${pct}%`, height: "100%", borderRadius: 11, background: "linear-gradient(90deg,#ff9a5c,#F26A2B)", boxShadow: "0 0 20px rgba(242,106,43,.8)" }} />
              </div>
            </Card>
          </div>
        </At>
        <div style={{ position: "absolute", left: 0, right: 0, top: 1240, display: "flex", justifyContent: "center", gap: 18 }}>
          {[
            ["escolher", 334],
            ["preencher", 348],
            ["enviar", 362],
          ].map(([t, at]) => (
            <div
              key={t as string}
              style={{
                ...blurIn(f, at as number, 380, 10, 20),
                fontFamily: fonts.inter,
                fontWeight: 600,
                fontSize: 36,
                color: "#fff",
                padding: "14px 28px",
                borderRadius: 999,
                background: "rgba(255,255,255,.08)",
                border: "1.5px solid rgba(255,255,255,.16)",
              }}
            >
              ✓ {t}
            </div>
          ))}
        </div>
      </Win>

      {/* 5/6 — site e WhatsApp no celular (claro) */}
      <Win f={f} a={393} b={818}>
        <Phone f={f} />
        <Title small="entre no nosso" big="*site*" at={396} out={432} top={190} dark={false} bigSize={110} />
        <Title small="e escolha a cesta" big={"que mais te *agradar*"} at={442} out={494} top={190} dark={false} bigSize={86} />
        <Title small="são" big="*14* cestas de Natal" foot="e 4 cestas baú" at={502} out={606} top={170} dark={false} bigSize={86} />
        <Title small="depois, preencha" big="seus dados e *envie*" at={620} out={712} top={190} dark={false} bigSize={86} />
        <Title small="sua solicitação chega" big="direto no *WhatsApp*" at={722} out={808} top={190} dark={false} bigSize={86} />
        <Win f={f} a={504} b={610}>
          <Count f={f} at={508} n={14} label="Cestas de Natal" out={604} top={1460} icon={I.gift} />
          <Count f={f} at={522} n={4} label="Cestas Baú" out={604} top={1640} icon={I.star} />
        </Win>
        <Win f={f} a={736} b={812}>
          <div style={{ position: "absolute", left: 0, right: 0, top: 1500, display: "flex", justifyContent: "center", ...blurIn(f, 738, 804) }}>
            <Card dark={false} w={760}>
              <Item dark={false} icon={I.chat} title="Solicitação enviada" sub="Real Cestas · WhatsApp · agora" check={pop(750)} />
            </Card>
          </div>
        </Win>
      </Win>

      {/* 7 — e a nossa equipe prepara uma proposta exclusiva (claro) */}
      <Win f={f} a={818} b={922}>
        <Title small="e a nossa equipe prepara" big="uma proposta *exclusiva*" at={820} out={912} top={300} dark={false} bigSize={88} />
        <div style={{ position: "absolute", left: 0, right: 0, top: 700, display: "flex", flexDirection: "column", alignItems: "center", gap: 22 }}>
          {[
            { at: 826, icon: I.chat, t: "Solicitação recebida", s: "Real Cestas" },
            { at: 846, icon: I.gift, t: "Cestas selecionadas", s: "do jeito que você pediu" },
            { at: 866, icon: I.doc, t: "Proposta exclusiva", s: "preparada para você" },
            { at: 886, icon: I.check, t: "Atendimento rápido", s: "direto no WhatsApp" },
          ].map((c) => (
            <div key={c.t} style={blurIn(f, c.at, 912, 14, 50)}>
              <Card dark={false} w={800}>
                <Item dark={false} icon={c.icon} title={c.t} sub={c.s} check={pop(c.at + 10)} />
              </Card>
            </div>
          ))}
        </div>
      </Win>

      {/* 8 — Viu como é fácil? (escuro) */}
      <Win f={f} a={927} b={978}>
        <At y={560}>
          <div style={{ ...blurIn(f, 929, 970, 14, 50), ...float(f) }}>
            <Glossy size={320}>
              <path d="M22 52 42 72 80 30" strokeWidth={10} strokeDasharray={90} strokeDashoffset={90 * (1 - lin(f, 938, 952, 0, 1))} />
            </Glossy>
          </div>
        </At>
        <Title small="viu como" big="é *fácil?*" at={930} out={970} top={1000} dark bigSize={150} />
      </Win>

      {/* 9 — assinatura (claro) */}
      <Win f={f} a={981} b={1200}>
        <At y={170}>
          <div style={{ ...blurIn(f, 984, undefined, 18, 40), ...float(f, 5) }}>
            <BrandTile size={210} />
          </div>
        </At>
        <At y={440}>
          <div style={blurIn(f, 992, undefined, 16, 30)}>
            <Img src={staticFile("img/logo_h.png")} style={{ width: 620, display: "block" }} />
          </div>
        </At>
        <div style={{ position: "absolute", left: 0, right: 0, top: 596, textAlign: "center" }}>
          <Reveal text="há mais de 26 anos" at={1027} size={38} weight={500} color="#4a4440" tracking="-0.02em" speed={0.5} />
          <Reveal text="alimentando *histórias*" at={1036} size={66} color="#1b1715" speed={0.7} />
        </div>
        <At y={760}>
          <div style={{ ...blurIn(f, 1000, undefined, 18, 50), ...float(f, 6) }}>
            <Trio w={640} />
          </div>
        </At>
        <div style={{ position: "absolute", left: 0, right: 0, top: 1130, textAlign: "center" }}>
          <Reveal text="*Boas Festas!*" at={1130} size={96} color="#1b1715" speed={0.9} />
        </div>
        <At y={1270}>
          <div
            style={{
              ...blurIn(f, 1056, undefined, 14, 30),
              scale: f >= 1098 && f <= 1104 ? 0.95 : 1,
              display: "flex",
              alignItems: "center",
              gap: 18,
              padding: "26px 52px",
              borderRadius: 999,
              background: "linear-gradient(180deg,#ff8a45,#F26A2B)",
              boxShadow: "0 18px 40px rgba(242,106,43,.45), inset 0 2px 0 rgba(255,255,255,.4)",
              fontFamily: fonts.inter,
              fontWeight: 700,
              fontSize: 46,
              letterSpacing: "-0.03em",
              color: "#fff",
              whiteSpace: "nowrap",
            }}
          >
            <svg viewBox="0 0 100 100" width={52} height={52} fill="none" stroke="#fff" strokeWidth={8} strokeLinejoin="round">
              {I.chat}
            </svg>
            Chamar no WhatsApp
          </div>
        </At>
        {[
          { at: 1066, top: 1420, label: "WHATSAPP", value: "(11) 92746-9715", icon: I.chat },
          { at: 1074, top: 1590, label: "SITE", value: "realcestas.com.br", icon: I.cart },
        ].map((c) => (
          <div key={c.label} style={{ position: "absolute", left: 0, right: 0, top: c.top, display: "flex", justifyContent: "center", ...blurIn(f, c.at, undefined, 14, 30) }}>
            <Card dark={false} w={760} style={{ display: "flex", alignItems: "center", gap: 26, padding: "22px 30px" }}>
              <Glossy size={86}>{c.icon}</Glossy>
              <div>
                <div style={{ fontSize: 24, fontWeight: 700, letterSpacing: "0.18em", color: OR }}>{c.label}</div>
                <div style={{ fontSize: 54, fontWeight: 800, letterSpacing: "-0.04em", color: "#1b1715" }}>{c.value}</div>
              </div>
            </Card>
          </div>
        ))}
        <Pointer
          x={interpolate(f, [1080, 1096], [780, 640], { ...clamp, easing: eInOut })}
          y={interpolate(f, [1080, 1096], [1420, 1290], { ...clamp, easing: eInOut })}
          press={f >= 1098 && f <= 1104 ? 0.85 : 1}
          opacity={lin(f, 1078, 1084, 0, 1) * lin(f, 1120, 1128, 1, 0)}
        />
      </Win>
    </AbsoluteFill>
  );
};
