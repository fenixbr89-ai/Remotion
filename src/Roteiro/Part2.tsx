import React from "react";
import { AbsoluteFill, Easing, Sequence, useCurrentFrame } from "remotion";
import { Bokeh, IN, IO, Layer, LIN, OUT, Orbit, Rig } from "../Criativo/camera";
import {
  AccentBg,
  Center,
  CircleReveal,
  DarkBg,
  DarkVignette,
  iv,
  LightBg,
  LINEAR,
  Pop,
  TypeOn,
} from "../Criativo/helpers";
import { BrandMark, UserIcon } from "../Criativo/icons";
import { alpha, COLORS, FONT, HANDLE } from "../Criativo/theme";
import { CommentBubble, FollowButton, Icon3D, MovingPost, Phone, PriceTag, Slots, Stamp, StaticPost, Words } from "./ui";

const Dark: React.FC = () => (
  <>
    <Layer depth={0.35} bleed={80}>
      <DarkBg vignette={false} />
    </Layer>
    <DarkVignette />
  </>
);

/** Caption pinned to the screen (subtitle style), outside the camera. */
const Caption: React.FC<{ children: React.ReactNode; top?: number; plate?: boolean }> = ({
  children,
  top = 1480,
  plate = true,
}) => (
  <>
    {plate ? (
      <AbsoluteFill
        style={{
          top: top - 140,
          background: `linear-gradient(to bottom, transparent, ${alpha(COLORS.dark, 0.88)} 22%, ${alpha(COLORS.dark, 0.92)})`,
        }}
      />
    ) : null}
    <AbsoluteFill style={{ alignItems: "center", top, fontFamily: FONT }}>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", width: 1000 }}>{children}</div>
    </AbsoluteFill>
  </>
);

/* Two phones used in scenes 9 + 10 (same layout so the shots connect). */
const TwoPhones: React.FC<{ loserDim: number; winnerGlow: number }> = ({ loserDim, winnerGlow }) => {
  const f = useCurrentFrame();
  const label = (t: string, sub: string, c: string) => (
    <div style={{ textAlign: "center", fontFamily: FONT, marginBottom: 22 }}>
      <div style={{ fontSize: 30, fontWeight: 600, color: alpha(COLORS.white, 0.6) }}>{sub}</div>
      <div style={{ fontSize: 58, fontWeight: 800, color: c }}>{t}</div>
    </div>
  );
  return (
    <Center>
      <div style={{ display: "flex", gap: 70, alignItems: "flex-end" }}>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", filter: `grayscale(${loserDim}) brightness(${1 - loserDim * 0.35})` }}>
          {label("FOTO", "você", COLORS.white)}
          <Phone w={400} h={810}>
            <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", background: "#E9ECF2" }}>
              <StaticPost w={340} h={340} />
            </AbsoluteFill>
          </Phone>
        </div>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
          {label("VÍDEO", "seu concorrente", COLORS.accent)}
          <Phone w={400} h={810} glow={winnerGlow}>
            <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", background: COLORS.dark }}>
              <MovingPost w={340} h={340} f={f} />
            </AbsoluteFill>
          </Phone>
        </div>
      </div>
    </Center>
  );
};

/* 9 ─ "Enquanto você posta foto, o seu concorrente posta vídeo"
 * Camera: tight on YOUR phone, lateral travelling to the competitor's, then pulls back. */
export const S09FotoVideo: React.FC = () => (
  <AbsoluteFill>
    <Rig
      tracks={{
        x: [[0, 330], [12, 235, OUT], [36, 235, LIN], [56, -235, IO], [70, -235, LIN], [84, 0, IO]],
        s: [[0, 2], [12, 1.45, OUT], [70, 1.45, LIN], [84, 0.95, IO]],
        ry: [[0, 14], [12, 6, OUT], [36, 6, LIN], [56, -6, IO], [84, 0, IO]],
      }}
      dof={3}
    >
      <Dark />
      <Layer>
        <TwoPhones loserDim={0} winnerGlow={iv(useCurrentFrame(), [44, 60], [0, 1])} />
      </Layer>
    </Rig>
    <Caption>
      <Words words={["Enquanto", "você", "posta", { t: "foto,", c: COLORS.gray }]} at={2} step={4} size={70} />
      <Words words={["o", "seu", "concorrente", "posta", { t: "vídeo", a: true }]} at={40} step={4} size={70} />
    </Caption>
  </AbsoluteFill>
);

/* 10 ─ "e leva o cliente que podia ser seu."
 * Camera: same set — a client icon arcs from your phone to the competitor's, the
 * camera follows and PUSHES IN to the winning screen (push-in transition). */
export const S10LevaCliente: React.FC = () => {
  const f = useCurrentFrame();
  const t = iv(f, [6, 30], [0, 1], Easing.inOut(Easing.cubic));
  return (
    <AbsoluteFill>
      <Rig
        tracks={{
          s: [[0, 0.95], [40, 1.1, IO], [62, 3.2, IN]],
          x: [[20, 0], [40, -120, IO], [62, -240, IN]],
          y: [[40, 0], [62, 90, IN]],
        }}
      >
        <Dark />
        <Layer>
          <TwoPhones loserDim={iv(f, [20, 34], [0, 1], LINEAR)} winnerGlow={1} />
        </Layer>
        {/* client flying over */}
        <Layer depth={1.25}>
          <Center>
            <div
              style={{
                translate: `${-235 + 470 * t}px ${-140 - Math.sin(t * Math.PI) * 380}px`,
                scale: `${1 + Math.sin(t * Math.PI) * 0.35}`,
                opacity: iv(f, [2, 6, 52, 58], [0, 1, 1, 0], LINEAR),
              }}
            >
              <div style={{ width: 150, height: 150, borderRadius: 75, background: COLORS.accent, border: `6px solid ${COLORS.white}`, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: `0 0 40px ${alpha(COLORS.accent, 0.7)}` }}>
                <UserIcon size={86} color={COLORS.onAccentHi} />
              </div>
            </div>
            <div style={{ position: "absolute", translate: "250px -640px" }}>
              <Pop at={30} dur={8} dy={30} scaleFrom={0.4} blur={8}>
                <span style={{ fontFamily: FONT, fontWeight: 800, fontSize: 56, color: COLORS.accent }}>+1 cliente</span>
              </Pop>
            </div>
            {/* competitor's numbers going up */}
            <div style={{ position: "absolute", translate: "420px 260px" }}>
              <Icon3D name="barras" size={220} at={28} rot={8} />
            </div>
          </Center>
        </Layer>
      </Rig>
      <Caption>
        <Words words={["e", "leva", "o", "cliente"]} at={0} step={3} size={70} />
        <Words words={[{ t: "que", a: true }, { t: "podia", a: true }, { t: "ser", a: true }, { t: "seu.", a: true }]} at={14} step={4} size={80} />
      </Caption>
    </AbsoluteFill>
  );
};

/* 11 ─ "Isso é um motion."
 * Camera: circle reveal from inside the screen, zoom-through with roll, orbiting icons. */
export const S11IssoMotion: React.FC = () => (
  <CircleReveal start={0} dur={8} maxR={2100}>
    <Rig
      tracks={{
        s: [[0, 2.2], [16, 1, OUT], [40, 1.03, LIN], [48, 0.5, IN]],
        r: [[0, 8], [16, 0, OUT]],
      }}
    >
      <Layer depth={0.3} bleed={80}>
        <AccentBg />
      </Layer>
      <Layer depth={0.9}>
        <Orbit
          count={5}
          rx={460}
          ry={180}
          speed={3}
          appear={4}
          render={(i) => (
            <Icon3D name={i % 2 ? "raio" : "play"} size={130} float={0} wobble={0} from={1} />
          )}
        />
      </Layer>
      <Layer>
        <Center>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
            <Words words={["Isso", "é", "um"]} at={2} step={3} size={80} color={COLORS.onAccent} />
            <TypeOn text="MOTION" at={9} speed={1.4} blur={14} style={{ fontSize: 230, fontWeight: 800, color: COLORS.onAccentHi, letterSpacing: -8, lineHeight: 0.95 }} />
          </div>
        </Center>
      </Layer>
    </Rig>
  </CircleReveal>
);

/* 12 ─ "E hoje ele sai de cem a trezentos reais no mercado."
 * Camera: zoom-through entry, slow push-in with a roll drift while the price climbs. */
export const S12Preco: React.FC = () => {
  const f = useCurrentFrame();
  const v = Math.round(iv(f, [22, 56], [100, 300], Easing.inOut(Easing.cubic)) / 10) * 10;
  return (
    <Rig
      tracks={{
        s: [[0, 1.9], [16, 1, OUT], [72, 1.1, LIN]],
        r: [[0, -4], [16, 0, OUT], [72, 3, LIN]],
        y: [[72, 0], [84, -220, IN]],
      }}
      dof={4}
    >
      <Dark />
      <Layer depth={0.75}>
        <div style={{ position: "absolute", left: 40, top: 200 }}>
          <Icon3D name="dollar" size={230} at={4} rot={-14} />
        </div>
        <div style={{ position: "absolute", left: 760, top: 1300 }}>
          <Icon3D name="dollar" size={280} at={10} rot={12} />
        </div>
      </Layer>
      <Layer>
        <Center>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 20 }}>
            <Words words={["E", "hoje", "ele", "sai", "de"]} at={0} step={3} size={76} />
            <Pop at={16} dur={8} scaleFrom={1.6} blur={10}>
              <div style={{ display: "flex", alignItems: "baseline", gap: 26 }}>
                <PriceTag value={f < 22 ? "100" : "100"} scale={0.55} color={alpha(COLORS.white, 0.6)} />
                <span style={{ fontFamily: FONT, fontSize: 56, fontWeight: 600, color: alpha(COLORS.white, 0.6) }}>a</span>
              </div>
            </Pop>
            <Pop at={22} dur={8} scaleFrom={1.4} blur={12}>
              <PriceTag value={String(v)} scale={1.1} color={COLORS.accent} />
            </Pop>
            <Words words={["no", "mercado"]} at={52} step={4} size={76} color={COLORS.gray} />
          </div>
        </Center>
      </Layer>
    </Rig>
  );
};

/* 13 ─ "Mas eu vou fazer o seu de graça."
 * Camera: continues the upward whip, PUNCH + shake when the stamp lands. */
export const S13Gratis: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Rig
      tracks={{
        y: [[0, 420], [12, 0, OUT]],
        s: [[0, 1.1], [12, 1, OUT], [24, 1.12, OUT], [48, 1.04, LIN], [60, 0.5, IN]],
      }}
      shake={[24, 33, 8]}
    >
      <Dark />
      <Layer>
        <Center>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 34 }}>
            <PriceTag value="300" strike={iv(f, [4, 12], [0, 1])} scale={0.8} color={alpha(COLORS.white, 0.45)} />
            <Words words={["Mas", "eu", "vou", "fazer", "o", { t: "seu", a: true }]} at={8} step={2} size={70} />
            <Stamp text="DE GRAÇA" at={24} size={130} rot={-7} />
          </div>
        </Center>
      </Layer>
      <Bokeh items={[{ x: -160, y: 260, d: 380, color: COLORS.accent, o: 0.35 }, { x: 830, y: 1450, d: 420, color: COLORS.accent, o: 0.3 }]} />
    </Rig>
  );
};

/* 14 ─ "É só me seguir e comentar MOTION no meu último vídeo de motion."
 * Camera: zoom-through to the profile, punch-in on the click, then a long
 * CRANE DOWN to the last video where the comment is typed. */
export const S14SegueComenta: React.FC = () => {
  const f = useCurrentFrame();
  const word = "MOTION";
  const typed = word.slice(0, Math.floor(iv(f, [70, 88], [0, word.length], LINEAR)));
  const clicked = f >= 30 ? 1 : 0;
  return (
    <AbsoluteFill>
      <Rig
        tracks={{
          s: [[0, 2], [16, 1, OUT], [26, 1, LIN], [31, 1.14, OUT], [46, 1, IO], [106, 1, LIN], [116, 0.5, IN]],
          y: [[48, 0], [66, -1360, IO]],
          r: [[0, -5], [16, 0, OUT], [31, 1.5, OUT], [40, 0, OUT]],
        }}
        dof={3}
        blur={0.6}
      >
        <Layer depth={0.3} bleed={90}>
          <LightBg />
        </Layer>
        <Layer>
          {/* profile card at the top of the "page" */}
          <Center>
            <div style={{ translate: "0px -60px", display: "flex", flexDirection: "column", alignItems: "center", gap: 30, fontFamily: FONT }}>
              <div style={{ width: 230, height: 230, borderRadius: "50%", padding: 8, background: `linear-gradient(135deg, ${COLORS.accentLight}, ${COLORS.accent}, ${COLORS.accentDark})` }}>
                <div style={{ width: "100%", height: "100%", borderRadius: "50%", background: COLORS.dark, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <BrandMark size={120} color={COLORS.white} />
                </div>
              </div>
              <div style={{ fontSize: 58, fontWeight: 800, color: COLORS.dark }}>{HANDLE}</div>
              <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
                <Icon3D name="mais" size={200} at={6} rot={-6} />
                <div style={{ scale: `${1 - iv(f, [28, 30, 34], [0, 0.08, 0], LINEAR)}` }}>
                  <FollowButton on={clicked} />
                </div>
              </div>
            </div>
          </Center>
          {/* last video, further down the page */}
          <Center>
            <div style={{ translate: "0px 1240px", display: "flex", flexDirection: "column", alignItems: "center", gap: 30 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
                <div style={{ fontFamily: FONT, fontSize: 40, fontWeight: 700, color: "#556" }}>último vídeo de motion</div>
                <Icon3D name="seta" size={90} at={56} float={10} wobble={0} />
              </div>
              <div style={{ position: "relative" }}>
                <div style={{ borderRadius: 30, overflow: "hidden", boxShadow: "0 30px 80px rgba(0,0,0,0.25)" }}>
                  <MovingPost w={620} h={620} f={f} />
                </div>
                <div style={{ position: "absolute", right: -90, top: -110 }}>
                  <Icon3D name="balao" size={230} at={62} rot={8} />
                </div>
                <div style={{ position: "absolute", left: -60, bottom: -90 }}>
                  <Pop at={66} dur={8} dy={60} scaleFrom={0.6} blur={8}>
                    <CommentBubble text={typed} handle="@voce" scale={1.15} />
                  </Pop>
                </div>
              </div>
            </div>
          </Center>
        </Layer>
        {/* cursor */}
        <Layer depth={1.2}>
          <div
            style={{
              position: "absolute",
              left: iv(f, [12, 28], [860, 600], Easing.inOut(Easing.cubic)),
              top: iv(f, [12, 28], [1500, 1130], Easing.inOut(Easing.cubic)),
              opacity: iv(f, [12, 16, 40, 46], [0, 1, 1, 0], LINEAR),
            }}
          >
            <div style={{ scale: `${1 - iv(f, [28, 30, 34], [0, 0.12, 0], LINEAR)}` }}>
              <Icon3D name="clique" size={190} at={12} float={4} wobble={2} rot={-10} />
            </div>
          </div>
        </Layer>
        {/* burst on click */}
        <Layer depth={1.1}>
          <Center>
            {new Array(14).fill(0).map((_, i) => {
              const a = (i / 14) * Math.PI * 2;
              const p = iv(f, [30, 44], [0, 1], Easing.out(Easing.cubic));
              return (
                <div
                  key={i}
                  style={{
                    position: "absolute",
                    width: 14,
                    height: 14,
                    borderRadius: 7,
                    background: COLORS.accent,
                    translate: `${Math.cos(a) * (180 + p * 260)}px ${200 + Math.sin(a) * (60 + p * 160)}px`,
                    opacity: f < 30 ? 0 : 1 - p,
                  }}
                />
              );
            })}
          </Center>
        </Layer>
      </Rig>
      <Caption top={170} plate={false}>
        <Sequence durationInFrames={52} layout="none">
          <Words words={["É", "só", "me", { t: "seguir", a: true }]} at={2} step={4} size={78} color={COLORS.dark} onLight />
        </Sequence>
        <Sequence from={52} layout="none">
          <Words words={["e", "comentar", { t: "“MOTION”", a: true }]} at={2} step={5} size={78} color={COLORS.dark} onLight />
          <Words words={["no", "meu", "último", "vídeo", "de", "motion"]} at={18} step={3} size={46} color="#556" />
        </Sequence>
      </Caption>
    </AbsoluteFill>
  );
};

/* 15 ─ "Só que vale só pras dez primeiras pessoas."
 * Camera: push-in with a big roll settle (ref 3), slow drift while slots fill. */
export const S15DezVagas: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Rig
      tracks={{
        s: [[0, 0.55], [16, 1, OUT], [60, 1.06, LIN], [68, 0.5, IN]],
        r: [[0, -16], [16, 0, OUT]],
      }}
    >
      <Dark />
      <Layer>
        <Center>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 18 }}>
            <Words words={["Só", "que", "vale", "só", "pras"]} at={0} step={3} size={74} />
            <div style={{ display: "flex", alignItems: "center", gap: 26 }}>
              <Pop at={12} dur={8} scaleFrom={2} blur={14}>
                <span style={{ fontFamily: FONT, fontSize: 280, fontWeight: 800, color: COLORS.accent, lineHeight: 0.9, letterSpacing: -10 }}>10</span>
              </Pop>
              <Words words={["primeiras", "pessoas"]} at={18} step={4} size={70} align="flex-start" maxWidth={420} />
            </div>
            <div style={{ marginTop: 40 }}>
              <Slots total={10} filled={iv(f, [24, 62], [0, 7.4], LINEAR)} size={84} />
            </div>
            <div style={{ marginTop: 30 }}>
              <Icon3D name="relogio" size={230} at={30} wobble={8} />
            </div>
          </div>
        </Center>
      </Layer>
    </Rig>
  );
};

/* 16 ─ "Se as vagas já tiverem acabado, relaxa: qualquer motion vai sair por só trinta reais."
 * Camera: slots fill + SOLD OUT stamp with shake, whip LEFT to a bright set
 * where the R$30 price lands with a punch-in. */
const Esgotado: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Rig
        tracks={{
          s: [[0, 1.6], [12, 1, OUT]],
          x: [[36, 0], [46, -260, IN]],
        }}
        shake={[14, 22, 7]}
      >
        <Dark />
        <Layer>
          <Center>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 60 }}>
              <Slots total={10} filled={iv(f, [0, 10], [7.4, 10], LINEAR)} size={84} />
              <Stamp text="VAGAS ESGOTADAS" at={12} size={84} color="#FF3B4E" rot={-8} />
            </div>
          </Center>
        </Layer>
        {/* "stop" hand slams in toward the lens right before the stamp */}
        <Layer depth={1.3}>
          <Center>
            <div style={{ translate: "0px -470px" }}>
              <Icon3D name="mao" size={330} at={8} rot={-10} wobble={3} from={1.8} />
            </div>
          </Center>
        </Layer>
      </Rig>
      <Caption>
        <Words words={["Se", "as", "vagas", "já", "tiverem", "acabado,"]} at={0} step={3} size={70} />
      </Caption>
    </AbsoluteFill>
  );
};

const Trinta: React.FC = () => {
  return (
    <Rig
      tracks={{
        x: [[0, 360], [14, 0, OUT]],
        s: [[30, 1], [38, 1.12, OUT], [60, 1.06, IO], [70, 0.5, IN]],
        r: [[30, 0], [38, -2, OUT], [50, 0, OUT]],
      }}
    >
      <Layer depth={0.3} bleed={90}>
        <AccentBg />
      </Layer>
      <Layer depth={0.8}>
        <div style={{ position: "absolute", left: 40, top: 180 }}>
          <Icon3D name="escudo" size={230} at={4} rot={-10} />
        </div>
        <div style={{ position: "absolute", left: 790, top: 1320 }}>
          <Icon3D name="dollar" size={230} at={32} rot={12} />
        </div>
      </Layer>
      <Layer>
        <Center>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 16 }}>
            <Pop at={0} dur={8} dx={80} blur={10} scaleFrom={1.3}>
              <span style={{ fontFamily: FONT, fontSize: 130, fontWeight: 800, color: COLORS.onAccentHi, letterSpacing: -4 }}>relaxa:</span>
            </Pop>
            <Words words={["qualquer", "motion"]} at={10} step={3} size={76} color={COLORS.onAccent} />
            <Words words={["vai", "sair", "por", "só"]} at={16} step={3} size={76} color={COLORS.onAccent} />
            <Pop at={30} dur={8} scaleFrom={2.2} blur={16}>
              <PriceTag value="30" scale={1.5} color={COLORS.onAccentHi} />
            </Pop>
          </div>
        </Center>
      </Layer>
      <Bokeh items={[{ x: 820, y: 160, d: 320, color: alpha(COLORS.white, 0.3) }, { x: -160, y: 1420, d: 440, color: alpha(COLORS.dark, 0.2) }]} />
    </Rig>
  );
};

export const S16Relaxa: React.FC = () => (
  <AbsoluteFill>
    <Sequence durationInFrames={46}>
      <Esgotado />
    </Sequence>
    <Sequence from={46}>
      <Trinta />
    </Sequence>
  </AbsoluteFill>
);

/* 17 ─ "Corre, me segue e comenta agora."
 * Camera: CORRE slams in with a push-in + shake, then the CTA settles with a
 * slow roll drift and rack focus to the handle. */
export const S17Corre: React.FC = () => {
  const f = useCurrentFrame();
  const word = "MOTION";
  const typed = word.slice(0, Math.floor(iv(f, [34, 46], [0, word.length], LINEAR)));
  return (
    <AbsoluteFill style={{ opacity: iv(f, [88, 100], [1, 0], LINEAR) }}>
      <Rig
        tracks={{
          s: [[0, 0.45], [10, 1.05, OUT], [18, 1, OUT], [100, 0.96, LIN]],
          r: [[0, 14], [10, -2, OUT], [20, 0, OUT], [100, 2, LIN]],
          y: [[20, 0], [100, -40, LIN]],
          fd: [[0, 1], [60, 1, LIN], [74, 1.2, IO]],
        }}
        shake={[8, 16, 8]}
        dof={5}
      >
        <Dark />
        <Layer>
          <Center>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 36, translate: "0px -80px" }}>
              <TypeOn text="CORRE," at={0} speed={1} blur={16} style={{ fontSize: 220, fontWeight: 800, color: COLORS.accent, letterSpacing: -8, lineHeight: 0.9 }} />
              <div style={{ display: "flex", alignItems: "center", gap: 30 }}>
                <Words words={["me", "segue"]} at={18} step={3} size={70} />
                <Pop at={22} dur={8} scaleFrom={0.4} blur={8}>
                  <FollowButton on={f >= 40 ? 1 : 0} scale={0.8} />
                </Pop>
              </div>
              <Words words={["e", "comenta", { t: "agora.", a: true }]} at={28} step={3} size={70} />
              <Pop at={32} dur={8} dy={60} blur={8}>
                <CommentBubble text={typed} handle="@voce" />
              </Pop>
            </div>
          </Center>
        </Layer>
        {/* handle + mark, closer to the lens: focus pulls here at the end */}
        <Layer depth={1.2}>
          <AbsoluteFill style={{ alignItems: "center", justifyContent: "flex-end", paddingBottom: 230 }}>
            <Pop at={46} dur={10} dy={40} blur={8}>
              <div style={{ display: "flex", alignItems: "center", gap: 18, fontFamily: FONT, fontSize: 56, fontWeight: 800, color: COLORS.white }}>
                <BrandMark size={70} color={COLORS.accent} />
                {HANDLE}
              </div>
            </Pop>
          </AbsoluteFill>
        </Layer>
        {/* urgency + send icons near the lens */}
        <Layer depth={1.3}>
          <div style={{ position: "absolute", left: 700, top: 170 }}>
            <Icon3D name="relogio" size={250} at={4} rot={10} wobble={10} />
          </div>
          <div style={{ position: "absolute", left: 60, top: 1180 }}>
            <Icon3D name="aviao" size={300} at={40} rot={-12} />
          </div>
        </Layer>
        <Bokeh items={[{ x: -170, y: 200, d: 380, color: COLORS.accent, o: 0.35 }, { x: 830, y: 1500, d: 420, color: COLORS.accent, o: 0.3 }]} />
      </Rig>
    </AbsoluteFill>
  );
};
