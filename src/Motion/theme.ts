import { continueRender, delayRender } from "remotion";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/700.css";
import "@fontsource/inter/800.css";
import "@fontsource/instrument-serif/400-italic.css";

export const W = 1080;
export const H = 1920;
export const FPS = 30;

export const C = {
  black: "#0b0b0b",
  light: "#f0f3f0",
  lime: "#d0f85d",
  white: "#ffffff",
};

export const SANS = "'Inter', sans-serif";
export const SERIF = "'Instrument Serif', serif";

export type Tone = "dark" | "light" | "lime";

export const tone = (t: Tone) => {
  if (t === "dark") {
    return {
      bg: C.black,
      grid: "rgba(255,255,255,0.035)",
      glow: "rgba(208,248,93,0.16)",
      phrase: "#8c8c8c",
      big: C.white,
      italic: C.lime,
    };
  }
  if (t === "light") {
    return {
      bg: C.light,
      grid: "rgba(0,0,0,0.045)",
      glow: "rgba(208,248,93,0.55)",
      phrase: "#7c7f7c",
      big: C.black,
      italic: "#1c1c1c",
    };
  }
  return {
    bg: C.lime,
    grid: "rgba(0,0,0,0.06)",
    glow: "rgba(255,255,255,0.5)",
    phrase: "#56652a",
    big: C.black,
    italic: C.black,
  };
};

// make sure every weight/style is loaded before a frame is captured
if (typeof document !== "undefined") {
  const handle = delayRender("Loading fonts");
  Promise.all(
    [
      "400 40px Inter",
      "500 40px Inter",
      "700 40px Inter",
      "800 40px Inter",
      "italic 400 40px 'Instrument Serif'",
    ].map((f) => document.fonts.load(f, "aãçé")),
  ).then(() => continueRender(handle), () => continueRender(handle));
}
