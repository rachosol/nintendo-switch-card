import { svg, type SVGTemplateResult } from "lit";
import { CASE_VIEWBOX, caseBehind, caseFront, type CaseLayout, type ResolvedCase } from "./case-svg";

/** Console shape drawn by the card. */
export type ConsoleModel = "standard" | "oled" | "lite" | "switch2";

/** Simple decorations that approximate special editions (no logos or artwork). */
export type Decoration =
  | "cross_lines"
  | "slimes"
  | "gold_engraving"
  | "zelda"
  | "pokemon_emblems"
  | "mickey_home"
  | "circle_home"
  | "leaf"
  | "triforce";

/** A colour, or a two-stop vertical gradient (top, bottom). */
export type Paint = string | [string, string];

export interface ConsoleTheme {
  model: ConsoleModel;
  /** Left Joy-Con (Lite: ignored, the whole shell uses `body`). */
  left: Paint;
  /** Right Joy-Con (Lite: ignored). */
  right: Paint;
  /** Console front: the tablet frame, or the whole shell of a Lite. */
  body: string;
  /** Buttons and sticks (Lite only; Joy-Con buttons stay dark). */
  buttons: string;
  /** Lite: optional colour of the left-hand controls (D-pad, left stick). */
  buttons_left?: string;
  /** Lite: optional colour of the right-hand controls (ABXY, right stick). */
  buttons_right?: string;
  /** Switch 2: colour of the ring under each stick and of the inner connector. */
  accent_left?: string;
  accent_right?: string;
  decorations?: Decoration[];
}

export interface ThemeColors {
  left?: string;
  right?: string;
  body?: string;
  buttons?: string;
}

const BLACK = "#1c1c1c";
const NEON_BLUE = "#0ab9e6";
const NEON_RED = "#ff3c28";
const NEON_YELLOW = "#e6ff00";
const NEON_GREEN = "#1edc00";
const NEON_PINK = "#ff3278";
const NEON_PURPLE = "#b400e6";
const NEON_ORANGE = "#faa005";
const GRAY = "#828282";
const RED = "#e10f00";
const WHITE = "#ffffff";

const std = (left: Paint, right: Paint, extra: Partial<ConsoleTheme> = {}): ConsoleTheme => ({
  model: "standard", left, right, body: BLACK, buttons: "#2a2a2a", ...extra,
});
const oled = (left: Paint, right: Paint, extra: Partial<ConsoleTheme> = {}): ConsoleTheme => ({
  model: "oled", left, right, body: BLACK, buttons: "#2a2a2a", ...extra,
});
const sw2 = (accentL: string, accentR: string, extra: Partial<ConsoleTheme> = {}): ConsoleTheme => ({
  model: "switch2", left: "#2a2a2d", right: "#2a2a2d", body: "#161618", buttons: "#2a2a2a",
  accent_left: accentL, accent_right: accentR, ...extra,
});
const lite = (body: string, buttons: string, extra: Partial<ConsoleTheme> = {}): ConsoleTheme => ({
  model: "lite", left: body, right: body, body, buttons, ...extra,
});

/**
 * Colour presets for the official editions. Colours are approximations of each
 * edition's front view; special artwork is suggested with simple shapes only.
 */
export const THEMES: Record<string, ConsoleTheme> = {
  // Nintendo Switch (original model)
  standard_gray: std(GRAY, GRAY),
  standard_neon: std(NEON_BLUE, NEON_RED),
  standard_mario_red: std(RED, RED),
  standard_splatoon_2: std(NEON_GREEN, NEON_PINK),
  standard_neon_blue_yellow: std(NEON_BLUE, NEON_YELLOW),
  standard_neon_purple_orange: std(NEON_PURPLE, NEON_ORANGE),
  standard_monster_hunter_xx: std(GRAY, GRAY),
  standard_pokemon_lets_go: std("#c88c32", "#ffdc6e"),
  standard_smash_ultimate: std(GRAY, GRAY, { decorations: ["cross_lines"] }),
  standard_diablo_iii: std(GRAY, GRAY),
  standard_dragon_quest_xi_s: std("#1b4eb8", "#1b4eb8", { decorations: ["slimes"] }),
  standard_tsum_tsum: std(NEON_PURPLE, NEON_PINK, { decorations: ["mickey_home"] }),
  standard_animal_crossing: std("#82e6a0", "#82d2f0"),
  standard_fortnite_wildcat: std("#f5d200", "#1e64dc", { decorations: ["circle_home"] }),
  standard_fortnite_fleet_force: std("#1e64dc", "#f5d200"),
  standard_mario_red_blue: std(RED, RED, { body: "#b4141e" }),
  standard_monster_hunter_rise: std(GRAY, GRAY, { decorations: ["gold_engraving"] }),
  // Nintendo Switch – OLED model
  oled_white: oled(WHITE, WHITE),
  oled_neon: oled(NEON_BLUE, NEON_RED),
  oled_splatoon_3: oled(["#2850ff", "#8c3cdc"], ["#e6ff00", "#3cdc50"]),
  oled_pokemon_scarlet_violet: oled("#e8442a", "#7a3cc0", { decorations: ["pokemon_emblems"] }),
  oled_zelda_totk: oled("#c8a85a", "#c8a85a", { decorations: ["zelda"] }),
  oled_mario_red: oled(RED, RED),
  // Nintendo Switch Lite
  lite_turquoise: lite("#3cc8c8", WHITE),
  lite_yellow: lite("#f5d200", WHITE),
  lite_gray: lite("#6e6e73", "#c8c8cc"),
  lite_coral: lite("#ff7d73", WHITE),
  lite_blue: lite("#4650b4", WHITE),
  lite_pokemon_sword_shield: lite("#cfd2d6", WHITE, { buttons_left: "#00c3e3", buttons_right: "#e6007e" }),
  lite_pokemon_dialga_palkia: lite("#4a4c58", "#151515"),
  lite_animal_crossing_isabelle: lite("#ff7d73", WHITE, { decorations: ["leaf"] }),
  lite_animal_crossing_timmy_tommy: lite("#3cc8c8", WHITE, { decorations: ["leaf"] }),
  lite_zelda_hyrule: lite("#b8995a", "#151515"),
  // Nintendo Switch 2 (dark Joy-Con 2; editions differ in the stick rings and
  // inner connectors). Zelda: green Joy-Con 2 with gold details (press photos;
  // colours are approximations).
  switch2_black: sw2("#3fc1e6", "#ff6464"),
  switch2_zelda_40th: sw2("#d4ae52", "#d4ae52", {
    left: ["#2f7a68", "#1c5246"], right: ["#2f7a68", "#1c5246"], decorations: ["triforce"],
  }),
  switch2_light_purple_green: sw2("#b7a3e6", "#9fdfae"),
  switch2_deep_cut: sw2("#2f6be0", "#f2e07a"),
};

export const DEFAULT_THEME = "oled_white";

/** Display names for the editor (edition names are kept in English). */
export const THEME_LABELS: Record<string, string> = {
  standard_gray: "Switch · Gray",
  standard_neon: "Switch · Neon Blue / Neon Red",
  standard_mario_red: "Switch · Super Mario Odyssey (red)",
  standard_splatoon_2: "Switch · Splatoon 2",
  standard_neon_blue_yellow: "Switch · Neon Blue / Neon Yellow",
  standard_neon_purple_orange: "Switch · Neon Purple / Neon Orange",
  standard_monster_hunter_xx: "Switch · Monster Hunter XX",
  standard_pokemon_lets_go: "Switch · Pokémon: Let's Go",
  standard_smash_ultimate: "Switch · Super Smash Bros. Ultimate",
  standard_diablo_iii: "Switch · Diablo III",
  standard_dragon_quest_xi_s: "Switch · Dragon Quest XI S",
  standard_tsum_tsum: "Switch · Disney Tsum Tsum Festival",
  standard_animal_crossing: "Switch · Animal Crossing: New Horizons",
  standard_fortnite_wildcat: "Switch · Fortnite Wildcat",
  standard_fortnite_fleet_force: "Switch · Fortnite Fleet Force",
  standard_mario_red_blue: "Switch · Mario Red & Blue",
  standard_monster_hunter_rise: "Switch · Monster Hunter Rise",
  oled_white: "OLED · White",
  oled_neon: "OLED · Neon Blue / Neon Red",
  oled_splatoon_3: "OLED · Splatoon 3",
  oled_pokemon_scarlet_violet: "OLED · Pokémon Scarlet & Violet",
  oled_zelda_totk: "OLED · Zelda: Tears of the Kingdom",
  oled_mario_red: "OLED · Mario Red",
  lite_turquoise: "Lite · Turquoise",
  lite_yellow: "Lite · Yellow",
  lite_gray: "Lite · Gray",
  lite_coral: "Lite · Coral",
  lite_blue: "Lite · Blue",
  lite_pokemon_sword_shield: "Lite · Pokémon Sword & Shield",
  lite_pokemon_dialga_palkia: "Lite · Pokémon Dialga & Palkia",
  lite_animal_crossing_isabelle: "Lite · Animal Crossing (Isabelle)",
  lite_animal_crossing_timmy_tommy: "Lite · Animal Crossing (Timmy & Tommy)",
  lite_zelda_hyrule: "Lite · Zelda: Hyrule Edition",
  switch2_black: "Switch 2 · Standard (Light Blue / Light Red)",
  switch2_zelda_40th: "Switch 2 · The Legend of Zelda 40th Anniversary",
  switch2_light_purple_green: "Switch 2 · Joy-Con 2 Light Purple / Light Green",
  switch2_deep_cut: "Switch 2 · Joy-Con 2 Blue / Light Yellow (Deep Cut)",
};

const HEX = /^#(?:[0-9a-f]{3}|[0-9a-f]{6})$/i;
export const isHexColor = (v: unknown): v is string => typeof v === "string" && HEX.test(v);

function toRgb(hex: string): [number, number, number] {
  let h = hex.slice(1);
  if (h.length === 3) h = h.split("").map((c) => c + c).join("");
  const n = parseInt(h, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

/** Mixes a colour with black (amount < 0) or white (amount > 0); amount in -1..1. */
export function shade(hex: string, amount: number): string {
  const target = amount < 0 ? 0 : 255;
  const a = Math.min(1, Math.abs(amount));
  const out = toRgb(hex).map((c) => Math.round(c + (target - c) * a));
  return "#" + out.map((c) => c.toString(16).padStart(2, "0")).join("");
}

/** Relative luminance 0..1, used to pick legible accents. */
export function luminance(hex: string): number {
  const [r, g, b] = toRgb(hex).map((c) => c / 255);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

const base = (p: Paint): string => (Array.isArray(p) ? p[0] : p);

/** Preset plus per-colour overrides. Unknown preset names fall back to the default. */
export function resolveTheme(name?: string, colors?: ThemeColors): ConsoleTheme {
  const t = { ...(THEMES[name ?? DEFAULT_THEME] ?? THEMES[DEFAULT_THEME]) };
  if (colors?.left) t.left = colors.left;
  if (colors?.right) t.right = colors.right;
  if (colors?.body) {
    t.body = colors.body;
    if (t.model === "lite") { t.left = colors.body; t.right = colors.body; }
  }
  if (colors?.buttons) {
    t.buttons = colors.buttons;
    t.buttons_left = undefined;
    t.buttons_right = undefined;
  }
  return t;
}

function paintDef(id: string, p: Paint): SVGTemplateResult {
  const [top, bottom] = Array.isArray(p) ? p : [p, p];
  return svg`<linearGradient id=${id} x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color=${top}/><stop offset="100%" stop-color=${bottom}/>
    </linearGradient>`;
}

function shared(theme: ConsoleTheme): SVGTemplateResult {
  return svg`
    ${paintDef("nscPaintL", theme.left)}
    ${paintDef("nscPaintR", theme.right)}
    <linearGradient id="nscShadeL" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#fff" stop-opacity="0.35"/>
      <stop offset="50%" stop-color="#fff" stop-opacity="0.05"/>
      <stop offset="100%" stop-color="#000" stop-opacity="0.2"/>
    </linearGradient>
    <linearGradient id="nscShadeR" x1="1" y1="0" x2="0" y2="0">
      <stop offset="0%" stop-color="#fff" stop-opacity="0.35"/>
      <stop offset="50%" stop-color="#fff" stop-opacity="0.05"/>
      <stop offset="100%" stop-color="#000" stop-opacity="0.2"/>
    </linearGradient>
    <linearGradient id="nscShadeV" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#fff" stop-opacity="0.22"/>
      <stop offset="55%" stop-color="#fff" stop-opacity="0"/>
      <stop offset="100%" stop-color="#000" stop-opacity="0.2"/>
    </linearGradient>
    <linearGradient id="nscBody" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color=${shade(theme.body, 0.1)}/>
      <stop offset="100%" stop-color=${shade(theme.body, -0.6)}/>
    </linearGradient>
    <radialGradient id="nscStick" cx="35%" cy="30%" r="75%">
      <stop offset="0%" stop-color="#5a5a5a"/>
      <stop offset="100%" stop-color="#0a0a0a"/>
    </radialGradient>
    <radialGradient id="nscBtn" cx="35%" cy="30%" r="75%">
      <stop offset="0%" stop-color="#5e5e5e"/>
      <stop offset="100%" stop-color="#1a1a1a"/>
    </radialGradient>`;
}

/* Geometry at real scale: 1 mm = 2.5 units. Switch with Joy-Con 239 x 102 mm
 * (OLED 242 x 102), Joy-Con 35.9 mm wide; Lite 208 x 91.1 mm. Screens: 6.2"
 * (137 x 77 mm), OLED 7" (155 x 87 mm), Lite 5.5" (122 x 68.5 mm). */
export const VIEWBOX = "0 0 600 264";
const TOP = 4;
const H = 255;
const BOTTOM = TOP + H;
const JC_W = 90;
const JC_L = `M ${1 + JC_W} ${TOP} L 31 ${TOP} Q 1 ${TOP} 1 ${TOP + 30} L 1 ${BOTTOM - 30} Q 1 ${BOTTOM} 31 ${BOTTOM} L ${1 + JC_W} ${BOTTOM} Z`;
const RX0 = 599 - JC_W;
const JC_R = `M ${RX0} ${TOP} L ${RX0} ${BOTTOM} L 569 ${BOTTOM} Q 599 ${BOTTOM} 599 ${BOTTOM - 30} L 599 ${TOP + 30} Q 599 ${TOP} 569 ${TOP} Z`;
// Control centres
const LX = 46; // left Joy-Con centre line
const RX = RX0 + 45; // right Joy-Con centre line

function slime(x: number, y: number): SVGTemplateResult {
  return svg`<g>
    <path d="M ${x - 8} ${y + 5} Q ${x - 8} ${y - 3} ${x} ${y - 11} Q ${x + 8} ${y - 3} ${x + 8} ${y + 5} Q ${x} ${y + 8} ${x - 8} ${y + 5} Z"
      fill="#5ab4ff" stroke="#e8f4ff" stroke-width="1"/>
    <circle cx=${x - 3} cy=${y} r="1.2" fill="#0a1a3a"/><circle cx=${x + 3} cy=${y} r="1.2" fill="#0a1a3a"/>
  </g>`;
}

function joyConDecorations(theme: ConsoleTheme): SVGTemplateResult[] {
  const out: SVGTemplateResult[] = [];
  for (const d of theme.decorations ?? []) {
    switch (d) {
      case "cross_lines":
        out.push(svg`<g stroke="#ffffff" stroke-width="3" opacity="0.85" fill="none">
          <line x1="1" y1="112" x2=${1 + JC_W} y2="112"/><line x1=${LX + 22} y1=${TOP} x2=${LX + 22} y2=${BOTTOM}/>
          <line x1=${RX0} y1="112" x2="599" y2="112"/><line x1=${RX - 22} y1=${TOP} x2=${RX - 22} y2=${BOTTOM}/>
        </g>`);
        break;
      case "slimes":
        out.push(svg`${slime(20, 112)}${slime(74, 200)}${slime(22, 236)}${slime(582, 122)}${slime(530, 112)}${slime(578, 236)}`);
        break;
      case "gold_engraving":
        out.push(svg`<g stroke="#c9a44c" stroke-width="1.6" fill="none" opacity="0.9">
          <path d="M 10 112 Q 46 98 84 114 M 10 196 Q 46 184 84 200 M 18 242 Q 46 230 84 244"/>
          <path d="M 516 112 Q 554 98 592 114 M 516 128 Q 554 116 592 130 M 556 242 Q 574 232 592 240"/>
        </g>`);
        break;
      case "zelda":
        out.push(svg`<g fill="none" stroke-width="2">
          <path d="M 8 112 Q 46 98 86 114 Q 46 126 8 112 Z M 10 196 Q 46 184 84 200" stroke="#2f6b4f"/>
          <path d="M 18 242 Q 46 230 84 244" stroke="#f4f1e6"/>
          <path d="M 514 112 Q 554 98 594 114 Q 554 126 514 112 Z M 516 128 Q 554 116 592 130" stroke="#2f6b4f"/>
          <path d="M 556 242 Q 574 232 592 240" stroke="#f4f1e6"/>
        </g>`);
        break;
      case "pokemon_emblems":
        out.push(svg`<circle cx=${LX} cy="236" r="10" fill="#ff8a1f" opacity="0.95"/>
          <circle cx=${LX} cy="236" r="4" fill="none" stroke="#fff3e0" stroke-width="1.6"/>
          <circle cx=${RX + 12} cy="118" r="10" fill="#5a1f8c" opacity="0.95"/>
          <circle cx=${RX + 12} cy="118" r="4" fill="none" stroke="#efe3ff" stroke-width="1.6"/>`);
        break;
      case "mickey_home":
        out.push(svg`<circle cx=${RX - 25} cy="211" r="4.5" fill="#0a0a0a"/><circle cx=${RX - 11} cy="211" r="4.5" fill="#0a0a0a"/>`);
        break;
      case "circle_home":
        out.push(svg`<circle cx=${RX - 18} cy="218" r="11.5" fill="none" stroke="#f5d200" stroke-width="2"/>`);
        break;
      default:
        break;
    }
  }
  return out;
}

function renderJoyConModel(theme: ConsoleTheme, screen?: ScreenImage, kase?: ResolvedCase, closed = false): SVGTemplateResult {
  const strokeL = shade(base(theme.left), -0.22);
  const strokeR = shade(base(theme.right), -0.22);
  const accentL = luminance(base(theme.left)) > 0.6 ? "#9aa2a6" : shade(base(theme.left), -0.55);
  const accentR = luminance(base(theme.right)) > 0.6 ? "#5d666b" : shade(base(theme.right), -0.55);
  const isOled = theme.model === "oled";
  const tablet = { x: 1 + JC_W, w: RX0 - 1 - JC_W }; // 418 units = 167 mm
  const cx = tablet.x + tablet.w / 2;
  const cy = TOP + H / 2;
  // Visible panel (16:9) and the black ring around it.
  const panel = isOled ? { w: 388, h: 218 } : { w: 342, h: 192 };
  const ring = isOled ? 6 : 10;
  const abxy = (x: number, y: number, t: string) => svg`
    <circle cx=${x} cy=${y} r="9.5" fill="url(#nscBtn)"/>
    <text x=${x} y=${y + 3.8} font-size="10" fill="#aaa" text-anchor="middle" font-weight="bold">${t}</text>`;
  const layout: CaseLayout = {
    x0: 1, x1: 1 + JC_W, top: TOP, bottom: BOTTOM, r: 30,
    screen: { x: cx - panel.w / 2, y: cy - panel.h / 2, w: panel.w, h: panel.h },
    sticks: [{ x: LX, y: 70, r: 20 }, { x: RX, y: 158, r: 20 }],
    buttons: [
      { x: LX, y: 133, r: 9 }, { x: LX, y: 183, r: 9 }, { x: LX - 25, y: 158, r: 9 }, { x: LX + 25, y: 158, r: 9 },
      { x: RX, y: 45, r: 9.5 }, { x: RX + 25, y: 70, r: 9.5 }, { x: RX - 25, y: 70, r: 9.5 }, { x: RX, y: 95, r: 9.5 },
      { x: RX - 18, y: 218, r: 8 },
    ],
    squares: [{ x: 58, y: 211, w: 15, h: 15 }],
  };
  return svg`
<svg viewBox=${kase ? CASE_VIEWBOX : VIEWBOX} xmlns="http://www.w3.org/2000/svg" aria-hidden="true" data-model=${theme.model}>
  <defs>${shared(theme)}</defs>
  ${kase ? caseBehind(layout, kase) : svg``}
  <ellipse cx="300" cy=${BOTTOM + 2} rx="285" ry="4" fill="#000" opacity="0.18"/>
  <!-- Tablet -->
  <rect class="body" x=${tablet.x - 4} y=${TOP} width=${tablet.w + 8} height=${H} rx="8" fill="url(#nscBody)"/>
  <rect x=${cx - panel.w / 2 - ring} y=${cy - panel.h / 2 - ring} width=${panel.w + ring * 2} height=${panel.h + ring * 2} rx="4" fill="#040404"/>
  <rect x=${cx - panel.w / 2} y=${cy - panel.h / 2} width=${panel.w} height=${panel.h} rx="2" fill="#0c0c0c"/>
  ${screenLayer({ x: cx - panel.w / 2, y: cy - panel.h / 2, w: panel.w, h: panel.h }, screen)}
  <!-- Joy-Con L -->
  <path class="joycon-left" d=${JC_L} fill="url(#nscPaintL)" stroke=${strokeL} stroke-width="1.5"/>
  <path d=${JC_L} fill="url(#nscShadeL)"/>
  <rect x=${1 + JC_W - 3} y=${TOP} width="3" height=${H} fill="#000" opacity="0.35"/>
  <circle cx=${LX} cy="70" r="20" fill="url(#nscStick)"/>
  <circle cx=${LX} cy="70" r="14" fill="#0a0a0a"/>
  <circle cx=${LX} cy="133" r="9" fill="url(#nscBtn)"/>
  <circle cx=${LX} cy="183" r="9" fill="url(#nscBtn)"/>
  <circle cx=${LX - 25} cy="158" r="9" fill="url(#nscBtn)"/>
  <circle cx=${LX + 25} cy="158" r="9" fill="url(#nscBtn)"/>
  <rect x="64" y="21" width="14" height="4" rx="2" fill=${accentL}/>
  <rect x="58" y="211" width="15" height="15" rx="2.5" fill="url(#nscBtn)"/>
  <!-- Joy-Con R -->
  <path class="joycon-right" d=${JC_R} fill="url(#nscPaintR)" stroke=${strokeR} stroke-width="1.5"/>
  <path d=${JC_R} fill="url(#nscShadeR)"/>
  <rect x=${RX0} y=${TOP} width="3" height=${H} fill="#000" opacity="0.35"/>
  ${joyConDecorations(theme)}
  ${abxy(RX, 45, "X")}${abxy(RX + 25, 70, "A")}${abxy(RX - 25, 70, "Y")}${abxy(RX, 95, "B")}
  <circle cx=${RX} cy="158" r="20" fill="url(#nscStick)"/>
  <circle cx=${RX} cy="158" r="14" fill="#0a0a0a"/>
  <g stroke=${accentR} stroke-width="3.5" stroke-linecap="round">
    <line x1=${RX - 32} y1="23" x2=${RX - 18} y2="23"/>
    <line x1=${RX - 25} y1="16" x2=${RX - 25} y2="30"/>
  </g>
  <circle cx=${RX - 18} cy="218" r="8" fill="#0a0a0a"/>
  <circle cx=${RX - 18} cy="218" r="7" fill="none" stroke="#aaa" stroke-width="0.8" opacity="0.4"/>
  ${kase ? caseFront(layout, kase, closed) : svg``}
</svg>`;
}

function renderLite(theme: ConsoleTheme, screen?: ScreenImage, kase?: ResolvedCase, closed = false): SVGTemplateResult {
  const btnL = theme.buttons_left ?? theme.buttons;
  const btnR = theme.buttons_right ?? theme.buttons;
  const btn = theme.buttons;
  const label = (c: string) => (luminance(c) > 0.55 ? shade(c, -0.55) : shade(c, 0.6));
  const stroke = shade(theme.body, -0.25);
  const leaf = (theme.decorations ?? []).includes("leaf");
  // Shell 520 x 228 (208 x 91.1 mm), centred.
  const x0 = 40;
  const y0 = 16;
  const w = 520;
  const h = 228;
  const cy = y0 + h / 2;
  const face = (x: number, y: number, t: string) => svg`
    <circle cx=${x} cy=${y} r="9.5" fill=${btnR} stroke=${shade(btnR, -0.25)} stroke-width="1"/>
    <text x=${x} y=${y + 3.6} font-size="10" fill=${label(btnR)} text-anchor="middle" font-weight="bold">${t}</text>`;
  const layout: CaseLayout = {
    x0: x0, x1: 130, top: y0, bottom: y0 + h, r: 52,
    screen: { x: 300 - 152.5, y: cy - 85.5, w: 305, h: 171 },
    sticks: [{ x: 85, y: 72, r: 21 }, { x: 500, y: 160, r: 21 }],
    buttons: [
      { x: 515, y: 56, r: 9.5 }, { x: 537, y: 78, r: 9.5 }, { x: 493, y: 78, r: 9.5 }, { x: 515, y: 100, r: 9.5 },
      { x: 490, y: 210, r: 7.5 },
    ],
    squares: [{ x: 96, y: 200, w: 13, h: 13 }, { x: 79, y: 132, w: 12, h: 44 }, { x: 63, y: 148, w: 44, h: 12 }],
  };
  return svg`
<svg viewBox=${kase ? CASE_VIEWBOX : VIEWBOX} xmlns="http://www.w3.org/2000/svg" aria-hidden="true" data-model="lite">
  <defs>${shared(theme)}</defs>
  ${kase ? caseBehind(layout, kase) : svg``}
  <ellipse cx="300" cy=${y0 + h + 3} rx="250" ry="4" fill="#000" opacity="0.18"/>
  <rect class="body" x=${x0} y=${y0} width=${w} height=${h} rx="52" fill=${theme.body} stroke=${stroke} stroke-width="1.5"/>
  <rect x=${x0} y=${y0} width=${w} height=${h} rx="52" fill="url(#nscShadeV)"/>
  <rect x="130" y=${cy - 102} width="340" height="204" rx="10" fill="#060606"/>
  <rect x=${300 - 152.5} y=${cy - 85.5} width="305" height="171" rx="2" fill="#0c0c0c"/>
  ${screenLayer({ x: 300 - 152.5, y: cy - 85.5, w: 305, h: 171 }, screen)}
  <!-- Left controls -->
  <rect x="104" y="30" width="14" height="4" rx="2" fill=${shade(btn, -0.3)}/>
  <circle cx="85" cy="72" r="21" fill=${shade(btnL, -0.2)}/>
  <circle cx="85" cy="72" r="15" fill=${btnL}/>
  <path d="M 79 132 h 12 v 16 h 16 v 12 h -16 v 16 h -12 v -16 h -16 v -12 h 16 Z"
    fill=${btnL} stroke=${shade(btnL, -0.25)} stroke-width="1"/>
  <rect x="96" y="200" width="13" height="13" rx="2.5" fill=${shade(btn, -0.3)}/>
  <!-- Right controls -->
  <g stroke=${shade(btn, -0.3)} stroke-width="3.5" stroke-linecap="round">
    <line x1="482" y1="32" x2="496" y2="32"/><line x1="489" y1="25" x2="489" y2="39"/>
  </g>
  ${face(515, 56, "X")}${face(537, 78, "A")}${face(493, 78, "Y")}${face(515, 100, "B")}
  <circle cx="500" cy="160" r="21" fill=${shade(btnR, -0.2)}/>
  <circle cx="500" cy="160" r="15" fill=${btnR}/>
  <circle cx="490" cy="210" r="7.5" fill=${shade(btn, -0.3)}/>
  ${leaf
    ? svg`<path class="leaf" d="M 512 228 Q 512 202 540 194 Q 543 222 512 228 Z" fill="#ffffff" opacity="0.95"/>`
    : svg``}
  ${kase ? caseFront(layout, kase, closed) : svg``}
</svg>`;
}

/* Switch 2 at 2.2 units per mm: 272 x 116 mm with Joy-Con 2 (598 x 255),
 * Joy-Con 2 about 35 mm wide, 7.9" screen (175 x 98 mm, 385 x 216). The
 * Joy-Con 2 attach with magnets: no rail, a coloured connector on the inner
 * edge and a coloured ring under each stick. */
function renderSwitch2(theme: ConsoleTheme, screen?: ScreenImage, kase?: ResolvedCase, closed = false): SVGTemplateResult {
  // Joy-Con 2 about 35 mm wide (owner's photos). The controls sit in the
  // middle 60 % of the Joy-Con, with a clear margin to the outer edge.
  const W = 76;
  const R = 36;
  const L = `M ${1 + W} ${TOP} L ${1 + R} ${TOP} Q 1 ${TOP} 1 ${TOP + R} L 1 ${BOTTOM - R} Q 1 ${BOTTOM} ${1 + R} ${BOTTOM} L ${1 + W} ${BOTTOM} Z`;
  const rx0 = 599 - W;
  const Rp = `M ${rx0} ${TOP} L ${rx0} ${BOTTOM} L ${599 - R} ${BOTTOM} Q 599 ${BOTTOM} 599 ${BOTTOM - R} L 599 ${TOP + R} Q 599 ${TOP} ${599 - R} ${TOP} Z`;
  const lx = 1 + W / 2;
  const rx = rx0 + W / 2;
  const row1 = 64; // left stick, ABXY
  const row2 = 134; // D-pad buttons, right stick
  const d = 16; // distance from the centre of a button cluster to each button
  const accL = theme.accent_left ?? "#3fc1e6";
  const accR = theme.accent_right ?? "#ff6464";
  const strokeL = shade(base(theme.left), -0.35);
  const strokeR = shade(base(theme.right), -0.35);
  const mark = luminance(base(theme.left)) > 0.5 ? "#4a4a4a" : "#8a8f93";
  const cx = 300;
  const cy = TOP + H / 2;
  const panel = { w: 385, h: 216 };
  const ring = 5;
  const stick = (x: number, y: number, acc: string) => svg`
    <circle cx=${x} cy=${y} r="17.5" fill=${acc}/>
    <circle cx=${x} cy=${y} r="14.5" fill="url(#nscStick)"/>
    <circle cx=${x} cy=${y} r="10" fill="#0a0a0a"/>`;
  const abxy = (x: number, y: number, t: string) => svg`
    <circle cx=${x} cy=${y} r="7.5" fill="url(#nscBtn)"/>
    <text x=${x} y=${y + 3} font-size="8" fill="#aaa" text-anchor="middle" font-weight="bold">${t}</text>`;
  const triforce = (theme.decorations ?? []).includes("triforce");
  const tri = (x: number, y: number, s: number) => svg`
    <path d="M ${x} ${y - s} L ${x + s / 2} ${y} L ${x - s / 2} ${y} Z"/>`;
  const capture = { x: lx + 8, y: 170, s: 12 };
  const home = { x: rx - 9, y: 172 };
  const cBtn = { x: rx - 9, y: 196 };
  const layout: CaseLayout = {
    x0: 1, x1: 1 + W, top: TOP, bottom: BOTTOM, r: R,
    screen: { x: cx - panel.w / 2, y: cy - panel.h / 2, w: panel.w, h: panel.h },
    sticks: [{ x: lx, y: row1, r: 17.5 }, { x: rx, y: row2, r: 17.5 }],
    buttons: [
      { x: lx, y: row2 - d, r: 7.5 }, { x: lx, y: row2 + d, r: 7.5 }, { x: lx - d, y: row2, r: 7.5 }, { x: lx + d, y: row2, r: 7.5 },
      { x: rx, y: row1 - d, r: 7.5 }, { x: rx + d, y: row1, r: 7.5 }, { x: rx - d, y: row1, r: 7.5 }, { x: rx, y: row1 + d, r: 7.5 },
      { x: home.x, y: home.y, r: 7 }, { x: cBtn.x, y: cBtn.y, r: 6 },
    ],
    squares: [{ x: capture.x - capture.s / 2, y: capture.y - capture.s / 2, w: capture.s, h: capture.s }],
  };
  return svg`
<svg viewBox=${kase ? CASE_VIEWBOX : VIEWBOX} xmlns="http://www.w3.org/2000/svg" aria-hidden="true" data-model="switch2">
  <defs>${shared(theme)}</defs>
  ${kase ? caseBehind(layout, kase) : svg``}
  <ellipse cx="300" cy=${BOTTOM + 2} rx="290" ry="4" fill="#000" opacity="0.18"/>
  <!-- Tablet -->
  <rect class="body" x=${1 + W - 6} y=${TOP} width=${rx0 - 1 - W + 12} height=${H} rx="6" fill="url(#nscBody)"/>
  <rect x=${cx - panel.w / 2 - ring} y=${cy - panel.h / 2 - ring} width=${panel.w + ring * 2} height=${panel.h + ring * 2} rx="5" fill="#040404"/>
  <rect x=${cx - panel.w / 2} y=${cy - panel.h / 2} width=${panel.w} height=${panel.h} rx="2" fill="#0c0c0c"/>
  ${screenLayer({ x: cx - panel.w / 2, y: cy - panel.h / 2, w: panel.w, h: panel.h }, screen)}
  <!-- Joy-Con 2 L -->
  <path class="joycon-left" d=${L} fill="url(#nscPaintL)" stroke=${strokeL} stroke-width="1.5"/>
  <path d=${L} fill="url(#nscShadeL)" opacity="0.6"/>
  <rect class="connector-left" x=${1 + W - 3} y=${TOP + 26} width="3" height=${H - 52} rx="1.5" fill=${accL}/>
  <rect x=${lx + 8} y="20" width="12" height="3.2" rx="1.6" fill=${mark}/>
  ${stick(lx, row1, accL)}
  <circle cx=${lx} cy=${row2 - d} r="7.5" fill="url(#nscBtn)"/>
  <circle cx=${lx} cy=${row2 + d} r="7.5" fill="url(#nscBtn)"/>
  <circle cx=${lx - d} cy=${row2} r="7.5" fill="url(#nscBtn)"/>
  <circle cx=${lx + d} cy=${row2} r="7.5" fill="url(#nscBtn)"/>
  <rect x=${capture.x - capture.s / 2} y=${capture.y - capture.s / 2} width=${capture.s} height=${capture.s} rx="3" fill="url(#nscBtn)"/>
  ${triforce
    ? svg`<g class="triforce" fill=${accL}>${tri(lx, 206, 10)}${tri(lx - 5, 216, 10)}${tri(lx + 5, 216, 10)}</g>`
    : svg``}
  <!-- Joy-Con 2 R -->
  <path class="joycon-right" d=${Rp} fill="url(#nscPaintR)" stroke=${strokeR} stroke-width="1.5"/>
  <path d=${Rp} fill="url(#nscShadeR)" opacity="0.6"/>
  <rect class="connector-right" x=${rx0} y=${TOP + 26} width="3" height=${H - 52} rx="1.5" fill=${accR}/>
  <g stroke=${mark} stroke-width="3" stroke-linecap="round">
    <line x1=${rx - 20} y1="22" x2=${rx - 9} y2="22"/><line x1=${rx - 14.5} y1="16.5" x2=${rx - 14.5} y2="27.5"/>
  </g>
  ${abxy(rx, row1 - d, "X")}${abxy(rx + d, row1, "A")}${abxy(rx - d, row1, "Y")}${abxy(rx, row1 + d, "B")}
  ${stick(rx, row2, accR)}
  <circle cx=${home.x} cy=${home.y} r="7" fill="#0a0a0a"/>
  <circle cx=${home.x} cy=${home.y} r="6" fill="none" stroke="#aaa" stroke-width="0.8" opacity="0.4"/>
  <circle class="c-button" cx=${cBtn.x} cy=${cBtn.y} r="6" fill="url(#nscBtn)"/>
  <text x=${cBtn.x} y=${cBtn.y + 3} font-size="7.5" fill="#aaa" text-anchor="middle" font-weight="bold">C</text>
  ${kase ? caseFront(layout, kase, closed) : svg``}
</svg>`;
}

/** Picture shown on the console screen (the running game's icon). */
export interface ScreenImage {
  href: string;
  /** Called when the picture cannot be loaded (e.g. a game without an icon). */
  onError?: () => void;
}

/**
 * Draws a picture inside the screen rectangle: a dimmed, blurred copy fills the
 * 16:9 panel and the square icon sits in the middle with rounded corners, like
 * the HOME menu tile.
 */
function screenLayer(r: { x: number; y: number; w: number; h: number }, img?: ScreenImage): SVGTemplateResult {
  if (!img) return svg``;
  const s = Math.round(r.h * 0.8);
  const ix = r.x + (r.w - s) / 2;
  const iy = r.y + (r.h - s) / 2;
  const onError = () => img.onError?.();
  return svg`
  <defs>
    <clipPath id="nscScreenClip"><rect x=${r.x} y=${r.y} width=${r.w} height=${r.h} rx="2"/></clipPath>
    <clipPath id="nscIconClip"><rect x=${ix} y=${iy} width=${s} height=${s} rx=${s * 0.06}/></clipPath>
    <filter id="nscScreenBlur" x="0" y="0" width="1" height="1"><feGaussianBlur stdDeviation="10"/></filter>
  </defs>
  <g class="screen-game" clip-path="url(#nscScreenClip)">
    <image href=${img.href} x=${r.x - 20} y=${r.y - 20} width=${r.w + 40} height=${r.h + 40}
      preserveAspectRatio="xMidYMid slice" filter="url(#nscScreenBlur)" opacity="0.45" @error=${onError}/>
    <image class="game-icon" href=${img.href} x=${ix} y=${iy} width=${s} height=${s}
      preserveAspectRatio="xMidYMid meet" clip-path="url(#nscIconClip)" @error=${onError}/>
  </g>`;
}

/** Renders the handheld for a theme (preset plus overrides), optionally with a picture on the screen. */
export function renderHandheld(
  theme: ConsoleTheme = THEMES[DEFAULT_THEME],
  screen?: ScreenImage,
  kase?: ResolvedCase,
  closed = false
): SVGTemplateResult {
  // A closed cover hides the screen.
  const shown = kase && closed ? undefined : screen;
  if (theme.model === "lite") return renderLite(theme, shown, kase, closed);
  if (theme.model === "switch2") return renderSwitch2(theme, shown, kase, closed);
  return renderJoyConModel(theme, shown, kase, closed);
}

/** Default artwork (white OLED), kept for backwards compatibility. */
export const svgHandheld = renderHandheld();
