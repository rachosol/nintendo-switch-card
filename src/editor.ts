import { LitElement, html, css, nothing } from "lit";
import { customElement, property, state } from "lit/decorators.js";
import { EDITOR_NAME, ENTITY_SUFFIXES, type EntityKey } from "./const";
import { DEFAULT_THEME, THEMES, THEME_LABELS, isHexColor } from "./assets/switch-svg";
import { localize } from "./localize";
import type { HassObject, NintendoSwitchCardConfig } from "./types";

/* The editor uses Home Assistant's own <ha-form>, so it looks and behaves like
 * the built-in card editors. Options without a form field (stats, actions,
 * notify_action) are preserved untouched and edited in YAML mode. */

type Schema = Record<string, unknown>;

const COLOR_KEYS = ["left", "right", "body", "buttons"] as const;
const TOP_LEVEL = [
  "entity", "name", "theme", "power_switch", "catalog_entity", "catalog_script",
  "game_icon_url", "language", "compact", "image",
] as const;
const LANGUAGES = ["en", "es", "pt-BR"];

const pretty = (key: string) => key.charAt(0).toUpperCase() + key.slice(1).replace(/_/g, " ");

/** ha-form schema for the card options. */
export function buildSchema(lang: string): Schema[] {
  const t = (k: string) => localize(`editor.${k}`, lang);
  return [
    { name: "entity", selector: { text: {} } },
    { name: "name", selector: { text: {} } },
    {
      name: "theme",
      selector: {
        select: {
          mode: "dropdown",
          options: Object.keys(THEMES).map((id) => ({ value: id, label: THEME_LABELS[id] ?? id })),
        },
      },
    },
    {
      type: "expandable",
      name: "colors",
      title: t("colors"),
      schema: COLOR_KEYS.map((k) => ({ name: k, selector: { text: { type: "color" } } })),
    },
    { name: "power_switch", selector: { entity: { domain: ["switch", "input_boolean", "light"] } } },
    { name: "game_icon_url", selector: { text: {} } },
    {
      type: "expandable",
      name: "",
      title: t("catalog"),
      flatten: true,
      schema: [
        { name: "catalog_entity", selector: { entity: { domain: "sensor" } } },
        { name: "catalog_script", selector: { entity: { domain: "script" } } },
      ],
    },
    {
      type: "expandable",
      name: "entities",
      title: t("entities"),
      schema: (Object.keys(ENTITY_SUFFIXES) as EntityKey[]).map((k) => ({ name: k, selector: { entity: {} } })),
    },
    {
      name: "language",
      selector: {
        select: {
          mode: "dropdown",
          options: [{ value: "", label: t("language_auto") }, ...LANGUAGES.map((l) => ({ value: l, label: l }))],
        },
      },
    },
    { name: "compact", selector: { boolean: {} } },
    { name: "image", selector: { text: {} } },
  ];
}

/** Label for a schema field: editor strings for options, readable names for entity keys. */
export function fieldLabel(name: string, lang: string): string {
  if (name in ENTITY_SUFFIXES) return pretty(name);
  if ((COLOR_KEYS as readonly string[]).includes(name)) return localize(`editor.colors_${name}`, lang);
  return localize(`editor.${name}`, lang);
}

const empty = (v: unknown) => v === undefined || v === null || v === "" || v === false;

/** Merges the form value into the config, dropping empty options so the YAML stays minimal. */
export function applyFormValue(
  previous: NintendoSwitchCardConfig,
  value: Record<string, unknown>
): NintendoSwitchCardConfig {
  const next: Record<string, unknown> = { ...previous };
  for (const key of TOP_LEVEL) {
    if (!(key in value)) continue;
    const v = value[key];
    if (empty(v)) delete next[key];
    else next[key] = typeof v === "string" ? v.trim() : v;
  }
  if ("colors" in value) {
    const colors = Object.fromEntries(
      Object.entries((value.colors ?? {}) as Record<string, unknown>).filter(
        ([k, v]) => (COLOR_KEYS as readonly string[]).includes(k) && isHexColor(v)
      )
    );
    if (Object.keys(colors).length) next.colors = colors;
    else delete next.colors;
  }
  if ("entities" in value) {
    const ents = Object.fromEntries(
      Object.entries((value.entities ?? {}) as Record<string, unknown>).filter(
        ([k, v]) => k in ENTITY_SUFFIXES && typeof v === "string" && v.length > 0
      )
    );
    if (Object.keys(ents).length) next.entities = ents;
    else delete next.entities;
  }
  return next as unknown as NintendoSwitchCardConfig;
}

interface CardHelpers {
  createCardElement(config: Record<string, unknown>): HTMLElement;
}

@customElement(EDITOR_NAME)
export class NintendoSwitchCardEditor extends LitElement {
  @property({ attribute: false }) hass?: HassObject;
  @state() private _config?: NintendoSwitchCardConfig;
  @state() private _formReady = !!customElements.get("ha-form");

  static styles = css`
    .note { color: var(--secondary-text-color, #666); font-size: 12px; margin-top: 12px; }
    .reset { margin-top: 8px; background: none; border: 1px solid var(--divider-color, #ccc);
      border-radius: 16px; padding: 4px 12px; color: var(--primary-text-color); cursor: pointer; font: inherit; }
  `;

  setConfig(config: NintendoSwitchCardConfig): void {
    this._config = config;
  }

  connectedCallback(): void {
    super.connectedCallback();
    if (!this._formReady) void this._loadForm();
  }

  /** ha-form is lazy-loaded by HA; opening a built-in card editor registers it. */
  private async _loadForm(): Promise<void> {
    try {
      const w = window as unknown as { loadCardHelpers?: () => Promise<CardHelpers> };
      const helpers = await w.loadCardHelpers?.();
      if (helpers) {
        const card = helpers.createCardElement({ type: "entities", entities: [] });
        await (card.constructor as unknown as { getConfigElement?: () => Promise<unknown> }).getConfigElement?.();
      }
      await Promise.race([customElements.whenDefined("ha-form"), new Promise((r) => setTimeout(r, 3000))]);
    } catch {
      /* fall back to the YAML hint */
    }
    this._formReady = !!customElements.get("ha-form");
  }

  private get _lang(): string {
    return this._config?.language || this.hass?.locale?.language || "en";
  }

  private _formData(): Record<string, unknown> {
    const c = this._config ?? ({} as NintendoSwitchCardConfig);
    return { ...c, theme: c.theme ?? DEFAULT_THEME, language: c.language ?? "", colors: c.colors ?? {}, entities: c.entities ?? {} };
  }

  private _emit(config: NintendoSwitchCardConfig): void {
    this._config = config;
    this.dispatchEvent(new CustomEvent("config-changed", { detail: { config }, bubbles: true, composed: true }));
  }

  /** Public for tests: applies a value coming from ha-form. */
  handleFormValue(value: Record<string, unknown>): void {
    if (!this._config) return;
    this._emit(applyFormValue(this._config, value));
  }

  render() {
    if (!this._config) return nothing;
    const lang = this._lang;
    if (!this._formReady) return html`<div class="note">${localize("editor.loading", lang)}</div>`;
    return html`
      <ha-form
        .hass=${this.hass}
        .data=${this._formData()}
        .schema=${buildSchema(lang)}
        .computeLabel=${(s: { name: string }) => fieldLabel(s.name, lang)}
        @value-changed=${(e: CustomEvent) => this.handleFormValue(e.detail.value)}
      ></ha-form>
      ${this._config.colors
        ? html`<button class="reset" @click=${() => this.handleFormValue({ colors: {} })}>${localize("editor.reset_colors", lang)}</button>`
        : nothing}
      <div class="note">${localize("editor.yaml_only", lang)}</div>
    `;
  }
}
