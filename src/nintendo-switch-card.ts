import { LitElement, html, nothing, type TemplateResult } from "lit";
import { customElement, property, state } from "lit/decorators.js";
import { CARD_NAME, CARD_VERSION } from "./const";
import { cardStyles } from "./styles";
import "./editor";
import { THEMES, isHexColor, renderHandheld, resolveTheme } from "./assets/switch-svg";
import { CASES, resolveCase } from "./assets/case-svg";
import { resolveEntities } from "./helpers/resolve-entities";
import { computeStateLine } from "./helpers/compute-state-line";
import { formatStat } from "./helpers/format-stat";
import { readCatalog, resolveGame, type GameInfo } from "./helpers/resolve-game";
import { localize } from "./localize";
import type {
  CardAction,
  ActionConfig,
  HassObject,
  NintendoSwitchCardConfig,
  ResolvedEntities,
  StatConfig,
} from "./types";

console.info(
  `%c NINTENDO-SWITCH-CARD %c v${CARD_VERSION} `,
  "color: white; background: #E60012; font-weight: 700;",
  "color: white; background: #0AB9E6; font-weight: 700;"
);

interface CustomCardWindow extends Window {
  customCards?: Array<{ type: string; name: string; description: string; preview: boolean }>;
}
const w = window as CustomCardWindow;
w.customCards = w.customCards || [];
w.customCards.push({
  type: CARD_NAME,
  name: "Nintendo Switch Card",
  description: "Nintendo Switch and Switch 2: homebrew MQTT telemetry or stock firmware (Nintendo parental controls)",
  preview: false,
});

@customElement(CARD_NAME)
export class NintendoSwitchCard extends LitElement {
  static styles = cardStyles;

  @property({ attribute: false }) hass?: HassObject;
  @state() private _config?: NintendoSwitchCardConfig;
  /** Catalog entry being edited (title ID + draft name), or undefined when closed. */
  @state() private _editing?: { titleId: string; name: string };
  @state() private _showList = false;
  @state() private _status?: "saved" | "error";
  /**
   * Icon URLs that failed to load: time of the last failure and number of failures.
   * Home Assistant answers a missing `/local/` file with a 404 the browser may keep
   * for a month (`Cache-Control: max-age=2678400`), so retries add a `retry=` query
   * the browser has not cached: once right away, then every ICON_RETRY_MS. An icon
   * that Home Assistant downloads after the game starts then appears on its own.
   */
  @state() private _missingIcons = new Map<string, { at: number; count: number }>();
  static readonly ICON_RETRY_MS = 60_000;
  private _pressTimer?: ReturnType<typeof setTimeout>;
  private _pressFired = false;
  /** Long-press threshold, in milliseconds. */
  static readonly LONG_PRESS_MS = 550;
  setConfig(config: NintendoSwitchCardConfig): void {
    if (!config) throw new Error("invalid_config: config is empty");
    const hasPrefix = typeof config.entity === "string" && config.entity.length > 0;
    const ents = config.entities ?? {};
    const hasMinEntities = !!ents.battery_level && !!ents.is_charging;
    if (config.mode !== undefined && !["telemetry", "stock", "auto"].includes(config.mode)) {
      throw new Error("invalid_config: mode must be `telemetry`, `stock` or `auto`");
    }
    if (config.mode === "auto") {
      const fe = config.firmware_entity;
      if (typeof fe !== "string" || !/^[a-z_]+\.[a-z0-9_]+$/.test(fe)) {
        throw new Error("invalid_config: mode `auto` needs `firmware_entity` (state `stock` or `cfw`)");
      }
    }
    NintendoSwitchCard.validateCase(config.case);
    NintendoSwitchCard.validateAction(config.hold_action);
    if (config.charging_threshold !== undefined
      && (typeof config.charging_threshold !== "number" || !(config.charging_threshold >= 0))) {
      throw new Error("invalid_config: charging_threshold must be a number of watts (0 or more)");
    }
    if (config.time_format !== undefined && config.time_format !== "12" && config.time_format !== "24") {
      throw new Error("invalid_config: time_format must be \"12\" or \"24\"");
    }
    if (config.stock_entities !== undefined) {
      const se = config.stock_entities;
      if (typeof se !== "object" || se === null || Object.values(se).some((v) => typeof v !== "string")) {
        throw new Error("invalid_config: stock_entities must be a mapping of entity keys to entity ids");
      }
    }
    const stockEnts = { ...ents, ...(config.stock_entities ?? {}) };
    const stockOk = (config.mode === "auto" || NintendoSwitchCard.isStock(config))
      && (!!stockEnts.screen_time_used || !!stockEnts.current_game);
    if (!hasPrefix && !hasMinEntities && !stockOk) {
      throw new Error(
        "missing required entity: provide `entity:` prefix, `entities.battery_level` + `entities.is_charging`, or (stock firmware) `entities.screen_time_used`"
      );
    }
    if (config.stats && config.stats.length > 4) {
      throw new Error("invalid_config: stats can have at most 4 items");
    }
    if (config.power_switch !== undefined) {
      const ps = config.power_switch;
      if (typeof ps !== "string" || !/^[a-z_]+\.[a-z0-9_]+$/.test(ps)) {
        throw new Error("invalid_config: power_switch must be an entity id such as `switch.charger`");
      }
    }
    for (const key of ["catalog_entity", "catalog_script"] as const) {
      const v = config[key];
      if (v !== undefined && (typeof v !== "string" || !/^[a-z_]+\.[a-z0-9_]+$/.test(v))) {
        throw new Error(`invalid_config: ${key} must be an entity id`);
      }
    }
    if (config.catalog_script && !config.catalog_script.startsWith("script.")) {
      throw new Error("invalid_config: catalog_script must be a script entity id such as `script.save_game`");
    }
    if (config.theme !== undefined && !(typeof config.theme === "string" && config.theme in THEMES)) {
      throw new Error(`invalid_config: theme must be one of ${Object.keys(THEMES).join(", ")}`);
    }
    if (config.colors !== undefined) {
      if (typeof config.colors !== "object" || config.colors === null) {
        throw new Error("invalid_config: colors must be a mapping of left/right/body/buttons to hex colours");
      }
      for (const [k, v] of Object.entries(config.colors)) {
        if (!["left", "right", "body", "buttons"].includes(k) || !isHexColor(v)) {
          throw new Error(`invalid_config: colors.${k} must be a hex colour such as #ff3c28 (keys: left, right, body, buttons)`);
        }
      }
    }
    if (config.game_icon_url !== undefined) {
      const u = config.game_icon_url;
      if (typeof u !== "string" || !u.includes("{title_id}")) {
        throw new Error("invalid_config: game_icon_url must be a path or URL containing {title_id}, e.g. `/local/switch_icons/{title_id}.jpg`");
      }
    }
    if (config.image && config.image !== "switch-default") {
      try {
        if (!config.image.startsWith("/local/") && !config.image.startsWith("/")) {
          new URL(config.image);
        }
      } catch {
        throw new Error("invalid_config: image must be `switch-default`, a `/local/...` path, or an absolute URL");
      }
    }
    this._config = config;
  }

  static validateAction(a: NintendoSwitchCardConfig["hold_action"]): void {
    if (a === undefined) return;
    const ok = !!a && typeof a === "object" && (
      (a.action === "navigate" && typeof a.navigation_path === "string" && a.navigation_path.startsWith("/"))
      || (a.action === "url" && typeof a.url_path === "string")
      || a.action === "more-info"
      || a.action === "none");
    if (!ok) {
      throw new Error("invalid_config: hold_action must be navigate (navigation_path: /...), url (url_path), more-info (entity) or none");
    }
  }

  static validateCase(c: NintendoSwitchCardConfig["case"]): void {
    if (c === undefined) return;
    const cfg = typeof c === "string" ? { preset: c } : c;
    if (!cfg || typeof cfg !== "object" || !(cfg.preset in CASES)) {
      throw new Error(`invalid_config: case must be one of ${Object.keys(CASES).join(", ")} (or a mapping with \`preset\`)`);
    }
    if (cfg.cover !== undefined && !["auto", "open", "closed"].includes(cfg.cover)) {
      throw new Error("invalid_config: case.cover must be `auto`, `open` or `closed`");
    }
    for (const k of ["grips", "thumb_grips", "button_caps"] as const) {
      if (cfg[k] !== undefined && typeof cfg[k] !== "boolean") {
        throw new Error(`invalid_config: case.${k} must be true or false`);
      }
    }
    for (const [k, v] of Object.entries(cfg.colors ?? {})) {
      if (!["bumper", "grip", "cover", "caps"].includes(k) || !isHexColor(v)) {
        throw new Error(`invalid_config: case.colors.${k} must be a hex colour (keys: bumper, grip, cover, caps)`);
      }
    }
  }

  /** Stock firmware: Nintendo parental controls data instead of homebrew telemetry. */
  static isStock(config: NintendoSwitchCardConfig, firmwareState?: string): boolean {
    if (config.mode === "auto") return (firmwareState ?? "").toLowerCase() === "stock";
    if (config.mode) return config.mode === "stock";
    const ents = config.entities ?? {};
    return !ents.battery_level && !!ents.screen_time_used;
  }

  getCardSize(): number {
    return 5;
  }

  static getConfigElement(): HTMLElement {
    return document.createElement("nintendo-switch-card-editor");
  }

  static getStubConfig(): { type: string; entity: string } {
    return { type: "custom:nintendo-switch-card", entity: "nintendo_switch" };
  }

  private _stateOf(entityId: string): string {
    if (!this.hass || !entityId) return "unavailable";
    return this.hass.states[entityId]?.state ?? "unavailable";
  }

  private _resolveLang(): string {
    return this._config?.language ?? this.hass?.locale.language ?? "en";
  }

  private _isAnyEssentialUnavailable(ents: ResolvedEntities): boolean {
    const essentials = [ents.battery_level, ents.is_charging];
    return essentials.some(
      (eid) => !eid || !this.hass!.states[eid] || this.hass!.states[eid].state === "unavailable"
    );
  }

  private _renderHeader(ents: ResolvedEntities): TemplateResult {
    const charging = this._stateOf(ents.is_charging) === "on";
    const lang = this._resolveLang();
    const chargeText = charging
      ? localize("state.charging", lang)
      : localize("state.not_charging", lang);
    // The battery charge lives in the battery row below; the header keeps the
    // console-wide telemetry pulse (hidden when the entity does not exist).
    const heartbeat = this._stateOf(ents.telemetry_heartbeat);
    const hasHeartbeat = heartbeat !== undefined && heartbeat !== "unavailable";
    const offline = this._stateOf(ents.telemetry_online) === "off";
    const telemetryLabel = localize("stat.telemetry", lang);

    return html`
      <div class="header">
        <div class="header-item charge">
          <ha-icon icon="${charging ? "mdi:power-plug" : "mdi:power-plug-off"}"></ha-icon>
          <span>${chargeText}</span>
        </div>
        ${hasHeartbeat
          ? html`<div class="header-item telemetry ${offline ? "offline" : ""}"
              title="${telemetryLabel}" aria-label="${telemetryLabel}: ${heartbeat}">
              <ha-icon icon="mdi:heart-pulse"></ha-icon>
              <span class="telemetry-value">${formatStat(heartbeat, { precision: 0 })}</span>
            </div>`
          : html`<div class="header-item"></div>`}
        <div class="header-item power-slot">${this._renderPower(lang)}</div>
      </div>
    `;
  }

  /** URL of the running game's icon, or undefined (no template, no game, or known to be missing). */
  private _gameIconUrl(ents: ResolvedEntities, unavailable: boolean): string | undefined {
    const template = this._config?.game_icon_url;
    if (!template || unavailable || this._stateOf(ents.game_running) !== "on") return undefined;
    const { titleId } = this._gameInfo(ents);
    if (!titleId) return undefined;
    const url = template.split("{title_id}").join(titleId);
    const failed = this._missingIcons.get(url);
    if (!failed) return url;
    if (failed.count > 1 && Date.now() - failed.at < NintendoSwitchCard.ICON_RETRY_MS) return undefined;
    return `${url}${url.includes("?") ? "&" : "?"}retry=${failed.at}`;
  }

  private _iconFailed(href: string): void {
    const url = href.replace(/[?&]retry=\d+$/, "");
    const count = (this._missingIcons.get(url)?.count ?? 0) + 1;
    this._missingIcons = new Map(this._missingIcons).set(url, { at: Date.now(), count });
  }

  private _renderHero(ents: ResolvedEntities, unavailable: boolean): TemplateResult {
    const image = this._config!.image;
    const useImg = image && image !== "switch-default";
    const icon = useImg ? undefined : this._gameIconUrl(ents, unavailable);
    const screen = icon
      ? { href: icon, onError: () => this._iconFailed(icon) }
      : undefined;
    return html`
      <div class="hero ${unavailable ? "unavailable" : ""}">
        ${useImg
          ? html`<img src=${image!} alt="Nintendo Switch" />`
          : this._handheld(screen, ents, false)}
      </div>
    `;
  }

  /**
   * Console drawing with its case. With `cover: auto` the cover is closed while
   * the console is off: no telemetry (homebrew) or not in use (stock).
   */
  private _handheld(screen: Parameters<typeof renderHandheld>[1], ents: ResolvedEntities, stock: boolean) {
    const kase = resolveCase(this._config!.case);
    let closed = false;
    if (kase) {
      if (kase.cover === "closed") closed = true;
      else if (kase.cover === "auto") {
        const playing = this._stateOf(ents.game_running) === "on";
        closed = stock
          ? !playing && !!ents.in_use && this._stateOf(ents.in_use) === "off"
          : !playing && !!ents.telemetry_online && this._stateOf(ents.telemetry_online) === "off";
      }
    }
    return renderHandheld(resolveTheme(this._config!.theme, this._config!.colors), screen, kase, closed);
  }

  private _renderName(): TemplateResult {
    const name = this._config?.name ?? "Nintendo Switch";
    return html`<div class="name">${name}</div>`;
  }

  private _catalog(): Record<string, string> {
    const id = this._config?.catalog_entity;
    if (!id || !this.hass) return {};
    return readCatalog(this.hass.states[id]?.attributes?.games);
  }

  /** The catalog can be edited only when both entities are configured and the script exists. */
  private _catalogEditable(): boolean {
    const c = this._config;
    return !!(c?.catalog_entity && c.catalog_script && this.hass?.states[c.catalog_script]);
  }

  private _gameInfo(ents: ResolvedEntities): GameInfo {
    return resolveGame(
      this._stateOf(ents.current_game_id),
      this._stateOf(ents.current_game),
      this._catalog()
    );
  }

  private _openEditor(titleId: string, name: string): void {
    this._editing = { titleId, name };
    this._status = undefined;
  }

  private _holdTimer?: ReturnType<typeof setTimeout>;
  private _holdFired = false;

  /** Long press (or right click) on the Charger button runs `hold_action`; a tap toggles the plug. */
  private _holdDown = (): void => {
    this._holdCancel();
    this._holdFired = false;
    if (!this._config?.hold_action) return;
    this._holdTimer = setTimeout(() => {
      this._holdTimer = undefined;
      this._holdFired = true;
      this._runAction(this._config!.hold_action!);
    }, NintendoSwitchCard.LONG_PRESS_MS);
  };

  private _holdCancel = (): void => {
    if (this._holdTimer !== undefined) clearTimeout(this._holdTimer);
    this._holdTimer = undefined;
  };

  private _holdContext = (e: Event): void => {
    if (!this._config?.hold_action) return;
    e.preventDefault();
    this._holdCancel();
    this._holdFired = true;
    this._runAction(this._config.hold_action);
  };

  /** Runs a Home Assistant style action: navigate, url or more-info. */
  private _runAction(a: CardAction): void {
    if (a.action === "navigate" && a.navigation_path) {
      window.history.pushState(null, "", a.navigation_path);
      window.dispatchEvent(new CustomEvent("location-changed", { detail: { replace: false } }));
    } else if (a.action === "url" && a.url_path) {
      window.open(a.url_path, "_blank", "noopener");
    } else if (a.action === "more-info") {
      const entityId = a.entity ?? this._config?.power_switch;
      if (entityId) this.dispatchEvent(new CustomEvent("hass-more-info", { detail: { entityId }, bubbles: true, composed: true }));
    }
  }

  private _startPress(game: GameInfo): void {
    this._cancelPress();
    this._pressFired = false;
    this._pressTimer = setTimeout(() => {
      this._pressFired = true;
      this._openEditor(game.titleId, game.source === "unidentified" ? "" : game.name);
    }, NintendoSwitchCard.LONG_PRESS_MS);
  }

  private _cancelPress(): void {
    if (this._pressTimer !== undefined) clearTimeout(this._pressTimer);
    this._pressTimer = undefined;
  }

  disconnectedCallback(): void {
    this._cancelPress();
    this._holdCancel();
    super.disconnectedCallback();
  }

  private async _saveEntry(titleId: string, name: string): Promise<void> {
    const script = this._config?.catalog_script;
    if (!this.hass || !script) return;
    try {
      await this.hass.callService("script", script.split(".")[1], { title_id: titleId, name: name.trim() });
      this._status = "saved";
      this._editing = undefined;
    } catch {
      this._status = "error";
    }
  }

  private _renderStateLine(ents: ResolvedEntities, anyUnavailable: boolean): TemplateResult {
    const game = this._gameInfo(ents);
    const lang = this._resolveLang();
    const line = computeStateLine({
      isCharging: this._stateOf(ents.is_charging),
      gameRunning: this._stateOf(ents.game_running),
      currentGame: game.name || "Unknown",
      chargerType: this._stateOf(ents.charger_type),
      telemetryOnline: this._config?.entities?.telemetry_online
        ? this._stateOf(ents.telemetry_online)
        : "unknown",
      anyUnavailable,
      lang: this._resolveLang(),
    });
    const editable = this._catalogEditable() && !!game.titleId && !anyUnavailable;
    if (!editable) {
      return html`<div class="state ${line.color}" aria-live="polite">${line.text}</div>`;
    }
    const showHint = game.source === "unidentified" && this._stateOf(ents.game_running) === "on";
    const open = () => this._openEditor(game.titleId, game.source === "unidentified" ? "" : game.name);
    return html`
      <div
        class="state editable ${line.color}"
        aria-live="polite"
        role="button"
        tabindex="0"
        title=${localize("catalog.edit_hint", lang)}
        @pointerdown=${() => this._startPress(game)}
        @pointerup=${() => this._cancelPress()}
        @pointerleave=${() => this._cancelPress()}
        @pointercancel=${() => this._cancelPress()}
        @contextmenu=${(e: Event) => { e.preventDefault(); this._cancelPress(); open(); }}
        @keydown=${(e: KeyboardEvent) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(); } }}
      >${line.text}</div>
      ${showHint ? html`<div class="catalog-hint">${localize("catalog.hint", lang)}</div>` : nothing}
      ${this._status === "saved" && !this._editing
        ? html`<div class="catalog-hint ok">${localize("catalog.saved", lang)}</div>`
        : nothing}
    `;
  }

  private _renderCatalogEditor(): TemplateResult | typeof nothing {
    const ed = this._editing;
    if (!ed) return nothing;
    const lang = this._resolveLang();
    const catalog = this._catalog();
    const inCatalog = ed.titleId in catalog;
    const entries = Object.entries(catalog).sort((a, b) => a[1].localeCompare(b[1]));
    return html`
      <div class="catalog" role="dialog" aria-label=${localize("catalog.title", lang)}>
        <div class="catalog-title">${localize("catalog.title", lang)}</div>
        <div class="catalog-id">${ed.titleId}</div>
        <input
          class="catalog-input"
          type="text"
          maxlength="80"
          .value=${ed.name}
          placeholder=${localize("catalog.placeholder", lang)}
          @input=${(e: Event) => { this._editing = { ...ed, name: (e.target as HTMLInputElement).value }; }}
          @keydown=${(e: KeyboardEvent) => {
            if (e.key === "Enter" && ed.name.trim()) this._saveEntry(ed.titleId, ed.name);
            if (e.key === "Escape") this._editing = undefined;
          }}
        />
        ${this._status === "error" ? html`<div class="catalog-hint error">${localize("catalog.error", lang)}</div>` : nothing}
        <div class="catalog-actions">
          <button class="catalog-save" ?disabled=${!ed.name.trim()}
            @click=${() => this._saveEntry(ed.titleId, ed.name)}>${localize("catalog.save", lang)}</button>
          ${inCatalog
            ? html`<button class="catalog-delete" @click=${() => this._saveEntry(ed.titleId, "")}>${localize("catalog.delete", lang)}</button>`
            : nothing}
          <button class="catalog-cancel" @click=${() => { this._editing = undefined; this._showList = false; }}>${localize("catalog.cancel", lang)}</button>
        </div>
        <button class="catalog-toggle" aria-expanded=${this._showList ? "true" : "false"}
          @click=${() => { this._showList = !this._showList; }}>
          ${localize("catalog.list", lang)} (${entries.length})
        </button>
        ${this._showList
          ? entries.length === 0
            ? html`<div class="catalog-hint">${localize("catalog.empty", lang)}</div>`
            : html`<ul class="catalog-list">
                ${entries.map(([id, name]) => html`
                  <li><button class="catalog-entry ${id === ed.titleId ? "current" : ""}"
                    @click=${() => this._openEditor(id, name)}>
                    <span class="entry-name">${name}</span><span class="entry-id">${id}</span>
                  </button></li>`)}
              </ul>`
          : nothing}
      </div>
    `;
  }

  private _defaultStats(ents: ResolvedEntities): StatConfig[] {
    return [
      { entity: ents.battery_level, unit: "%", precision: 0, subtitle: "stat.charge", icon: "mdi:battery" },
      // Battery age: full-charge capacity / design capacity. A new battery can read
      // slightly above 100 %; the card shows it as 100 %.
      { entity: ents.battery_health, unit: "%", precision: 0, max: 100, subtitle: "stat.health", icon: "mdi:battery-heart-variant" },
      { entity: ents.battery_temperature, unit: "°C", precision: 1, subtitle: "stat.temperature", icon: "mdi:thermometer" },
      { entity: ents.battery_voltage, unit: "V", multiply: 0.001, precision: 2, subtitle: "stat.voltage", icon: "mdi:current-dc" },
    ];
  }

  private _renderStats(ents: ResolvedEntities): TemplateResult {
    const stats = this._config!.stats ?? this._defaultStats(ents);
    const lang = this._resolveLang();
    const visibleStats = stats.filter((s) => this._stateOf(s.entity) !== "unavailable");
    // The default row is all battery data, so it gets a "Battery" title; custom
    // stats only get a title when stats_title is set.
    const title = this._config!.stats_title
      ?? (this._config!.stats ? undefined : localize("stat.battery_title", lang));
    const charging = this._stateOf(ents.is_charging) === "on";
    const level = Number(this._stateOf(ents.battery_level));
    const isLow = !charging && Number.isFinite(level) && level > 0 && level < 15;
    if (!visibleStats.length) return html``;
    // Same look as the header: icon + value side by side, the name in the
    // tooltip. A stat without an icon shows its name as text instead.
    return html`
      <div class="stats">
        ${title ? html`<div class="stats-title">${title}</div>` : nothing}
        <div class="stats-row" style="--stat-count: ${visibleStats.length}">
        ${visibleStats.map((s) => {
          const isCharge = s.entity === ents.battery_level;
          const raw = this._stateOf(s.entity);
          const formatted = formatStat(raw, {
            unit: s.unit,
            multiply: s.multiply,
            precision: s.precision,
            suffix: s.suffix,
            max: s.max,
          });
          const label = s.subtitle.startsWith("stat.")
            ? localize(s.subtitle, lang)
            : s.subtitle;
          const icon = isCharge && charging ? "mdi:battery-charging" : s.icon;
          return html`
            <div class="stat ${isCharge ? "charge" : ""} ${isCharge && charging ? "charging-pulse" : ""} ${isCharge && isLow ? "battery-low" : ""}"
              title="${label}" aria-label="${label}: ${formatted}">
              ${icon
                ? html`<ha-icon icon="${icon}"></ha-icon>`
                : html`<span class="stat-label">${label}</span>`}
              <span class="stat-value">${formatted}</span>
            </div>
          `;
        })}
        </div>
      </div>
    `;
  }

  private _defaultActions(): ActionConfig[] {
    return [];
  }

  private _handleAction(action: ActionConfig): void {
    if (!this.hass) return;
    const [domain, service] = action.service.split(".");
    if (!domain || !service) return;
    this.hass.callService(domain, service, action.service_data, action.target);
  }

  private _togglePower(entityId: string): void {
    if (!this.hass) return;
    const domain = entityId.split(".")[0];
    this.hass.callService(domain, "toggle", { entity_id: entityId });
  }

  private _renderPower(lang: string): TemplateResult | typeof nothing {
    const entityId = this._config?.power_switch;
    if (!entityId) return nothing;
    const st = this._stateOf(entityId);
    const isOn = st === "on";
    const disabled = st === "unavailable" || st === "unknown";
    const label = localize("action.charger", lang);
    const title = disabled
      ? `${label}: ${localize("state.unavailable", lang)}`
      : localize(isOn ? "action.charger_off" : "action.charger_on", lang);
    // With hold_action the button stays pressable while the plug is
    // unavailable, so the long press still opens the view; the tap does nothing.
    const hold = !!this._config?.hold_action;
    const onClick = () => {
      if (this._holdFired) { this._holdFired = false; return; }
      if (!disabled) this._togglePower(entityId);
    };
    return html`
      <button
        class="tool power ${isOn ? "on" : "off"} ${hold && disabled ? "inactive" : ""}"
        aria-label=${title}
        aria-pressed=${isOn ? "true" : "false"}
        aria-disabled=${disabled ? "true" : "false"}
        title=${title}
        ?disabled=${disabled && !hold}
        @click=${onClick}
        @pointerdown=${this._holdDown}
        @pointerup=${this._holdCancel}
        @pointerleave=${this._holdCancel}
        @pointercancel=${this._holdCancel}
        @contextmenu=${this._holdContext}
      >
        <ha-icon icon=${isOn ? "mdi:power-plug" : "mdi:power-plug-off-outline"}></ha-icon>
        <span>${label}</span>
      </button>
    `;
  }

  private _renderToolbar(ents: ResolvedEntities): TemplateResult | typeof nothing {
    const lang = this._resolveLang();
    const actions = this._config?.actions ?? this._defaultActions();
    const audioState = this._stateOf(ents.audio_output);
    const audioAvailable = audioState !== "unavailable";
    if (actions.length === 0 && !audioAvailable) return nothing;

    return html`
      <div class="toolbar">
        <div class="tool-group">
          ${actions.map((a) => {
            const label = a.name_key ? localize(a.name_key, lang) : (a.name ?? a.service);
            const cls = a.name_key === "action.reboot"
              ? "reboot"
              : a.name_key === "action.shutdown"
              ? "shutdown"
              : "";
            return html`
              <button
                class="tool ${cls}"
                aria-label=${label}
                title=${label}
                @click=${() => this._handleAction(a)}
              >
                <ha-icon icon=${a.icon ?? "mdi:flash"}></ha-icon>
              </button>
            `;
          })}
        </div>
        <div class="tool-group">
          ${audioAvailable ? html`<span class="tool" aria-label="Audio ${audioState}" title="Audio: ${audioState}">
            <ha-icon icon="mdi:speaker"></ha-icon>
          </span>` : nothing}
        </div>
      </div>
    `;
  }

  // ---- Stock firmware ------------------------------------------------------

  private static readonly NO_VALUE = ["unavailable", "unknown", "none", ""];

  private _hasValue(entityId: string): boolean {
    return !!entityId && !NintendoSwitchCard.NO_VALUE.includes(this._stateOf(entityId));
  }

  private _attr(entityId: string, name: string): unknown {
    return entityId ? this.hass?.states[entityId]?.attributes?.[name] : undefined;
  }

  /** Time of a timestamp state, in the user's 12/24 h preference; the date is added when it is not today. */
  private _formatTime(iso: string): string {
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return "";
    const lang = this._resolveLang();
    const pref = this._config?.time_format ?? (this.hass?.locale as { time_format?: string } | undefined)?.time_format;
    const hour12 = pref === "12" ? true : pref === "24" ? false : undefined;
    const time = d.toLocaleTimeString(lang, { hour: "numeric", minute: "2-digit", hour12 });
    const today = new Date();
    if (d.toDateString() === today.toDateString()) return time;
    return `${d.toLocaleDateString(lang, { day: "numeric", month: "short" })} ${time}`;
  }

  /** Minutes as "45 min" or "1 h 05 min". */
  static formatMinutes(raw: string | number): string {
    const n = Math.round(Number(raw));
    if (!Number.isFinite(n)) return "—";
    if (n < 60) return `${n} min`;
    const m = n % 60;
    return m ? `${Math.floor(n / 60)} h ${String(m).padStart(2, "0")} min` : `${n / 60} h`;
  }

  private _stockGameName(ents: ResolvedEntities): string {
    const g = this._gameInfo(ents);
    return g.name || this._stateOf(ents.current_game);
  }

  /**
   * Stock firmware has no battery telemetry: the charge state comes from
   * `is_charging` when set, else from the plug power (charging while the plug
   * draws at least `charging_threshold` watts, default 2 W). Undefined when
   * neither is configured or the reading is unavailable.
   */
  private _stockCharging(ents: ResolvedEntities): boolean | undefined {
    if (ents.is_charging && this._hasValue(ents.is_charging)) return this._stateOf(ents.is_charging) === "on";
    if (!ents.plug_power || !this._hasValue(ents.plug_power)) return undefined;
    const ps = this._config?.power_switch;
    if (ps && this._stateOf(ps) === "off") return false;
    const w = Number(this._stateOf(ents.plug_power));
    if (!Number.isFinite(w)) return undefined;
    return w >= (this._config?.charging_threshold ?? 2);
  }

  private _renderStockHeader(ents: ResolvedEntities): TemplateResult {
    const lang = this._resolveLang();
    const sync = this._hasValue(ents.last_sync) ? this._formatTime(this._stateOf(ents.last_sync)) : "";
    const syncLabel = localize("stock.last_sync", lang);
    const player = this._hasValue(ents.active_player) ? this._stateOf(ents.active_player) : "";
    const avatar = player ? (this._attr(ents.active_player, "entity_picture") as string | undefined) : undefined;
    const charging = this._stockCharging(ents);
    const syncItem = html`<div class="header-item sync" title=${syncLabel} aria-label="${syncLabel}: ${sync || "—"}">
      <ha-icon icon="mdi:cloud-sync-outline"></ha-icon>
      <span>${sync || "—"}</span>
    </div>`;
    return html`
      <div class="header">
        ${charging === undefined
          ? syncItem
          : html`<div class="header-stack">
              <div class="header-item charge ${charging ? "charging" : ""}">
                <ha-icon icon="${charging ? "mdi:power-plug" : "mdi:power-plug-off"}"></ha-icon>
                <span>${localize(charging ? "state.charging" : "state.not_charging", lang)}</span>
              </div>
              ${syncItem}
            </div>`}
        ${player
          ? html`<div class="header-item player" title=${localize("stock.playing_as", lang)}>
              ${avatar ? html`<img class="avatar" src=${avatar} alt="" />` : html`<ha-icon icon="mdi:account-outline"></ha-icon>`}
              <span>${player}</span>
            </div>`
          : html`<div class="header-item"></div>`}
        <div class="header-item power-slot">${this._renderPower(lang)}</div>
      </div>
    `;
  }

  /** Picture on the screen: the local icon (game_icon_url) or Nintendo's own picture of the game. */
  private _stockScreen(ents: ResolvedEntities) {
    if (this._stateOf(ents.game_running) !== "on") return undefined;
    const local = this._gameIconUrl(ents, false);
    if (local) return { href: local, onError: () => this._iconFailed(local) };
    const pic = (this._attr(ents.current_game, "entity_picture") ?? this._attr(ents.current_game, "image_url")) as
      | string
      | undefined;
    return pic ? { href: pic } : undefined;
  }

  private _renderStockState(ents: ResolvedEntities, unavailable: boolean): TemplateResult {
    const lang = this._resolveLang();
    if (unavailable) {
      return html`<div class="state error" aria-live="polite">${localize("state.unavailable", lang)}</div>`;
    }
    if (this._stateOf(ents.game_running) === "on" && this._hasValue(ents.current_game)) {
      return html`<div class="state default" aria-live="polite">▶ ${this._stockGameName(ents)}</div>`;
    }
    if (this._stateOf(ents.in_use) === "on") {
      return html`<div class="state default" aria-live="polite">${localize("stock.in_use", lang)}</div>`;
    }
    const last = this._hasValue(ents.last_game) ? this._stateOf(ents.last_game) : "";
    const text = last
      ? `${localize("stock.not_playing", lang)} · ${localize("stock.last_game", lang)}: ${last}`
      : localize("stock.not_playing", lang);
    return html`<div class="state muted" aria-live="polite">${text}</div>`;
  }

  private _renderStockStats(ents: ResolvedEntities): TemplateResult | typeof nothing {
    const lang = this._resolveLang();
    const items: { icon: string; label: string; text: string }[] = [];
    const minutes = (id: string, icon: string, key: string) => {
      if (this._hasValue(id)) {
        items.push({ icon, label: localize(key, lang), text: NintendoSwitchCard.formatMinutes(this._stateOf(id)) });
      }
    };
    minutes(ents.screen_time_used, "mdi:timer-sand-complete", "stock.used");
    minutes(ents.screen_time_remaining, "mdi:timer-sand", "stock.remaining");
    minutes(ents.screen_time_limit, "mdi:timer-lock-outline", "stock.limit");
    if (this._hasValue(ents.plug_power)) {
      items.push({ icon: "mdi:flash", label: localize("stock.power", lang), text: formatStat(this._stateOf(ents.plug_power), { unit: "W", precision: 0 }) });
    }
    if (!items.length) return nothing;
    const title = this._config!.stats_title ?? localize("stock.screen_time_title", lang);
    return html`
      <div class="stats">
        <div class="stats-title">${title}</div>
        <div class="stats-row" style="--stat-count: ${items.length}">
          ${items.map((i) => html`
            <div class="stat" title=${i.label} aria-label="${i.label}: ${i.text}">
              <ha-icon icon=${i.icon}></ha-icon>
              <span class="stat-value">${i.text}</span>
            </div>`)}
        </div>
      </div>
    `;
  }

  private _renderGamesToday(ents: ResolvedEntities): TemplateResult | typeof nothing {
    const raw = this._attr(ents.games_today, "games");
    if (!Array.isArray(raw) || raw.length === 0) return nothing;
    const lang = this._resolveLang();
    const games = raw
      .filter((g): g is Record<string, unknown> => !!g && typeof g === "object")
      .slice(0, 8);
    return html`
      <div class="games-today">
        <div class="stats-title">${localize("stock.games_today", lang)}</div>
        <div class="games-row">
          ${games.map((g) => {
            const name = String(g.name ?? g.application_id ?? "");
            const label = `${name} · ${NintendoSwitchCard.formatMinutes(g.minutes as number)}`;
            const img = typeof g.image_url === "string" ? g.image_url : "";
            return html`<div class="game" title=${label} aria-label=${label}>
              ${img ? html`<img src=${img} alt="" loading="lazy" />` : html`<span class="game-initial">${name.slice(0, 1)}</span>`}
              <span class="game-minutes">${NintendoSwitchCard.formatMinutes(g.minutes as number)}</span>
            </div>`;
          })}
        </div>
      </div>
    `;
  }

  private _renderStock(ents: ResolvedEntities): TemplateResult {
    const unavailable = !!ents.screen_time_used && this._stateOf(ents.screen_time_used) === "unavailable";
    const compact = this._config!.compact ? "compact" : "";
    const image = this._config!.image;
    const useImg = image && image !== "switch-default";
    return html`
      <ha-card class="stock ${compact}" role="article" aria-label=${this._config!.name ?? "Nintendo Switch"}>
        ${this._renderStockHeader(ents)}
        <div class="hero ${unavailable ? "unavailable" : ""}">
          ${useImg
            ? html`<img src=${image!} alt="Nintendo Switch" />`
            : this._handheld(this._stockScreen(ents), ents, true)}
        </div>
        ${this._renderName()}
        ${this._renderStockState(ents, unavailable)}
        ${this._renderStockStats(ents)}
        ${this._renderGamesToday(ents)}
        ${this._renderToolbar(ents)}
      </ha-card>
    `;
  }

  render() {
    if (!this._config || !this.hass) return nothing;
    const resolved = resolveEntities(this._config);
    const fw = this._config.firmware_entity ? this._stateOf(this._config.firmware_entity) : undefined;
    if (NintendoSwitchCard.isStock(this._config, fw)) {
      return this._renderStock({ ...resolved, ...(this._config.stock_entities ?? {}) } as ResolvedEntities);
    }
    const ents = resolved;
    const unavailable = this._isAnyEssentialUnavailable(ents);
    const compact = this._config.compact ? "compact" : "";
    return html`
      <ha-card class=${compact} role="article" aria-label=${this._config.name ?? "Nintendo Switch"}>
        ${this._renderHeader(ents)}
        ${this._renderHero(ents, unavailable)}
        ${this._renderName()}
        ${this._renderStateLine(ents, unavailable)}
        ${this._renderCatalogEditor()}
        ${this._renderStats(ents)}
        ${this._renderToolbar(ents)}
      </ha-card>
    `;
  }
}
