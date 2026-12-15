import { STAGE_ICON_SVG, type StageIconCategory } from "../packages/stagekit/src/icons";

// Chaves antigas de ícone, gravadas em mapas JSON já salvos, apontando para
// a chave equivalente na lib StageKit.
const LEGACY_ICON_KEYS: Record<string, string> = {
  parled: "par-led",
  wash: "moving-head",
  strobe: "strobo",
  vara: "trelica",
  ledbar: "barra-led",
  fog: "maquina-fumaca",
  elipsoidal_icon: "elipsoidal",
  fresnel_icon: "fresnel",
  led_bar_icon: "barra-led",
  par_64_icon: "par-64",
  par_led_icon: "par-led",
  set_light_icon: "set-light",
  smoke_machine_icon: "maquina-fumaca",
};

// Chave de ícone (nova ou antiga) -> chave da lib, usada nas classes .sk-*.
export const stageIconKey = (icon: string | undefined) =>
  icon ? (LEGACY_ICON_KEYS[icon] ?? icon) : undefined;

// SVG por chave de ícone. Inclui as chaves antigas.
export const ICONS: Record<string, string> = {
  ...STAGE_ICON_SVG,
  ...Object.fromEntries(
    Object.entries(LEGACY_ICON_KEYS).map(([legacy, key]) => [
      legacy,
      STAGE_ICON_SVG[key],
    ]),
  ),
};

export interface Fixture {
  id: string;
  name: string;
  powerW: number;
  icon: string;
  modes: string[];
  defaultMode: string;
  category: StageIconCategory;
}

export const FIXTURES: Fixture[] = [
  // ---------- Iluminação ----------
  {
    id: "foco_recortado_mascaras",
    name: 'Foco Recortado "Mascaras" (Elipsoidal)',
    powerW: 750,
    icon: "elipsoidal",
    modes: ["1ch"],
    defaultMode: "1ch",
    category: "luz",
  },
  {
    id: "luz_generica",
    name: "Refletor genérico",
    powerW: 250,
    icon: "spot",
    modes: ["1ch"],
    defaultMode: "1ch",
    category: "luz",
  },
  {
    id: "par_led",
    name: "PAR LED",
    powerW: 180,
    icon: "par-led",
    modes: ["3ch", "7ch"],
    defaultMode: "7ch",
    category: "luz",
  },
  {
    id: "elipsoidal_light",
    name: "Luz Elipsoidal",
    powerW: 750,
    icon: "elipsoidal",
    modes: ["1ch"],
    defaultMode: "1ch",
    category: "luz",
  },
  {
    id: "fresnel_light",
    name: "Luz Fresnel",
    powerW: 650,
    icon: "fresnel",
    modes: ["1ch"],
    defaultMode: "1ch",
    category: "luz",
  },
  {
    id: "led_bar_fixture",
    name: "Barra LED",
    powerW: 150,
    icon: "barra-led",
    modes: ["3ch", "6ch", "12ch"],
    defaultMode: "12ch",
    category: "luz",
  },
  {
    id: "par_64_fixture",
    name: "PAR 64",
    powerW: 1000,
    icon: "par-64",
    modes: ["1ch"],
    defaultMode: "1ch",
    category: "luz",
  },
  {
    id: "par_led_file_fixture",
    name: "PAR LED (Arquivo)",
    powerW: 180,
    icon: "par-led",
    modes: ["3ch", "7ch"],
    defaultMode: "7ch",
    category: "luz",
  },
  {
    id: "set_light_fixture",
    name: "Luz de Set",
    powerW: 300,
    icon: "set-light",
    modes: ["1ch"],
    defaultMode: "1ch",
    category: "luz",
  },
  {
    id: "moving_head",
    name: "Moving Head",
    powerW: 350,
    icon: "moving-head",
    modes: ["16ch", "24ch"],
    defaultMode: "16ch",
    category: "luz",
  },
  {
    id: "strobo",
    name: "Strobo",
    powerW: 750,
    icon: "strobo",
    modes: ["2ch", "4ch"],
    defaultMode: "2ch",
    category: "luz",
  },
  {
    id: "ribalta",
    name: "Ribalta",
    powerW: 500,
    icon: "ribalta",
    modes: ["1ch", "5ch"],
    defaultMode: "5ch",
    category: "luz",
  },
  {
    id: "fumaca_fog",
    name: "Fumaça (Fog)",
    powerW: 1000,
    icon: "maquina-fumaca",
    modes: ["1ch"],
    defaultMode: "1ch",
    category: "luz",
  },
  {
    id: "smoke_machine_file_fixture",
    name: "Máquina de Fumaça",
    powerW: 1500,
    icon: "maquina-fumaca",
    modes: ["1ch"],
    defaultMode: "1ch",
    category: "luz",
  },

  // ---------- Estrutura e energia ----------
  {
    id: "vara",
    name: "Vara de luz",
    powerW: 0,
    icon: "trelica",
    modes: [],
    defaultMode: "",
    category: "estrutura",
  },
  {
    id: "tripe",
    name: "Tripé (pé de galinha)",
    powerW: 0,
    icon: "tripe",
    modes: [],
    defaultMode: "",
    category: "estrutura",
  },
  {
    id: "arara",
    name: "Arara (T-bar)",
    powerW: 0,
    icon: "arara",
    modes: [],
    defaultMode: "",
    category: "estrutura",
  },
  {
    id: "mesa_luz",
    name: "Mesa de luz",
    powerW: 100,
    icon: "mesa-luz",
    modes: [],
    defaultMode: "",
    category: "estrutura",
  },
  {
    id: "dimmer",
    name: "Dimmer pack",
    powerW: 0,
    icon: "dimmer",
    modes: [],
    defaultMode: "",
    category: "estrutura",
  },
  {
    id: "ponto_energia",
    name: "Ponto de energia",
    powerW: 0,
    icon: "ponto-energia",
    modes: [],
    defaultMode: "",
    category: "estrutura",
  },

  // ---------- Palco e som ----------
  {
    id: "bateria",
    name: "Bateria",
    powerW: 0,
    icon: "bateria",
    modes: [],
    defaultMode: "",
    category: "palco",
  },
  {
    id: "guitarra",
    name: "Guitarra",
    powerW: 0,
    icon: "guitarra",
    modes: [],
    defaultMode: "",
    category: "palco",
  },
  {
    id: "baixo",
    name: "Baixo",
    powerW: 0,
    icon: "baixo",
    modes: [],
    defaultMode: "",
    category: "palco",
  },
  {
    id: "amplificador",
    name: "Amplificador",
    powerW: 100,
    icon: "amplificador",
    modes: [],
    defaultMode: "",
    category: "palco",
  },
  {
    id: "teclado",
    name: "Teclado",
    powerW: 30,
    icon: "teclado",
    modes: [],
    defaultMode: "",
    category: "palco",
  },
  {
    id: "microfone",
    name: "Microfone",
    powerW: 0,
    icon: "microfone",
    modes: [],
    defaultMode: "",
    category: "palco",
  },
  {
    id: "monitor",
    name: "Monitor de chão",
    powerW: 300,
    icon: "monitor",
    modes: [],
    defaultMode: "",
    category: "palco",
  },
  {
    id: "caixa_pa",
    name: "Caixa de PA",
    powerW: 500,
    icon: "caixa-pa",
    modes: [],
    defaultMode: "",
    category: "palco",
  },
  {
    id: "cabine_dj",
    name: "Cabine de DJ",
    powerW: 200,
    icon: "cabine-dj",
    modes: [],
    defaultMode: "",
    category: "palco",
  },
  {
    id: "pulpito",
    name: "Púlpito",
    powerW: 0,
    icon: "pulpito",
    modes: [],
    defaultMode: "",
    category: "palco",
  },
];

const NON_DMX_IDS = new Set(
  FIXTURES.filter((fixture) => fixture.category !== "luz").map(
    (fixture) => fixture.id,
  ),
);

// Só iluminação entra em patch DMX. Vara, energia e backline ficam fora.
export const isDmxItem = (item: { id: string }) => !NON_DMX_IDS.has(item.id);
