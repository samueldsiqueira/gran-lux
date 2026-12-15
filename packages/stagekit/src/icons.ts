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
];

export const STAGE_ICON_CATEGORIES: { key: StageIconCategory; label: string }[] = [
  { key: "luz", label: "Iluminação" },
  { key: "estrutura", label: "Estrutura e energia" },
  { key: "palco", label: "Palco e som" },
];

export const STAGE_ICON_SVG: Record<string, string> = Object.fromEntries(
  STAGE_ICONS.map((icon) => [icon.key, icon.svg]),
);
