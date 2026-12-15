// Build do pacote StageKit. Lê src/icons.ts e gera tudo em dist/:
//
//   stagekit.css, stagekit.min.css   classes .sk-*
//   svg/<chave>.svg                  um arquivo por ícone
//   index.js, index.cjs, index.d.ts  dados e funções
//   react.js, react.cjs, react.d.ts  componente <StageIcon>
//
// Sem dependências: os ícones são dados, então o JavaScript de dist/ é
// escrito direto daqui. Requer Node 22.18+ (importa TypeScript direto).
//
//   node scripts/build.mjs [--copy-to <pasta>]
//
// --copy-to copia o CSS e os SVGs para outra pasta (ex.: public/ de um app).
import { cpSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { STAGE_ICONS, STAGE_ICON_CATEGORIES } from "../src/icons.ts";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const dist = join(root, "dist");

// ---------- validação ----------

const RESERVED = ["sm", "md", "lg", "xl", "silhouette", "item", "badge", "label"];
const FORBIDDEN = ["<text", "<image", "<filter", "Gradient", "<style", "url(", "href"];
const SVG_ROOT =
  '<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64"';
const categories = new Set(STAGE_ICON_CATEGORIES.map((category) => category.key));
const seen = new Set();

for (const icon of STAGE_ICONS) {
  const fail = (reason) => {
    throw new Error(`StageKit: ícone "${icon.key}": ${reason}`);
  };
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(icon.key)) fail("chave inválida");
  if (RESERVED.includes(icon.key)) fail("chave reservada pela lib");
  if (seen.has(icon.key)) fail("chave repetida");
  if (!categories.has(icon.category)) fail(`categoria desconhecida "${icon.category}"`);
  if (!icon.svg.startsWith(SVG_ROOT)) fail("raiz <svg> fora do padrão 64x64");
  const bad = FORBIDDEN.find((token) => icon.svg.includes(token));
  if (bad) fail(`SVG usa recurso proibido (${bad})`);
  seen.add(icon.key);
}

// ---------- CSS ----------

// Data URL enxuta: aspas simples no SVG, e só o que CSS exige fica escapado.
const cssDataUrl = (svg) =>
  "data:image/svg+xml," +
  encodeURIComponent(svg.replace(/"/g, "'"))
    .replace(/%20/g, " ")
    .replace(/%3D/g, "=")
    .replace(/%3A/g, ":")
    .replace(/%2F/g, "/")
    .replace(/%2C/g, ",");

const mask = "var(--sk-img) center / contain no-repeat";

// [seletor, declarações, comentário opcional]
const baseRules = [
  [
    ".sk",
    {
      "--sk-size": "48px",
      display: "inline-block",
      flex: "none",
      "inline-size": "var(--sk-size)",
      "block-size": "var(--sk-size)",
      background: mask,
      rotate: "var(--sk-rotate, 0deg)",
      "vertical-align": "middle",
    },
  ],
  [".sk-sm", { "--sk-size": "24px" }],
  [".sk-md", { "--sk-size": "36px" }],
  [".sk-lg", { "--sk-size": "72px" }],
  [".sk-xl", { "--sk-size": "128px" }],
  [
    ".sk-silhouette",
    { background: "currentColor", "-webkit-mask": mask, mask },
    "Silhueta de uma cor só: herda `color` do texto.",
  ],
  [
    ".sk-item",
    {
      position: "relative",
      display: "inline-flex",
      "flex-direction": "column",
      "align-items": "center",
      gap: "4px",
      font: "600 11px/1.2 system-ui, sans-serif",
      color: "#2b2f33",
    },
    "Item de planta: ícone + número + legenda.",
  ],
  [
    ".sk-badge",
    {
      position: "absolute",
      "inset-block-start": "-6px",
      "inset-inline-end": "-6px",
      "min-inline-size": "18px",
      "block-size": "18px",
      "padding-inline": "4px",
      "box-sizing": "border-box",
      "border-radius": "999px",
      background: "var(--sk-badge-bg, #2b2f33)",
      color: "var(--sk-badge-fg, #fff)",
      font: "700 10px/18px system-ui, sans-serif",
      "text-align": "center",
    },
  ],
  [".sk-label", { "max-inline-size": "96px", "text-align": "center" }],
];

const iconRules = STAGE_ICONS.map((icon) => [
  `.sk-${icon.key}`,
  { "--sk-img": `url("${cssDataUrl(icon.svg)}")` },
]);

const banner = `/* StageKit: componentes de palco em CSS (${STAGE_ICONS.length} ícones).
 * Arquivo gerado por scripts/build.mjs a partir de src/icons.ts. Não edite à mão.
 *
 * Uso:
 *   <i class="sk sk-bateria"></i>
 *   <i class="sk sk-lg sk-par-64" style="--sk-rotate:90deg"></i>
 *   <span class="sk-item"><i class="sk sk-microfone"></i><b class="sk-badge">5</b><span class="sk-label">Voz</span></span>
 */
`;

const pretty = (rules) =>
  rules
    .map(([selector, decls, comment]) => {
      const body = Object.entries(decls)
        .map(([prop, value]) => `  ${prop}: ${value};`)
        .join("\n");
      return `${comment ? `/* ${comment} */\n` : ""}${selector} {\n${body}\n}`;
    })
    .join("\n");

const minified = (rules) =>
  rules
    .map(
      ([selector, decls]) =>
        `${selector}{${Object.entries(decls)
          .map(([prop, value]) => `${prop}:${value}`)
          .join(";")}}`,
    )
    .join("");

const css = `${banner}${pretty(baseRules)}\n\n${pretty(iconRules)}\n`;
const cssMin = `/* StageKit */${minified([...baseRules, ...iconRules])}\n`;

// ---------- JavaScript ----------

const keys = STAGE_ICONS.map((icon) => icon.key);
const json = (value) => JSON.stringify(value, null, 2);

const indexBody = `const STAGE_ICONS = Object.freeze(${json(STAGE_ICONS)}.map(Object.freeze));

const STAGE_ICON_CATEGORIES = Object.freeze(${json(STAGE_ICON_CATEGORIES)}.map(Object.freeze));

const STAGE_ICON_KEYS = Object.freeze(STAGE_ICONS.map((icon) => icon.key));

const STAGE_ICON_SVG = Object.freeze(
  Object.fromEntries(STAGE_ICONS.map((icon) => [icon.key, icon.svg])),
);

function getStageIcon(key) {
  return STAGE_ICONS.find((icon) => icon.key === key);
}

function stageIconDataUrl(key) {
  const svg = STAGE_ICON_SVG[key];
  if (!svg) throw new Error('StageKit: ícone desconhecido "' + key + '"');
  return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
}
`;

const indexNames = [
  "STAGE_ICONS",
  "STAGE_ICON_CATEGORIES",
  "STAGE_ICON_KEYS",
  "STAGE_ICON_SVG",
  "getStageIcon",
  "stageIconDataUrl",
];

const header = "// StageKit: gerado por scripts/build.mjs. Não edite à mão.\n";
const indexEsm = `${header}${indexBody}\nexport { ${indexNames.join(", ")} };\n`;
const indexCjs = `${header}"use strict";\n${indexBody}\nmodule.exports = { ${indexNames.join(", ")} };\n`;

const indexTypes = `${header}export type StageIconKey =
${keys.map((key) => `  | "${key}"`).join("\n")};

export type StageIconCategory = ${STAGE_ICON_CATEGORIES.map((c) => `"${c.key}"`).join(" | ")};

export interface StageIcon {
  readonly key: StageIconKey;
  readonly label: string;
  readonly category: StageIconCategory;
  /** SVG completo, viewBox 64x64, vista de cima. */
  readonly svg: string;
}

export declare const STAGE_ICONS: readonly StageIcon[];
export declare const STAGE_ICON_CATEGORIES: readonly {
  readonly key: StageIconCategory;
  readonly label: string;
}[];
export declare const STAGE_ICON_KEYS: readonly StageIconKey[];
export declare const STAGE_ICON_SVG: Readonly<Record<StageIconKey, string>>;

export declare function getStageIcon(key: string): StageIcon | undefined;

/** Data URL do ícone, para <img>, CSS ou canvas. Lança erro se a chave não existir. */
export declare function stageIconDataUrl(key: StageIconKey): string;
`;

const reactBody = `function StageIcon(props) {
  const { name, size, rotate, silhouette = false, title, className, style, ...rest } = props;
  const classes = ["sk", "sk-" + name];
  if (silhouette) classes.push("sk-silhouette");
  if (className) classes.push(className);
  const vars = {};
  if (size != null) vars["--sk-size"] = typeof size === "number" ? size + "px" : size;
  if (rotate != null) vars["--sk-rotate"] = typeof rotate === "number" ? rotate + "deg" : rotate;
  return createElement("i", {
    role: "img",
    "aria-label": title ?? name,
    ...rest,
    className: classes.join(" "),
    style: { ...vars, ...style },
  });
}
`;

const reactEsm = `${header}import { createElement } from "react";\n\n${reactBody}\nexport { StageIcon };\n`;
const reactCjs = `${header}"use strict";\nconst { createElement } = require("react");\n\n${reactBody}\nmodule.exports = { StageIcon };\n`;

const reactTypes = `${header}import type { CSSProperties, HTMLAttributes, ReactElement } from "react";
import type { StageIconKey } from "./index";

export interface StageIconProps extends Omit<HTMLAttributes<HTMLElement>, "title"> {
  name: StageIconKey;
  /** Número vira px. Padrão da lib: 48px. */
  size?: number | string;
  /** Número vira graus. */
  rotate?: number | string;
  /** Desenha só a silhueta, na cor do texto. */
  silhouette?: boolean;
  /** Texto para leitores de tela. Padrão: a chave do ícone. */
  title?: string;
  className?: string;
  style?: CSSProperties;
}

/** Requer o CSS da lib carregado: import "<pacote>/stagekit.css". */
export declare function StageIcon(props: StageIconProps): ReactElement;
`;

// ---------- escrita ----------

rmSync(dist, { recursive: true, force: true });
mkdirSync(join(dist, "svg"), { recursive: true });

const files = {
  "stagekit.css": css,
  "stagekit.min.css": cssMin,
  "index.js": indexEsm,
  "index.cjs": indexCjs,
  "index.d.ts": indexTypes,
  "index.d.cts": indexTypes,
  "react.js": reactEsm,
  "react.cjs": reactCjs,
  "react.d.ts": reactTypes,
  "react.d.cts": reactTypes,
};
for (const [name, content] of Object.entries(files)) {
  writeFileSync(join(dist, name), content);
}
for (const icon of STAGE_ICONS) {
  writeFileSync(join(dist, "svg", `${icon.key}.svg`), icon.svg + "\n");
}

console.log(`StageKit: ${STAGE_ICONS.length} ícones em dist/`);

const copyFlag = process.argv.indexOf("--copy-to");
if (copyFlag !== -1) {
  const target = resolve(process.argv[copyFlag + 1] ?? "");
  if (!process.argv[copyFlag + 1]) throw new Error("--copy-to precisa de uma pasta");
  // Não apaga a pasta: só remove SVGs antigos, para não levar junto arquivo alheio.
  mkdirSync(target, { recursive: true });
  for (const file of readdirSync(target)) {
    if (file.endsWith(".svg")) rmSync(join(target, file));
  }
  cpSync(join(dist, "stagekit.css"), join(target, "stagekit.css"));
  cpSync(join(dist, "svg"), target, { recursive: true });
  console.log(`StageKit: CSS e SVGs copiados para ${target}`);
}
