import { svg, type SVGTemplateResult } from "lit";

/** Console shape drawn by the card. */
export type ConsoleModel = "standard" | "oled" | "lite";

/** Simple decorations that approximate special editions (no logos or artwork). */
export type Decoration =
  | "cross_lines"
  | "slimes"
  | "gold_engraving"
  | "zelda"
  | "pokemon_emblems"
  | "mickey_home"
  | "circle_home"
  | "leaf";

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

const JC_L = "M 22 14 Q 4 14 4 36 L 4 164 Q 4 186 22 186 L 60 186 L 60 14 Z";
const JC_R = "M 540 14 L 540 186 L 578 186 Q 596 186 596 164 L 596 36 Q 596 14 578 14 Z";

function slime(x: number, y: number): SVGTemplateResult {
  return svg`<g>
    <path d="M ${x - 6} ${y + 4} Q ${x - 6} ${y - 2} ${x} ${y - 8} Q ${x + 6} ${y - 2} ${x + 6} ${y + 4} Q ${x} ${y + 6} ${x - 6} ${y + 4} Z"
      fill="#5ab4ff" stroke="#e8f4ff" stroke-width="0.8"/>
    <circle cx=${x - 2} cy=${y} r="0.9" fill="#0a1a3a"/><circle cx=${x + 2} cy=${y} r="0.9" fill="#0a1a3a"/>
  </g>`;
}

function joyConDecorations(theme: ConsoleTheme): SVGTemplateResult[] {
  const out: SVGTemplateResult[] = [];
  for (const d of theme.decorations ?? []) {
    switch (d) {
      case "cross_lines":
        out.push(svg`<g stroke="#ffffff" stroke-width="2" opacity="0.85" fill="none">
          <line x1="4" y1="128" x2="60" y2="128"/><line x1="46" y1="14" x2="46" y2="186"/>
          <line x1="540" y1="100" x2="596" y2="100"/><line x1="556" y1="14" x2="556" y2="186"/>
        </g>`);
        break;
      case "slimes":
        out.push(svg`${slime(16, 68)}${slime(46, 132)}${slime(20, 172)}${slime(586, 98)}${slime(556, 116)}${slime(584, 172)}`);
        break;
      case "gold_engraving":
        out.push(svg`<g stroke="#c9a44c" stroke-width="1.1" fill="none" opacity="0.9">
          <path d="M 10 70 Q 30 60 54 72 M 10 132 Q 30 124 54 136 M 14 176 Q 32 166 54 178"/>
          <path d="M 546 92 Q 566 84 590 96 M 546 112 Q 568 104 590 116 M 548 176 Q 566 168 590 178"/>
        </g>`);
        break;
      case "zelda":
        out.push(svg`<g fill="none" stroke-width="1.4">
          <path d="M 8 66 Q 32 58 56 70 Q 32 78 8 66 Z M 10 134 Q 30 126 54 138" stroke="#2f6b4f"/>
          <path d="M 12 172 Q 32 164 54 176" stroke="#f4f1e6"/>
          <path d="M 544 94 Q 568 86 592 98 Q 568 106 544 94 Z M 546 114 Q 566 106 590 118" stroke="#2f6b4f"/>
          <path d="M 546 176 Q 566 168 590 178" stroke="#f4f1e6"/>
        </g>`);
        break;
      case "pokemon_emblems":
        out.push(svg`<circle cx="32" cy="172" r="7" fill="#ff8a1f" opacity="0.95"/>
          <circle cx="32" cy="172" r="3" fill="none" stroke="#fff3e0" stroke-width="1.2"/>
          <circle cx="572" cy="104" r="7" fill="#5a1f8c" opacity="0.95"/>
          <circle cx="572" cy="104" r="3" fill="none" stroke="#efe3ff" stroke-width="1.2"/>`);
        break;
      case "mickey_home":
        out.push(svg`<circle cx="547" cy="153" r="3" fill="#0a0a0a"/><circle cx="557" cy="153" r="3" fill="#0a0a0a"/>`);
        break;
      case "circle_home":
        out.push(svg`<circle cx="552" cy="158" r="7.5" fill="none" stroke="#f5d200" stroke-width="1.5"/>`);
        break;
      default:
        break;
    }
  }
  return out;
}

function renderJoyConModel(theme: ConsoleTheme): SVGTemplateResult {
  const strokeL = shade(base(theme.left), -0.22);
  const strokeR = shade(base(theme.right), -0.22);
  const accentL = luminance(base(theme.left)) > 0.6 ? "#9aa2a6" : shade(base(theme.left), -0.55);
  const accentR = luminance(base(theme.right)) > 0.6 ? "#5d666b" : shade(base(theme.right), -0.55);
  // OLED: slimmer bezel around a larger panel.
  const isOled = theme.model === "oled";
  const bezel = isOled ? { x: 71, y: 20, w: 458, h: 160 } : { x: 75, y: 22, w: 450, h: 156 };
  const panel = isOled ? { x: 79, y: 26, w: 442, h: 148 } : { x: 87, y: 30, w: 426, h: 140 };
  return svg`
<svg viewBox="0 0 600 200" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" data-model=${theme.model}>
  <defs>${shared(theme)}</defs>
  <ellipse cx="300" cy="194" rx="270" ry="5" fill="#000" opacity="0.18"/>
  <!-- Joy-Con L -->
  <path class="joycon-left" d=${JC_L} fill="url(#nscPaintL)" stroke=${strokeL} stroke-width="1.2"/>
  <path d=${JC_L} fill="url(#nscShadeL)"/>
  <circle cx="22" cy="42" r="11" fill="url(#nscStick)"/>
  <circle cx="22" cy="42" r="8" fill="#0a0a0a"/>
  <circle cx="32" cy="86" r="5" fill="url(#nscBtn)"/>
  <circle cx="32" cy="116" r="5" fill="url(#nscBtn)"/>
  <circle cx="18" cy="101" r="5" fill="url(#nscBtn)"/>
  <circle cx="46" cy="101" r="5" fill="url(#nscBtn)"/>
  <rect x="44" y="38" width="9" height="2" rx="1" fill=${accentL}/>
  <rect x="42" y="148" width="9" height="9" rx="1.5" fill="url(#nscBtn)"/>
  <!-- Tablet -->
  <rect x="60" y="14" width="3" height="172" fill="#000" opacity="0.55"/>
  <rect class="body" x="63" y="6" width="474" height="188" rx="10" fill="url(#nscBody)"/>
  <rect x=${bezel.x} y=${bezel.y} width=${bezel.w} height=${bezel.h} rx="4" fill="#040404"/>
  <rect x=${panel.x} y=${panel.y} width=${panel.w} height=${panel.h} rx="2" fill="#0c0c0c"/>
  <rect x="294" y="190" width="14" height="2" rx="1" fill="#000" opacity="0.7"/>
  <!-- Joy-Con R -->
  <rect x="537" y="14" width="3" height="172" fill="#000" opacity="0.55"/>
  <path class="joycon-right" d=${JC_R} fill="url(#nscPaintR)" stroke=${strokeR} stroke-width="1.2"/>
  <path d=${JC_R} fill="url(#nscShadeR)"/>
  ${joyConDecorations(theme)}
  <circle cx="572" cy="42" r="6" fill="url(#nscBtn)"/>
  <text x="572" y="45" font-size="7" fill="#aaa" text-anchor="middle" font-weight="bold">X</text>
  <circle cx="586" cy="56" r="6" fill="url(#nscBtn)"/>
  <text x="586" y="59" font-size="7" fill="#aaa" text-anchor="middle" font-weight="bold">A</text>
  <circle cx="558" cy="56" r="6" fill="url(#nscBtn)"/>
  <text x="558" y="59" font-size="7" fill="#aaa" text-anchor="middle" font-weight="bold">Y</text>
  <circle cx="572" cy="70" r="6" fill="url(#nscBtn)"/>
  <text x="572" y="73" font-size="7" fill="#aaa" text-anchor="middle" font-weight="bold">B</text>
  <circle cx="578" cy="138" r="11" fill="url(#nscStick)"/>
  <circle cx="578" cy="138" r="8" fill="#0a0a0a"/>
  <g stroke=${accentR} stroke-width="2" stroke-linecap="round">
    <line x1="548" y1="38" x2="556" y2="38"/>
    <line x1="552" y1="34" x2="552" y2="42"/>
  </g>
  <circle cx="552" cy="158" r="5" fill="#0a0a0a"/>
  <circle cx="552" cy="158" r="4.5" fill="none" stroke="#aaa" stroke-width="0.6" opacity="0.4"/>
</svg>`;
}

function renderLite(theme: ConsoleTheme): SVGTemplateResult {
  const btnL = theme.buttons_left ?? theme.buttons;
  const btnR = theme.buttons_right ?? theme.buttons;
  const btn = theme.buttons;
  const label = (c: string) => (luminance(c) > 0.55 ? shade(c, -0.55) : shade(c, 0.6));
  const stroke = shade(theme.body, -0.25);
  const leaf = (theme.decorations ?? []).includes("leaf");
  const face = (x: number, y: number, t: string) => svg`
    <circle cx=${x} cy=${y} r="7" fill=${btnR} stroke=${shade(btnR, -0.25)} stroke-width="0.8"/>
    <text x=${x} y=${y + 2.6} font-size="7.5" fill=${label(btnR)} text-anchor="middle" font-weight="bold">${t}</text>`;
  return svg`
<svg viewBox="0 0 600 200" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" data-model="lite">
  <defs>${shared(theme)}</defs>
  <ellipse cx="300" cy="194" rx="235" ry="5" fill="#000" opacity="0.18"/>
  <rect class="body" x="66" y="10" width="468" height="180" rx="44" fill=${theme.body} stroke=${stroke} stroke-width="1.2"/>
  <rect x="66" y="10" width="468" height="180" rx="44" fill="url(#nscShadeV)"/>
  <rect x="150" y="18" width="300" height="164" rx="8" fill="#060606"/>
  <rect x="162" y="30" width="276" height="140" rx="2" fill="#0c0c0c"/>
  <!-- Left controls -->
  <circle cx="106" cy="56" r="14" fill=${shade(btnL, -0.2)}/>
  <circle cx="106" cy="56" r="10" fill=${btnL}/>
  <g fill=${btnL} stroke=${shade(btnL, -0.25)} stroke-width="0.8">
    <path d="M 102 98 h 8 v 10 h 10 v 8 h -10 v 10 h -8 v -10 h -10 v -8 h 10 Z"/>
  </g>
  <rect x="124" y="150" width="9" height="9" rx="1.5" fill=${shade(btn, -0.3)}/>
  <rect x="128" y="30" width="9" height="2" rx="1" fill=${shade(btn, -0.3)}/>
  <!-- Right controls -->
  ${face(494, 44, "X")}${face(510, 60, "A")}${face(478, 60, "Y")}${face(494, 76, "B")}
  <circle cx="480" cy="132" r="14" fill=${shade(btnR, -0.2)}/>
  <circle cx="480" cy="132" r="10" fill=${btnR}/>
  <circle cx="512" cy="158" r="5" fill=${shade(btn, -0.3)}/>
  <g stroke=${shade(btn, -0.3)} stroke-width="2" stroke-linecap="round">
    <line x1="462" y1="32" x2="470" y2="32"/><line x1="466" y1="28" x2="466" y2="36"/>
  </g>
  ${leaf
    ? svg`<path class="leaf" d="M 500 176 Q 500 156 522 150 Q 524 172 500 176 Z M 500 176 L 516 158" fill="#ffffff" stroke="#ffffff" stroke-width="1" opacity="0.95"/>`
    : svg``}
</svg>`;
}

/** Renders the handheld for a theme (preset plus overrides). */
export function renderHandheld(theme: ConsoleTheme = THEMES[DEFAULT_THEME]): SVGTemplateResult {
  return theme.model === "lite" ? renderLite(theme) : renderJoyConModel(theme);
}

/** Default artwork (white OLED), kept for backwards compatibility. */
export const svgHandheld = renderHandheld();
