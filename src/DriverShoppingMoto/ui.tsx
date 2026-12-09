import React from "react";
import {
  AbsoluteFill,
  continueRender,
  delayRender,
  Easing,
  Img,
  interpolate,
  staticFile,
  useCurrentFrame,
} from "remotion";

// Cores da marca (amarelo da logo)
export const AMARELO = "#FBB601";
export const AMARELO_CLARO = "#FDC703";
export const PRETO = "#0A0A0A";
export const FONTE = "InterDS";

export const suave = Easing.bezier(0.16, 1, 0.3, 1);
export const mola = Easing.bezier(0.34, 1.45, 0.64, 1);

export const ip = (
  f: number,
  entrada: [number, number],
  saida: [number, number],
  easing = suave,
) =>
  interpolate(f, entrada, saida, {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing,
  });

// Fonte Inter local (public/driver-shopping)
const carregarFontes = () => {
  if (typeof document === "undefined") return;
  const handle = delayRender("Carregando Inter");
  const pesos: [string, string][] = [
    ["500", "Inter-Medium.otf"],
    ["700", "Inter-Bold.otf"],
    ["800", "Inter-ExtraBold.otf"],
  ];
  Promise.all(
    pesos.map(([peso, arq]) => {
      const fonte = new FontFace(
        FONTE,
        `url(${staticFile(`driver-shopping/${arq}`)})`,
        { weight: peso },
      );
      return fonte.load().then((f) => document.fonts.add(f));
    }),
  )
    .then(() => continueRender(handle))
    .catch((err) => {
      console.error(err);
      continueRender(handle);
    });
};
carregarFontes();

export type Fundo = "escuro" | "amarelo";

// ---------- Fundo ----------
export const FundoCena: React.FC<{ tipo: Fundo; brilhoY?: number }> = ({
  tipo,
  brilhoY = 42,
}) => {
  const f = useCurrentFrame();
  const pulso = 1 + Math.sin(f / 40) * 0.04;
  if (tipo === "amarelo") {
    return (
      <AbsoluteFill
        style={{
          background: `radial-gradient(circle at 50% ${brilhoY}%, #FFE071 0%, ${AMARELO_CLARO} 38%, ${AMARELO} 70%, #E39F00 100%)`,
        }}
      />
    );
  }
  return (
    <AbsoluteFill style={{ backgroundColor: PRETO }}>
      <AbsoluteFill
        style={{
          background: `radial-gradient(circle at 50% ${brilhoY}%, rgba(251,182,1,0.30) 0%, rgba(251,182,1,0.10) 26%, rgba(10,10,10,0) 55%)`,
          scale: pulso,
        }}
      />
    </AbsoluteFill>
  );
};

// ---------- Ícones (traço) ----------
const caminhos: Record<string, React.ReactNode> = {
  brilho: (
    <>
      <path d="M11 3l1.9 5.1L18 10l-5.1 1.9L11 17l-1.9-5.1L4 10l5.1-1.9z" />
      <path d="M18.5 15l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8z" />
    </>
  ),
  x: <path d="M17 7L7 17M7 7l10 10" />,
  caixa: (
    <>
      <path d="M3.5 7.5L12 3.5l8.5 4v9L12 20.5l-8.5-4z" />
      <path d="M3.5 7.5L12 11.5l8.5-4" />
      <path d="M12 11.5v9" />
    </>
  ),
  sacola: (
    <>
      <path d="M5.5 8h13l-1 12.5h-11z" />
      <path d="M9 8V6.5a3 3 0 0 1 6 0V8" />
    </>
  ),
  carro: (
    <>
      <path d="M4 16.5v-3.5l2-5h12l2 5v3.5z" />
      <path d="M4 13h16" />
      <circle cx="7.5" cy="17" r="1.6" />
      <circle cx="16.5" cy="17" r="1.6" />
    </>
  ),
  chave: (
    <>
      <circle cx="8" cy="15" r="4" />
      <path d="M11 12l8.5-8.5" />
      <path d="M16 7l2.5 2.5" />
      <path d="M18.5 4.5L21 7" />
    </>
  ),
  calendario: (
    <>
      <rect x="3.5" y="5" width="17" height="15.5" rx="2.5" />
      <path d="M3.5 10h17M8 3v4M16 3v4" />
    </>
  ),
  conversa: (
    <path d="M20.5 11.5a8.4 8.4 0 0 1-12.3 7.4L3.5 20.5l1.6-4.7A8.4 8.4 0 1 1 20.5 11.5z" />
  ),
  cifrao: (
    <>
      <path d="M12 3v18" />
      <path d="M16.5 7.5c-.8-1.3-2.4-2-4.5-2-2.6 0-4.3 1.3-4.3 3.2 0 4.6 9 2.4 9 7 0 2-1.9 3.3-4.7 3.3-2.2 0-3.9-.8-4.8-2.3" />
    </>
  ),
};

export const Icone: React.FC<{ nome: string; cor: string; tam: number }> = ({
  nome,
  cor,
  tam,
}) => (
  <svg
    width={tam}
    height={tam}
    viewBox="0 0 24 24"
    fill="none"
    stroke={cor}
    strokeWidth={1.9}
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    {caminhos[nome]}
  </svg>
);

// ---------- Botão 3D (ícone em quadrado arredondado) ----------
export const Botao: React.FC<{
  tam: number;
  variante?: "amarelo" | "escuro";
  icone?: string;
  children?: React.ReactNode;
  style?: React.CSSProperties;
}> = ({ tam, variante = "amarelo", icone, children, style }) => {
  const amarelo = variante === "amarelo";
  return (
    <div
      style={{
        width: tam,
        height: tam,
        borderRadius: tam * 0.27,
        background: amarelo
          ? `linear-gradient(160deg, #FFE27A 0%, ${AMARELO_CLARO} 35%, ${AMARELO} 70%, #D99500 100%)`
          : "linear-gradient(160deg, #2C2C2C 0%, #161616 55%, #0B0B0B 100%)",
        boxShadow: amarelo
          ? `inset 0 ${tam * 0.03}px ${tam * 0.04}px rgba(255,255,255,0.65), inset 0 -${tam * 0.05}px ${tam * 0.08}px rgba(150,90,0,0.45), 0 ${tam * 0.12}px ${tam * 0.3}px rgba(251,182,1,0.35), 0 ${tam * 0.06}px ${tam * 0.1}px rgba(0,0,0,0.35)`
          : `inset 0 ${tam * 0.02}px ${tam * 0.03}px rgba(255,255,255,0.18), inset 0 -${tam * 0.04}px ${tam * 0.06}px rgba(0,0,0,0.6), 0 ${tam * 0.12}px ${tam * 0.3}px rgba(0,0,0,0.45)`,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
        ...style,
      }}
    >
      {icone ? (
        <Icone
          nome={icone}
          cor={amarelo ? "#141414" : AMARELO}
          tam={tam * 0.5}
        />
      ) : null}
      {children}
    </div>
  );
};

export const BotaoLogo: React.FC<{ tam: number; style?: React.CSSProperties }> = ({
  tam,
  style,
}) => (
  <Botao tam={tam} variante="escuro" style={style}>
    <Img
      src={staticFile("driver-shopping/logo-loca-driver.png")}
      style={{ width: tam * 0.84, mixBlendMode: "lighten" }}
    />
  </Botao>
);

// ---------- Logo pequena no topo ----------
export const LogoTopo: React.FC = () => (
  <div style={{ position: "absolute", left: 70, top: 120 }}>
    <BotaoLogo tam={112} />
  </div>
);

// ---------- Ícones desfocados nos cantos (profundidade) ----------
export const Desfocados: React.FC<{ fundo: Fundo; semente?: number }> = ({
  fundo,
  semente = 0,
}) => {
  const f = useCurrentFrame();
  const itens = [
    { x: -60, y: 520, tam: 170, icone: "cifrao" },
    { x: 960, y: 1380, tam: 150, icone: "chave" },
  ];
  return (
    <>
      {itens.map((it, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            left: it.x,
            top: it.y + Math.sin((f + semente * 30 + i * 50) / 45) * 18,
            filter: "blur(9px)",
            opacity: fundo === "amarelo" ? 0.55 : 0.75,
            rotate: `${(i ? 12 : -10) + Math.sin((f + i * 20) / 60) * 3}deg`,
          }}
        >
          <Botao
            tam={it.tam}
            variante={fundo === "amarelo" ? "escuro" : "amarelo"}
            icone={it.icone}
          />
        </div>
      ))}
    </>
  );
};

// ---------- Texto palavra por palavra ----------
// Janela da fala da cena (em frames, relativos ao início da cena). Quando
// existe, cada palavra entra no tempo aproximado em que é falada.
export const FalaContext = React.createContext<{ ini: number; fim: number } | null>(null);

export const Linha: React.FC<{
  texto: string;
  inicios: number[];
  cor: string;
  peso: number;
  tam: number;
}> = ({ texto, inicios, cor, peso, tam }) => {
  const f = useCurrentFrame();
  const palavras = texto.split(" ");
  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "center",
        gap: `0 ${tam * 0.26}px`,
        fontFamily: FONTE,
        fontWeight: peso,
        fontSize: tam,
        color: cor,
        letterSpacing: "-0.035em",
        lineHeight: 1.12,
      }}
    >
      {palavras.map((p, i) => {
        const l = f - inicios[i];
        return (
          <span
            key={i}
            style={{
              display: "inline-block",
              opacity: ip(l, [0, 9], [0, 1]),
              filter: `blur(${ip(l, [0, 11], [14, 0])}px)`,
              translate: `0px ${ip(l, [0, 13], [22, 0])}px`,
            }}
          >
            {p}
          </span>
        );
      })}
    </div>
  );
};

// Palavras distribuídas na janela da fala, pelo tamanho de cada palavra
// (palavra longa leva mais tempo para ser dita). Entra 3 frames antes da voz.
const temposDaFala = (palavras: string[], ini: number, fim: number) => {
  // Números são ditos por extenso ("oitenta e dois e cinquenta"): pesam mais.
  const pesos = palavras.map((p) => {
    const digitos = p.replace(/\D/g, "").length;
    if (digitos) return digitos * 4 + 2;
    if (p === "R$") return 3;
    return p.replace(/[^\p{L}]/gu, "").length + 2;
  });
  const total = pesos.reduce((a, b) => a + b, 0);
  let acc = 0;
  return pesos.map((w) => {
    const t = ini + (acc / total) * (fim - ini) - 3;
    acc += w;
    return t;
  });
};

export const Titulo: React.FC<{
  l1: string;
  l2: string;
  inicio: number;
  fundo: Fundo;
}> = ({ l1, l2, inicio, fundo }) => {
  const escuro = fundo === "escuro";
  const fala = React.useContext(FalaContext);
  const p1 = l1.split(" ");
  const p2 = l2.split(" ");
  const tempos = fala
    ? temposDaFala([...p1, ...p2], fala.ini, fala.fim)
    : [...p1.map((_, i) => inicio + i * 3), ...p2.map((_, i) => inicio + p1.length * 3 + 4 + i * 3)];
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
      <Linha
        texto={l1}
        inicios={tempos.slice(0, p1.length)}
        cor={escuro ? "#FFFFFF" : "#1A1406"}
        peso={500}
        tam={70}
      />
      <Linha
        texto={l2}
        inicios={tempos.slice(p1.length)}
        cor={escuro ? AMARELO : "#0A0A0A"}
        peso={800}
        tam={92}
      />
    </div>
  );
};

// ---------- Card de vidro ----------
export const Vidro: React.FC<{
  children: React.ReactNode;
  style?: React.CSSProperties;
}> = ({ children, style }) => (
  <div
    style={{
      borderRadius: 48,
      background:
        "linear-gradient(160deg, rgba(255,255,255,0.11) 0%, rgba(255,255,255,0.04) 100%)",
      boxShadow:
        "inset 0 1.5px 0 rgba(255,255,255,0.16), inset 0 0 0 1.5px rgba(255,255,255,0.07), 0 40px 90px rgba(0,0,0,0.55)",
      ...style,
    }}
  >
    {children}
  </div>
);
