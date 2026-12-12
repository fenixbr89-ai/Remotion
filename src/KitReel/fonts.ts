import { continueRender, delayRender, staticFile } from "remotion";

const weights: [string, string][] = [
  ["500", "Medium"],
  ["600", "SemiBold"],
  ["700", "Bold"],
  ["800", "ExtraBold"],
  ["900", "Black"],
];

let started = false;

export const ensureFonts = () => {
  if (started || typeof document === "undefined") return;
  started = true;
  const handle = delayRender("Carregando Inter");
  Promise.all(
    weights.map(([weight, name]) =>
      new FontFace("KitInter", `url(${staticFile(`fonts/Inter-${name}.otf`)})`, {
        weight,
      })
        .load()
        .then((f) => document.fonts.add(f)),
    ),
  )
    .then(() => continueRender(handle))
    .catch((err) => {
      console.error(err);
      continueRender(handle);
    });
};
