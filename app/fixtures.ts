// Figuras vetoriais dos equipamentos (vista lateral, luz para a direita,
// garra em cima). SVG puro: vira data URL no Konva e no canvas de export,
// então nada de <image>, filtros ou CSS variables aqui.
const S = "#0f172a"; // contorno
const BODY = "#374151";
const DARK = "#1f2937";
const METAL = "#9ca3af";
const AMBER = "#fbbf24";
const GLASS = "#bae6fd";
const LED = ["#ef4444", "#22c55e", "#3b82f6", "#f59e0b", "#06b6d4", "#a78bfa"];

const svg = (body: string) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64" stroke-linejoin="round" stroke-linecap="round">${body}</svg>`;

// Garra (gancho que abraça a vara) + haste do yoke até o pivô do corpo.
const clamp = (x: number, pivotY: number) =>
  `<path d="M${x - 5} 13v-5a5 5 0 0 1 10 0v5" fill="none" stroke="${S}" stroke-width="2.5"/>` +
  `<rect x="${x - 2}" y="12" width="4" height="${pivotY - 12}" fill="#6b7280" stroke="${S}" stroke-width="1"/>`;

const pivot = (x: number, y: number) =>
  `<circle cx="${x}" cy="${y}" r="2.5" fill="${METAL}" stroke="${S}" stroke-width="1"/>`;

const dots = (points: number[][], r: number) =>
  points
    .map(
      ([cx, cy], i) =>
        `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${LED[i % LED.length]}"/>`,
    )
    .join("");

// PAR 64: lata longa de fundo arredondado, nervuras e porta-gelatina na boca.
const PAR_64 = svg(
  clamp(28, 38) +
    `<path d="M18 26H48V50H18Q8 50 8 38Q8 26 18 26Z" fill="${BODY}" stroke="${S}" stroke-width="2"/>` +
    `<path d="M22 27V49M28 27V49M34 27V49" stroke="${DARK}" stroke-width="1.5"/>` +
    `<rect x="48" y="22" width="5" height="32" rx="1" fill="${DARK}" stroke="${S}" stroke-width="2"/>` +
    `<ellipse cx="55" cy="38" rx="2.5" ry="11" fill="${AMBER}" stroke="${S}" stroke-width="1"/>` +
    pivot(28, 38),
);

// PAR LED: lata curta e chata, face com matriz de LEDs, yoke duplo.
const PAR_LED = svg(
  clamp(27, 39) +
    `<path d="M27 39L13 59M7 59H21" fill="none" stroke="${S}" stroke-width="2.5"/>` +
    `<rect x="17" y="26" width="24" height="26" rx="3" fill="${BODY}" stroke="${S}" stroke-width="2"/>` +
    `<ellipse cx="46" cy="39" rx="10" ry="16" fill="${DARK}" stroke="${S}" stroke-width="2"/>` +
    dots(
      [
        [44, 29],
        [49, 31],
        [41, 37],
        [46, 39],
        [51, 41],
        [43, 47],
        [48, 49],
      ],
      2.2,
    ) +
    pivot(27, 39),
);

// Fresnel: caixa quadrada, lente de anéis concêntricos, barn doors abertas.
const FRESNEL = svg(
  clamp(27, 38) +
    `<rect x="12" y="24" width="28" height="28" rx="2" fill="${BODY}" stroke="${S}" stroke-width="2"/>` +
    `<path d="M16 29H25M16 33H25M16 37H25" stroke="${DARK}" stroke-width="1.5"/>` +
    `<rect x="40" y="25" width="5" height="26" fill="${DARK}" stroke="${S}" stroke-width="2"/>` +
    `<path d="M45 25L59 15M45 51L59 61" stroke="${S}" stroke-width="3.5"/>` +
    `<ellipse cx="48" cy="38" rx="5.5" ry="12" fill="${GLASS}" stroke="${S}" stroke-width="1.5"/>` +
    `<ellipse cx="48" cy="38" rx="3.6" ry="8" fill="none" stroke="#0369a1" stroke-width="1"/>` +
    `<ellipse cx="48" cy="38" rx="1.7" ry="4" fill="none" stroke="#0369a1" stroke-width="1"/>` +
    pivot(27, 38),
);

// Elipsoidal: canhão longo e fino, carcaça da lâmpada inclinada, facas no meio.
const ELIPSOIDAL = svg(
  clamp(40, 38) +
    `<g transform="rotate(-28 18 38)"><rect x="3" y="28" width="20" height="20" rx="4" fill="${DARK}" stroke="${S}" stroke-width="2"/><path d="M8 32V44M13 32V44" stroke="${BODY}" stroke-width="1.5"/></g>` +
    `<rect x="22" y="32" width="34" height="12" fill="${BODY}" stroke="${S}" stroke-width="2"/>` +
    `<path d="M29 28V20M29 48V56M25 21H33M25 55H33" stroke="${S}" stroke-width="2.5"/>` +
    `<rect x="26" y="28" width="6" height="20" rx="1" fill="${DARK}" stroke="${S}" stroke-width="2"/>` +
    `<rect x="53" y="29" width="7" height="18" rx="1" fill="${DARK}" stroke="${S}" stroke-width="2"/>` +
    `<ellipse cx="61" cy="38" rx="1.5" ry="7" fill="${AMBER}" stroke="${S}" stroke-width="1"/>` +
    pivot(40, 38),
);

// Genérico: refletor em sino com cone de luz.
const SPOT = svg(
  `<path d="M45 26L63 16V60L45 50Z" fill="${AMBER}" opacity="0.4"/>` +
    clamp(22, 38) +
    `<path d="M14 30H28L45 24V52L28 46H14Q10 46 10 42V34Q10 30 14 30Z" fill="${BODY}" stroke="${S}" stroke-width="2"/>` +
    `<path d="M28 30V46" stroke="${DARK}" stroke-width="1.5"/>` +
    pivot(22, 38),
);

// Wash: cabeça móvel arredondada entre dois braços, sobre base.
const WASH = svg(
  `<rect x="13" y="50" width="38" height="9" rx="2" fill="${DARK}" stroke="${S}" stroke-width="2"/>` +
    `<rect x="14" y="22" width="7" height="29" rx="2" fill="${BODY}" stroke="${S}" stroke-width="2"/>` +
    `<rect x="43" y="22" width="7" height="29" rx="2" fill="${BODY}" stroke="${S}" stroke-width="2"/>` +
    `<rect x="20" y="6" width="24" height="34" rx="11" fill="${BODY}" stroke="${S}" stroke-width="2"/>` +
    `<circle cx="32" cy="19" r="9" fill="#7c3aed" stroke="${S}" stroke-width="1.5"/>` +
    [
      [32, 19],
      [27.5, 16],
      [36.5, 16],
      [27.5, 22],
      [36.5, 22],
      [32, 13],
      [32, 25],
    ]
      .map(([cx, cy]) => `<circle cx="${cx}" cy="${cy}" r="1.6" fill="#fff"/>`)
      .join("") +
    pivot(17.5, 34) +
    pivot(46.5, 34),
);

// Strobo: caixa larga com tubo branco e raios.
const STROBE = svg(
  clamp(32, 24) +
    `<rect x="5" y="22" width="54" height="24" rx="3" fill="${DARK}" stroke="${S}" stroke-width="2"/>` +
    `<rect x="9" y="26" width="46" height="16" rx="1" fill="#e2e8f0" stroke="${S}" stroke-width="1"/>` +
    `<rect x="13" y="32" width="38" height="4" rx="2" fill="#fff" stroke="${S}" stroke-width="1"/>` +
    `<path d="M16 50L12 59M32 50V60M48 50L52 59" stroke="${AMBER}" stroke-width="3"/>`,
);

// Barra LED: barra comprida com células coloridas e dois suportes.
const LED_BAR = svg(
  clamp(14, 30) +
    clamp(50, 30) +
    `<rect x="3" y="28" width="58" height="16" rx="2" fill="${DARK}" stroke="${S}" stroke-width="2"/>` +
    LED.map(
      (color, i) =>
        `<rect x="${7 + i * 8.6}" y="32" width="6.5" height="8" rx="1" fill="${color}"/>`,
    ).join(""),
);

// Set light (open face): caixa com refletor aberto, lâmpada tubular e barn doors.
const SET_LIGHT = svg(
  clamp(27, 37) +
    `<rect x="16" y="22" width="22" height="30" rx="2" fill="${BODY}" stroke="${S}" stroke-width="2"/>` +
    `<path d="M20 27H30M20 31H30" stroke="${DARK}" stroke-width="1.5"/>` +
    `<path d="M38 22L48 18V56L38 52Z" fill="#d1d5db" stroke="${S}" stroke-width="2"/>` +
    `<rect x="41.5" y="27" width="3.5" height="20" rx="1.75" fill="${AMBER}" stroke="${S}" stroke-width="1"/>` +
    `<path d="M48 18L60 9M48 56L60 63" stroke="${S}" stroke-width="3.5"/>` +
    `<path d="M48 22L59 20V54L48 52" fill="none" stroke="${S}" stroke-width="1.5"/>` +
    pivot(27, 37),
);

// Máquina de fumaça: caixa com alça e bico, nuvem saindo.
const FOG = svg(
  `<g fill="#cbd5e1" stroke="#94a3b8" stroke-width="1"><circle cx="50" cy="27" r="6"/><circle cx="57" cy="34" r="6"/><circle cx="58" cy="22" r="5.5"/><circle cx="52" cy="15" r="4.5"/></g>` +
    `<path d="M13 34V27H33V34" fill="none" stroke="${S}" stroke-width="3"/>` +
    `<rect x="10" y="54" width="7" height="4" fill="${S}"/><rect x="31" y="54" width="7" height="4" fill="${S}"/>` +
    `<rect x="42" y="40" width="8" height="7" fill="${DARK}" stroke="${S}" stroke-width="2"/>` +
    `<rect x="6" y="34" width="36" height="20" rx="3" fill="${BODY}" stroke="${S}" stroke-width="2"/>` +
    `<path d="M11 40H22M11 44H22M11 48H22" stroke="${DARK}" stroke-width="1.5"/>` +
    `<circle cx="33" cy="44" r="3" fill="#ef4444" stroke="${S}" stroke-width="1"/>`,
);

// Vara: treliça de dois tubos com diagonais.
const VARA = svg(
  `<path d="M3 39L12.5 25L22 39L31.5 25L41 39L50.5 25L60 39" fill="none" stroke="#64748b" stroke-width="2.5"/>` +
    `<rect x="2" y="21" width="60" height="5" rx="2.5" fill="${DARK}" stroke="${S}" stroke-width="1.5"/>` +
    `<rect x="2" y="38" width="60" height="5" rx="2.5" fill="${DARK}" stroke="${S}" stroke-width="1.5"/>`,
);

export const ICONS = {
  parled: PAR_LED,
  spot: SPOT,
  wash: WASH,
  strobe: STROBE,
  fresnel: FRESNEL,
  vara: VARA,
  ledbar: LED_BAR,
  fog: FOG,
  // Chaves antigas (apontavam para arquivos em /public); mantidas para
  // mapas salvos continuarem abrindo.
  elipsoidal_icon: ELIPSOIDAL,
  fresnel_icon: FRESNEL,
  led_bar_icon: LED_BAR,
  par_64_icon: PAR_64,
  par_led_icon: PAR_LED,
  set_light_icon: SET_LIGHT,
  smoke_machine_icon: FOG,
};

export const FIXTURES = [
  {
    id: "foco_recortado_mascaras",
    name: 'Foco Recortado "Mascaras" (Elipsoidal)',
    powerW: 750,
    icon: "elipsoidal_icon",
    modes: ["1ch"],
    defaultMode: "1ch",
  },

  {
    id: "luz_generica",
    name: "generico",
    powerW: 250,
    icon: "spot",
    modes: ["1ch"],
    defaultMode: "1ch",
  },
  {
    id: "par_led",
    name: "PAR LED",
    powerW: 180,
    icon: "parled",
    modes: ["3ch", "7ch"],
    defaultMode: "7ch",
  },
  {
    id: "fumaca_fog",
    name: "Fumaça (Fog)",
    powerW: 1000,
    icon: "fog",
    modes: ["1ch"],
    defaultMode: "1ch",
  },
  {
    id: "vara",
    name: "Vara de luz",
    powerW: 0,
    icon: "vara",
    modes: [],
    defaultMode: "",
  },
  // New fixtures from public folder images
  {
    id: "elipsoidal_light",
    name: "Luz Elipsoidal",
    powerW: 750,
    icon: "elipsoidal_icon",
    modes: ["1ch"],
    defaultMode: "1ch",
  },
  {
    id: "fresnel_light",
    name: "Luz Fresnel",
    powerW: 650,
    icon: "fresnel_icon",
    modes: ["1ch"],
    defaultMode: "1ch",
  },
  {
    id: "led_bar_fixture",
    name: "Barra LED",
    powerW: 150,
    icon: "led_bar_icon",
    modes: ["3ch", "6ch", "12ch"],
    defaultMode: "12ch",
  },
  {
    id: "par_64_fixture",
    name: "PAR 64",
    powerW: 1000,
    icon: "par_64_icon",
    modes: ["1ch"],
    defaultMode: "1ch",
  },
  {
    id: "par_led_file_fixture",
    name: "PAR LED (Arquivo)",
    powerW: 180,
    icon: "par_led_icon",
    modes: ["3ch", "7ch"],
    defaultMode: "7ch",
  },
  {
    id: "set_light_fixture",
    name: "Luz de Set",
    powerW: 300,
    icon: "set_light_icon",
    modes: ["1ch"],
    defaultMode: "1ch",
  },
  {
    id: "smoke_machine_file_fixture",
    name: "Máquina de Fumaça",
    powerW: 1500,
    icon: "smoke_machine_icon",
    modes: ["1ch"],
    defaultMode: "1ch",
  },
];
