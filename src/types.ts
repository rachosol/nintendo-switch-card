import type { EntityKey } from "./const";
import type { CaseConfig } from "./assets/case-svg";

export interface StatConfig {
  entity: string;
  unit?: string;
  multiply?: number;
  precision?: number;
  suffix?: string;
  /** Upper bound for the shown value (e.g. 100 for a percentage). */
  max?: number;
  /** Icon shown next to the value (e.g. mdi:thermometer). Without it, the subtitle is shown as text. */
  icon?: string;
  subtitle: string;
}

export interface ActionConfig {
  service: string;
  service_data?: Record<string, unknown>;
  target?: Record<string, unknown>;
  icon?: string;
  name_key?: string;
  name?: string;
}

export interface NotifyAction {
  service: string;
  target?: Record<string, unknown>;
  service_data?: Record<string, unknown>;
}

/** Home Assistant style action. */
export interface CardAction {
  action: "navigate" | "url" | "more-info" | "none";
  navigation_path?: string;
  url_path?: string;
  entity?: string;
}

export interface NintendoSwitchCardConfig {
  type: string;
  /**
   * `telemetry` (homebrew: battery, temperature...) or `stock` (stock firmware:
   * Nintendo parental controls screen time, user and games). Default: `stock`
   * when there is no battery entity and `entities.screen_time_used` is set.
   * `auto` follows `firmware_entity`: its state `stock` shows the stock view,
   * anything else the telemetry view (configure the entities of both).
   */
  mode?: "telemetry" | "stock" | "auto";
  /** Long press (or right click) on the Charger button (`power_switch`): e.g. `{ action: navigate, navigation_path: /lovelace/switch }`. */
  hold_action?: CardAction;
  /** Stock firmware: plug power (W) from which the console counts as charging. Default 2. */
  charging_threshold?: number;
  /** With `mode: auto`: an entity whose state is `stock` or `cfw` (custom firmware). */
  firmware_entity?: string;
  /** With `mode: auto`: entities of the stock view; they replace `entities` while the firmware is stock. */
  stock_entities?: Partial<Record<EntityKey, string>>;
  /**
   * Case drawn over the console: a preset name from CASES, or a mapping with
   * `preset`, `cover` (auto/open/closed), `grips`, `thumb_grips`, `button_caps`
   * and `colors` (bumper/grip/cover/caps).
   */
  case?: string | CaseConfig;
  /** Clock of the last-sync time: "12" or "24" hours. Default: the user's Home Assistant profile. */
  time_format?: "12" | "24";
  entity?: string;
  entities?: Partial<Record<EntityKey, string>>;
  name?: string;
  image?: string;
  compact?: boolean;
  language?: string;
  stats?: StatConfig[];
  /** Title above the stats row. Defaults to "Battery" for the default stats; none for custom stats. */
  stats_title?: string;
  actions?: ActionConfig[];
  notify_action?: NotifyAction;
  /** Optional on/off entity (e.g. the charger smart plug) shown as a toggle button. */
  power_switch?: string;
  /** Optional sensor whose `games` attribute maps title IDs to names (Home Assistant catalog). */
  catalog_entity?: string;
  /** Optional script that saves a catalog entry: fields `title_id` and `name` (empty name deletes). */
  catalog_script?: string;
  /** Console colours: a preset name from THEMES (default `oled_white`). */
  theme?: string;
  /** Per-colour overrides (hex) applied on top of the theme. */
  colors?: { left?: string; right?: string; body?: string; buttons?: string };
  /**
   * Icon of the running game drawn on the console screen: a path or URL with
   * `{title_id}` (16 upper-case hex digits), e.g. `/local/switch_icons/{title_id}.jpg`.
   * Games without an icon (404) keep the plain screen.
   */
  game_icon_url?: string;
}

export type ResolvedEntities = Record<EntityKey, string>;

export type StateColor = "muted" | "default" | "charging" | "error";

export interface StateLine {
  text: string;
  color: StateColor;
}

export interface HassState {
  entity_id: string;
  state: string;
  attributes: Record<string, unknown>;
  last_updated?: string;
}

export interface HassObject {
  states: Record<string, HassState>;
  locale: { language: string };
  callService: (
    domain: string,
    service: string,
    serviceData?: Record<string, unknown>,
    target?: Record<string, unknown>
  ) => Promise<unknown>;
}
