// Gera uma imagem por cena (no momento de "pose") para aprovação.
// Uso: node scripts/keyframes.mjs <CompositionId> <pasta-saida>
import { bundle } from "@remotion/bundler";
import { renderStill, selectComposition } from "@remotion/renderer";
import path from "node:path";
import fs from "node:fs";

const [id = "DriverShoppingMoto", saida = "out/keyframes"] = process.argv.slice(2);
const browserExecutable = process.env.REMOTION_BROWSER || undefined;
fs.mkdirSync(saida, { recursive: true });

const serveUrl = await bundle({ entryPoint: path.resolve("src/index.ts") });
const comp = await selectComposition({ serveUrl, id, browserExecutable });

// Tempos de pose expostos pela composição via window (calculados abaixo)
const mod = await import(path.resolve("scripts/poses.json"), { with: { type: "json" } }).catch(() => null);
const poses = mod?.default?.[id];
if (!poses) throw new Error(`Defina as poses de ${id} em scripts/poses.json`);

for (const [i, frame] of poses.entries()) {
  const out = path.join(saida, `${String(i + 1).padStart(2, "0")}_c${String(i + 1).padStart(2, "0")}.png`);
  await renderStill({ composition: comp, serveUrl, frame, output: out, browserExecutable });
  console.log(out, "frame", frame);
}
