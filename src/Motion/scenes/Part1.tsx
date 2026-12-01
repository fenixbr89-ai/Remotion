import React from "react";
import { AbsoluteFill, Easing, interpolate } from "remotion";
import { useSceneFrame } from "../camera";
import { Background, BigWords, Caption, Check, PHONE, Phone, Pill, popStyle, usePop } from "../ui";
import { C, SANS } from "../theme";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/* 1 — "eu vou fazer um vídeo desse / pra você." -------------------- */
export const S1PraVoce: React.FC = () => {
  const f = useSceneFrame();
  const phone = usePop(0, 18);
  const ball = interpolate(f, [8, 26], [-260, 0], { ...clamp, easing: Easing.bezier(0.16, 1, 0.3, 1) });
  const ballBlur = Math.abs(interpolate(f, [8, 26], [1, 0], { ...clamp, easing: Easing.bezier(0.16, 1, 0.3, 1) })) * 18;
  const bar = interpolate(f, [10, 87], [0.05, 0.8], clamp);
  const badge = usePop(44, 14);
  const a = usePop(6, 14);
  const b = usePop(10, 14);
  const c = usePop(16, 14);
  const cta = usePop(22, 14);

  return (
    <AbsoluteFill>
      <Background t="dark" glowY={770} glowSize={1000} />
      <div style={{ position: "absolute", inset: 0, ...popStyle(phone, 0.9) }}>
        <Phone variant="dark">
          <div style={{ position: "absolute", left: 46, top: 120, fontFamily: SANS, color: C.white }}>
            <div style={{ fontSize: 19, fontWeight: 700, letterSpacing: "0.16em", color: "#9a9a9a", ...popStyle(a) }}>
              SEU NEGÓCIO
            </div>
            <div style={{ fontSize: 66, fontWeight: 800, lineHeight: 0.98, letterSpacing: "-0.04em", marginTop: 14, ...popStyle(b) }}>
              EM
              <br />
              MOTION
            </div>
          </div>
          {/* speed lines + lime ball (a tiny "motion" inside the screen) */}
          <div style={{ position: "absolute", left: 0, top: 410, width: "100%", height: 200 }}>
            <div style={{ position: "absolute", left: 200 + ball - 30, top: 0, transform: "translateX(-100%)", opacity: c }}>
              {[0, 1, 2].map((i) => (
                <div
                  key={i}
                  style={{ width: 54 - i * 8, height: 6, borderRadius: 3, background: "#5a5a5a", margin: "28px 0 0 auto" }}
                />
              ))}
            </div>
            <div
              style={{
                position: "absolute",
                left: 200 + ball,
                top: 0,
                width: 190,
                height: 190,
                borderRadius: "50%",
                background: C.lime,
                boxShadow: "0 0 70px rgba(208,248,93,0.45)",
                filter: ballBlur > 0.3 ? `blur(${ballBlur.toFixed(1)}px)` : undefined,
                opacity: c,
              }}
            />
          </div>
          <div style={{ position: "absolute", left: 46, top: 690, ...popStyle(cta) }}>
            <Pill bg={C.white} color={C.black} size={24}>
              Peça agora
            </Pill>
          </div>
          <div style={{ position: "absolute", left: 46, right: 46, top: 790, height: 6, borderRadius: 3, background: "#333" }}>
            <div style={{ width: `${bar * 100}%`, height: "100%", borderRadius: 3, background: C.white }} />
          </div>
        </Phone>
        {/* badge pinned to the phone's top-right corner */}
        <div style={{ position: "absolute", left: PHONE.x + PHONE.w - 150, top: PHONE.y + 80, ...popStyle(badge, 0.7) }}>
          <Pill bg={C.lime} color={C.black} size={30}>
            <Check size={30} bg="transparent" />
            pra você
          </Pill>
        </div>
      </div>
      <Caption t="dark" phrase="eu vou fazer um vídeo desse" big="pra *você.*" />
    </AbsoluteFill>
  );
};

/* 2 — "de graça." -------------------------------------------------- */
export const S2DeGraca: React.FC = () => (
  <AbsoluteFill>
    <Background t="lime" glowY={960} glowSize={1300} />
    <BigWords
      text="de *graça.*"
      start={2}
      t="lime"
      size={170}
      style={{ position: "absolute", top: 860, left: 0, right: 0 }}
    />
  </AbsoluteFill>
);

/* 3 — "mas atenção: só pra quem assistir / até o final." ----------- */
export const S3AteOFinal: React.FC = () => {
  const f = useSceneFrame();
  const appear = usePop(0, 16);
  const p = interpolate(f, [8, 82], [0, 1], { ...clamp, easing: Easing.bezier(0.45, 0, 0.2, 1) });
  const secs = Math.round(p * 46);
  const t = `0:${String(secs).padStart(2, "0")}`;
  const done = usePop(82, 10);
  const barW = 820;
  return (
    <AbsoluteFill>
      <Background t="dark" glowY={880} glowSize={1100} />
      <div style={{ position: "absolute", left: (1080 - barW) / 2, top: 830, width: barW, ...popStyle(appear, 0.9) }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontFamily: SANS,
            fontSize: 30,
            fontWeight: 500,
            color: "#9a9a9a",
            fontVariantNumeric: "tabular-nums",
            marginBottom: 26,
          }}
        >
          <span>{t}</span>
          <span>0:46</span>
        </div>
        <div style={{ position: "relative", height: 12, borderRadius: 6, background: "#2b2b2b" }}>
          <div
            style={{
              width: `${p * 100}%`,
              height: "100%",
              borderRadius: 6,
              background: C.lime,
              boxShadow: "0 0 28px rgba(208,248,93,0.55)",
            }}
          />
          <div
            style={{
              position: "absolute",
              top: -14,
              left: p * barW - 20,
              width: 40,
              height: 40,
              borderRadius: "50%",
              background: C.white,
              boxShadow: "0 4px 18px rgba(0,0,0,0.5)",
            }}
          />
        </div>
        <div style={{ display: "flex", justifyContent: "flex-end", marginTop: 34, ...popStyle(done, 0.7) }}>
          <Pill bg={C.lime} color={C.black} size={28}>
            <Check size={28} bg="transparent" />
            assistiu tudo
          </Pill>
        </div>
      </div>
      <Caption t="dark" phrase="mas atenção: só pra quem assistir" big="até o *final.*" />
    </AbsoluteFill>
  );
};

/* phone feed post (light phone) */
const Post: React.FC<{ top: number }> = ({ top }) => (
  <div style={{ position: "absolute", left: 30, right: 30, top }}>
    <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
      <div style={{ width: 40, height: 40, borderRadius: "50%", background: "#e2e4e2" }} />
      <div style={{ width: 150, height: 12, borderRadius: 6, background: "#e2e4e2" }} />
    </div>
    <div
      style={{
        marginTop: 20,
        height: 390,
        borderRadius: 18,
        background: "#dcdedc",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: SANS,
      }}
    >
      <div style={{ fontSize: 50, fontWeight: 800, color: "#a9aca9", letterSpacing: "-0.02em" }}>PROMOÇÃO</div>
      <div style={{ fontSize: 22, color: "#b8bbb8", marginTop: 6 }}>imagem parada</div>
    </div>
    <div style={{ marginTop: 24, width: "78%", height: 12, borderRadius: 6, background: "#e2e4e2" }} />
    <div style={{ marginTop: 14, width: "52%", height: 12, borderRadius: 6, background: "#e2e4e2" }} />
  </div>
);

/* 4 — "sua empresa não vende porque posta / imagem estática." ------ */
export const S4ImagemEstatica: React.FC = () => {
  const phone = usePop(0, 18);
  const badge = usePop(26, 14);
  return (
    <AbsoluteFill>
      <Background t="light" glowY={700} glowSize={1000} />
      <div style={{ position: "absolute", inset: 0, ...popStyle(phone, 0.9) }}>
        <Phone variant="light">
          <Post top={90} />
        </Phone>
        {/* badge pinned to the left edge of the phone, at image height */}
        <div style={{ position: "absolute", left: PHONE.x - 170, top: PHONE.y + 330, ...popStyle(badge, 0.7) }}>
          <Pill bg={C.black} color={C.white} size={32}>
            <span style={{ color: "#ff4d4d", fontSize: 26 }}>▼</span>0 vendas
          </Pill>
        </div>
      </div>
      <Caption t="light" phrase="sua empresa não vende porque posta" big="imagem *estática.*" />
    </AbsoluteFill>
  );
};

/* 5 — "a pessoa passa o dedo... / e nem vê." ----------------------- */
export const S5NemVe: React.FC = () => {
  const f = useSceneFrame();
  const step = 640;
  // three quick swipes, each one an eased scroll that settles flat
  const swipe = (s: number) => interpolate(f, [s, s + 9], [0, 1], { ...clamp, easing: Easing.bezier(0.6, 0, 0.2, 1) });
  const scroll = (swipe(24) + swipe(52) + swipe(80)) * step;
  const speed =
    Math.abs(swipe(24) - interpolate(f - 1, [24, 33], [0, 1], clamp)) +
    Math.abs(swipe(52) - interpolate(f - 1, [52, 61], [0, 1], clamp)) +
    Math.abs(swipe(80) - interpolate(f - 1, [80, 89], [0, 1], clamp));
  const blur = Math.min(speed * 60, 16);
  const arrow = usePop(18, 14);
  const pill = usePop(30, 12);
  return (
    <AbsoluteFill>
      <Background t="light" glowY={700} glowSize={1000} />
      <Phone variant="light">
        <div
          style={{
            position: "absolute",
            inset: 0,
            transform: `translateY(${-scroll}px)`,
            filter: blur > 0.3 ? `blur(${blur.toFixed(1)}px)` : undefined,
          }}
        >
          {[0, 1, 2, 3, 4].map((i) => (
            <Post key={i} top={90 + i * step} />
          ))}
        </div>
      </Phone>
      {/* swipe arrow + "pulou" pill, aligned to the phone's right edge */}
      <div style={{ position: "absolute", left: PHONE.x + PHONE.w + 34, top: PHONE.y + 40, ...popStyle(arrow, 0.8) }}>
        <svg width={44} height={230} viewBox="0 0 44 230" fill="none">
          <path d="M22 226V8M6 26L22 8l16 18" stroke={C.black} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
      <div style={{ position: "absolute", left: PHONE.x + PHONE.w - 22, top: PHONE.y + 300, ...popStyle(pill, 0.7) }}>
        <Pill bg={C.black} color={C.white} size={26}>
          pulou
        </Pill>
      </div>
      <Caption t="light" phrase="a pessoa passa o dedo..." big="e nem *vê.*" />
    </AbsoluteFill>
  );
};
