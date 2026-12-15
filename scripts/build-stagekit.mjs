// Gera a lib CSS StageKit a partir de stagekit/icons.ts.
//
//   npm run stagekit
//
// Saída em public/stagekit/: stagekit.css (classes .sk-*) e um .svg por ícone.
// Requer Node 22.18+ (importa TypeScript direto).
import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { STAGE_ICONS } from "../stagekit/icons.ts";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const outDir = join(root, "public", "stagekit");

// Data URL enxuta: aspas simples no SVG, e só o que CSS exige fica escapado.
const dataUrl = (svg) =>
  "data:image/svg+xml," +
  encodeURIComponent(svg.replace(/"/g, "'"))
    .replace(/%20/g, " ")
    .replace(/%3D/g, "=")
    .replace(/%3A/g, ":")
    .replace(/%2F/g, "/")
    .replace(/%2C/g, ",");

const base = `/* StageKit: componentes de palco em CSS.
 * Gerado por scripts/build-stagekit.mjs a partir de stagekit/icons.ts.
 * Não edite à mão; rode "npm run stagekit".
 *
 * Uso:
 *   <i class="sk sk-bateria"></i>
 *   <i class="sk sk-lg sk-par-64" style="--sk-rotate:90deg"></i>
 *   <span class="sk-item"><i class="sk sk-microfone"></i><b class="sk-badge">5</b><span class="sk-label">Voz</span></span>
 */
.sk {
  --sk-size: 48px;
  display: inline-block;
  flex: none;
  inline-size: var(--sk-size);
  block-size: var(--sk-size);
  background: var(--sk-img) center / contain no-repeat;
  rotate: var(--sk-rotate, 0deg);
  vertical-align: middle;
}
.sk-sm { --sk-size: 24px; }
.sk-md { --sk-size: 36px; }
.sk-lg { --sk-size: 72px; }
.sk-xl { --sk-size: 128px; }

/* Silhueta de uma cor só: herda \`color\` do texto. */
.sk-silhouette {
  background: currentColor;
  -webkit-mask: var(--sk-img) center / contain no-repeat;
  mask: var(--sk-img) center / contain no-repeat;
}

/* Item de planta: ícone + número + legenda. */
.sk-item {
  position: relative;
  display: inline-flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  font: 600 11px/1.2 system-ui, sans-serif;
  color: #2b2f33;
}
.sk-badge {
  position: absolute;
  inset-block-start: -6px;
  inset-inline-end: -6px;
  min-inline-size: 18px;
  block-size: 18px;
  padding-inline: 4px;
  box-sizing: border-box;
  border-radius: 999px;
  background: var(--sk-badge-bg, #2b2f33);
  color: var(--sk-badge-fg, #fff);
  font: 700 10px/18px system-ui, sans-serif;
  text-align: center;
}
.sk-label {
  max-inline-size: 96px;
  text-align: center;
}
`;

const reserved = new Set(["sm", "md", "lg", "xl", "silhouette", "item", "badge", "label"]);
const seen = new Set();
for (const icon of STAGE_ICONS) {
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(icon.key)) throw new Error(`chave inválida: ${icon.key}`);
  if (reserved.has(icon.key)) throw new Error(`chave reservada: ${icon.key}`);
  if (seen.has(icon.key)) throw new Error(`chave repetida: ${icon.key}`);
  seen.add(icon.key);
}

mkdirSync(outDir, { recursive: true });
for (const file of readdirSync(outDir)) {
  if (file.endsWith(".svg")) rmSync(join(outDir, file));
}

const rules = STAGE_ICONS.map(
  (icon) => `.sk-${icon.key} { --sk-img: url("${dataUrl(icon.svg)}"); }`,
).join("\n");

writeFileSync(join(outDir, "stagekit.css"), `${base}\n${rules}\n`);
for (const icon of STAGE_ICONS) {
  writeFileSync(join(outDir, `${icon.key}.svg`), icon.svg + "\n");
}

console.log(`StageKit: ${STAGE_ICONS.length} ícones em public/stagekit/`);
