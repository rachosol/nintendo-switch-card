import { describe, it, expect } from "vitest";
import "../src/nintendo-switch-card";
import { CARD_NAME } from "../src/const";
import { NintendoSwitchCard } from "../src/nintendo-switch-card";
import { THEMES, renderHandheld } from "../src/assets/switch-svg";
import { render } from "lit";
import type { HassState, NintendoSwitchCardConfig } from "../src/types";

interface CardEl extends HTMLElement {
  setConfig(c: NintendoSwitchCardConfig): void;
  hass: unknown;
  updateComplete: Promise<boolean>;
}

const E = {
  screen_time_used: "sensor.sw2_used",
  screen_time_remaining: "sensor.sw2_remaining",
  screen_time_limit: "number.sw2_limit",
  last_sync: "sensor.sw2_sync",
  game_running: "binary_sensor.sw2_playing",
  in_use: "binary_sensor.sw2_in_use",
  current_game: "sensor.sw2_game",
  current_game_id: "sensor.sw2_game_id",
  last_game: "sensor.sw2_last_game",
  active_player: "sensor.sw2_player",
  games_today: "sensor.sw2_games_today",
  plug_power: "sensor.sw2_power",
};

function hass(states: Record<string, [string, Record<string, unknown>?]>) {
  const s: Record<string, HassState> = {};
  for (const [id, [state, attributes]] of Object.entries(states)) {
    s[id] = { entity_id: id, state, attributes: attributes ?? {} };
  }
  return { states: s, locale: { language: "en", time_format: "12" }, callService: async () => undefined };
}

async function mount(states: Record<string, [string, Record<string, unknown>?]>, extra: Partial<NintendoSwitchCardConfig> = {}) {
  const c = document.createElement(CARD_NAME) as CardEl;
  c.setConfig({ type: `custom:${CARD_NAME}`, entities: E, theme: "switch2_zelda_40th", ...extra } as NintendoSwitchCardConfig);
  c.hass = hass(states);
  document.body.appendChild(c);
  await c.updateComplete;
  return c.shadowRoot!;
}

const PLAYING = {
  [E.screen_time_used]: ["55"],
  [E.screen_time_remaining]: ["5"],
  [E.screen_time_limit]: ["60"],
  [E.last_sync]: [new Date().toISOString()],
  [E.game_running]: ["on"],
  [E.in_use]: ["on"],
  [E.current_game]: ["Hyrule Warriors", { entity_picture: "https://img/hw.jpg" }],
  [E.current_game_id]: ["04003F40232DE000"],
  [E.last_game]: ["Hyrule Warriors"],
  [E.active_player]: ["RACHOGA", { entity_picture: "https://img/rachoga.png" }],
  [E.games_today]: ["2", { games: [
    { application_id: "04003F40232DE000", name: "Hyrule Warriors", image_url: "https://img/hw.jpg", minutes: 45, players: {} },
    { application_id: "0100152000022000", name: "Mario Kart 8 Deluxe", image_url: "", minutes: 10, players: {} },
  ] }],
  [E.plug_power]: ["8.4"],
} as Record<string, [string, Record<string, unknown>?]>;

describe("stock firmware mode", () => {
  it("is chosen without a battery entity and accepts a config without battery", () => {
    expect(NintendoSwitchCard.isStock({ type: "x", entities: { screen_time_used: "sensor.a" } })).toBe(true);
    expect(NintendoSwitchCard.isStock({ type: "x", entities: { battery_level: "sensor.b", screen_time_used: "sensor.a" } })).toBe(false);
    expect(NintendoSwitchCard.isStock({ type: "x", mode: "stock", entity: "ns" })).toBe(true);
    const c = document.createElement(CARD_NAME) as CardEl;
    expect(() => c.setConfig({ type: "x", entities: { screen_time_used: "sensor.a" } })).not.toThrow();
    expect(() => c.setConfig({ type: "x", mode: "bogus" as "stock", entity: "ns" })).toThrow(/mode/);
  });

  it("shows the game on screen, the user with avatar, screen time and games today", async () => {
    const r = await mount(PLAYING);
    expect(r.querySelector("svg")?.getAttribute("data-model")).toBe("switch2");
    expect(r.querySelector(".game-icon")?.getAttribute("href")).toBe("https://img/hw.jpg");
    expect(r.querySelector(".state")?.textContent).toContain("▶ Hyrule Warriors");
    expect(r.querySelector(".header-item.player")?.textContent).toContain("RACHOGA");
    expect(r.querySelector(".avatar")?.getAttribute("src")).toBe("https://img/rachoga.png");
    const stats = [...r.querySelectorAll(".stat")].map((e) => e.getAttribute("title"));
    expect(stats).toEqual(["Used today", "Remaining", "Daily limit", "Plug power"]);
    expect(r.querySelector(".stats")?.textContent).toContain("55 min");
    expect(r.querySelector(".stats")?.textContent).toContain("8 W");
    expect(r.querySelector(".stats-title")?.textContent).toBe("Screen time");
    const games = [...r.querySelectorAll(".game")];
    expect(games.length).toBe(2);
    expect(games[0].getAttribute("title")).toBe("Hyrule Warriors · 45 min");
    expect(games[1].querySelector(".game-initial")?.textContent).toBe("M");
    expect(r.querySelector(".stats .stat.charge")).toBeNull(); // no battery
  });

  it("prefers the local icon when game_icon_url is set", async () => {
    const r = await mount(PLAYING, { game_icon_url: "/local/icons/{title_id}.jpg" });
    expect(r.querySelector(".game-icon")?.getAttribute("href")).toBe("/local/icons/04003F40232DE000.jpg");
  });

  it("when idle shows the last game and no player", async () => {
    const r = await mount({
      ...PLAYING,
      [E.game_running]: ["off"], [E.in_use]: ["off"], [E.current_game]: ["none"], [E.active_player]: ["none"],
    });
    expect(r.querySelector(".state")?.textContent).toBe("Not playing · Last: Hyrule Warriors");
    expect(r.querySelector(".header-item.player")).toBeNull();
    expect(r.querySelector(".game-icon")).toBeNull();
  });

  it("works for a Switch 1 on stock firmware with its own theme", async () => {
    const r = await mount(PLAYING, { theme: "oled_neon" });
    expect(r.querySelector("svg")?.getAttribute("data-model")).toBe("oled");
    expect(r.querySelector(".game-icon")).not.toBeNull();
  });

  it("shows the last sync in the configured clock", async () => {
    const at = new Date(); at.setHours(15, 7, 0, 0);
    const st = { ...PLAYING, [E.last_sync]: [at.toISOString()] } as typeof PLAYING;
    const r12 = await mount(st, { time_format: "12" });
    expect(r12.querySelector(".header-item.sync")?.textContent).toMatch(/3:07\s?PM/);
    const r24 = await mount(st, { time_format: "24" });
    expect(r24.querySelector(".header-item.sync")?.textContent).toContain("15:07");
  });

  it("formats minutes", () => {
    expect(NintendoSwitchCard.formatMinutes(45)).toBe("45 min");
    expect(NintendoSwitchCard.formatMinutes(65)).toBe("1 h 05 min");
    expect(NintendoSwitchCard.formatMinutes(120)).toBe("2 h");
    expect(NintendoSwitchCard.formatMinutes("x")).toBe("—");
  });
});

describe("Switch 2 themes", () => {
  it("draws the Joy-Con 2 accents and the Zelda Triforce", () => {
    const host = document.createElement("div");
    render(renderHandheld(THEMES.switch2_zelda_40th), host);
    expect(host.querySelector(".triforce")).not.toBeNull();
    expect(host.querySelector(".connector-left")?.getAttribute("fill")).toBe("#d4ae52");
    expect(host.querySelector(".c-button")).not.toBeNull();
    const std = document.createElement("div");
    render(renderHandheld(THEMES.switch2_black), std);
    expect(std.querySelector(".triforce")).toBeNull();
    expect(std.querySelector(".connector-left")?.getAttribute("fill")).toBe("#3fc1e6");
    expect(std.querySelector(".connector-right")?.getAttribute("fill")).toBe("#ff6464");
  });
});
