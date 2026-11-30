import React from "react";
import { COLORS, FONT } from "./theme";

type P = { size?: number; color?: string; style?: React.CSSProperties };

/** Placeholder brand mark (two pieces so it can be "built"). Swap for your logo. */
export const BrandMark: React.FC<
  P & { pieceA?: number; pieceB?: number }
> = ({ size = 80, color = COLORS.accent, pieceA = 1, pieceB = 1, style }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" style={style}>
    {/* piece A: rounded right-pointing arrow head */}
    <g
      style={{
        transformOrigin: "40px 50px",
        transform: `scale(${pieceA})`,
        opacity: pieceA > 0 ? 1 : 0,
      }}
    >
      <path
        d="M22 14 L80 50 L22 86 L34 50 Z"
        fill={color}
        strokeLinejoin="round"
        stroke={color}
        strokeWidth={6}
      />
    </g>
    {/* piece B: square spark */}
    <rect
      x={64}
      y={6}
      width={22}
      height={22}
      rx={4}
      fill={color}
      style={{
        transformOrigin: "75px 17px",
        transform: `scale(${pieceB}) rotate(${(1 - pieceB) * 90}deg)`,
      }}
    />
  </svg>
);

export const EyeIcon: React.FC<P> = ({ size = 80, color = COLORS.accent }) => (
  <svg width={size} height={size * 0.62} viewBox="0 0 100 62">
    <path
      d="M4 31 C20 6 80 6 96 31 C80 56 20 56 4 31 Z"
      fill="none"
      stroke={color}
      strokeWidth={8}
      strokeLinejoin="round"
    />
    <circle cx={50} cy={31} r={14} fill="none" stroke={color} strokeWidth={8} />
    <circle cx={50} cy={31} r={5} fill={color} />
  </svg>
);

export const TargetIcon: React.FC<P> = ({ size = 80, color = COLORS.accent }) => (
  <svg width={size} height={size} viewBox="0 0 100 100">
    <circle cx={48} cy={52} r={40} fill="none" stroke={color} strokeWidth={9} />
    <circle cx={48} cy={52} r={24} fill="none" stroke={color} strokeWidth={9} />
    <circle cx={48} cy={52} r={8} fill={color} />
    <path d="M48 52 L86 14" stroke={color} strokeWidth={8} strokeLinecap="round" />
    <path d="M74 10 L90 10 L90 26" fill="none" stroke={color} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const UserIcon: React.FC<P> = ({ size = 80, color = COLORS.accent }) => (
  <svg width={size} height={size} viewBox="0 0 100 100">
    <circle cx={50} cy={30} r={22} fill={color} />
    <path d="M8 96 C8 66 28 56 50 56 C72 56 92 66 92 96 Z" fill={color} />
  </svg>
);

export const PlayIcon: React.FC<P> = ({ size = 80, color = COLORS.white }) => (
  <svg width={size} height={size * 0.82} viewBox="0 0 100 82">
    <rect x={5} y={5} width={90} height={72} rx={8} fill="none" stroke={color} strokeWidth={8} />
    <path d="M40 24 L64 41 L40 58 Z" fill={color} />
  </svg>
);

export const StepArrow: React.FC<P> = ({ size = 90, color = COLORS.white }) => (
  <svg width={size} height={size * 0.5} viewBox="0 0 100 50">
    <path
      d="M4 44 L34 44 L34 24 L62 24 L62 8 L88 8"
      fill="none"
      stroke={color}
      strokeWidth={6}
      strokeLinejoin="round"
    />
    <path d="M78 0 L92 8 L78 16" fill="none" stroke={color} strokeWidth={6} strokeLinejoin="round" />
  </svg>
);

export const GrowthArrow: React.FC<P> = ({ size = 90, color = COLORS.accent }) => (
  <svg width={size} height={size * 0.6} viewBox="0 0 100 60">
    <path
      d="M4 54 L28 34 L44 44 L80 10"
      fill="none"
      stroke={color}
      strokeWidth={7}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path d="M62 8 L84 6 L82 28" fill="none" stroke={color} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const MagnifierIcon: React.FC<P> = ({ size = 80, color = COLORS.accent }) => (
  <svg width={size} height={size} viewBox="0 0 100 100">
    <circle cx={58} cy={42} r={32} fill="none" stroke={color} strokeWidth={8} />
    <path d="M58 22 A20 20 0 0 1 78 42" fill="none" stroke={color} strokeWidth={7} strokeLinecap="round" />
    <path d="M34 66 L10 92" stroke={color} strokeWidth={10} strokeLinecap="round" />
  </svg>
);

export const ShieldIcon: React.FC<P & { inner?: string }> = ({
  size = 200,
  color = COLORS.dark,
  inner = COLORS.accent,
}) => (
  <svg width={size} height={size * 1.12} viewBox="0 0 100 112">
    <path
      d="M50 4 L94 18 L94 56 C94 82 74 100 50 108 C26 100 6 82 6 56 L6 18 Z"
      fill={color}
      stroke={inner}
      strokeWidth={3}
    />
    <g transform="translate(28 30) scale(0.44)">
      <path d="M22 14 L80 50 L22 86 L34 50 Z" fill={inner} stroke={inner} strokeWidth={6} strokeLinejoin="round" />
      <rect x={64} y={6} width={22} height={22} rx={4} fill={inner} />
    </g>
  </svg>
);

export const MoneyBag: React.FC<P> = ({ size = 80, color = COLORS.dark }) => (
  <svg width={size} height={size} viewBox="0 0 100 100">
    <path d="M36 6 L64 6 L56 22 L44 22 Z" fill={color} />
    <path
      d="M44 24 L56 24 C80 36 92 58 88 76 C85 90 72 96 50 96 C28 96 15 90 12 76 C8 58 20 36 44 24 Z"
      fill={color}
    />
    <text
      x={50}
      y={80}
      textAnchor="middle"
      fontFamily={FONT}
      fontWeight={800}
      fontSize={46}
      fill={COLORS.accent}
    >
      $
    </text>
  </svg>
);

export const HandCursor: React.FC<P & { pressed?: number }> = ({
  size = 70,
  color = COLORS.white,
  pressed = 0,
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 100 100"
    style={{ scale: `${1 - pressed * 0.12}` }}
  >
    <path
      d="M38 50 L38 14 C38 6 50 6 50 14 L50 44 L50 36 C50 28 62 28 62 36 L62 46 L62 40 C62 32 74 32 74 40 L74 50 L74 46 C74 38 86 38 86 46 L86 66 C86 84 76 94 60 94 L52 94 C40 94 34 88 26 76 L14 58 C10 50 20 44 26 50 Z"
      fill={color}
      stroke={COLORS.dark}
      strokeWidth={5}
      strokeLinejoin="round"
    />
  </svg>
);

export const PaperPlane: React.FC<P> = ({ size = 120, color = COLORS.dark }) => (
  <svg width={size} height={size} viewBox="0 0 100 100">
    <path d="M96 4 L4 44 L40 56 Z" fill={COLORS.accent} />
    <path d="M96 4 L40 56 L52 96 Z" fill={color} />
    <path d="M40 56 L46 76 L52 62 Z" fill={COLORS.accentDark} />
  </svg>
);

export const DollarCircle: React.FC<P> = ({ size = 70, color = COLORS.dark }) => (
  <svg width={size} height={size} viewBox="0 0 100 100">
    <circle cx={50} cy={50} r={48} fill={color} />
    <text x={50} y={68} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={52} fill={COLORS.white}>
      $
    </text>
  </svg>
);

/** Circular rotating text badge with brand mark (top-right of the cards). */
export const SpinBadge: React.FC<{ size?: number; rot?: number }> = ({
  size = 90,
  rot = 0,
}) => (
  <div
    style={{
      width: size,
      height: size,
      borderRadius: "50%",
      background: COLORS.darkCard,
      border: `3px solid ${COLORS.gray}`,
      boxShadow: "0 6px 20px rgba(0,0,0,0.4)",
      position: "relative",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
    }}
  >
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      style={{ position: "absolute", rotate: `${rot}deg` }}
    >
      <defs>
        <path id="badgeCircle" d="M50 50 m-38 0 a38 38 0 1 1 76 0 a38 38 0 1 1 -76 0" />
      </defs>
      <text fontFamily={FONT} fontSize={10} fontWeight={600} fill={COLORS.gray} letterSpacing={2}>
        <textPath href="#badgeCircle">CRIATIVOS • QUE • VENDEM • </textPath>
      </text>
    </svg>
    <BrandMark size={size * 0.42} color={COLORS.white} />
  </div>
);
