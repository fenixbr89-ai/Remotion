import React from "react";
import { Easing, Img, interpolate, staticFile } from "remotion";
import { CALM, clamp, flyOut, lerp, mixColor, motionStyle, slideIn, sp, SNAPPY } from "./anim";
import { TextMorph, WordRotate } from "./Morph";
import { Phrase, WordIn } from "./Phrase";
import { BLUE, BLUE_LINE, FONT, GRAY_LINE, INK, MUTED, T, W, WHITE } from "./theme";

const blurCss = (b: number) => (b > 0.05 ? `blur(${b.toFixed(2)}px)` : undefined);
const rgbToHex = (rgb: string) =>
  "#" + rgb.match(/\d+/g)!.map((v) => Number(v).toString(16).padStart(2, "0")).join("");
const cascadeAt = (start: number, i: number) => start + Math.round(i * 4.2); // ~70 ms

type Box = { cx: number; cy: number; w: number; h: number; r: number };
// Tamanho em escala logarítmica: a forma encolhe de modo uniforme e vira quadrado rápido.
const logLerp = (a: number, b: number, t: number) => Math.exp(lerp(Math.log(a), Math.log(b), t));
const mixBox = (a: Box, b: Box, t: number): Box => ({
  cx: lerp(a.cx, b.cx, t),
  cy: lerp(a.cy, b.cy, t),
  w: logLerp(a.w, b.w, t),
  h: logLerp(a.h, b.h, Math.min(1, t * 1.12)),
  r: lerp(a.r, b.r, t),
});

/* ============ 1 e 2. Gancho + motivo (palavra-chave com Text Morph) ============ */

// O ponto final de "direção." cresce e vira o círculo que cobre a tela.
const GrowingDot: React.FC<{ frame: number }> = ({ frame }) => {
  const g = interpolate(frame, [T.t2Grow, T.t2Cover], [0, 1], {
    ...clamp,
    easing: Easing.in(Easing.cubic),
  });
  return (
    <span
      style={{
        display: "inline-block",
        width: "0.19em",
        height: "0.19em",
        borderRadius: "50%",
        background: BLUE,
        marginLeft: "0.04em",
        transform: `scale(${Math.exp(lerp(0, Math.log(170), g))})`,
      }}
    />
  );
};

export const SceneHook: React.FC<{ frame: number }> = ({ frame }) => (
  <Phrase
    frame={frame}
    start={4}
    gap={8}
    top={700}
    exit={{ start: T.t1, dur: 22, dy: -280 }}
    lines={[
      { size: 108, words: [{ t: "Seu" }, { t: "motion" }] },
      { size: 108, words: [{ t: "com" }, { t: "Claude" }, { t: "fica" }] },
    ]}
  />
);

// A palavra-chave atravessa as duas cenas: tremido -> genérico -> ruim -> direção.
export const KeyWord: React.FC<{ frame: number }> = ({ frame }) => {
  if (frame >= T.t2Cover) return null;
  const k = sp(frame, T.t1 + 4, { damping: 19, stiffness: 150, mass: 1 });
  const top = lerp(980, 930, k);
  const scale = lerp(0.8, 1, k);
  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        top,
        width: W,
        fontFamily: FONT,
        fontWeight: 900,
        fontSize: 186,
        letterSpacing: -6,
        lineHeight: 1.1,
        transform: `scale(${scale})`,
      }}
    >
      <TextMorph
        frame={frame}
        color={BLUE}
        items={[
          { t: "tremido", at: T.hookMorphs[0] },
          { t: "genérico", at: T.hookMorphs[1] },
          { t: "ruim", at: T.hookMorphs[2] },
          { t: "direção", at: T.t1 + 8, suffix: <GrowingDot frame={frame} /> },
        ]}
      />
    </div>
  );
};

export const SceneReason: React.FC<{ frame: number }> = ({ frame }) => (
  <Phrase
    frame={frame}
    start={T.t1 + 14}
    gap={8}
    top={790}
    lines={[{ size: 84, words: [{ t: "por" }, { t: "falta" }, { t: "de" }] }]}
  />
);

/* ============ 3. Erro genérico ============ */

export const BAR = { cx: 540, cy: 690, w: 860, h: 150 };
export const SEND = { cx: BAR.cx + BAR.w / 2 - 30 - 50, cy: BAR.cy, r: 50 };
export const KIT_CENTER: Box = { cx: 540, cy: 960, w: 300, h: 300, r: 72 };

const ERRORS = [
  "Sem ritmo, som fora do tempo",
  "Corte seco entre cenas",
  "Elemento tremendo à toa",
  "Texto digitado letra a letra",
];
const ERR_BASE = 840;
const ERR_H = 124;
const ERR_SLOT = 142;

const morph3 = (frame: number) =>
  interpolate(frame, [T.t3Start, T.t3Impact], [0, 1], { ...clamp, easing: Easing.in(Easing.cubic) });

const Converge: React.FC<{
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
  target: Box;
}> = ({ m, mPrev, cx, cy, w, h, radius, bg, border, children, extraScale = 1, baseBlur = 0, opacity = 1, shadow, target }) => {
  const x = lerp(cx, target.cx, m);
  const y = lerp(cy, target.cy, m);
  const vel = Math.hypot(x - lerp(cx, target.cx, mPrev), y - lerp(cy, target.cy, mPrev));
  const ww = lerp(w, target.w, m);
  const hh = lerp(h, target.h, m);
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
        filter: blurCss(baseBlur + Math.min(22, vel * 0.45)),
        opacity,
        overflow: "hidden",
      }}
    >
      <div style={{ opacity: interpolate(m, [0, 0.35], [1, 0], clamp), width: "100%", height: "100%" }}>
        {children}
      </div>
    </div>
  );
};

export const SceneError: React.FC<{ frame: number }> = ({ frame }) => {
  const m = morph3(frame);
  const mPrev = morph3(frame - 1);
  const bar = slideIn(frame, T.t2Cover - 16, { dy: 140 });
  const press =
    interpolate(frame, [T.s3Click - 14, T.s3Click - 4], [1, 1.14], { ...clamp, easing: Easing.out(Easing.cubic) }) *
    interpolate(frame, [T.s3Click, T.s3Click + 5, T.s3Click + 16], [1, 0.9 / 1.14, 1 / 1.14], {
      ...clamp,
      easing: Easing.inOut(Easing.sin),
    });
  const springs = ERRORS.map((_, i) => sp(frame, cascadeAt(T.s3Cards, i), SNAPPY));
  const springsPrev = ERRORS.map((_, i) => sp(frame - 1, cascadeAt(T.s3Cards, i), SNAPPY));
  // central de notificações: o card mais novo entra no topo e empurra os outros para baixo
  const yOf = (s: number[], i: number) => {
    let y = ERR_BASE + ERR_H / 2;
    for (let j = i + 1; j < ERRORS.length; j++) y += ERR_SLOT * s[j];
    return y - (1 - s[i]) * 120;
  };

  return (
    <>
      <Phrase
        frame={frame}
        start={T.t2Land + 2}
        gap={7}
        top={330}
        exit={{ start: T.t3Start - 4, dur: 26, dy: -220 }}
        lines={[
          { size: 76, words: [{ t: "Pedido" }, { t: "genérico" }] },
          { size: 76, words: [{ t: "vira" }, { t: "motion" }, { t: "genérico.", hl: true }] },
        ]}
      />
      {ERRORS.map((label, i) => {
        const at = cascadeAt(T.s3Cards, i);
        if (frame < at) return null;
        const y = yOf(springs, i);
        return (
          <Converge
            key={label}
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
            extraScale={lerp(0.92, 1, springs[i])}
            baseBlur={Math.min(18, Math.abs(y - yOf(springsPrev, i)) * 0.5)}
            opacity={interpolate(frame - at, [0, 5], [0, 1], clamp)}
            target={KIT_CENTER}
          >
            <div style={{ display: "flex", alignItems: "center", height: "100%", padding: "0 36px", gap: 28, fontFamily: FONT }}>
              <div style={{ width: 60, height: 60, borderRadius: 30, background: "#F1F4F9", position: "relative", flexShrink: 0 }}>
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
              <div style={{ fontSize: 42, fontWeight: 600, color: INK, letterSpacing: -0.6, whiteSpace: "nowrap" }}>{label}</div>
            </div>
          </Converge>
        );
      })}
      <Converge
        m={m}
        mPrev={mPrev}
        cx={BAR.cx}
        cy={BAR.cy + bar.y}
        w={BAR.w}
        h={BAR.h}
        radius={75}
        bg={WHITE}
        border={`2px solid ${BLUE_LINE}`}
        shadow="0 18px 40px rgba(7, 87, 217, 0.12)"
        baseBlur={bar.blur}
        opacity={bar.opacity}
        target={KIT_CENTER}
      >
        <div style={{ display: "flex", alignItems: "center", height: "100%", paddingLeft: 52, fontFamily: FONT, fontSize: 42, fontWeight: 500, color: MUTED }}>
          faz um motion bonito pra mim
        </div>
        {frame >= T.t2Land ? (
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
            <div style={{ position: "absolute", left: 48, top: 30, width: 5, height: 42, borderRadius: 3, background: WHITE }} />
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

/* ============ 4 e 5. Badge KIT: impacto, Word Rotate, Scroll Morph Hero ============ */

const BADGE_TOP: Box = { cx: 540, cy: 610, w: 240, h: 240, r: 60 };
const BADGE_GIANT: Box = { cx: 540, cy: 900, w: 1400, h: 2500, r: 0 };
export const HEADER_BADGE: Box = { cx: 152, cy: 340, w: 108, h: 108, r: 30 };

const badgeBox = (frame: number): Box => {
  const rise = sp(frame, T.t3Impact + 4, CALM);
  const grow = interpolate(frame, [T.t4Grow, T.t4Giant], [0, 1], {
    ...clamp,
    easing: Easing.inOut(Easing.cubic),
  });
  const shrink = sp(frame, T.t4Shrink, { damping: 20, stiffness: 120, mass: 1 });
  return mixBox(mixBox(mixBox(KIT_CENTER, BADGE_TOP, rise), BADGE_GIANT, grow), HEADER_BADGE, shrink);
};

export const KitBadge: React.FC<{ frame: number }> = ({ frame }) => {
  if (frame < T.t3Impact || frame >= T.t5Meet) return null;
  const b = badgeBox(frame);
  const bp = badgeBox(frame - 1);
  const pop = interpolate(frame, [T.t3Impact, T.t3Impact + 7, T.t3Impact + 20], [1, 1.08, 1], {
    ...clamp,
    easing: Easing.inOut(Easing.sin),
  });
  const blur = Math.min(16, Math.hypot(b.cx - bp.cx, b.cy - bp.cy) * 0.35);
  const textIn = interpolate(frame, [T.t3Impact + 2, T.t3Impact + 12], [0, 1], clamp);
  // no estado gigante, o KIT continua crescendo devagar (nada parado)
  const drift = interpolate(frame, [T.t4Giant - 10, T.t4Shrink + 4], [1, 1.05], clamp);
  const fs = Math.min(b.w, b.h) * 0.38 * (frame < T.t4Shrink + 4 ? drift : lerp(1.05, 1, sp(frame, T.t4Shrink + 4)));
  const shadowK = interpolate(b.w, [240, 600], [1, 0], clamp);
  return (
    <div
      style={{
        position: "absolute",
        left: b.cx - b.w / 2,
        top: b.cy - b.h / 2,
        width: b.w,
        height: b.h,
        borderRadius: b.r,
        background: BLUE,
        transform: `scale(${pop})`,
        filter: blurCss(blur),
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        boxShadow: shadowK > 0 ? `0 24px 50px rgba(7, 87, 217, ${0.28 * shadowK})` : undefined,
      }}
    >
      <span
        style={{
          fontFamily: FONT,
          fontWeight: 900,
          color: WHITE,
          fontSize: fs,
          letterSpacing: -fs * 0.03,
          opacity: textIn,
          filter: blurCss((1 - textIn) * 10),
        }}
      >
        KIT
      </span>
    </div>
  );
};

export const SceneTurn: React.FC<{ frame: number }> = ({ frame }) => {
  const out = flyOut(frame, T.t4Grow, 22, { dy: -220 });
  const base = T.t3Impact + 18;
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: FONT, ...motionStyle(out) }}>
      <div style={{ position: "absolute", left: 0, top: 800, width: W, display: "flex", justifyContent: "center", gap: 22, fontSize: 84, fontWeight: 800, letterSpacing: -2, color: INK }}>
        <WordIn frame={frame} at={base} word={{ t: "Eu" }} />
        <WordIn frame={frame} at={base + 8} word={{ t: "juntei" }} />
      </div>
      <div style={{ position: "absolute", left: 0, top: 905, width: W, fontSize: 124, fontWeight: 900, letterSpacing: -4 }}>
        <WordRotate
          frame={frame}
          color={BLUE}
          size={124}
          items={[
            { t: "minha skill", at: T.rotate[0] - 2 },
            { t: "12 prompts", at: T.rotate[1] },
            { t: "templates", at: T.rotate[2] },
            { t: "17 sons", at: T.rotate[3] },
            { t: "tudo isso", at: T.rotate[4] },
          ]}
        />
      </div>
      <div style={{ position: "absolute", left: 0, top: 1080, width: W, display: "flex", justifyContent: "center", gap: 22, fontSize: 84, fontWeight: 800, letterSpacing: -2, color: INK }}>
        <WordIn frame={frame} at={base + 24} word={{ t: "num" }} />
        <WordIn frame={frame} at={base + 32} word={{ t: "kit." }} />
      </div>
    </div>
  );
};

/* ============ 5. Conteúdo do kit ============ */

const ITEMS = [
  { n: "skill", t: "Skill starter", s: "Regras de direção" },
  { n: "prompts", t: "12 prompts", s: "Copiar e colar" },
  { n: "roteiros", t: "10 roteiros", s: "Prontos para adaptar" },
  { n: "legendas", t: "10 legendas", s: "Prontas para postar" },
  { n: "exemplo", t: "Exemplo comentado", s: "Cena a cena" },
  { n: "checklist", t: "Checklist", s: "Antes de entregar" },
  { n: "sons", t: "17 sons originais", s: "WAV e MP3" },
];
const LIST_TOP = 470;
const CARD_H = 124;
const CARD_SLOT = 140;

export const SceneContents: React.FC<{ frame: number }> = ({ frame }) => (
  <>
    <div
      style={{
        position: "absolute",
        left: 236,
        top: HEADER_BADGE.cy - 40,
        fontFamily: FONT,
        fontSize: 66,
        fontWeight: 800,
        letterSpacing: -1.6,
        display: "flex",
        gap: 17,
        lineHeight: 1.2,
        color: INK,
      }}
    >
      {["O", "que", "vem", "no", "kit"].map((t, i) => (
        <WordIn key={t} frame={frame} at={T.t4Shrink + 20 + i * 6} word={{ t, hl: t === "kit" }} />
      ))}
    </div>
    {ITEMS.map((item, i) => {
      const at = cascadeAt(T.s5Cards, i);
      if (frame < at) return null;
      const e = slideIn(frame, at, { dy: 200, config: SNAPPY, maxBlur: 18 });
      const s = T.s5Sweep + i * 17;
      const hl = interpolate(frame, [s, s + 6, s + 13, s + 18], [0, 1, 1, 0], {
        ...clamp,
        easing: Easing.inOut(Easing.sin),
      });
      return (
        <div
          key={item.n}
          style={{
            position: "absolute",
            left: 540 - 430,
            top: LIST_TOP + i * CARD_SLOT + e.y,
            width: 860,
            height: CARD_H,
            borderRadius: 30,
            background: hl > 0 ? rgbToHex(mixColor(WHITE, BLUE, hl)) : WHITE,
            border: `2px solid ${hl > 0.5 ? BLUE : BLUE_LINE}`,
            boxShadow: "0 14px 34px rgba(7, 87, 217, 0.10)",
            transform: `scale(${1 + 0.025 * hl})`,
            filter: blurCss(e.blur),
            opacity: e.opacity,
            display: "flex",
            alignItems: "center",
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
              background: WHITE,
              border: `2px solid ${BLUE_LINE}`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}
          >
            {/* ícone do Kayke (assets/icones-kayke), só o traço */}
            <Img src={staticFile(`icons/${item.n}.png`)} style={{ width: 60, height: 60 }} />
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
            <div style={{ fontSize: 46, fontWeight: 800, letterSpacing: -0.9, color: mixColor(INK, WHITE, hl) }}>{item.t}</div>
            <div style={{ fontSize: 32, fontWeight: 500, color: mixColor(MUTED, "#D5E3F8", hl) }}>{item.s}</div>
          </div>
        </div>
      );
    })}
  </>
);

/* ============ Dual Wipe Reveal: duas cortinas azuis ============ */

export const DualWipe: React.FC<{
  frame: number;
  close: number;
  meet: number;
  open: number;
  dir: "vertical" | "horizontal";
}> = ({ frame, close, meet, open, dir }) => {
  if (frame < close || frame > open) return null;
  const k =
    frame < meet
      ? interpolate(frame, [close, meet], [0, 1], { ...clamp, easing: Easing.in(Easing.cubic) })
      : 1 - interpolate(frame, [meet, open], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  const half = dir === "vertical" ? 960 : 540;
  const size = half * k + 2;
  const round = 90 * (1 - k);
  const common: React.CSSProperties = { position: "absolute", background: BLUE };
  return dir === "vertical" ? (
    <>
      <div style={{ ...common, left: 0, top: 0, width: W, height: size, borderBottomLeftRadius: round, borderBottomRightRadius: round }} />
      <div style={{ ...common, left: 0, bottom: 0, width: W, height: size, borderTopLeftRadius: round, borderTopRightRadius: round }} />
    </>
  ) : (
    <>
      <div style={{ ...common, left: 0, top: 0, height: 1920, width: size, borderTopRightRadius: round, borderBottomRightRadius: round }} />
      <div style={{ ...common, right: 0, top: 0, height: 1920, width: size, borderTopLeftRadius: round, borderBottomLeftRadius: round }} />
    </>
  );
};

/* ============ 6. Preço ============ */

export const PRICE: Box = { cx: 540, cy: 960, w: 760, h: 280, r: 140 };

export const ScenePrice: React.FC<{ frame: number }> = ({ frame }) => {
  const p = sp(frame, T.t5Meet + 6, SNAPPY);
  return (
    <>
      <Phrase
        frame={frame}
        start={T.t5Open - 6}
        gap={8}
        top={660}
        lines={[{ size: 80, words: [{ t: "Tudo" }, { t: "isso" }, { t: "por" }] }]}
      />
      <div
        style={{
          position: "absolute",
          left: PRICE.cx - PRICE.w / 2,
          top: PRICE.cy - PRICE.h / 2,
          width: PRICE.w,
          height: PRICE.h,
          borderRadius: PRICE.r,
          background: BLUE,
          transform: `scale(${lerp(0.82, 1, p)})`,
          boxShadow: "0 30px 70px rgba(7, 87, 217, 0.30)",
          display: "flex",
          alignItems: "baseline",
          justifyContent: "center",
          paddingTop: 52,
          gap: 22,
          fontFamily: FONT,
          color: WHITE,
        }}
      >
        <span style={{ fontSize: 76, fontWeight: 700 }}>
          <WordIn frame={frame} at={T.s6Price - 8} word={{ t: "R$" }} color={WHITE} />
        </span>
        <span style={{ fontSize: 158, fontWeight: 900, letterSpacing: -5 }}>
          <WordIn frame={frame} at={T.s6Price} word={{ t: "39,90" }} color={WHITE} />
        </span>
      </div>
      <PixLine frame={frame} />
    </>
  );
};

// "no Pix" com o símbolo verdadeiro do Pix (assets/logos/pix.svg do Kayke, na cor oficial #32BCAD)
const PixLine: React.FC<{ frame: number }> = ({ frame }) => {
  const at = T.s6Pix;
  const logoIn = interpolate(frame - (at + 8), [0, 7], [0, 1], clamp);
  const logoBlur = interpolate(frame - (at + 8), [0, 10], [12, 0], { ...clamp, easing: Easing.out(Easing.quad) });
  const logoScale = interpolate(frame - (at + 8), [0, 10], [1.1, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        top: 1150,
        width: W,
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        gap: 20,
        fontFamily: FONT,
        fontSize: 80,
        fontWeight: 800,
        letterSpacing: -2,
        lineHeight: 1.12,
      }}
    >
      <WordIn frame={frame} at={at} word={{ t: "no" }} />
      <Img
        src={staticFile("kayke/pix.svg")}
        style={{
          width: 70,
          height: 70,
          opacity: logoIn,
          filter: blurCss(logoBlur),
          transform: `scale(${logoScale})`,
        }}
      />
      <WordIn frame={frame} at={at + 8} word={{ t: "Pix" }} />
    </div>
  );
};

/* ============ 7. CTA ============ */

export const BUBBLE: Box = { cx: 540, cy: 1190, w: 500, h: 190, r: 95 };
const PROFILE: Box = { cx: 540, cy: 1190, w: 620, h: 180, r: 90 };

export const SceneCta: React.FC<{ frame: number }> = ({ frame }) => {
  const p = sp(frame, T.t6Meet + 6, SNAPPY);
  // Morphing Cursor: o balão cresce sob a mãozinha e achata ~10% no clique
  const hover = interpolate(frame, [T.s7Click - 14, T.s7Click - 4], [1, 1.06], {
    ...clamp,
    easing: Easing.out(Easing.cubic),
  });
  const press = interpolate(frame, [T.s7Click, T.s7Click + 5, T.s7Click + 16], [1, 0.9, 1 / 1.06], {
    ...clamp,
    easing: Easing.inOut(Easing.sin),
  });
  // Dynamic Island: o balão vira o card do Kayke.hs
  const k = sp(frame, T.s8Morph, { damping: 19, stiffness: 150, mass: 1 });
  const b = mixBox(BUBBLE, PROFILE, k);
  const kitOut = interpolate(frame, [T.s8Morph, T.s8Morph + 8], [1, 0], clamp);
  const lift = sp(frame, T.s8Morph, CALM);

  return (
    <>
      <div
        style={{
          position: "absolute",
          inset: 0,
          transform: `translateY(${-40 * lift}px) scale(${1 - 0.08 * lift})`,
          transformOrigin: "50% 40%",
        }}
      >
        <Phrase
          frame={frame}
          start={T.t6Open - 8}
          gap={8}
          top={560}
          lineGap={6}
          lines={[
            { size: 130, weight: 900, words: [{ t: "Comenta" }, { t: "KIT", hl: true }] },
            { size: 76, weight: 700, words: [{ t: "que" }, { t: "eu" }, { t: "te" }, { t: "mando" }] },
            { size: 76, weight: 700, words: [{ t: "no" }, { t: "direct." }] },
          ]}
        />
      </div>
      <div
        style={{
          position: "absolute",
          left: b.cx - b.w / 2,
          top: b.cy - b.h / 2,
          width: b.w,
          height: b.h,
          transform: `scale(${lerp(0.82, 1, p) * hover * press})`,
        }}
      >
        <div
          style={{
            position: "absolute",
            left: 70,
            bottom: -22,
            width: 56,
            height: 56,
            background: BLUE,
            borderRadius: 10,
            transform: `rotate(45deg) scale(${1 - k})`,
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            borderRadius: b.r,
            background: BLUE,
            boxShadow: "0 30px 70px rgba(7, 87, 217, 0.30)",
            fontFamily: FONT,
            overflow: "hidden",
          }}
        >
          <div
            style={{
              position: "absolute",
              inset: 0,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontWeight: 900,
              fontSize: 110,
              letterSpacing: -3,
              opacity: kitOut,
              filter: blurCss((1 - kitOut) * 12),
            }}
          >
            <WordIn frame={frame} at={T.t6Meet + 14} word={{ t: "KIT" }} color={WHITE} />
          </div>
          {frame >= T.s8Morph + 6 ? (
            <div
              style={{
                position: "absolute",
                inset: 0,
                display: "flex",
                alignItems: "center",
                gap: 30,
                paddingLeft: 26,
              }}
            >
              <AvatarIn frame={frame} at={T.s8Morph + 10} />
              <span style={{ fontSize: 70, fontWeight: 800, letterSpacing: -1.8 }}>
                <WordIn frame={frame} at={T.s8Morph + 18} word={{ t: "Kayke.hs" }} color={WHITE} />
              </span>
            </div>
          ) : null}
        </div>
      </div>
    </>
  );
};

// Avatar oficial (assets/kayke-avatar.jpg), entra saindo do desfoque
const AvatarIn: React.FC<{ frame: number; at: number }> = ({ frame, at }) => {
  const l = frame - at;
  return (
    <Img
      src={staticFile("kayke/kayke-avatar.jpg")}
      style={{
        width: 128,
        height: 128,
        borderRadius: 64,
        objectFit: "cover",
        opacity: interpolate(l, [0, 7], [0, 1], clamp),
        filter: blurCss(interpolate(l, [0, 10], [12, 0], { ...clamp, easing: Easing.out(Easing.quad) })),
        transform: `scale(${interpolate(l, [0, 10], [1.1, 1], { ...clamp, easing: Easing.out(Easing.cubic) })})`,
      }}
    />
  );
};

/* ============ Mãozinha oficial do Kayke (assets/cursor-mao.png) ============ */

const HAND_W = 100;
const HAND_H = (HAND_W * 270) / 248;
const TIP = { x: (96 / 248) * HAND_W, y: (6 / 270) * HAND_H }; // ponta do dedo

// Só aparece para clicar: entra deslizando borrada, clica (o clique dispara a próxima ação) e sai voando.
export const Hand: React.FC<{ frame: number; enter: number; click: number; tx: number; ty: number }> = ({
  frame,
  enter,
  click,
  tx,
  ty,
}) => {
  if (frame < enter || frame > click + 30) return null;
  const e = slideIn(frame, enter, { dx: 260, dy: 420, config: { damping: 20, stiffness: 140, mass: 1 }, maxBlur: 16 });
  const out = flyOut(frame, click + 10, 20, { dx: 300, dy: 520 });
  const tap = interpolate(frame, [click - 3, click, click + 8], [1, 0.9, 1], { ...clamp, easing: Easing.inOut(Easing.sin) });
  return (
    <Img
      src={staticFile("kayke/cursor-mao.png")}
      style={{
        position: "absolute",
        left: tx - TIP.x,
        top: ty - TIP.y,
        width: HAND_W,
        height: HAND_H,
        transformOrigin: `${TIP.x}px ${TIP.y}px`,
        transform: `translate(${e.x + out.x}px, ${e.y + out.y}px) scale(${tap})`,
        filter: blurCss(e.blur + out.blur) ?? "drop-shadow(0 8px 14px rgba(11, 23, 54, 0.18))",
        opacity: e.opacity * out.opacity,
        zIndex: 20,
      }}
    />
  );
};
