// Testa a fonte e o que o build gerou. Rode com `npm test` (faz o build antes).
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { STAGE_ICONS } from "../src/icons.ts";
import * as esm from "../dist/index.js";
import { StageIcon } from "../dist/react.js";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const require = createRequire(import.meta.url);

// Catálogo público. Mudar esta lista é mudar a API da lib.
const CATALOG = [
  "par-64", "par-led", "fresnel", "elipsoidal", "spot", "moving-head", "strobo",
  "barra-led", "set-light", "ribalta", "pc", "canhao", "mini-brut", "laser", "ciclorama",
  "moving-spot", "moving-wash", "moving-beam",
  "trelica", "tripe", "arara", "mesa-luz", "dimmer", "maquina-fumaca", "ponto-energia",
  "talha", "caixa-sinal",
  "bateria", "guitarra", "baixo", "amplificador", "teclado", "microfone", "monitor",
  "caixa-pa", "cabine-dj", "pulpito", "line-array", "subwoofer", "in-ear", "direct-box",
  "percussao", "musico",
  "violao", "cavaquinho", "violino", "violoncelo", "contrabaixo", "harpa",
  "piano-cauda", "piano-armario", "acordeon", "saxofone", "trompete", "trombone",
  "flauta", "clarinete", "cajon", "pandeiro", "surdo", "triangulo",
  "bateria-eletronica", "marimba", "estante-partitura",
  "viola", "oboe", "corne-ingles", "fagote", "contrafagote", "flautim", "clarone",
  "trompa", "tuba", "timpanos", "bumbo-sinfonico", "pratos", "caixa-clara",
  "glockenspiel", "vibrafone", "sinos-tubulares", "celesta",
];

test("catálogo tem exatamente as chaves públicas", () => {
  assert.deepEqual(STAGE_ICONS.map((icon) => icon.key).sort(), [...CATALOG].sort());
});

test("cada SVG é vetor puro em viewBox 64x64", () => {
  for (const icon of STAGE_ICONS) {
    assert.match(icon.svg, /^<svg xmlns="http:\/\/www\.w3\.org\/2000\/svg" width="64" height="64" viewBox="0 0 64 64"/, icon.key);
    assert.ok(icon.svg.endsWith("</svg>"), icon.key);
    for (const token of ["<text", "<image", "<filter", "Gradient", "<style", "url(", "href"]) {
      assert.ok(!icon.svg.includes(token), `${icon.key} usa ${token}`);
    }
    assert.ok(!/NaN|undefined/.test(icon.svg), `${icon.key} tem valor quebrado`);
  }
});

test("CSS tem uma classe por ícone, nas duas versões", () => {
  for (const file of ["stagekit.css", "stagekit.min.css"]) {
    const css = readFileSync(join(root, "dist", file), "utf8");
    for (const key of CATALOG) {
      assert.ok(css.includes(`.sk-${key}`), `${file} sem .sk-${key}`);
    }
    assert.equal(css.match(/--sk-img:\s?url\(/g).length, CATALOG.length, file);
  }
});

test("arquivo .svg de cada ícone bate com a fonte", () => {
  for (const icon of STAGE_ICONS) {
    const file = join(root, "dist", "svg", `${icon.key}.svg`);
    assert.ok(existsSync(file), icon.key);
    assert.equal(readFileSync(file, "utf8").trim(), icon.svg);
  }
});

test("entrada ESM expõe os mesmos desenhos da fonte", () => {
  assert.deepEqual([...esm.STAGE_ICON_KEYS], STAGE_ICONS.map((icon) => icon.key));
  for (const icon of STAGE_ICONS) {
    assert.equal(esm.STAGE_ICON_SVG[icon.key], icon.svg);
    assert.equal(esm.getStageIcon(icon.key).label, icon.label);
  }
  assert.equal(esm.getStageIcon("nao-existe"), undefined);
});

test("stageIconDataUrl devolve o SVG e recusa chave desconhecida", () => {
  const url = esm.stageIconDataUrl("bateria");
  const prefix = "data:image/svg+xml;charset=utf-8,";
  assert.ok(url.startsWith(prefix));
  assert.equal(decodeURIComponent(url.slice(prefix.length)), esm.STAGE_ICON_SVG.bateria);
  assert.throws(() => esm.stageIconDataUrl("nao-existe"), /desconhecido/);
});

test("entrada CommonJS é equivalente à ESM", () => {
  const cjs = require("../dist/index.cjs");
  assert.deepEqual(Object.keys(cjs).sort(), Object.keys(esm).sort());
  assert.deepEqual(cjs.STAGE_ICON_SVG, { ...esm.STAGE_ICON_SVG });
});

test("<StageIcon> monta classes, variáveis e rótulo", () => {
  const el = StageIcon({ name: "par-64", size: 72, rotate: 90, silhouette: true, className: "x" });
  assert.equal(el.type, "i");
  assert.equal(el.props.className, "sk sk-par-64 sk-silhouette x");
  assert.deepEqual(el.props.style, { "--sk-size": "72px", "--sk-rotate": "90deg" });
  assert.equal(el.props.role, "img");
  assert.equal(el.props["aria-label"], "par-64");
  assert.equal(StageIcon({ name: "bateria", title: "Bateria" }).props["aria-label"], "Bateria");
});

test("README lista todos os ícones", () => {
  const readme = readFileSync(join(root, "README.md"), "utf8");
  for (const key of CATALOG) {
    assert.ok(readme.includes(`\`sk-${key}\``), `README sem sk-${key}`);
  }
});
