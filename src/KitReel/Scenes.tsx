import React from "react";
import { Easing, interpolate } from "remotion";
import { clamp, flyOut, lerp, mixColor, motionStyle, slideIn, sp, SNAPPY, CALM } from "./anim";
import { Phrase, WordIn } from "./Phrase";
import {
  BLUE,
  BLUE_LINE,
  BLUE_SOFT,
  FONT,
  GRAY_LINE,
  INK,
  MUTED,
  T,
  W,
  WHITE,
} from "./theme";

const rgbToHex = (rgb: string) =>
  "#" + rgb.match(/\d+/g)!.map((v) => Number(v).toString(16).padStart(2, "0")).join("");

const blurCss = (b: number) => (b > 0.05 ? `blur(${b.toFixed(2)}px)` : undefined);

/* ---------------- Cena 1: gancho ---------------- */

// O ponto final de "direção." é o círculo azul que cresce e cobre a tela.
const GrowingDot: React.FC<{ frame: number }> = ({ frame }) => {
  const g = interpolate(frame, [T.t1Grow, T.t1Cover], [0, 1], {
    ...clamp,
    easing: Easing.in(Easing.cubic),
  });
  const scale = Math.exp(lerp(0, Math.log(300), g));
  return (
    <span
      style={{
        display: "inline-block",
        width: "0.2em",
        height: "0.2em",
        borderRadius: "50%",
        background: BLUE,
        marginLeft: "0.05em",
        transform: `scale(${scale})`,
        position: "relative",
        zIndex: 5,
      }}
    />
  );
};

export const SceneHook: React.FC<{ frame: number }> = ({ frame }) => (
  <Phrase
    frame={frame}
    start={4}
    gap={9}
    top={640}
    lines={[
      { size: 108, words: [{ t: "Seu" }, { t: "motion" }] },
      { size: 108, words: [{ t: "com" }, { t: "Claude" }] },
      { size: 108, words: [{ t: "fica" }, { t: "ruim" }, { t: "por" }] },
      {
        size: 108,
        words: [
          { t: "falta", hl: true },
          { t: "de", hl: true },
          { t: "direção", hl: true, suffix: <GrowingDot frame={frame} /> },
        ],
      },
    ]}
  />
);

/* ---------------- Cena 2: erro genérico ---------------- */

export const BAR = { cx: 540, cy: 690, w: 860, h: 150 };
export const SEND = { cx: BAR.cx + BAR.w / 2 - 30 - 50, cy: BAR.cy, r: 50 };

const ERRORS = [
  "Sem ritmo, som fora do tempo",
  "Corte seco entre cenas",
  "Elemento tremendo à toa",
  "Texto digitado letra a letra",
];
const ERR_BASE = 840;
const ERR_H = 124;
const ERR_SLOT = 142;
const cascadeAt = (start: number, i: number) => start + Math.round(i * 4.2); // ~70 ms

// Convergência das peças da cena 2 para o quadrado azul do kit.
const morph2 = (frame: number) =>
  interpolate(frame, [T.t2Start, T.t2Impact], [0, 1], {
    ...clamp,
    easing: Easing.in(Easing.cubic),
  });

const Converge: React.FC<{
  frame: number;
  m: number;
  mPrev: number;
  cx: number;
  cy: number;
  w: number;
  h: number;
  radius: number;
  bg: string;
  border?: string;
  children?: React.ReactNode;
  extraScale?: number;
  baseBlur?: number;
  opacity?: number;
  shadow?: string;
  target: { cx: number; cy: number; w: number; h: number; r: number };
}> = ({ m, mPrev, cx, cy, w, h, radius, bg, border, children, extraScale = 1, baseBlur = 0, opacity = 1, shadow, target }) => {
  const x = lerp(cx, target.cx, m);
  const y = lerp(cy, target.cy, m);
  const xp = lerp(cx, target.cx, mPrev);
  const yp = lerp(cy, target.cy, mPrev);
  const vel = Math.hypot(x - xp, y - yp);
  const ww = lerp(w, target.w, m);
  const hh = lerp(h, target.h, m);
  const blur = baseBlur + Math.min(22, vel * 0.45);
  const contentOpacity = interpolate(m, [0, 0.35], [1, 0], clamp);
  return (
    <div
      style={{
        position: "absolute",
        left: x - ww / 2,
        top: y - hh / 2,
        width: ww,
        height: hh,
        borderRadius: lerp(radius, target.r, m),
        background: m > 0 ? mixColor(bg, BLUE, interpolate(m, [0.1, 0.7], [0, 1], clamp)) : bg,
        border: m > 0.5 ? undefined : border,
        boxShadow: m > 0.3 ? undefined : shadow,
        transform: `scale(${extraScale})`,
        filter: blurCss(blur),
        opacity,
        overflow: "hidden",
      }}
    >
      <div style={{ opacity: contentOpacity, width: "100%", height: "100%" }}>{children}</div>
    </div>
  );
};

export const KIT_CENTER = { cx: 540, cy: 960, w: 300, h: 300, r: 72 };

export const SceneError: React.FC<{ frame: number }> = ({ frame }) => {
  const m = morph2(frame);
  const mPrev = morph2(frame - 1);

  // Barra do pedido entra por baixo do círculo que encolhe
  const bar = slideIn(frame, T.t1Cover - 16, { dy: 140 });
  const press = interpolate(frame, [T.s2Click, T.s2Click + 6, T.s2Click + 16], [1, 0.86, 1], clamp);
  const sendVisible = frame >= T.t1Land;

  // Cards de erro: cascata estilo central de notificações, o mais novo empurra os outros para baixo
  const springs = ERRORS.map((_, i) => sp(frame, cascadeAt(T.s2Cards, i), SNAPPY));
  const springsPrev = ERRORS.map((_, i) => sp(frame - 1, cascadeAt(T.s2Cards, i), SNAPPY));
  const yOf = (s: number[], i: number) => {
    let y = ERR_BASE + ERR_H / 2;
    for (let j = i + 1; j < ERRORS.length; j++) y += ERR_SLOT * s[j];
    return y - (1 - s[i]) * 120;
  };

  return (
    <>
      <Phrase
        frame={frame}
        start={T.t1Land + 2}
        gap={8}
        top={330}
        exit={{ start: T.t2Start - 4, dur: 26, dy: -220 }}
        lines={[
          { size: 76, words: [{ t: "Pedido" }, { t: "genérico" }] },
          { size: 76, words: [{ t: "vira" }, { t: "motion" }, { t: "genérico.", hl: true }] },
        ]}
      />

      {ERRORS.map((label, i) => {
        const at = cascadeAt(T.s2Cards, i);
        if (frame < at) return null;
        const y = yOf(springs, i);
        const yp = yOf(springsPrev, i);
        const blur = Math.min(18, Math.abs(y - yp) * 0.5);
        const op = interpolate(frame - at, [0, 5], [0, 1], clamp);
        const scale = lerp(0.92, 1, springs[i]);
        return (
          <Converge
            key={label}
            frame={frame}
            m={m}
            mPrev={mPrev}
            cx={540}
            cy={y}
            w={860}
            h={ERR_H}
            radius={30}
            bg={WHITE}
            border={`2px solid ${GRAY_LINE}`}
            shadow="0 14px 34px rgba(11, 23, 54, 0.06)"
            extraScale={scale}
            baseBlur={blur}
            opacity={op}
            target={KIT_CENTER}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                height: "100%",
                padding: "0 36px",
                gap: 28,
                fontFamily: FONT,
              }}
            >
              <div
                style={{
                  width: 60,
                  height: 60,
                  borderRadius: 30,
                  background: "#F1F4F9",
                  position: "relative",
                  flexShrink: 0,
                }}
              >
                {[45, -45].map((r) => (
                  <div
                    key={r}
                    style={{
                      position: "absolute",
                      left: 18,
                      top: 28.5,
                      width: 24,
                      height: 3.5,
                      borderRadius: 2,
                      background: "#8A96B0",
                      transform: `rotate(${r}deg)`,
                    }}
                  />
                ))}
              </div>
              <div style={{ fontSize: 42, fontWeight: 600, color: INK, letterSpacing: -0.6 }}>
                {label}
              </div>
            </div>
          </Converge>
        );
      })}

      <Converge
        frame={frame}
        m={m}
        mPrev={mPrev}
        cx={BAR.cx}
        cy={BAR.cy + bar.y}
        w={BAR.w}
        h={BAR.h}
        radius={75}
        bg={WHITE}
        border={`2px solid ${BLUE_LINE}`}
        shadow="0 18px 40px rgba(31, 91, 255, 0.12)"
        baseBlur={bar.blur}
        opacity={bar.opacity}
        target={KIT_CENTER}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            height: "100%",
            paddingLeft: 52,
            fontFamily: FONT,
            fontSize: 42,
            fontWeight: 500,
            color: MUTED,
          }}
        >
          faz um motion bonito pra mim
        </div>
        {sendVisible ? (
          <div
            style={{
              position: "absolute",
              left: BAR.w - 30 - 100 - 2,
              top: BAR.h / 2 - 50 - 2,
              width: 100,
              height: 100,
              borderRadius: 50,
              background: BLUE,
              transform: `scale(${press})`,
            }}
          >
            {/* seta de enviar desenhada com formas */}
            <div
              style={{
                position: "absolute",
                left: 48,
                top: 30,
                width: 5,
                height: 42,
                borderRadius: 3,
                background: WHITE,
              }}
            />
            <div
              style={{
                position: "absolute",
                left: 36,
                top: 31,
                width: 29,
                height: 29,
                borderLeft: `5px solid ${WHITE}`,
                borderTop: `5px solid ${WHITE}`,
                borderRadius: 3,
                transform: "rotate(45deg)",
              }}
            />
          </div>
        ) : null}
      </Converge>
    </>
  );
};

/* ---------------- Cena 3: virada (badge KIT) ---------------- */

export const HEADER_BADGE = { cx: 160, cy: 340, size: 108, r: 30 };

export const KitBadge: React.FC<{ frame: number }> = ({ frame }) => {
  if (frame < T.t2Impact || frame >= T.t4Start + 30) return null;
  // impacto: o quadrado nasce no centro e sobe para o lugar
  const rise = sp(frame, T.t2Impact + 4, CALM);
  const risePrev = sp(frame - 1, T.t2Impact + 4, CALM);
  const pop = interpolate(frame, [T.t2Impact, T.t2Impact + 7, T.t2Impact + 20], [1, 1.08, 1], {
    ...clamp,
    easing: Easing.inOut(Easing.sin),
  });
  // virada para o cabeçalho da lista
  const toHeader = sp(frame, T.t3Start, { damping: 20, stiffness: 140, mass: 1 });
  const toHeaderPrev = sp(frame - 1, T.t3Start, { damping: 20, stiffness: 140, mass: 1 });

  const pos = (r: number, h: number) => {
    const cy0 = lerp(KIT_CENTER.cy, 640, r);
    return {
      cx: lerp(540, HEADER_BADGE.cx, h),
      cy: lerp(cy0, HEADER_BADGE.cy, h),
    };
  };
  const p = pos(rise, toHeader);
  const pp = pos(risePrev, toHeaderPrev);
  const size = lerp(KIT_CENTER.w, HEADER_BADGE.size, toHeader);
  const radius = lerp(KIT_CENTER.r, HEADER_BADGE.r, toHeader);
  const out = flyOut(frame, T.t4Start, 24, { dy: -260 });
  const blur = Math.min(20, Math.hypot(p.cx - pp.cx, p.cy - pp.cy) * 0.45) + out.blur;
  const kitOpacity = interpolate(frame, [T.t2Impact + 2, T.t2Impact + 10], [0, 1], clamp);
  const kitBlur = interpolate(frame, [T.t2Impact + 2, T.t2Impact + 12], [10, 0], clamp);

  return (
    <div
      style={{
        position: "absolute",
        left: p.cx - size / 2,
        top: p.cy - size / 2 + out.y,
        width: size,
        height: size,
        borderRadius: radius,
        background: BLUE,
        transform: `scale(${pop})`,
        filter: blurCss(blur),
        opacity: out.opacity,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        boxShadow: `0 ${lerp(30, 12, toHeader)}px ${lerp(60, 26, toHeader)}px rgba(31, 91, 255, 0.28)`,
      }}
    >
      <span
        style={{
          fontFamily: FONT,
          fontWeight: 900,
          color: WHITE,
          fontSize: size * 0.38,
          letterSpacing: -size * 0.01,
          opacity: kitOpacity,
          filter: blurCss(kitBlur),
        }}
      >
        KIT
      </span>
    </div>
  );
};

export const SceneTurn: React.FC<{ frame: number }> = ({ frame }) => {
  const sub = flyOut(frame, T.t3Start, 24, { dy: -200 });
  return (
    <>
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 820,
          width: W,
          textAlign: "center",
          fontFamily: FONT,
          fontSize: 46,
          fontWeight: 700,
          letterSpacing: -0.5,
          ...motionStyle(sub),
        }}
      >
        <WordIn frame={frame} at={T.t2Impact + 14} word={{ t: "Motion com Claude", hl: true }} />
      </div>
      <Phrase
        frame={frame}
        start={T.t2Impact + 30}
        gap={8}
        top={985}
        exit={{ start: T.t3Start, dur: 24, dy: -240 }}
        lines={[
          { size: 78, words: [{ t: "Eu" }, { t: "juntei" }, { t: "minha" }, { t: "skill," }] },
          { size: 78, words: [{ t: "12" }, { t: "prompts" }, { t: "e" }, { t: "templates" }] },
          { size: 78, words: [{ t: "num", hl: true }, { t: "kit.", hl: true }] },
        ]}
      />
    </>
  );
};

/* ---------------- Cena 4: conteúdo do kit ---------------- */

const ITEMS = [
  { n: "01", t: "Skill starter", s: "Regras de direção para o Claude" },
  { n: "02", t: "12 prompts", s: "Copiar e colar, etapa por etapa" },
  { n: "03", t: "10 roteiros", s: "Estruturas prontas para adaptar" },
  { n: "04", t: "10 legendas", s: "Editáveis, prontas para postar" },
  { n: "05", t: "Exemplo comentado", s: "Um vídeo dissecado cena a cena" },
  { n: "06", t: "Checklist", s: "Revisão antes de entregar" },
  { n: "07", t: "17 sons originais", s: "Em WAV e MP3, prontos para sincronizar" },
];
const LIST_TOP = 470;
const CARD_H = 124;
const CARD_SLOT = 140;
export const PRICE = { cx: 540, cy: 960, w: 760, h: 280, r: 140 };

const morph4 = (frame: number) =>
  interpolate(frame, [T.t4Start + 2, T.t4Impact], [0, 1], {
    ...clamp,
    easing: Easing.in(Easing.cubic),
  });

export const SceneContents: React.FC<{ frame: number }> = ({ frame }) => {
  const m = morph4(frame);
  const mPrev = morph4(frame - 1);
  return (
    <>
      <div
        style={{
          position: "absolute",
          left: 250,
          top: HEADER_BADGE.cy - 40,
          fontFamily: FONT,
          fontSize: 66,
          fontWeight: 800,
          letterSpacing: -1.6,
          display: "flex",
          gap: 17,
          lineHeight: 1.2,
          ...motionStyle(flyOut(frame, T.t4Start, 24, { dy: -260 })),
        }}
      >
        {["O", "que", "vem", "no", "kit"].map((t, i) => (
          <WordIn key={t} frame={frame} at={T.t3Start + 30 + i * 7} word={{ t, hl: t === "kit" }} />
        ))}
      </div>

      {ITEMS.map((item, i) => {
        const at = cascadeAt(T.s4Cards, i);
        if (frame < at) return null;
        const e = slideIn(frame, at, { dy: 200, config: SNAPPY, maxBlur: 18 });
        const s = T.s4Sweep + i * 26;
        const hl =
          interpolate(frame, [s, s + 8, s + 20, s + 26], [0, 1, 1, 0], {
            ...clamp,
            easing: Easing.inOut(Easing.sin),
          }) * (1 - m);
        const cy = LIST_TOP + i * CARD_SLOT + CARD_H / 2 + e.y;
        return (
          <Converge
            key={item.n}
            frame={frame}
            m={m}
            mPrev={mPrev}
            cx={540}
            cy={cy}
            w={860}
            h={CARD_H}
            radius={30}
            bg={hl > 0 ? rgbToHex(mixColor(WHITE, BLUE, hl)) : WHITE}
            border={`2px solid ${hl > 0.5 ? BLUE : BLUE_LINE}`}
            shadow="0 14px 34px rgba(31, 91, 255, 0.10)"
            extraScale={1 + 0.025 * hl}
            baseBlur={e.blur}
            opacity={e.opacity}
            target={{ ...PRICE, r: PRICE.r }}
          >
            <CardBody item={item} hl={hl} />
          </Converge>
        );
      })}
    </>
  );
};

const CardBody: React.FC<{ item: (typeof ITEMS)[number]; hl: number }> = ({ item, hl }) => (
  <div
    style={{
      display: "flex",
      alignItems: "center",
      height: "100%",
      padding: "0 30px",
      gap: 28,
      fontFamily: FONT,
    }}
  >
    <div
      style={{
        width: 82,
        height: 82,
        borderRadius: 22,
        background: mixColor(BLUE_SOFT, "#4A7BFF", hl),
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: 32,
        fontWeight: 800,
        color: mixColor(BLUE, WHITE, hl),
        flexShrink: 0,
      }}
    >
      {item.n}
    </div>
    <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
      <div style={{ fontSize: 44, fontWeight: 800, letterSpacing: -0.9, color: mixColor(INK, WHITE, hl) }}>
        {item.t}
      </div>
      <div style={{ fontSize: 30, fontWeight: 500, color: mixColor(MUTED, "#DCE6FF", hl) }}>{item.s}</div>
    </div>
  </div>
);

/* ---------------- Cena 5: preço ---------------- */

export const ScenePrice: React.FC<{ frame: number }> = ({ frame }) => {
  if (frame < T.t4Impact) return null;
  // etiqueta nasce do encontro dos cards
  const pop = interpolate(frame, [T.t4Impact, T.t4Impact + 7, T.t4Impact + 22], [1, 1.07, 1], {
    ...clamp,
    easing: Easing.inOut(Easing.sin),
  });
  // virada: etiqueta vira círculo e cobre a tela
  const g = interpolate(frame, [T.t5Grow, T.t5Cover], [0, 1], {
    ...clamp,
    easing: Easing.in(Easing.cubic),
  });
  const D = 4800;
  const w = lerp(PRICE.w, D, g);
  const h = lerp(PRICE.h, D, g);
  const textOut = flyOut(frame, T.t5Grow, 14, {});
  const textScale = lerp(1, 1.6, textOut.p);

  return (
    <>
      <Phrase
        frame={frame}
        start={T.t4Impact + 10}
        gap={8}
        top={660}
        exit={{ start: T.t5Grow, dur: 20, dy: -200 }}
        lines={[{ size: 80, words: [{ t: "Tudo" }, { t: "isso" }, { t: "por" }] }]}
      />
      <Phrase
        frame={frame}
        start={T.s5Price + 22}
        gap={8}
        top={1150}
        exit={{ start: T.t5Grow, dur: 20, dy: 200 }}
        lines={[{ size: 80, words: [{ t: "no" }, { t: "Pix", hl: true }] }]}
      />
      {frame < T.t5Cover ? (
        <div
          style={{
            position: "absolute",
            left: PRICE.cx - w / 2,
            top: PRICE.cy - h / 2,
            width: w,
            height: h,
            borderRadius: Math.min(w, h) / 2,
            background: BLUE,
            transform: `scale(${pop})`,
            boxShadow: g > 0 ? undefined : "0 30px 70px rgba(31, 91, 255, 0.30)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontFamily: FONT,
            color: WHITE,
            gap: 22,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "baseline",
              gap: 22,
              opacity: textOut.opacity,
              filter: blurCss(interpolate(textOut.p, [0, 1], [0, 16])),
              transform: `scale(${textScale})`,
            }}
          >
            <span style={{ fontSize: 76, fontWeight: 700 }}>
              <WordIn frame={frame} at={T.s5Price - 8} word={{ t: "R$" }} color={WHITE} />
            </span>
            <span style={{ fontSize: 158, fontWeight: 900, letterSpacing: -5 }}>
              <WordIn frame={frame} at={T.s5Price} word={{ t: "39,90" }} color={WHITE} />
            </span>
          </div>
        </div>
      ) : null}
    </>
  );
};

/* ---------------- Cena 6: CTA ---------------- */

export const BUBBLE = { cx: 540, cy: 1190, w: 500, h: 190, r: 95 };

export const SceneCta: React.FC<{ frame: number }> = ({ frame }) => {
  if (frame < T.t5Cover) return null;
  const s = interpolate(frame, [T.t5Cover, T.t5Land], [0, 1], {
    ...clamp,
    easing: Easing.bezier(0.45, 0, 0.15, 1),
  });
  // encolhe em escala logarítmica para o movimento parecer uniforme
  const D = 4800;
  const w = Math.exp(lerp(Math.log(D), Math.log(BUBBLE.w), s));
  const h = Math.exp(lerp(Math.log(D), Math.log(BUBBLE.h), s));
  const cy = lerp(960, BUBBLE.cy, s);
  const bump = interpolate(frame, [T.t5Land, T.t5Land + 7, T.t5Land + 20], [1, 1.07, 1], {
    ...clamp,
    easing: Easing.inOut(Easing.sin),
  });
  const press = interpolate(frame, [T.s6Click, T.s6Click + 6, T.s6Click + 18], [1, 0.93, 1], {
    ...clamp,
    easing: Easing.inOut(Easing.sin),
  });
  const tail = interpolate(frame, [T.t5Land - 2, T.t5Land + 8], [0, 1], clamp);

  return (
    <>
      <Phrase
        frame={frame}
        start={T.t5Land + 14}
        gap={9}
        top={560}
        lines={[
          { size: 130, weight: 900, words: [{ t: "Comenta" }, { t: "KIT", hl: true }] },
          { size: 76, weight: 700, words: [{ t: "que" }, { t: "eu" }, { t: "te" }, { t: "mando" }] },
          { size: 76, weight: 700, words: [{ t: "no" }, { t: "direct." }] },
        ]}
        lineGap={6}
      />
      <div
        style={{
          position: "absolute",
          left: BUBBLE.cx - w / 2,
          top: cy - h / 2,
          width: w,
          height: h,
          transform: `scale(${bump * press})`,
        }}
      >
        {/* rabinho do balão de comentário */}
        <div
          style={{
            position: "absolute",
            left: 70,
            bottom: -22,
            width: 56,
            height: 56,
            background: BLUE,
            borderRadius: 10,
            transform: "rotate(45deg)",
            opacity: tail,
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            borderRadius: Math.min(w, h) / 2,
            background: BLUE,
            boxShadow: s > 0.95 ? "0 30px 70px rgba(31, 91, 255, 0.30)" : undefined,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontFamily: FONT,
            fontWeight: 900,
            fontSize: 110,
            letterSpacing: -3,
          }}
        >
          <WordIn frame={frame} at={T.t5Land} word={{ t: "KIT" }} color={WHITE} />
        </div>
      </div>
    </>
  );
};
