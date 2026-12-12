import { describe, it, expect, vi } from "vitest";
import "../src/nintendo-switch-card";
import { CARD_NAME } from "../src/const";
import { mockHass, type MockHassOpts } from "./fixtures/hass";
import type { NintendoSwitchCardConfig } from "../src/types";

interface CardEl extends HTMLElement {
  setConfig(c: NintendoSwitchCardConfig): void;
  hass: ReturnType<typeof mockHass>;
  updateComplete: Promise<boolean>;
}

async function mountCard(
  config: Partial<NintendoSwitchCardConfig>,
  hassOpts: MockHassOpts = {}
): Promise<CardEl> {
  const c = document.createElement(CARD_NAME) as CardEl;
  c.setConfig({ type: `custom:${CARD_NAME}`, ...config } as NintendoSwitchCardConfig);
  c.hass = mockHass(hassOpts);
  document.body.appendChild(c);
  await c.updateComplete;
  return c;
}

describe("hero", () => {
  it("renders the inline SVG by default", async () => {
    const c = await mountCard({ entity: "ns" });
    expect(c.shadowRoot?.querySelector(".hero svg")).not.toBeNull();
    c.remove();
  });

  it("renders <img> when image is a URL", async () => {
    const c = await mountCard({ entity: "ns", image: "https://example.com/x.png" });
    const img = c.shadowRoot?.querySelector(".hero img");
    expect(img).not.toBeNull();
    expect(img?.getAttribute("src")).toBe("https://example.com/x.png");
    c.remove();
  });

  it("adds unavailable class when essential entities are unavailable", async () => {
    const c = await mountCard(
      { entity: "ns" },
      { unavailable: ["sensor.ns_battery_level", "binary_sensor.ns_is_charging"] }
    );
    expect(c.shadowRoot?.querySelector(".hero.unavailable")).not.toBeNull();
    c.remove();
  });
});

describe("hero theme", () => {
  it("renders the selected preset", async () => {
    const c = await mountCard({ entity: "ns", theme: "lite_turquoise" });
    expect(c.shadowRoot?.querySelector(".hero svg")?.getAttribute("data-model")).toBe("lite");
    c.remove();
  });

  it("applies colour overrides", async () => {
    const c = await mountCard({ entity: "ns", theme: "standard_neon", colors: { left: "#123456" } });
    const stop = c.shadowRoot?.querySelector("#nscPaintL stop");
    expect(stop?.getAttribute("stop-color")).toBe("#123456");
    c.remove();
  });

  it("rejects an unknown theme and bad colours", () => {
    const c = document.createElement(CARD_NAME) as CardEl;
    expect(() => c.setConfig({ type: `custom:${CARD_NAME}`, entity: "ns", theme: "rainbow" })).toThrow(/theme/);
    expect(() =>
      c.setConfig({ type: `custom:${CARD_NAME}`, entity: "ns", colors: { left: "blue" } })
    ).toThrow(/colors\.left/);
    expect(() =>
      c.setConfig({
        type: `custom:${CARD_NAME}`,
        entity: "ns",
        colors: { stripes: "#ffffff" } as unknown as NintendoSwitchCardConfig["colors"],
      })
    ).toThrow(/colors\.stripes/);
  });
});

describe("hero game icon", () => {
  const icon = "/local/switch_icons/{title_id}.jpg";
  const running = { game_running: "on", current_game_id: "05d9d711f4910000" };

  it("draws the running game's icon on the screen", async () => {
    const c = await mountCard({ entity: "ns", game_icon_url: icon }, running);
    const img = c.shadowRoot?.querySelector(".hero svg .screen-game image.game-icon");
    expect(img?.getAttribute("href")).toBe("/local/switch_icons/05D9D711F4910000.jpg");
    c.remove();
  });

  it("works on the Lite drawing too", async () => {
    const c = await mountCard({ entity: "ns", game_icon_url: icon, theme: "lite_turquoise" }, running);
    expect(c.shadowRoot?.querySelector(".hero svg .screen-game image.game-icon")).not.toBeNull();
    c.remove();
  });

  it("keeps the plain screen without the option, without a game or without a title ID", async () => {
    for (const [cfg, opts] of [
      [{}, running],
      [{ game_icon_url: icon }, { ...running, game_running: "off" }],
      [{ game_icon_url: icon }, { game_running: "on", current_game_id: "0" }],
    ] as const) {
      const c = await mountCard({ entity: "ns", ...cfg }, opts);
      expect(c.shadowRoot?.querySelector(".hero svg .screen-game")).toBeNull();
      c.remove();
    }
  });

  it("retries a failed icon at once with a cache-busting query, then every minute", async () => {
    vi.useFakeTimers({ toFake: ["Date"] });
    try {
      const c = await mountCard({ entity: "ns", game_icon_url: icon }, running);
      const img = () => c.shadowRoot?.querySelector(".hero svg image.game-icon");
      const fail = async () => { img()?.dispatchEvent(new Event("error")); await c.updateComplete; };
      await fail();
      expect(img()?.getAttribute("href")).toMatch(/^\/local\/switch_icons\/05D9D711F4910000\.jpg\?retry=\d+$/);
      await fail();
      expect(c.shadowRoot?.querySelector(".hero svg .screen-game")).toBeNull();
      vi.setSystemTime(Date.now() + 61_000);
      c.hass = mockHass(running);
      await c.updateComplete;
      expect(img()?.getAttribute("href")).toMatch(/\?retry=\d+$/);
      c.remove();
    } finally {
      vi.useRealTimers();
    }
  });

  it("rejects a game_icon_url without {title_id}", () => {
    const c = document.createElement(CARD_NAME) as CardEl;
    expect(() =>
      c.setConfig({ type: `custom:${CARD_NAME}`, entity: "ns", game_icon_url: "/local/x.jpg" } as NintendoSwitchCardConfig)
    ).toThrow(/game_icon_url/);
  });
});
