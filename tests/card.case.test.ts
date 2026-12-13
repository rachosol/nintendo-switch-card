import { describe, it, expect, vi } from "vitest";
import "../src/nintendo-switch-card";
import { CARD_NAME } from "../src/const";
import { NintendoSwitchCard } from "../src/nintendo-switch-card";
import { THEMES, renderHandheld } from "../src/assets/switch-svg";
import { CASES, resolveCase } from "../src/assets/case-svg";
import { render } from "lit";
import type { HassState, NintendoSwitchCardConfig } from "../src/types";

interface CardEl extends HTMLElement {
  setConfig(c: NintendoSwitchCardConfig): void;
  hass: unknown;
  updateComplete: Promise<boolean>;
}

const ZELDA = "savage_raven_fissiongrip_zelda";

function draw(model: string, kase?: ReturnType<typeof resolveCase>, closed = false): SVGSVGElement {
  const host = document.createElement("div");
  render(renderHandheld(THEMES[model], undefined, kase, closed), host);
  return host.querySelector("svg")!;
}

function hass(states: Record<string, string>) {
  const s: Record<string, HassState> = {};
  for (const [id, state] of Object.entries(states)) s[id] = { entity_id: id, state, attributes: {} };
  return { states: s, locale: { language: "en" }, callService: async () => undefined };
}

async function mount(cfg: Partial<NintendoSwitchCardConfig>, states: Record<string, string>) {
  const c = document.createElement(CARD_NAME) as CardEl;
  c.setConfig({ type: `custom:${CARD_NAME}`, ...cfg } as NintendoSwitchCardConfig);
  c.hass = hass(states);
  document.body.appendChild(c);
  await c.updateComplete;
  return c.shadowRoot!;
}

describe("case presets", () => {
  it("resolves a preset name or a mapping, with defaults and colour overrides", () => {
    expect(resolveCase(undefined)).toBeUndefined();
    expect(resolveCase("nope")).toBeUndefined();
    const a = resolveCase(ZELDA)!;
    expect(a).toMatchObject({ cover: "auto", grips: true, thumb_grips: false, button_caps: false });
    expect(a.colors.bumper).toBe(CASES[ZELDA].bumper);
    const b = resolveCase({ preset: ZELDA, cover: "open", thumb_grips: true, colors: { caps: "#00ff00" } })!;
    expect(b.cover).toBe("open");
    expect(b.colors.caps).toBe("#00ff00");
  });

  it("leaves the base drawing untouched without a case", () => {
    for (const t of ["switch2_zelda_40th", "oled_white", "lite_gray"]) {
      const s = draw(t);
      expect(s.getAttribute("viewBox")).toBe("0 0 600 264");
      expect(s.querySelector(".case-bumper, .case-grips, .case-cover")).toBeNull();
    }
  });

  it("draws bumper and grips on every model; the cover only when closed", () => {
    const kase = resolveCase(ZELDA);
    for (const t of ["switch2_zelda_40th", "oled_white", "standard_neon", "lite_gray"]) {
      const open = draw(t, kase, false);
      expect(open.querySelector(".case-bumper .bumper-right")).not.toBeNull();
      expect(open.querySelectorAll(".case-grips path").length).toBeGreaterThan(1);
      expect(open.querySelector(".case-cover")).toBeNull();
      expect(draw(t, kase, true).querySelector(".case-cover")).not.toBeNull();
    }
  });

  it("draws stick and button caps only when asked, and no grips when off", () => {
    const plain = draw("switch2_zelda_40th", resolveCase(ZELDA));
    expect(plain.querySelectorAll(".case-caps circle").length).toBe(0);
    const caps = draw("switch2_zelda_40th", resolveCase({ preset: ZELDA, thumb_grips: true, button_caps: true, grips: false }));
    expect(caps.querySelectorAll(".case-caps circle").length).toBeGreaterThan(10);
    expect(caps.querySelector(".case-grips")).toBeNull();
  });

  it("a closed cover hides the game picture", () => {
    const host = document.createElement("div");
    render(renderHandheld(THEMES.switch2_zelda_40th, { href: "/x.jpg" }, resolveCase(ZELDA), true), host);
    expect(host.querySelector(".screen-game")).toBeNull();
  });
});

describe("case config", () => {
  const card = () => new NintendoSwitchCard();
  const base = { type: "custom:nintendo-switch-card", entity: "ns" };
  it("validates the preset, the cover mode, booleans and colours", () => {
    expect(() => card().setConfig({ ...base, case: ZELDA })).not.toThrow();
    expect(() => card().setConfig({ ...base, case: "nope" })).toThrow(/case must be one of/);
    expect(() => card().setConfig({ ...base, case: { preset: ZELDA, cover: "half" as never } })).toThrow(/case.cover/);
    expect(() => card().setConfig({ ...base, case: { preset: ZELDA, grips: "yes" as never } })).toThrow(/case.grips/);
    expect(() => card().setConfig({ ...base, case: { preset: ZELDA, colors: { bumper: "gold" } } })).toThrow(/case.colors.bumper/);
  });

  it("closes the cover while the console is off (auto)", async () => {
    const entities = { battery_level: "sensor.b", is_charging: "binary_sensor.c", telemetry_online: "binary_sensor.t", game_running: "binary_sensor.g" };
    const off = await mount({ entities, theme: "oled_white", case: ZELDA }, { "sensor.b": "80", "binary_sensor.c": "off", "binary_sensor.t": "off", "binary_sensor.g": "off" });
    expect(off.querySelector(".case-cover")).not.toBeNull();
    const on = await mount({ entities, theme: "oled_white", case: ZELDA }, { "sensor.b": "80", "binary_sensor.c": "off", "binary_sensor.t": "on", "binary_sensor.g": "off" });
    expect(on.querySelector(".case-cover")).toBeNull();
    const forced = await mount({ entities, theme: "oled_white", case: { preset: ZELDA, cover: "open" } }, { "sensor.b": "80", "binary_sensor.c": "off", "binary_sensor.t": "off" });
    expect(forced.querySelector(".case-cover")).toBeNull();
  });
});

describe("mode auto", () => {
  const entities = {
    battery_level: "sensor.b", is_charging: "binary_sensor.c",
    screen_time_used: "sensor.used", screen_time_remaining: "sensor.left",
  };
  it("needs a firmware entity", () => {
    expect(() => new NintendoSwitchCard().setConfig({ type: "x", mode: "auto", entities })).toThrow(/firmware_entity/);
  });
  it("follows the firmware entity; unknown keeps the telemetry view", async () => {
    const cfg = { mode: "auto" as const, firmware_entity: "sensor.fw", entities };
    const st = { "sensor.b": "80", "binary_sensor.c": "off", "sensor.used": "10", "sensor.left": "50" };
    expect((await mount(cfg, { ...st, "sensor.fw": "stock" })).querySelector("ha-card.stock")).not.toBeNull();
    expect((await mount(cfg, { ...st, "sensor.fw": "cfw" })).querySelector("ha-card.stock")).toBeNull();
    expect((await mount(cfg, { ...st, "sensor.fw": "unavailable" })).querySelector("ha-card.stock")).toBeNull();
  });
  it("uses stock_entities in the stock view only", async () => {
    const cfg = {
      mode: "auto" as const, firmware_entity: "sensor.fw",
      entities: { battery_level: "sensor.b", is_charging: "binary_sensor.c", current_game: "sensor.hb_game" },
      stock_entities: { screen_time_used: "sensor.used", current_game: "sensor.nin_game", game_running: "binary_sensor.nin_play" },
    };
    const st = { "sensor.b": "80", "binary_sensor.c": "off", "sensor.used": "10", "sensor.hb_game": "Homebrew Game",
      "sensor.nin_game": "Nintendo Game", "binary_sensor.nin_play": "on" };
    const stock = await mount(cfg, { ...st, "sensor.fw": "stock" });
    expect(stock.textContent).toContain("Nintendo Game");
    expect(stock.textContent).not.toContain("Homebrew Game");
    expect(() => new NintendoSwitchCard().setConfig({ type: "x", ...cfg, stock_entities: { current_game: 3 as never } })).toThrow(/stock_entities/);
  });
});

describe("stock charge state from the plug power", () => {
  const entities = { screen_time_used: "sensor.used", plug_power: "sensor.w", last_sync: "sensor.sync" };
  const base = { "sensor.used": "10", "sensor.sync": "2026-12-13T15:00:00+00:00", "switch.plug": "on" };
  const text = async (st: Record<string, string>, extra: Partial<NintendoSwitchCardConfig> = {}) =>
    (await mount({ entities, power_switch: "switch.plug", ...extra }, { ...base, ...st })).querySelector(".header .charge")?.textContent?.trim();
  it("charging from 2 W, not charging below, with the plug off or a custom threshold", async () => {
    expect(await text({ "sensor.w": "18.5" })).toBe("Charging");
    expect(await text({ "sensor.w": "0.4" })).toBe("Not charging");
    expect(await text({ "sensor.w": "18.5", "switch.plug": "off" })).toBe("Not charging");
    expect(await text({ "sensor.w": "5" }, { charging_threshold: 8 })).toBe("Not charging");
  });
  it("no charge item without a reading; the sync time stays", async () => {
    const root = await mount({ entities, power_switch: "switch.plug" }, { ...base, "sensor.w": "unavailable" });
    expect(root.querySelector(".header .charge")).toBeNull();
    expect(root.querySelector(".header .sync")).not.toBeNull();
  });
  it("validates charging_threshold", () => {
    expect(() => new NintendoSwitchCard().setConfig({ type: "x", entities, charging_threshold: -1 })).toThrow(/charging_threshold/);
  });
});

describe("hold_action on the Charger button", () => {
  const entities = { battery_level: "sensor.b", is_charging: "binary_sensor.c" };
  const st = { "sensor.b": "80", "binary_sensor.c": "off", "switch.plug": "off" };
  const cfg = (path: string) => ({ entities, power_switch: "switch.plug", hold_action: { action: "navigate" as const, navigation_path: path } });
  it("validates the action", () => {
    const c = () => new NintendoSwitchCard();
    expect(() => c().setConfig({ type: "x", ...cfg("/lovelace/sw") })).not.toThrow();
    expect(() => c().setConfig({ type: "x", entities, hold_action: { action: "navigate" } })).toThrow(/hold_action/);
    expect(() => c().setConfig({ type: "x", entities, hold_action: { action: "fly" as never } })).toThrow(/hold_action/);
  });
  it("a tap toggles the plug; a long press navigates without toggling", async () => {
    vi.useFakeTimers();
    const root = await mount(cfg("/lovelace/long"), st);
    const calls: string[] = [];
    const card = root.host as unknown as { hass: { callService: (d: string, s: string) => Promise<void> } };
    card.hass.callService = async (d, s) => { calls.push(`${d}.${s}`); };
    const b = root.querySelector("button.power") as HTMLButtonElement;
    window.history.pushState(null, "", "/");
    b.dispatchEvent(new Event("pointerdown")); vi.advanceTimersByTime(150); b.dispatchEvent(new Event("pointerup")); b.click();
    expect(calls).toEqual(["switch.toggle"]);
    expect(window.location.pathname).toBe("/");
    b.dispatchEvent(new Event("pointerdown")); vi.advanceTimersByTime(600); b.dispatchEvent(new Event("pointerup")); b.click();
    expect(window.location.pathname).toBe("/lovelace/long");
    expect(calls).toEqual(["switch.toggle"]);
    vi.useRealTimers();
  });
  it("right click navigates", async () => {
    const root = await mount(cfg("/lovelace/right"), st);
    root.querySelector("button.power")!.dispatchEvent(new MouseEvent("contextmenu", { bubbles: true, cancelable: true }));
    expect(window.location.pathname).toBe("/lovelace/right");
  });
  it("with the plug unavailable the long press still opens the view and the tap does nothing", async () => {
    const root = await mount(cfg("/lovelace/unav"), { ...st, "switch.plug": "unavailable" });
    const b = root.querySelector("button.power") as HTMLButtonElement;
    expect(b.disabled).toBe(false);
    expect(b.classList.contains("inactive")).toBe(true);
    b.dispatchEvent(new MouseEvent("contextmenu", { bubbles: true, cancelable: true }));
    expect(window.location.pathname).toBe("/lovelace/unav");
  });
});
