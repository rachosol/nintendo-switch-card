import { svg, type SVGTemplateResult } from "lit";

/**
 * Cases drawn over the console: a translucent bumper on the outer edges, grips
 * behind the bottom corners, an optional front cover (shown while the console
 * is off) and optional stick and button caps. Shapes only, no logos.
 */
export interface CasePreset {
  /** Translucent bumper on the outer edge and the bottom edge of each end. */
  bumper: string;
  /** Grips behind the bottom corners (dark, translucent). */
  grip: string;
  /** Glitter dots inside the grips; omit for plain grips. */
  glitter?: string;
  /** Front cover: translucent colour over the ends. */
  cover: string;
  /** Front cover: the panel over the screen. */
  cover_panel: string;
  /** Front cover: grooves of the diagonal ribs and outlines. */
  cover_line: string;
  /** Emblem on the cover (left end, lower part). */
  cover_emblem?: string;
  /** Stick and button caps. */
  caps: string;
}

export const CASES: Record<string, CasePreset> = {
  // Savage Raven FissionGrip, Legend of Zelda edition: amber translucent bumper,
  // glittery teal grips, green front cover with diagonal ribs. Approximations
  // taken from photos of the real case.
  savage_raven_fissiongrip_zelda: {
    bumper: "#f2a81d",
    grip: "#0c5a52",
    glitter: "#e9c75a",
    cover: "#2a9a6c",
    cover_panel: "#36413b",
    cover_line: "#123f2a",
    cover_emblem: "#e2cd6e",
    caps: "#2f8f6b",
  },
};

export const CASE_LABELS: Record<string, string> = {
  savage_raven_fissiongrip_zelda: "Savage Raven FissionGrip · The Legend of Zelda",
};

export type CoverMode = "auto" | "open" | "closed";
export type CaseColorKey = "bumper" | "grip" | "cover" | "caps";

export interface CaseConfig {
  preset: string;
  /** Front cover: `auto` (closed while the console is off), `open` or `closed`. Default `auto`. */
  cover?: CoverMode;
  /** Draw the grips. Default true. */
  grips?: boolean;
  /** Caps on the sticks. Default false. */
  thumb_grips?: boolean;
  /** Caps on the buttons. Default false. */
  button_caps?: boolean;
  /** Per-colour overrides (hex). */
  colors?: Partial<Record<CaseColorKey, string>>;
}

export interface ResolvedCase {
  colors: CasePreset;
  cover: CoverMode;
  grips: boolean;
  thumb_grips: boolean;
  button_caps: boolean;
}

/** `case:` accepts a preset name or a mapping; unknown presets give undefined. */
export function resolveCase(c?: string | CaseConfig): ResolvedCase | undefined {
  if (!c) return undefined;
  const cfg: CaseConfig = typeof c === "string" ? { preset: c } : c;
  const preset = CASES[cfg.preset];
  if (!preset) return undefined;
  return {
    colors: { ...preset, ...(cfg.colors ?? {}) },
    cover: cfg.cover ?? "auto",
    grips: cfg.grips ?? true,
    thumb_grips: cfg.thumb_grips ?? false,
    button_caps: cfg.button_caps ?? false,
  };
}

interface Circle { x: number; y: number; r: number }
interface Rect { x: number; y: number; w: number; h: number }

/**
 * Where the case goes on a console drawing. Every model is symmetric around
 * x = 300, so only the left end is described; the right end is mirrored.
 */
export interface CaseLayout {
  /** Outer edge and inner edge of the left end. */
  x0: number;
  x1: number;
  top: number;
  bottom: number;
  /** Corner radius of the shell. */
  r: number;
  /** Visible screen. */
  screen: Rect;
  sticks: Circle[];
  buttons: Circle[];
  squares: Rect[];
}

/** viewBox with room for the bumper and the grips beside the console. */
export const CASE_VIEWBOX = "-30 0 660 272";

const MIRROR = "matrix(-1 0 0 1 600 0)";

/** Grips, drawn before the console (they sit behind it). */
export function caseBehind(l: CaseLayout, c: ResolvedCase): SVGTemplateResult {
  if (!c.grips) return svg``;
  const w = l.x1 - l.x0;
  const g = c.colors;
  // Teardrop behind the lower half of the end; only the part outside the
  // shell shows: it sticks out sideways and a little below the corner.
  const h = l.bottom - l.top;
  const d = `M ${l.x0 + w * 0.3} ${l.top + h * 0.3}
    C ${l.x0 - 12} ${l.top + h * 0.34}, ${l.x0 - 26} ${l.top + h * 0.62}, ${l.x0 - 22} ${l.bottom - 18}
    C ${l.x0 - 18} ${l.bottom + 6}, ${l.x0 + 8} ${l.bottom + 10}, ${l.x0 + w * 0.45} ${l.bottom - 2}
    L ${l.x0 + w * 0.6} ${l.top + h * 0.5} Z`;
  const dots = g.glitter
    ? [[-18, 0.5], [-12, 0.58], [-20, 0.66], [-8, 0.7], [-16, 0.78], [-22, 0.84], [-10, 0.88], [-4, 0.95], [-14, 0.93], [-6, 0.62]]
    : [];
  const grip = svg`
    <path d=${d} fill="url(#nscGrip)" stroke=${shadeHex(g.grip, -0.35)} stroke-width="1.2"/>
    ${dots.map(([dx, fy]) => svg`<circle cx=${l.x0 + dx} cy=${l.top + h * fy} r="1.1" fill=${g.glitter} opacity="0.85"/>`)}
    <path d="M ${l.x0 - 14} ${l.top + h * 0.5} Q ${l.x0 - 20} ${l.top + h * 0.7} ${l.x0 - 15} ${l.bottom - 10}"
      fill="none" stroke="#fff" stroke-width="2" opacity="0.18" stroke-linecap="round"/>`;
  return svg`
  <defs>
    <radialGradient id="nscGrip" cx="45%" cy="30%" r="80%">
      <stop offset="0%" stop-color=${shadeHex(g.grip, 0.35)}/>
      <stop offset="100%" stop-color=${shadeHex(g.grip, -0.45)}/>
    </radialGradient>
  </defs>
  <g class="case-grips" opacity="0.95">
    <g class="grip-left">${grip}</g>
    <g class="grip-right" transform=${MIRROR}>${grip}</g>
  </g>`;
}

/** Caps, cover and bumper, drawn after the console. */
export function caseFront(l: CaseLayout, c: ResolvedCase, closed: boolean): SVGTemplateResult {
  return svg`${caps(l, c)}${closed ? cover(l, c) : svg``}${bumper(l, c)}`;
}

function caps(l: CaseLayout, c: ResolvedCase): SVGTemplateResult {
  const col = c.colors.caps;
  const thumbs = c.thumb_grips
    ? l.sticks.map((s) => svg`
      <circle cx=${s.x} cy=${s.y} r=${s.r * 0.82} fill=${col} stroke=${shadeHex(col, -0.4)} stroke-width="1.2"/>
      <circle cx=${s.x} cy=${s.y} r=${s.r * 0.55} fill="none" stroke=${shadeHex(col, 0.35)} stroke-width="1" opacity="0.7"/>
      <circle cx=${s.x} cy=${s.y} r=${s.r * 0.28} fill="none" stroke=${shadeHex(col, 0.35)} stroke-width="1" opacity="0.5"/>`)
    : [];
  const buttons = c.button_caps
    ? [
        ...l.buttons.map((b) => svg`<circle cx=${b.x} cy=${b.y} r=${b.r} fill=${col} opacity="0.88"/>`),
        ...l.squares.map((q) => svg`<rect x=${q.x} y=${q.y} width=${q.w} height=${q.h} rx="3" fill=${col} opacity="0.88"/>`),
      ]
    : [];
  return svg`<g class="case-caps">${thumbs}${buttons}</g>`;
}

function bumper(l: CaseLayout, c: ResolvedCase): SVGTemplateResult {
  const col = c.colors.bumper;
  const h = l.bottom - l.top;
  const y0 = l.top + h * 0.34;
  const ox = l.x0 + 1.5;
  const oy = l.bottom - 1.5;
  const d = `M ${ox} ${y0} L ${ox} ${oy - l.r} Q ${ox} ${oy} ${ox + l.r} ${oy} L ${l.x1 - 4} ${oy}`;
  const end = svg`
    <path d=${d} fill="none" stroke=${col} stroke-width="8" stroke-linecap="round" opacity="0.75"/>
    <path d=${d} fill="none" stroke=${shadeHex(col, 0.45)} stroke-width="1.5" stroke-linecap="round" opacity="0.6"/>
    <g class="clip" stroke=${shadeHex(col, -0.3)} stroke-width="1" opacity="0.8">
      <line x1=${ox - 4} y1=${y0 + 6} x2=${ox + 4} y2=${y0 + 6}/>
      <line x1=${ox - 4} y1=${y0 + 10} x2=${ox + 4} y2=${y0 + 10}/>
      <line x1=${ox - 4} y1=${y0 + 14} x2=${ox + 4} y2=${y0 + 14}/>
    </g>
    <rect x=${l.x1 - 14} y=${oy + 3} width="9" height="5" rx="2" fill=${col} opacity="0.72"/>`;
  return svg`<g class="case-bumper">
    <g class="bumper-left">${end}</g>
    <g class="bumper-right" transform=${MIRROR}>${end}</g>
  </g>`;
}

function cover(l: CaseLayout, c: ResolvedCase): SVGTemplateResult {
  const k = c.colors;
  const p = { x: l.screen.x - 10, y: l.screen.y - 8, w: l.screen.w + 20, h: l.screen.h + 16 };
  const shell = `M ${l.x0 + l.r} ${l.top} L ${600 - l.x0 - l.r} ${l.top} Q ${600 - l.x0} ${l.top} ${600 - l.x0} ${l.top + l.r}
    L ${600 - l.x0} ${l.bottom - l.r} Q ${600 - l.x0} ${l.bottom} ${600 - l.x0 - l.r} ${l.bottom}
    L ${l.x0 + l.r} ${l.bottom} Q ${l.x0} ${l.bottom} ${l.x0} ${l.bottom - l.r}
    L ${l.x0} ${l.top + l.r} Q ${l.x0} ${l.top} ${l.x0 + l.r} ${l.top} Z`;
  // Diagonal ribs ("/") across the screen panel.
  const band = 46;
  const gap = 9;
  const slant = p.h * 0.85;
  const ribs: SVGTemplateResult[] = [];
  for (let o = -slant; o < p.w; o += band + gap) {
    const x = p.x + o;
    ribs.push(svg`<path d="M ${x} ${p.y + p.h} L ${x + band} ${p.y + p.h} L ${x + band + slant} ${p.y} L ${x + slant} ${p.y} Z"/>`);
  }
  const bubble = (s: Circle) => svg`
    <circle cx=${s.x} cy=${s.y} r=${s.r + 3} fill=${k.cover} opacity="0.35" stroke=${k.cover_line} stroke-width="1.2"/>`;
  const h = l.bottom - l.top;
  const ex = l.x0 + (l.x1 - l.x0) * 0.32;
  const ey = l.top + h * 0.82;
  const s = 8;
  const tri = (x: number, y: number) => svg`<path d="M ${x} ${y - s} L ${x + s / 2} ${y} L ${x - s / 2} ${y} Z"/>`;
  return svg`
  <defs>
    <linearGradient id="nscCover" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color=${k.cover} stop-opacity="0.85"/>
      <stop offset="22%" stop-color=${shadeHex(k.cover, -0.15)} stop-opacity="0.7"/>
      <stop offset="50%" stop-color=${shadeHex(k.cover, -0.6)} stop-opacity="0.8"/>
      <stop offset="78%" stop-color=${shadeHex(k.cover, -0.15)} stop-opacity="0.7"/>
      <stop offset="100%" stop-color=${k.cover} stop-opacity="0.85"/>
    </linearGradient>
    <clipPath id="nscCoverPanel"><rect x=${p.x + 7} y=${p.y + 7} width=${p.w - 14} height=${p.h - 14} rx="4"/></clipPath>
  </defs>
  <g class="case-cover">
    <path d=${shell} fill="url(#nscCover)" stroke=${k.cover_line} stroke-width="1.5"/>
    <rect x=${p.x} y=${p.y} width=${p.w} height=${p.h} rx="7" fill=${k.cover_panel} stroke=${k.cover_line} stroke-width="2.5"/>
    <g clip-path="url(#nscCoverPanel)" fill=${shadeHex(k.cover_panel, 0.06)} stroke=${k.cover_line}
      stroke-width="2.2" stroke-linejoin="round">${ribs}</g>
    ${l.sticks.map(bubble)}
    ${k.cover_emblem ? svg`<g class="cover-emblem" fill=${k.cover_emblem} opacity="0.9">
      ${tri(ex, ey)}${tri(ex - s / 2, ey + s)}${tri(ex + s / 2, ey + s)}</g>` : svg``}
  </g>`;
}

/** Same as switch-svg's shade(), kept local to avoid an import cycle. */
function shadeHex(hex: string, amount: number): string {
  let h = hex.replace("#", "");
  if (h.length === 3) h = h.split("").map((c) => c + c).join("");
  const n = parseInt(h, 16);
  const ch = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) =>
    Math.round(amount >= 0 ? v + (255 - v) * amount : v * (1 + amount))
  );
  return `#${ch.map((v) => Math.max(0, Math.min(255, v)).toString(16).padStart(2, "0")).join("")}`;
}
