// StageKit: ícones de componentes de palco em vista de cima (planta).
//
// Fonte única dos desenhos. `scripts/build.mjs` lê este arquivo e gera em
// dist/ o CSS, um .svg por ícone, o JavaScript e os tipos.
//
// Convenções:
// - viewBox 64x64, plateia para baixo: luz aponta para baixo, músico olha
//   para baixo.
// - Iluminação: contorno vermelho e preenchimento rosado (como em planta de
//   luz). Estrutura e backline: contorno grafite, cinzas, um detalhe vermelho.
// - SVG puro, sem <image>, filtros ou CSS variables: os desenhos viram data
//   URL no CSS, no canvas do palco e no export.

export type StageIconCategory = "luz" | "estrutura" | "palco";

export interface StageIcon {
  key: string;
  label: string;
  category: StageIconCategory;
  svg: string;
}

const INK = "#2b2f33";
const L = "#f3f4f6";
const M = "#d1d5db";
const D = "#6b7280";
const RED = "#e11d48";
const ROSE = "#ffe4e6";
const WHITE = "#ffffff";

const svg = (body: string) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64" fill="none" stroke-linejoin="round" stroke-linecap="round">${body}</svg>`;

const paint = (fill: string, stroke: string, width = 2) =>
  `fill="${fill}" stroke="${stroke}" stroke-width="${width}"`;

const LIGHT = paint(ROSE, RED);
const GEAR = paint(L, INK);
const GEAR_M = paint(M, INK);
const GEAR_D = paint(D, INK);

const rect = (x: number, y: number, w: number, h: number, rx: number, p: string) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" ${p}/>`;

const circle = (cx: number, cy: number, r: number, p: string) =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" ${p}/>`;

const path = (d: string, p: string) => `<path d="${d}" ${p}/>`;

const stroke = (color: string, width: number) =>
  `fill="none" stroke="${color}" stroke-width="${width}"`;

const dot = (cx: number, cy: number, r: number, color: string) =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${color}"/>`;

// Yoke visto de cima: barra que atravessa o corpo, com a garra no centro.
const yoke = (y: number, x1: number, x2: number) =>
  rect(x1, y, x2 - x1, 4, 2, paint(D, INK, 1.5)) +
  rect(29, y - 2, 6, 8, 1.5, paint(INK, INK, 1));

// ---------- Iluminação ----------

const par64 = svg(
  path("M22 13Q22 6 32 6Q42 6 42 13V46H22Z", LIGHT) +
    path("M22 34H42M22 40H42", stroke(RED, 1.2)) +
    rect(19, 46, 26, 7, 1.5, LIGHT) +
    path("M23 49.5H41", stroke(RED, 1.2)) +
    yoke(22, 15, 49),
);

const parLed = svg(
  rect(19, 16, 26, 26, 6, LIGHT) +
    path("M24 16V12H40V16", stroke(RED, 2)) +
    rect(16, 41, 32, 9, 3, LIGHT) +
    [22, 28.7, 35.3, 42].map((x) => dot(x, 45.5, 1.8, RED)).join("") +
    yoke(26, 12, 52),
);

const fresnel = svg(
  path("M21 43L9 57M43 43L55 57", stroke(RED, 3.5)) +
    rect(18, 10, 28, 28, 3, LIGHT) +
    path("M23 15H41M23 19H41", stroke(RED, 1.2)) +
    rect(20, 38, 24, 6, 1, LIGHT) +
    path("M22 44Q32 53 42 44Z", paint(WHITE, RED, 1.5)) +
    path("M26 45.5Q32 50 38 45.5", stroke(RED, 1)) +
    yoke(24, 12, 52),
);

const ellipsoidal = svg(
  path("M26 29L16 25M38 29L48 25M26 34L17 35M38 34L47 35", stroke(RED, 2.5)) +
    rect(21, 5, 22, 17, 5, LIGHT) +
    path("M26 10H38M26 14H38", stroke(RED, 1.2)) +
    rect(26, 22, 12, 28, 1, LIGHT) +
    rect(23, 48, 18, 8, 1.5, LIGHT) +
    path("M26 52H38", stroke(RED, 1.2)) +
    yoke(40, 18, 46),
);

const spot = svg(
  path("M26 8H38Q40 8 40 10V24L48 48H16L24 24V10Q24 8 26 8Z", LIGHT) +
    path("M24 24H40", stroke(RED, 1.2)) +
    rect(14, 48, 36, 6, 2, LIGHT) +
    yoke(16, 17, 47),
);

const movingHead = svg(
  rect(11, 11, 42, 42, 7, LIGHT) +
    rect(13, 20, 8, 24, 3, paint(D, INK, 1.5)) +
    rect(43, 20, 8, 24, 3, paint(D, INK, 1.5)) +
    circle(32, 32, 14, LIGHT) +
    circle(32, 32, 8, paint(WHITE, RED, 1.5)) +
    dot(32, 32, 2.5, RED),
);

const strobe = svg(
  rect(27, 11, 10, 10, 2, paint(D, INK, 1.5)) +
    rect(5, 19, 54, 26, 4, LIGHT) +
    rect(10, 24, 44, 16, 2, paint(WHITE, RED, 1.5)) +
    path("M35 25L25 33H31L28 39L39 31H33Z", paint(RED, RED, 1)),
);

const ledBar = svg(
  rect(11, 17, 7, 8, 1.5, paint(D, INK, 1.5)) +
    rect(46, 17, 7, 8, 1.5, paint(D, INK, 1.5)) +
    rect(3, 23, 58, 18, 4, LIGHT) +
    [0, 1, 2, 3, 4, 5]
      .map((i) => circle(11 + i * 8.4, 32, 3, paint(WHITE, RED, 1.5)))
      .join(""),
);

const setLight = svg(
  path("M16 40L11 55H53L48 40Z", paint(ROSE, RED, 1.5)) +
    path("M15 39L5 50M49 39L59 50", stroke(RED, 3.5)) +
    rect(15, 12, 34, 22, 3, LIGHT) +
    path("M21 17H43M21 21H43", stroke(RED, 1.2)) +
    rect(13, 34, 38, 6, 1, LIGHT) +
    path("M21 37H43", stroke(INK, 2)) +
    yoke(24, 10, 54),
);

// Ribalta: calha de chão com compartimentos quadrados, uma lâmpada em cada.
const footlights = svg(
  rect(3, 20, 58, 24, 3, LIGHT) +
    path("M14.6 20V44M26.2 20V44M37.8 20V44M49.4 20V44", stroke(RED, 1.5)) +
    [0, 1, 2, 3, 4]
      .map((i) => circle(8.8 + i * 11.6, 32, 3.6, paint(WHITE, RED, 1.5)))
      .join("") +
    path("M3 48H61", stroke(RED, 2.5)),
);

// PC (plano-convexo): corpo de fresnel, lente lisa e sem bandeiras.
const planoConvex = svg(
  rect(18, 10, 28, 28, 3, LIGHT) +
    path("M23 15H41M23 19H41", stroke(RED, 1.2)) +
    rect(20, 38, 24, 6, 1, LIGHT) +
    path("M22 44Q32 57 42 44Z", paint(WHITE, RED, 1.5)) +
    yoke(24, 12, 52),
);

// Canhão seguidor: tubo longo sobre pedestal, com alça de operação.
const followSpot = svg(
  path("M32 26L13 41M32 26L51 41", stroke(INK, 2.5)) +
    dot(13, 41, 2.2, INK) +
    dot(51, 41, 2.2, INK) +
    path("M40 20H47V30H40", stroke(RED, 2)) +
    rect(24, 4, 16, 42, 3, LIGHT) +
    path("M24 11H40M24 15H40", stroke(RED, 1.2)) +
    rect(21, 46, 22, 11, 2, LIGHT) +
    path("M25 51.5H39", stroke(RED, 1.2)),
);

// Mini brut: caixa com quatro lâmpadas.
const blinder = svg(
  rect(27, 5, 10, 9, 2, paint(D, INK, 1.5)) +
    rect(8, 12, 48, 40, 4, LIGHT) +
    [
      [21, 23],
      [43, 23],
      [21, 41],
      [43, 41],
    ]
      .map(([x, y]) => circle(x, y, 7.5, paint(WHITE, RED, 1.5)) + dot(x, y, 2, RED))
      .join(""),
);

const laser = svg(
  path("M32 35V59M30 35L17 57M34 35L47 57", stroke(RED, 2)) +
    rect(14, 7, 36, 26, 4, LIGHT) +
    path("M19 13H33M19 17H29", stroke(RED, 1.2)) +
    dot(43, 15, 2.4, RED) +
    rect(25, 29, 14, 7, 1.5, paint(WHITE, RED, 1.5)),
);

// Ciclorama: calha larga e assimétrica com lâmpada linear.
const cycLight = svg(
  yoke(9, 16, 48) +
    path("M12 13H52L60 47H4Z", LIGHT) +
    rect(15, 20, 34, 8, 4, paint(WHITE, RED, 1.5)) +
    path("M8 37H56M6.5 42H57.5", stroke(RED, 1.2)),
);

// Movings: mesma base e garfo, a lente diz qual é.
const movingBase =
  rect(11, 11, 42, 42, 7, LIGHT) +
  rect(13, 20, 8, 24, 3, paint(D, INK, 1.5)) +
  rect(43, 20, 8, 24, 3, paint(D, INK, 1.5)) +
  circle(32, 32, 14, LIGHT);

// Spot: lente média com anel de gobo.
const movingSpot = svg(
  movingBase +
    circle(32, 32, 9, paint(WHITE, RED, 1.5)) +
    circle(32, 32, 4.5, stroke(RED, 1.5)),
);

// Wash: lente grande coberta de LEDs.
const movingWash = svg(
  movingBase +
    circle(32, 32, 11, paint(WHITE, RED, 1.5)) +
    [
      [32, 32],
      [32, 25],
      [32, 39],
      [26, 28.5],
      [38, 28.5],
      [26, 35.5],
      [38, 35.5],
    ]
      .map(([x, y]) => dot(x, y, 2, RED))
      .join(""),
);

// Beam: lente pequena e cheia, facho fechado.
const movingBeam = svg(
  movingBase + circle(32, 32, 9.5, stroke(RED, 1.5)) + circle(32, 32, 5, paint(RED, RED, 1)),
);

// ---------- Estrutura ----------

const truss = svg(
  path("M6 41L14.3 23L22.7 41L31 23L39.3 41L47.7 23L56 41", stroke(D, 2.5)) +
    rect(2, 19, 60, 5, 2.5, GEAR) +
    rect(2, 40, 60, 5, 2.5, GEAR) +
    rect(2, 19, 5, 26, 1.5, GEAR_M) +
    rect(57, 19, 5, 26, 1.5, GEAR_M),
);

const fogMachine = svg(
  circle(22, 56, 4.5, paint(WHITE, D, 1.5)) +
    circle(37, 55, 5, paint(WHITE, D, 1.5)) +
    circle(29, 51, 5.5, paint(WHITE, D, 1.5)) +
    rect(25, 38, 9, 8, 1, GEAR_D) +
    rect(13, 8, 32, 31, 4, GEAR_M) +
    rect(21, 17, 16, 6, 3, paint(L, INK, 1.5)) +
    path("M18 30H40M18 34H40", stroke(D, 1.5)) +
    dot(40, 13, 2.2, RED),
);

const powerPoint = svg(
  rect(11, 11, 42, 42, 9, paint(ROSE, RED, 2.5)) +
    circle(32, 32, 12, paint(WHITE, RED, 2)) +
    dot(27, 30, 2.2, RED) +
    dot(37, 30, 2.2, RED) +
    dot(32, 37.5, 2.2, RED),
);

const tripodLegs =
  path("M32 34L32 8M32 34L9.5 47M32 34L54.5 47", stroke(INK, 3)) +
  dot(32, 8, 2.6, INK) +
  dot(9.5, 47, 2.6, INK) +
  dot(54.5, 47, 2.6, INK);

// Tripé (pé de galinha): três pés e o mastro no centro.
const tripod = svg(
  tripodLegs + circle(32, 34, 7, GEAR_M) + dot(32, 34, 2.6, RED),
);

// Arara (T-bar): tripé com barra horizontal e quatro pontos de fixação.
const tBar = svg(
  tripodLegs +
    rect(3, 31, 58, 6, 3, GEAR) +
    [11, 25, 39, 53].map((x) => dot(x, 34, 1.8, D)).join("") +
    circle(32, 34, 4.5, paint(RED, INK, 1.5)),
);

const lightingConsole = svg(
  rect(5, 12, 54, 40, 4, GEAR_M) +
    rect(9, 16, 22, 11, 1.5, paint(L, INK, 1.5)) +
    path("M12 20H24M12 23.5H20", stroke(D, 1.2)) +
    [36, 41, 46, 51]
      .flatMap((x) => [18, 23].map((y) => rect(x - 1.6, y - 1.6, 3.2, 3.2, 0.8, paint(L, INK, 1))))
      .join("") +
    path("M12 32V47M19 32V47M26 32V47M33 32V47M40 32V47", stroke(INK, 1.2)) +
    [
      [12, 43],
      [19, 37],
      [26, 40],
      [33, 35],
      [40, 44],
    ]
      .map(([x, y]) => rect(x - 2.5, y - 1.5, 5, 3, 1, paint(L, INK, 1)))
      .join("") +
    circle(50, 40, 5, paint(L, INK, 1.5)) +
    dot(50, 40, 1.8, RED),
);

const dimmerPack = svg(
  rect(9, 9, 46, 46, 4, GEAR_M) +
    [0, 1, 2, 3]
      .map(
        (i) =>
          rect(14 + i * 9.6, 14, 7, 19, 1.5, paint(L, INK, 1.2)) +
          rect(15.5 + i * 9.6, 17 + (i % 2) * 6, 4, 5, 1, paint(D, INK, 0.8)),
      )
      .join("") +
    path("M13 38H51", stroke(INK, 1.2)) +
    [0, 1, 2, 3]
      .map((i) => circle(17.5 + i * 9.6, 46, 3.2, paint(WHITE, INK, 1.2)))
      .join("") +
    dot(17.5, 46, 1.2, RED),
);

// Talha: motor redondo visto de cima, com o ponto de içamento no centro.
const hoist = svg(
  circle(32, 32, 19, GEAR_M) +
    path("M32 13V51M13 32H51", stroke(INK, 1.5)) +
    circle(32, 32, 9, paint(L, INK, 1.5)) +
    dot(32, 32, 3, RED),
);

// Caixa de sinal: stage box, sub-snake, splitter, nó de rede.
const signalBox = svg(
  path("M32 50V60", stroke(INK, 3)) +
    rect(8, 14, 48, 36, 4, GEAR_M) +
    [17, 27, 37, 47]
      .flatMap((x) => [25, 39].map((y) => circle(x, y, 3.4, paint(WHITE, INK, 1.2))))
      .join("") +
    dot(17, 25, 1.4, RED),
);

// ---------- Palco e som (backline) ----------

const drum = (cx: number, cy: number, r: number) =>
  circle(cx, cy, r, GEAR) + circle(cx, cy, r - 2.2, stroke(M, 1));

const cymbal = (cx: number, cy: number, r: number) =>
  circle(cx, cy, r, paint(WHITE, INK, 1.5)) +
  circle(cx, cy, r * 0.45, stroke(M, 1)) +
  dot(cx, cy, 1.3, INK);

const drumKit = svg(
  circle(32, 8, 5, paint(RED, INK, 1.5)) +
    rect(24, 41, 16, 15, 3, GEAR_M) +
    path("M24 46H40", stroke(D, 1.2)) +
    drum(21, 20, 6.5) +
    drum(46, 23, 7.5) +
    drum(25, 34, 6) +
    drum(39, 34, 6) +
    cymbal(8.5, 26, 6.5) +
    cymbal(12, 44, 8.5) +
    cymbal(53, 42, 9),
);

const guitar = svg(
  path(
    "M32 32C24 32 22 38 25 43C19 47 20 60 32 60C44 60 45 47 39 43C42 38 40 32 32 32Z",
    GEAR,
  ) +
    path("M29 3H36L35 11H29Z", GEAR_M) +
    rect(30, 10, 4, 30, 0.5, paint(D, INK, 1.5)) +
    rect(27.5, 42, 9, 2.6, 1, paint(RED, RED, 0.5)) +
    rect(27.5, 48, 9, 2.6, 1, paint(RED, RED, 0.5)) +
    rect(28, 54, 8, 2.2, 0.8, paint(INK, INK, 0.5)),
);

const bass = svg(
  path(
    "M32 35C27 35 26 31 22 31C20 36 24 40 24 44C19 48 21 61 32 61C43 61 45 49 40 44C40 40 43 38 41 33C37 33 36 35 32 35Z",
    GEAR_M,
  ) +
    path("M29 1H35.5L34.5 8H29.5Z", GEAR) +
    rect(30.5, 7, 3, 37, 0.5, paint(D, INK, 1.5)) +
    rect(27, 47, 10, 3.2, 1, paint(RED, RED, 0.5)) +
    rect(28, 55, 8, 2.2, 0.8, paint(INK, INK, 0.5)),
);

const amp = svg(
  rect(9, 16, 46, 32, 4, GEAR_M) +
    path("M9 26H55", stroke(INK, 1.5)) +
    [16, 22, 28, 34, 40].map((x) => circle(x, 21, 1.8, paint(L, INK, 1))).join("") +
    dot(48, 21, 2.2, RED) +
    rect(23, 32, 18, 6, 3, paint(L, INK, 1.5)) +
    rect(11, 42, 42, 4, 1.5, paint(D, INK, 1)),
);

const keyboard = svg(
  rect(23, 4, 18, 9, 2.5, GEAR_M) +
    rect(4, 19, 56, 25, 3, GEAR_M) +
    rect(8, 22, 48, 11, 1, paint(WHITE, INK, 1.2)) +
    path(
      "M12 22V33M16 22V33M20 22V33M24 22V33M28 22V33M32 22V33M36 22V33M40 22V33M44 22V33M48 22V33M52 22V33",
      stroke(INK, 0.8),
    ) +
    [11, 15, 23, 27, 31, 39, 43, 51]
      .map((x) => `<rect x="${x}" y="22" width="2" height="6.5" fill="${INK}"/>`)
      .join("") +
    rect(25, 36, 14, 5, 1, paint(L, INK, 1)) +
    circle(13, 38.5, 1.8, paint(L, INK, 1)) +
    circle(19, 38.5, 1.8, paint(L, INK, 1)) +
    dot(51, 38.5, 2, RED),
);

const micStand = svg(
  circle(32, 42, 14, GEAR) +
    circle(32, 42, 9.5, stroke(M, 1.2)) +
    path("M32 42V17", stroke(INK, 3)) +
    dot(32, 42, 3.2, D) +
    rect(28.5, 4, 7, 15, 3.5, paint(RED, INK, 1.5)) +
    path("M28.5 10H35.5", stroke(INK, 1)),
);

const wedgeMonitor = svg(
  path("M15 12H49L57 52H7Z", GEAR_M) +
    path("M17 15H47L51.5 37H12.5Z", paint(D, INK, 1.5)) +
    path("M17 22H47M15.5 29H48.5", stroke(M, 1.2)) +
    rect(27, 42, 10, 4, 1.5, paint(RED, RED, 0.5)),
);

const paSpeaker = svg(
  path("M32 32L10 52M32 32L54 52M32 32V7", stroke(INK, 2.5)) +
    dot(10, 52, 2.2, INK) +
    dot(54, 52, 2.2, INK) +
    dot(32, 7, 2.2, INK) +
    path("M21 20H43L48 45H16Z", GEAR_M) +
    path("M17.4 38H46.6L48 45H16Z", paint(D, INK, 1.5)) +
    dot(32, 27, 2.4, RED),
);

const djBooth = svg(
  rect(3, 17, 58, 32, 4, GEAR_M) +
    rect(3, 44, 58, 5, 2, paint(D, INK, 1.5)) +
    circle(16, 31, 9, GEAR) +
    circle(16, 31, 3, paint(D, INK, 1)) +
    circle(48, 31, 9, GEAR) +
    circle(48, 31, 3, paint(D, INK, 1)) +
    rect(27, 20, 10, 22, 1.5, GEAR) +
    path("M30 24V33M34 24V33M29.5 38H34.5", stroke(INK, 1.2)) +
    dot(32, 38, 1.8, RED),
);

const lectern = svg(
  rect(14, 22, 36, 28, 4, GEAR_M) +
    rect(18, 26, 28, 16, 1.5, paint(L, INK, 1.5)) +
    path("M22 31H42M22 35H38", stroke(M, 1.5)) +
    path("M41 27Q46 14 35 10", stroke(INK, 2.2)) +
    circle(33, 9.5, 3.5, paint(RED, INK, 1.5)),
);

// Line array: caixa larga com as cornetas divididas e os pontos de içamento.
const lineArray = svg(
  rect(12, 9, 7, 8, 1.5, paint(D, INK, 1.5)) +
    rect(45, 9, 7, 8, 1.5, paint(D, INK, 1.5)) +
    path("M8 16H56L60 46H4Z", GEAR_M) +
    path("M20 16L18.6 38M32 16V38M44 16L45.4 38", stroke(INK, 1.2)) +
    path("M5 38H59L60 46H4Z", paint(D, INK, 1.5)) +
    rect(27, 40.5, 10, 3, 1, paint(RED, RED, 0.5)),
);

const subwoofer = svg(
  rect(8, 9, 48, 46, 4, GEAR_M) +
    circle(32, 29, 15, paint(D, INK, 1.5)) +
    circle(32, 29, 6.5, GEAR) +
    dot(32, 29, 2.2, RED) +
    rect(11, 48, 42, 4, 1.5, paint(D, INK, 1)),
);

// In-ear: bodypack com antena e o par de fones.
const inEar = svg(
  path("M26 27V12", stroke(INK, 2.5)) +
    path("M38 27C38 18 42 17 42 12M38 27C39 14 50 19 50 9", stroke(INK, 1.5)) +
    circle(42, 9.5, 3.2, paint(L, INK, 1.5)) +
    circle(50.5, 6.5, 3.2, paint(L, INK, 1.5)) +
    rect(20, 26, 24, 31, 4, GEAR_M) +
    rect(25, 32, 14, 9, 1.5, paint(L, INK, 1.2)) +
    dot(32, 49, 2.2, RED),
);

// Direct box: caixinha com entrada, saída e chave.
const directBox = svg(
  path("M32 16V5", stroke(INK, 3)) +
    rect(11, 15, 42, 34, 4, GEAR_M) +
    circle(22, 34, 5, paint(L, INK, 1.5)) +
    dot(22, 34, 1.8, INK) +
    circle(41, 34, 7.5, paint(L, INK, 1.5)) +
    dot(38, 32, 1.4, INK) +
    dot(44, 32, 1.4, INK) +
    dot(41, 37.5, 1.4, INK) +
    rect(17, 20, 10, 5, 2.5, paint(L, INK, 1.2)) +
    dot(19.8, 22.5, 1.6, RED),
);

// Percussão: par de congas e um bongô, com o banco do músico atrás.
const percussion = svg(
  circle(32, 8, 5, paint(RED, INK, 1.5)) +
    drum(21, 35, 13) +
    drum(45, 29, 10.5) +
    drum(46, 50, 6.5),
);

// Músico: ombros e cabeça vistos de cima, nariz para a plateia.
const person = svg(
  rect(9, 22, 46, 20, 10, GEAR_M) +
    path("M28.5 40L32 47.5L35.5 40Z", paint(RED, RED, 1)) +
    circle(32, 31, 10.5, GEAR),
);

// ---------- Instrumentos ----------

const RED_PART = paint(RED, RED, 0.5);

const acousticGuitar = svg(
  path(
    "M32 27C25 27 22 31 23 36C24 39 23 41 21 44C17 51 22 61 32 61C42 61 47 51 43 44C41 41 40 39 41 36C42 31 39 27 32 27Z",
    GEAR,
  ) +
    path("M28.5 2H35.5L35 10H29Z", GEAR_M) +
    rect(30, 9, 4, 27, 0.5, paint(D, INK, 1.5)) +
    dot(32, 42, 4.8, INK) +
    rect(26.5, 52, 11, 2.8, 1, RED_PART),
);

const cavaquinho = svg(
  path(
    "M32 33C26.5 33 24 36 24.7 40C25.2 42.5 24.2 44 23 47C20 54 24 60 32 60C40 60 44 54 41 47C39.8 44 38.8 42.5 39.3 40C40 36 37.5 33 32 33Z",
    GEAR_M,
  ) +
    path("M28.5 10H35.5L35 17H29Z", GEAR) +
    rect(30.2, 16, 3.6, 24, 0.5, paint(D, INK, 1.5)) +
    dot(32, 45, 3.4, INK) +
    rect(27.5, 53, 9, 2.6, 1, RED_PART),
);

// Família das cordas: mesma silhueta com cintura, variando altura e largura.
const bowedBody = (top: number, bottom: number, half: number, fill: string) => {
  const h = bottom - top;
  const y = (k: number) => (top + h * k).toFixed(1);
  const x = (k: number) => (32 + half * k).toFixed(1);
  return (
    path(
      `M32 ${top}C${x(-1.05)} ${top} ${x(-1.05)} ${y(0.36)} ${x(-0.6)} ${y(0.42)}` +
        `C${x(-0.45)} ${y(0.48)} ${x(-0.45)} ${y(0.53)} ${x(-0.62)} ${y(0.59)}` +
        `C${x(-1.35)} ${y(0.68)} ${x(-1.2)} ${bottom} 32 ${bottom}` +
        `C${x(1.2)} ${bottom} ${x(1.35)} ${y(0.68)} ${x(0.62)} ${y(0.59)}` +
        `C${x(0.45)} ${y(0.53)} ${x(0.45)} ${y(0.48)} ${x(0.6)} ${y(0.42)}` +
        `C${x(1.05)} ${y(0.36)} ${x(1.05)} ${top} 32 ${top}Z`,
      paint(fill, INK),
    ) +
    path(`M${x(-0.5)} ${y(0.64)}V${y(0.78)}M${x(0.5)} ${y(0.64)}V${y(0.78)}`, stroke(INK, 1.4)) +
    rect(29, top + h * 0.68, 6, 2.4, 0.8, RED_PART) +
    rect(30.2, top + h * 0.8, 3.6, h * 0.14, 1, paint(INK, INK, 0.5))
  );
};

const bow = (x: number, y1: number, y2: number) =>
  path(`M${x} ${y1}V${y2}`, stroke(INK, 1.8)) +
  path(`M${x + 2.5} ${y1 + 2}V${y2 - 3}`, stroke(D, 0.8)) +
  rect(x - 1, y2 - 5, 4.5, 4, 1, RED_PART);

const violin = svg(
  bowedBody(26, 58, 13, L) +
    rect(30.5, 9, 3, 28, 0.5, paint(D, INK, 1.2)) +
    circle(32, 8, 2.8, GEAR_M) +
    bow(51, 10, 56),
);

const cello = svg(
  path("M32 55V62", stroke(INK, 2.2)) +
    bowedBody(20, 56, 17, M) +
    rect(30.2, 5, 3.6, 28, 0.5, paint(D, INK, 1.2)) +
    circle(32, 5, 2.8, GEAR) +
    bow(56, 14, 56),
);

const uprightBass = svg(
  path("M32 57V63", stroke(INK, 2.5)) +
    bowedBody(16, 58, 21, M) +
    rect(29.8, 4, 4.4, 28, 0.5, paint(D, INK, 1.5)) +
    path("M25 5H39M25 9H39", stroke(INK, 1.8)) +
    circle(32, 4, 2.8, GEAR),
);

const harp = svg(
  path("M14 56V9C24 7 27 20 37 18C44 16.5 48 11 55 14L23 58Z", paint(WHITE, INK, 3)) +
    path("M20 13V56M26 18V51M32 20V44M38 19V36M44 17V27", stroke(D, 1.2)) +
    rect(9, 54, 19, 6, 2, GEAR_M) +
    circle(14, 8, 3.5, paint(RED, INK, 1.5)),
);

const pianoKeys = (x: number, y: number, w: number, h: number, whites: number) => {
  const step = w / whites;
  const blacks = Array.from({ length: whites - 1 }, (_, i) => i + 1).filter((i) => ![3, 0].includes(i % 7));
  return (
    rect(x, y, w, h, 1, paint(WHITE, INK, 1.2)) +
    path(
      Array.from({ length: whites - 1 }, (_, i) => `M${(x + step * (i + 1)).toFixed(1)} ${y}V${y + h}`).join(""),
      stroke(INK, 0.7),
    ) +
    blacks
      .map((i) => `<rect x="${(x + step * i - 1).toFixed(1)}" y="${y}" width="2" height="${h * 0.6}" fill="${INK}"/>`)
      .join("")
  );
};

const grandPiano = svg(
  rect(23, 1.5, 18, 7, 2.5, GEAR) +
    path("M7 12H57V31C57 42 45 40 41 48C38 56 32 62 21 62C11 62 7 56 7 48Z", GEAR_M) +
    pianoKeys(10.5, 14.5, 43, 9, 14) +
    path("M13 29H51C51 37 40 36 36 45C33 52 29 56 21 56C15 56 13 53 13 47Z", paint(L, INK, 1.2)) +
    path("M18 31V51M23 31V53M28 31V48M33 31V42", stroke(D, 1)) +
    dot(49, 27, 1.8, RED),
);

const uprightPiano = svg(
  rect(23, 5, 18, 8, 2.5, GEAR) +
    rect(4, 18, 56, 31, 3, GEAR_M) +
    pianoKeys(8, 20, 48, 10, 15) +
    rect(23, 33, 18, 4, 1, RED_PART) +
    rect(4, 41, 56, 8, 2, paint(D, INK, 1.5)),
);

const accordion = svg(
  rect(18, 16, 28, 32, 1, paint(WHITE, INK, 1.5)) +
    path("M23 16V48M28 16V48M33 16V48M38 16V48M42 16V48", stroke(INK, 1.5)) +
    rect(4, 12, 16, 40, 4, GEAR_M) +
    rect(7, 16, 8, 32, 1, paint(WHITE, INK, 1)) +
    path("M7 20H15M7 24H15M7 28H15M7 32H15M7 36H15M7 40H15M7 44H15", stroke(INK, 0.8)) +
    rect(44, 12, 16, 40, 4, GEAR_M) +
    [19, 25.5, 32, 38.5, 45]
      .flatMap((y) => [49, 55].map((x) => dot(x, y, 1.6, INK)))
      .join("") +
    dot(52, 15.8, 1.6, RED),
);

// Tubo: traço grafite largo com um claro por dentro.
const tube = (d: string, width: number, fill: string) =>
  path(d, stroke(INK, width)) + path(d, stroke(fill, width - 3.5));

const saxophone = svg(
  tube("M19 10H25Q31 10 31 17V43Q31 54 40.5 54Q50 54 50 44V36", 9.5, M) +
    path("M44.5 37L40 24H60L55.5 37Z", GEAR_M) +
    rect(10, 7, 10, 6, 2, paint(RED, INK, 1.2)) +
    [20, 27, 34, 41].map((y) => circle(31, y, 2.6, paint(WHITE, INK, 1.2))).join(""),
);

const trumpet = svg(
  rect(23, 15, 18, 24, 8, stroke(INK, 3)) +
    path("M32 7V42", stroke(INK, 4)) +
    path("M29.5 39Q29 51 17 59H47Q35 51 34.5 39Z", GEAR_M) +
    [20, 27, 34].map((y) => circle(32, y, 3.2, paint(WHITE, INK, 1.5))).join("") +
    rect(29, 2.5, 6, 6, 1.5, paint(RED, INK, 1.2)),
);

const trombone = svg(
  path("M18 18V54Q18 60 23 60Q28 60 28 54V14Q28 6 35 6Q42 6 42 14V42", stroke(INK, 3)) +
    path("M15.5 30H30.5", stroke(D, 2.5)) +
    path("M40 38Q39.5 50 29.5 58H54.5Q44.5 50 44 38Z", GEAR_M) +
    rect(15, 11, 6, 8, 1.5, paint(RED, INK, 1.2)),
);

const flute = svg(
  tube("M12 54L52 10", 8, L) +
    path("M42.5 14.8L47.2 19.1", stroke(INK, 1.5)) +
    dot(48, 14.4, 2, RED) +
    [0, 1, 2, 3, 4, 5].map((i) => dot(37 - i * 4, 26.5 + i * 4.4, 1.6, INK)).join(""),
);

const clarinet = svg(
  path("M28 46H36L42 60H22Z", GEAR_M) +
    rect(28.5, 12, 7, 36, 1, paint(D, INK, 1.5)) +
    path("M30.5 2.5H33.5L35.5 13H28.5Z", paint(RED, INK, 1.2)) +
    [18, 24, 30, 36, 42].map((y) => dot(32, y, 1.7, WHITE)).join("") +
    path("M27 22H29M35 28H38M27 34H29M35 40H38", stroke(INK, 1.8)),
);

const cajon = svg(
  rect(13, 8, 38, 48, 3, GEAR_M) +
    rect(17, 12, 30, 40, 1.5, paint(L, INK, 1.2)) +
    dot(32, 24, 6.5, INK) +
    [
      [20, 15],
      [44, 15],
      [20, 49],
      [44, 49],
    ]
      .map(([x, y]) => dot(x, y, 1.3, D))
      .join("") +
    rect(26, 42, 12, 3, 1, RED_PART),
);

const ring = (n: number, r: number, draw: (x: number, y: number) => string) =>
  Array.from({ length: n }, (_, i) => {
    const a = (i * 2 * Math.PI) / n - Math.PI / 2;
    return draw(Number((32 + r * Math.cos(a)).toFixed(1)), Number((32 + r * Math.sin(a)).toFixed(1)));
  }).join("");

const tambourine = svg(
  circle(32, 32, 24, GEAR_M) +
    circle(32, 32, 17, paint(WHITE, INK, 1.5)) +
    ring(6, 20.5, (x, y) => circle(x, y, 4, paint(L, INK, 1.5)) + dot(x, y, 1, INK)) +
    dot(32, 32, 3, RED),
);

const surdo = svg(
  ring(8, 24, (x, y) => circle(x, y, 2.6, paint(D, INK, 1.2))) +
    circle(32, 32, 23, GEAR_M) +
    circle(32, 32, 19, paint(WHITE, INK, 1.5)) +
    path("M33 33L55 57", stroke(INK, 3)) +
    circle(32, 32, 5.5, paint(RED, INK, 1.5)),
);

const triangle = svg(
  path("M32 12V4", stroke(RED, 2)) +
    path("M44 51H11L32 13L50 45", stroke(INK, 4)) +
    path("M22 41L54 27", stroke(D, 3)),
);

const eDrumPad = (cx: number, cy: number, r: number) =>
  circle(cx, cy, r, GEAR_D) + circle(cx, cy, r - 3, stroke(M, 1.2));

const electronicDrums = svg(
  path("M10 46V32L22 22H42L54 32V46", stroke(INK, 3)) +
    circle(32, 7, 4.5, paint(RED, INK, 1.5)) +
    eDrumPad(11, 30, 8) +
    eDrumPad(23, 20, 6.5) +
    eDrumPad(41, 20, 6.5) +
    eDrumPad(53, 30, 8) +
    eDrumPad(17, 47, 7) +
    rect(26, 40, 12, 17, 3, GEAR_D) +
    path("M29 45H35M29 49H35", stroke(M, 1.2)) +
    rect(42, 42, 16, 12, 2, GEAR_M) +
    rect(45, 45, 7, 5, 1, paint(WHITE, INK, 1)) +
    dot(55, 47.5, 1.4, RED),
);

const marimba = svg(
  path("M3 24L61 29M3 48L61 43", stroke(INK, 2.5)) +
    [0, 1, 2, 3, 4, 5, 6, 7, 8]
      .map((i) => rect(4.5 + i * 6.3, 17 + i * 1.3, 4.8, 38 - i * 2.6, 1, paint(i % 2 ? M : L, INK, 1.3)))
      .join("") +
    path("M20 3L26 14M44 3L38 14", stroke(INK, 2)) +
    circle(26.5, 15, 3, paint(RED, INK, 1)) +
    circle(37.5, 15, 3, paint(RED, INK, 1)),
);

const musicStand = svg(
  path("M32 40V52M32 52L20 60M32 52L44 60M32 52V61", stroke(INK, 2.5)) +
    rect(7, 12, 50, 30, 3, GEAR_D) +
    rect(11, 15, 20, 22, 1, paint(WHITE, INK, 1)) +
    rect(33, 15, 20, 22, 1, paint(WHITE, INK, 1)) +
    path("M14 20H28M14 25H28M14 30H28M36 20H50M36 25H50M36 30H46", stroke(D, 1.2)) +
    rect(28, 37.5, 8, 3, 1, RED_PART),
);

// ---------- Orquestra ----------

const viola = svg(
  bowedBody(24, 58, 14.5, M) +
    rect(30.4, 8, 3.2, 28, 0.5, paint(D, INK, 1.2)) +
    circle(32, 7, 2.8, GEAR) +
    bow(54, 10, 56),
);

// Palheta dupla: oboé e corne inglês têm o vermelho fino no topo.
const oboe = svg(
  path("M29 12H35L36.5 50H27.5Z", paint(D, INK, 1.5)) +
    path("M27.5 49H36.5L39 59H25Z", GEAR_M) +
    path("M31 2H33L33.8 12H30.2Z", paint(RED, INK, 1)) +
    [18, 24, 30, 36, 42].map((y) => dot(32, y, 1.6, WHITE)).join("") +
    path("M27.5 21H29.5M34.5 27H37M27.5 33H29.5M34.5 39H37", stroke(INK, 1.5)),
);

// Corne inglês: campana em pera e tudel curvo.
const englishHorn = svg(
  rect(28.5, 14, 7, 34, 1, paint(D, INK, 1.5)) +
    circle(32, 53, 7.5, GEAR_M) +
    circle(32, 53, 3, paint(D, INK, 1)) +
    path("M32 14V10Q32 5 38 4", stroke(INK, 2)) +
    path("M38 2.5L44 3.5L43.5 5.5L37.5 5Z", paint(RED, INK, 1)) +
    [20, 26, 32, 38, 44].map((y) => dot(32, y, 1.6, WHITE)).join(""),
);

// Fagote: tubo duplo com a bota embaixo e o tudel saindo de lado.
const bassoon = svg(
  rect(25, 4, 14, 46, 3, GEAR_M) +
    path("M32 4V50", stroke(INK, 1.2)) +
    rect(23, 46, 18, 14, 4, GEAR_D) +
    path("M25 34Q14 34 12 24", stroke(INK, 2.2)) +
    circle(11.5, 21.5, 2.6, paint(RED, INK, 1)) +
    [12, 20, 28, 40].map((y) => dot(28.5, y, 1.5, INK)).join("") +
    [16, 24, 36].map((y) => dot(35.5, y, 1.5, INK)).join(""),
);

// Contrafagote: três tubos dobrados numa base, campana no alto.
const contrabassoon = svg(
  rect(13, 8, 12, 46, 3, GEAR_M) +
    rect(29, 12, 10, 42, 3, GEAR_M) +
    rect(43, 16, 10, 38, 3, GEAR_M) +
    path("M13 50H53V58Q53 61 50 61H16Q13 61 13 58Z", GEAR_D) +
    circle(19, 8, 6, GEAR) +
    circle(19, 8, 2.5, paint(D, INK, 1)) +
    path("M48 16Q48 6 56 5", stroke(INK, 2.2)) +
    circle(57.5, 5, 2.4, paint(RED, INK, 1)),
);

const piccolo = svg(
  tube("M18 46L46 18", 6.5, L) +
    path("M38.5 20.8L42.2 24.5", stroke(INK, 1.3)) +
    dot(43, 20, 1.7, RED) +
    [0, 1, 2, 3, 4].map((i) => dot(34 - i * 3.2, 30 + i * 3.2, 1.3, INK)).join(""),
);

// Clarone: corpo escuro, pescoço curvo em cima e campana virada embaixo.
const bassClarinet = svg(
  tube("M32 14V44Q32 54 42 54", 10, D) +
    circle(44, 52, 9, GEAR_M) +
    circle(44, 52, 4.5, paint(D, INK, 1.2)) +
    path("M32 14Q32 5 24 5", stroke(INK, 2.5)) +
    rect(16, 2.5, 8, 5, 1.5, paint(RED, INK, 1.2)) +
    [20, 27, 34, 41].map((y) => circle(32, y, 2.2, paint(WHITE, INK, 1))).join(""),
);

// Trompa: espiral de tubo com a campana larga.
const frenchHorn = svg(
  circle(28, 30, 18, stroke(INK, 3.5)) +
    circle(28, 30, 12, stroke(D, 2.5)) +
    circle(46, 46, 14, GEAR_M) +
    circle(46, 46, 7, paint(D, INK, 1.2)) +
    [22, 28, 34].map((x) => circle(x, 30, 2.8, paint(WHITE, INK, 1.2))).join("") +
    path("M10 30Q4 30 4 20", stroke(INK, 2)) +
    rect(1.5, 13, 5, 6, 1.5, paint(RED, INK, 1.2)),
);

// Tuba: campana virada para cima, pistos embaixo.
const tuba = svg(
  rect(16, 46, 32, 12, 3, GEAR_D) +
    circle(32, 27, 22, GEAR_M) +
    circle(32, 27, 15, paint(L, INK, 1.5)) +
    circle(32, 27, 6, paint(D, INK, 1.5)) +
    [24, 32, 40].map((x) => circle(x, 52, 2.6, paint(WHITE, INK, 1.2))).join("") +
    rect(50, 49, 6, 6, 1.5, paint(RED, INK, 1.2)),
);

const kettle = (cx: number, cy: number, r: number) =>
  circle(cx, cy, r, GEAR_M) + circle(cx, cy, r - 3, paint(WHITE, INK, 1.2)) + dot(cx, cy, 1.4, D);

// Tímpanos: quatro caldeirões em arco na frente do músico.
const timpani = svg(
  circle(32, 8, 5, paint(RED, INK, 1.5)) +
    kettle(11, 26, 9.5) +
    kettle(24, 45, 11) +
    kettle(46, 44, 10.5) +
    kettle(55, 24, 8),
);

// Bumbo sinfônico: tambor deitado no suporte, as duas peles nas laterais.
const concertBassDrum = svg(
  path("M6 58L14 50M58 58L50 50", stroke(INK, 2.5)) +
    rect(14, 16, 36, 32, 2, GEAR_M) +
    path("M14 24H50M14 40H50", stroke(D, 1.2)) +
    rect(10, 12, 6, 40, 3, paint(WHITE, INK, 1.5)) +
    rect(48, 12, 6, 40, 3, paint(WHITE, INK, 1.5)) +
    path("M32 60L43 41", stroke(INK, 2)) +
    circle(44.5, 38.5, 3.5, paint(RED, INK, 1.2)),
);

const crashCymbals = svg(
  cymbal(23, 27, 16) + dot(23, 27, 2.6, RED) + cymbal(42, 39, 16) + dot(42, 39, 2.6, RED),
);

// Caixa clara: tambor no tripé, com as baquetas cruzadas.
const snareDrum = svg(
  path("M32 32L10 58M32 32L54 58M32 32V3", stroke(INK, 2.5)) +
    circle(32, 32, 19, GEAR_M) +
    circle(32, 32, 15.5, paint(WHITE, INK, 1.2)) +
    ring(8, 17.2, (x, y) => dot(x, y, 1.3, INK)) +
    path("M18 20L36 38M46 20L28 38", stroke(D, 2)) +
    dot(36, 38, 1.8, RED) +
    dot(28, 38, 1.8, RED),
);

// Glockenspiel: estojo com duas fileiras de lâminas, como um teclado.
const glockenspiel = svg(
  rect(4, 12, 56, 40, 3, GEAR_D) +
    Array.from({ length: 10 }, (_, i) => rect(7 + i * 5.1, 30, 4, 18 - i * 0.8, 0.8, paint(L, INK, 1))).join("") +
    [0, 1, 3, 4, 5, 7, 8]
      .map((i) => rect(9.5 + i * 5.1, 15, 4, 12 - i * 0.5, 0.8, paint(M, INK, 1)))
      .join("") +
    path("M18 62L24 54M46 62L40 54", stroke(INK, 1.8)) +
    circle(24.5, 53, 2.6, paint(RED, INK, 1)) +
    circle(39.5, 53, 2.6, paint(RED, INK, 1)),
);

// Vibrafone: lâminas de metal em duas fileiras e o motor dos ressonadores.
const vibraphone = svg(
  path("M3 14L61 18M3 54L61 50", stroke(INK, 2.5)) +
    Array.from({ length: 9 }, (_, i) => rect(5 + i * 6.3, 33, 4.6, 19 - i * 1.2, 1, paint(M, INK, 1.2))).join("") +
    [0, 1, 3, 4, 5, 7]
      .map((i) => rect(8 + i * 6.3, 16 + i * 0.4, 4.6, 14 - i * 0.8, 1, paint(L, INK, 1.2)))
      .join("") +
    rect(52, 55, 8, 5, 1.5, paint(RED, INK, 1)),
);

// Sinos tubulares: armação com os tubos vistos de topo, em duas fileiras.
const tubularBells = svg(
  rect(5, 10, 54, 44, 3, stroke(INK, 2.5)) +
    path("M5 54L2 61M59 54L62 61", stroke(INK, 2.5)) +
    Array.from({ length: 8 }, (_, i) => circle(10 + i * 6.3, 40, 2.8, paint(L, INK, 1.2))).join("") +
    [0, 1, 3, 4, 5].map((i) => circle(13 + i * 6.3, 22, 2.8, paint(M, INK, 1.2))).join("") +
    path("M44 62L50 52", stroke(INK, 2)) +
    rect(47, 47, 9, 5, 1.5, paint(RED, INK, 1.2)),
);

// Celesta: móvel claro e menor que o piano de armário, com dois pedais.
const celesta = svg(
  rect(24, 6, 16, 8, 2.5, GEAR_M) +
    rect(6, 18, 52, 30, 4, GEAR) +
    pianoKeys(10, 20, 44, 10, 12) +
    rect(26, 34, 12, 3, 1, RED_PART) +
    rect(6, 40, 52, 8, 2, paint(M, INK, 1.5)) +
    rect(27, 50, 4, 6, 1, GEAR_D) +
    rect(33, 50, 4, 6, 1, GEAR_D),
);

export const STAGE_ICONS: StageIcon[] = [
  { key: "par-64", label: "PAR 64", category: "luz", svg: par64 },
  { key: "par-led", label: "PAR LED", category: "luz", svg: parLed },
  { key: "fresnel", label: "Fresnel", category: "luz", svg: fresnel },
  { key: "elipsoidal", label: "Elipsoidal", category: "luz", svg: ellipsoidal },
  { key: "spot", label: "Refletor genérico", category: "luz", svg: spot },
  { key: "moving-head", label: "Moving head", category: "luz", svg: movingHead },
  { key: "strobo", label: "Strobo", category: "luz", svg: strobe },
  { key: "barra-led", label: "Barra LED", category: "luz", svg: ledBar },
  { key: "set-light", label: "Set light", category: "luz", svg: setLight },
  { key: "ribalta", label: "Ribalta", category: "luz", svg: footlights },
  { key: "pc", label: "PC (plano-convexo)", category: "luz", svg: planoConvex },
  { key: "canhao", label: "Canhão seguidor", category: "luz", svg: followSpot },
  { key: "mini-brut", label: "Mini brut", category: "luz", svg: blinder },
  { key: "laser", label: "Laser", category: "luz", svg: laser },
  { key: "ciclorama", label: "Ciclorama", category: "luz", svg: cycLight },
  { key: "moving-spot", label: "Moving spot", category: "luz", svg: movingSpot },
  { key: "moving-wash", label: "Moving wash", category: "luz", svg: movingWash },
  { key: "moving-beam", label: "Moving beam", category: "luz", svg: movingBeam },
  { key: "trelica", label: "Treliça / vara", category: "estrutura", svg: truss },
  { key: "tripe", label: "Tripé (pé de galinha)", category: "estrutura", svg: tripod },
  { key: "arara", label: "Arara (T-bar)", category: "estrutura", svg: tBar },
  { key: "mesa-luz", label: "Mesa de luz", category: "estrutura", svg: lightingConsole },
  { key: "dimmer", label: "Dimmer pack", category: "estrutura", svg: dimmerPack },
  { key: "maquina-fumaca", label: "Máquina de fumaça", category: "estrutura", svg: fogMachine },
  { key: "ponto-energia", label: "Ponto de energia", category: "estrutura", svg: powerPoint },
  { key: "talha", label: "Talha", category: "estrutura", svg: hoist },
  { key: "caixa-sinal", label: "Caixa de sinal (stage box)", category: "estrutura", svg: signalBox },
  { key: "bateria", label: "Bateria", category: "palco", svg: drumKit },
  { key: "guitarra", label: "Guitarra", category: "palco", svg: guitar },
  { key: "baixo", label: "Baixo", category: "palco", svg: bass },
  { key: "amplificador", label: "Amplificador", category: "palco", svg: amp },
  { key: "teclado", label: "Teclado", category: "palco", svg: keyboard },
  { key: "microfone", label: "Microfone", category: "palco", svg: micStand },
  { key: "monitor", label: "Monitor de chão", category: "palco", svg: wedgeMonitor },
  { key: "caixa-pa", label: "Caixa de PA", category: "palco", svg: paSpeaker },
  { key: "cabine-dj", label: "Cabine de DJ", category: "palco", svg: djBooth },
  { key: "pulpito", label: "Púlpito", category: "palco", svg: lectern },
  { key: "line-array", label: "Line array", category: "palco", svg: lineArray },
  { key: "subwoofer", label: "Subwoofer", category: "palco", svg: subwoofer },
  { key: "in-ear", label: "In-ear (IEM)", category: "palco", svg: inEar },
  { key: "direct-box", label: "Direct box (DI)", category: "palco", svg: directBox },
  { key: "percussao", label: "Percussão", category: "palco", svg: percussion },
  { key: "musico", label: "Músico", category: "palco", svg: person },
  { key: "violao", label: "Violão", category: "palco", svg: acousticGuitar },
  { key: "cavaquinho", label: "Cavaquinho", category: "palco", svg: cavaquinho },
  { key: "violino", label: "Violino", category: "palco", svg: violin },
  { key: "violoncelo", label: "Violoncelo", category: "palco", svg: cello },
  { key: "contrabaixo", label: "Contrabaixo acústico", category: "palco", svg: uprightBass },
  { key: "harpa", label: "Harpa", category: "palco", svg: harp },
  { key: "piano-cauda", label: "Piano de cauda", category: "palco", svg: grandPiano },
  { key: "piano-armario", label: "Piano de armário", category: "palco", svg: uprightPiano },
  { key: "acordeon", label: "Acordeon (sanfona)", category: "palco", svg: accordion },
  { key: "saxofone", label: "Saxofone", category: "palco", svg: saxophone },
  { key: "trompete", label: "Trompete", category: "palco", svg: trumpet },
  { key: "trombone", label: "Trombone", category: "palco", svg: trombone },
  { key: "flauta", label: "Flauta", category: "palco", svg: flute },
  { key: "clarinete", label: "Clarinete", category: "palco", svg: clarinet },
  { key: "cajon", label: "Cajón", category: "palco", svg: cajon },
  { key: "pandeiro", label: "Pandeiro", category: "palco", svg: tambourine },
  { key: "surdo", label: "Surdo", category: "palco", svg: surdo },
  { key: "triangulo", label: "Triângulo", category: "palco", svg: triangle },
  { key: "bateria-eletronica", label: "Bateria eletrônica", category: "palco", svg: electronicDrums },
  { key: "marimba", label: "Marimba / xilofone", category: "palco", svg: marimba },
  { key: "estante-partitura", label: "Estante de partitura", category: "palco", svg: musicStand },
  { key: "viola", label: "Viola (de arco)", category: "palco", svg: viola },
  { key: "oboe", label: "Oboé", category: "palco", svg: oboe },
  { key: "corne-ingles", label: "Corne inglês", category: "palco", svg: englishHorn },
  { key: "fagote", label: "Fagote", category: "palco", svg: bassoon },
  { key: "contrafagote", label: "Contrafagote", category: "palco", svg: contrabassoon },
  { key: "flautim", label: "Flautim (piccolo)", category: "palco", svg: piccolo },
  { key: "clarone", label: "Clarone (clarinete baixo)", category: "palco", svg: bassClarinet },
  { key: "trompa", label: "Trompa", category: "palco", svg: frenchHorn },
  { key: "tuba", label: "Tuba", category: "palco", svg: tuba },
  { key: "timpanos", label: "Tímpanos", category: "palco", svg: timpani },
  { key: "bumbo-sinfonico", label: "Bumbo sinfônico", category: "palco", svg: concertBassDrum },
  { key: "pratos", label: "Pratos a dois", category: "palco", svg: crashCymbals },
  { key: "caixa-clara", label: "Caixa clara", category: "palco", svg: snareDrum },
  { key: "glockenspiel", label: "Glockenspiel", category: "palco", svg: glockenspiel },
  { key: "vibrafone", label: "Vibrafone", category: "palco", svg: vibraphone },
  { key: "sinos-tubulares", label: "Sinos tubulares", category: "palco", svg: tubularBells },
  { key: "celesta", label: "Celesta", category: "palco", svg: celesta },
];

export const STAGE_ICON_CATEGORIES: { key: StageIconCategory; label: string }[] = [
  { key: "luz", label: "Iluminação" },
  { key: "estrutura", label: "Estrutura e energia" },
  { key: "palco", label: "Palco e som" },
];

export const STAGE_ICON_SVG: Record<string, string> = Object.fromEntries(
  STAGE_ICONS.map((icon) => [icon.key, icon.svg]),
);
