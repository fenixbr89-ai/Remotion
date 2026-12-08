import React from "react";
import { Easing, Img, staticFile, useCurrentFrame } from "remotion";
import { Cena } from "./Cena";
import {
  AMARELO,
  Botao,
  BotaoLogo,
  FONTE,

  ip,
  mola,
  Titulo,
  Vidro,
} from "./ui";

const MOTO = staticFile("driver-shopping/moto-jef150.png");

type P = { dur: number };

// 1. Gancho: a moto como um sonho, em silhueta, ganhando foco
export const C01Sonho: React.FC<P> = ({ dur }) => {
  const f = useCurrentFrame();
  return (
    <Cena fundo="escuro" entrada="nenhuma" dur={dur} brilhoY={38}>
      <div
        style={{
          width: 900,
          height: 562,
          position: "relative",
          scale: ip(f, [0, dur], [0.94, 1.04], Easing.inOut(Easing.sin)),
        }}
      >
        <Img
          src={MOTO}
          style={{
            width: "100%",
            position: "absolute",
            filter: `brightness(0) drop-shadow(0 0 2px ${AMARELO}) drop-shadow(0 0 30px rgba(251,182,1,0.55)) blur(${ip(f, [0, 40], [16, 0])}px)`,
            opacity: ip(f, [0, 20], [0, 1]),
          }}
        />
      </div>
      <Titulo
        l1="já pensou em realizar o sonho"
        l2="da moto própria?"
        inicio={8}
        fundo="escuro"
      />
    </Cena>
  );
};

// 2. Sem entradas mirabolantes: cards de "entrada" se afastam e um X entra
export const C02Entrada: React.FC<P> = ({ dur }) => {
  const f = useCurrentFrame();
  const cards = [-1, 0, 1];
  return (
    <Cena fundo="escuro" entrada="zoom" dur={dur} semente={1}>
      <div style={{ width: 820, height: 420, position: "relative" }}>
        {cards.map((c, i) => {
          const l = f - 4 - i * 4;
          const desfoque = ip(f, [34, 52], [0, 10]);
          return (
            <Vidro
              key={c}
              style={{
                position: "absolute",
                left: 170 + c * 150,
                top: 40 + Math.abs(c) * 30,
                width: 480,
                height: 300,
                rotate: `${c * 9}deg`,
                opacity: ip(l, [0, 12], [0, 1]) * ip(f, [34, 52], [1, 0.45]),
                translate: `0px ${ip(l, [0, 18], [80, 0])}px`,
                filter: `blur(${desfoque}px)`,
                padding: "48px 52px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                zIndex: c === 0 ? 2 : 1,
              }}
            >
              <div
                style={{
                  fontFamily: FONTE,
                  fontWeight: 700,
                  fontSize: 34,
                  color: "rgba(255,255,255,0.55)",
                  letterSpacing: "0.08em",
                }}
              >
                ENTRADA
              </div>
              <div
                style={{
                  fontFamily: FONTE,
                  fontWeight: 800,
                  fontSize: 110,
                  color: "#FFFFFF",
                  letterSpacing: "-0.04em",
                }}
              >
                R$ •••••
              </div>
            </Vidro>
          );
        })}
        <div
          style={{
            position: "absolute",
            left: 410 - 110,
            top: 210 - 110,
            zIndex: 5,
            scale: ip(f, [36, 54], [0, 1], mola),
            rotate: `${ip(f, [36, 54], [-25, 0])}deg`,
          }}
        >
          <Botao tam={220} icone="x" />
        </div>
      </div>
      <Titulo
        l1="sem precisar dar"
        l2="entradas mirabolantes"
        inicio={10}
        fundo="escuro"
      />
    </Cena>
  );
};

// 3. Driver Shopping (fundo amarelo, entra em círculo)
export const C03Driver: React.FC<P> = ({ dur }) => {
  const f = useCurrentFrame();
  return (
    <Cena fundo="amarelo" entrada="circulo" dur={dur} semente={2}>
      <div
        style={{
          scale: ip(f, [8, 28], [0.6, 1], mola),
          opacity: ip(f, [8, 18], [0, 1]),
          rotate: `${ip(f, [8, 30], [-8, 0])}deg`,
        }}
      >
        <BotaoLogo tam={330} />
      </div>
      <Titulo
        l1="aqui na Driver Shopping"
        l2="você aluga a sua moto"
        inicio={14}
        fundo="amarelo"
      />
    </Cena>
  );
};

// 4. A moto real chega de lado e para no centro
export const C04Moto: React.FC<P> = ({ dur }) => {
  const f = useCurrentFrame();
  const chegada = ip(f, [4, 34], [1, 0], Easing.bezier(0.22, 1, 0.36, 1));
  return (
    <Cena fundo="escuro" entrada="zoom" dur={dur} semente={3} brilhoY={40}>
      <div style={{ width: 980, height: 640, position: "relative" }}>
        <div
          style={{
            position: "absolute",
            left: 140,
            right: 140,
            bottom: 18,
            height: 70,
            borderRadius: "50%",
            background:
              "radial-gradient(ellipse at center, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0) 70%)",
            opacity: 1 - chegada,
          }}
        />
        <Img
          src={MOTO}
          style={{
            width: "100%",
            position: "absolute",
            top: 0,
            translate: `${chegada * 820}px 0px`,
            filter: `blur(${chegada * 10}px) drop-shadow(0 30px 40px rgba(0,0,0,0.6))`,
            rotate: `${chegada * -3}deg`,
          }}
        />
      </div>
      <Titulo l1="uma Shineray" l2="JEF 150" inicio={22} fundo="escuro" />
    </Cena>
  );
};

// 5. Pra trabalhar com você: três perfis
export const C05Trabalho: React.FC<P> = ({ dur }) => {
  const f = useCurrentFrame();
  const perfis = [
    { icone: "caixa", nome: "motoboy" },
    { icone: "sacola", nome: "entregador" },
    { icone: "carro", nome: "motorista" },
  ];
  return (
    <Cena fundo="escuro" entrada="afasta" dur={dur} semente={4}>
      <div style={{ display: "flex", gap: 56 }}>
        {perfis.map((p, i) => {
          const l = f - 6 - i * 5;
          return (
            <div
              key={p.nome}
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 30,
                opacity: ip(l, [0, 10], [0, 1]),
                translate: `0px ${ip(l, [0, 20], [60, 0]) + Math.sin((f + i * 15) / 22) * 8}px`,
                scale: ip(l, [0, 20], [0.7, 1], mola),
              }}
            >
              <Botao tam={230} icone={p.icone} />
              <div
                style={{
                  fontFamily: FONTE,
                  fontWeight: 700,
                  fontSize: 44,
                  color: "rgba(255,255,255,0.85)",
                }}
              >
                {p.nome}
              </div>
            </div>
          );
        })}
      </div>
      <Titulo l1="pra trabalhar" l2="com você" inicio={16} fundo="escuro" />
    </Cena>
  );
};

// 6. Caução zero (amarelo)
export const C06Caucao: React.FC<P> = ({ dur }) => {
  const f = useCurrentFrame();
  return (
    <Cena fundo="amarelo" entrada="circulo" dur={dur} semente={5}>
      <div
        style={{
          width: 640,
          padding: "60px 70px",
          borderRadius: 52,
          background: "linear-gradient(160deg, #222 0%, #0C0C0C 100%)",
          boxShadow: "0 50px 90px rgba(120,70,0,0.45), inset 0 1.5px 0 rgba(255,255,255,0.15)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 14,
          opacity: ip(f, [6, 16], [0, 1]),
          translate: `0px ${ip(f, [6, 30], [120, 0])}px`,
          rotate: `${ip(f, [6, 32], [6, 0])}deg`,
        }}
      >
        <div
          style={{
            fontFamily: FONTE,
            fontWeight: 700,
            fontSize: 36,
            color: AMARELO,
            letterSpacing: "0.08em",
          }}
        >
          CAUÇÃO
        </div>
        <div
          style={{
            fontFamily: FONTE,
            fontWeight: 800,
            fontSize: 190,
            color: "#FFF",
            letterSpacing: "-0.05em",
            lineHeight: 1,
            display: "flex",
            alignItems: "flex-start",
          }}
        >
          <span style={{ fontSize: 80, marginTop: 20, marginRight: 16 }}>R$</span>
          <span>0</span>
        </div>
      </div>
      <Titulo
        l1="e o melhor:"
        l2="nenhum real de caução"
        inicio={14}
        fundo="amarelo"
      />
    </Cena>
  );
};

const CardPreco: React.FC<{
  valor: React.ReactNode;
  chip: string;
}> = ({ valor, chip }) => (
  <Vidro
    style={{
      padding: "56px 64px 64px",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      gap: 26,
    }}
  >
    <div
      style={{
        fontFamily: FONTE,
        fontWeight: 700,
        fontSize: 36,
        color: "#141414",
        background: AMARELO,
        borderRadius: 100,
        padding: "12px 30px",
      }}
    >
      {chip}
    </div>
    <div
      style={{
        fontFamily: FONTE,
        fontWeight: 800,
        color: AMARELO,
        letterSpacing: "-0.05em",
        lineHeight: 1,
        display: "flex",
        alignItems: "flex-start",
        height: 200,
        overflow: "hidden",
      }}
    >
      <span style={{ fontSize: 76, marginTop: 22, marginRight: 14, color: "#FFF" }}>R$</span>
      {valor}
      <span style={{ fontSize: 56, alignSelf: "flex-end", marginBottom: 22, marginLeft: 10, color: "rgba(255,255,255,0.7)", fontWeight: 700 }}>
        /dia
      </span>
    </div>
  </Vidro>
);

const reais = (v: number) => v.toFixed(2).replace(".", ",");

// 7. 20 primeiros dias: contagem até 82,50
export const C07Preco1: React.FC<P> = ({ dur }) => {
  const f = useCurrentFrame();
  const v = ip(f, [8, 38], [0, 82.5], Easing.bezier(0.2, 0.8, 0.2, 1));
  return (
    <Cena fundo="escuro" entrada="zoom" dur={dur} semente={6}>
      <div
        style={{
          scale: ip(f, [4, 26], [0.85, 1], mola),
          opacity: ip(f, [4, 14], [0, 1]),
        }}
      >
        <CardPreco
          chip="do 1º ao 20º dia"
          valor={<span style={{ fontSize: 200 }}>{reais(v)}</span>}
        />
      </div>
      <Titulo
        l1="nos 20 primeiros dias"
        l2="só R$ 82,50 por dia"
        inicio={14}
        fundo="escuro"
      />
    </Cena>
  );
};

// 8. Depois: o número rola de 82,50 para 55,00 no mesmo card
export const C08Preco2: React.FC<P> = ({ dur }) => {
  const f = useCurrentFrame();
  const troca = ip(f, [14, 36], [0, 1], Easing.bezier(0.65, 0, 0.35, 1));
  return (
    <Cena fundo="escuro" entrada="fade" dur={dur} semente={6}>
      <CardPreco
        chip={troca < 0.5 ? "do 1º ao 20º dia" : "a partir do 21º dia"}
        valor={
          <div style={{ position: "relative", height: 200, width: 600 }}>
            <span
              style={{
                fontSize: 200,
                position: "absolute",
                left: 0,
                translate: `0px ${-troca * 220}px`,
                filter: `blur(${Math.sin(troca * Math.PI) * 8}px)`,
                opacity: 1 - troca,
              }}
            >
              82,50
            </span>
            <span
              style={{
                fontSize: 200,
                position: "absolute",
                left: 0,
                translate: `0px ${(1 - troca) * 220}px`,
                filter: `blur(${Math.sin(troca * Math.PI) * 8}px)`,
                opacity: troca,
              }}
            >
              55,00
            </span>
          </div>
        }
      />
      <Titulo
        l1="depois disso, apenas"
        l2="R$ 55,00 por dia"
        inicio={20}
        fundo="escuro"
      />
    </Cena>
  );
};

// 9. Plano de 36 meses: barra enchendo
export const C09Plano: React.FC<P> = ({ dur }) => {
  const f = useCurrentFrame();
  const p = ip(f, [12, dur - 30], [0.04, 1], Easing.inOut(Easing.cubic));
  const mes = Math.max(1, Math.round(p * 36));
  return (
    <Cena fundo="escuro" entrada="afasta" dur={dur} semente={7}>
      <Vidro
        style={{
          width: 800,
          padding: "56px 60px",
          display: "flex",
          flexDirection: "column",
          gap: 40,
          opacity: ip(f, [4, 14], [0, 1]),
          translate: `0px ${ip(f, [4, 26], [70, 0])}px`,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 30 }}>
          <Botao tam={120} icone="calendario" />
          <div style={{ fontFamily: FONTE, display: "flex", flexDirection: "column" }}>
            <span style={{ fontSize: 34, fontWeight: 500, color: "rgba(255,255,255,0.6)" }}>
              plano de aquisição
            </span>
            <span style={{ fontSize: 64, fontWeight: 800, color: "#FFF", letterSpacing: "-0.03em" }}>
              mês <span style={{ color: AMARELO }}>{mes}</span> de 36
            </span>
          </div>
        </div>
        <div
          style={{
            height: 34,
            borderRadius: 40,
            background: "rgba(255,255,255,0.09)",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              width: `${p * 100}%`,
              height: "100%",
              borderRadius: 40,
              background: `linear-gradient(90deg, #E39F00, ${AMARELO_FORTE})`,
              boxShadow: "0 0 30px rgba(251,182,1,0.6)",
            }}
          />
        </div>
      </Vidro>
      <Titulo
        l1="até completar o plano"
        l2="de 36 meses"
        inicio={14}
        fundo="escuro"
      />
    </Cena>
  );
};
const AMARELO_FORTE = "#FFD23A";

// 10. No final, a moto é sua (amarelo, moto + chave)
export const C10Sua: React.FC<P> = ({ dur }) => {
  const f = useCurrentFrame();
  return (
    <Cena fundo="amarelo" entrada="circulo" dur={dur} semente={8} brilhoY={38}>
      <div style={{ width: 980, height: 612, position: "relative" }}>
        <Img
          src={MOTO}
          style={{
            width: "100%",
            position: "absolute",
            filter: "drop-shadow(0 40px 40px rgba(110,60,0,0.45))",
            scale: ip(f, [4, 30], [0.85, 1]),
            opacity: ip(f, [4, 14], [0, 1]),
          }}
        />
        <div
          style={{
            position: "absolute",
            right: 10,
            top: -40,
            scale: ip(f, [26, 44], [0, 1], mola),
            rotate: `${ip(f, [26, 48], [30, -8])}deg`,
          }}
        >
          <Botao tam={210} variante="escuro" icone="chave" />
        </div>
      </div>
      <Titulo l1="e no final," l2="a moto é sua" inicio={12} fundo="amarelo" />
    </Cena>
  );
};

// 11. Convite final com WhatsApp
export const C11Whats: React.FC<P> = ({ dur }) => {
  const f = useCurrentFrame();
  return (
    <Cena fundo="escuro" entrada="zoom" dur={dur} semente={9} brilhoY={40}>
      <div
        style={{
          scale: ip(f, [4, 24], [0.7, 1], mola),
          opacity: ip(f, [4, 14], [0, 1]),
        }}
      >
        <BotaoLogo tam={300} />
      </div>
      <Titulo
        l1="me chama no WhatsApp e"
        l2="garanta a sua moto"
        inicio={12}
        fundo="escuro"
      />
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 26,
          padding: "22px 46px 22px 24px",
          borderRadius: 40,
          background: "linear-gradient(160deg, #2A2A2A 0%, #151515 100%)",
          boxShadow: "inset 0 1.5px 0 rgba(255,255,255,0.14), 0 30px 60px rgba(0,0,0,0.5)",
          opacity: ip(f, [36, 46], [0, 1]),
          translate: `0px ${ip(f, [36, 58], [50, 0])}px`,
        }}
      >
        <Botao tam={92} icone="conversa" />
        <span
          style={{
            fontFamily: FONTE,
            fontWeight: 800,
            fontSize: 68,
            color: "#FFF",
            letterSpacing: "-0.03em",
          }}
        >
          62 99878-7596
        </span>
      </div>
    </Cena>
  );
};


