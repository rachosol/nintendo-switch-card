import { describe, it, expect } from "vitest";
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

describe("stats grid", () => {
  it("renders the 4 battery stats under a Battery title", async () => {
    const c = await mountCard({ entity: "ns" }, {
      battery_level: "66",
      battery_voltage: "4123",
      battery_health: "100",
      battery_temperature: "37.2",
      telemetry_heartbeat: "74",
    });
    const items = [...(c.shadowRoot?.querySelectorAll(".stat") ?? [])];
    expect(items.map((e) => e.getAttribute("title"))).toEqual(["Charge", "Health", "Temperature", "Voltage"]);
    expect(items.map((e) => e.querySelector("ha-icon")?.getAttribute("icon")))
      .toEqual(["mdi:battery", "mdi:battery-heart-variant", "mdi:thermometer", "mdi:current-dc"]);
    const text = c.shadowRoot?.querySelector(".stats")?.textContent ?? "";
    expect(text).toContain("66 %");
    expect(text).toContain("4.12");
    expect(text).toContain("37.2");
    expect(text).not.toContain("74");
    expect(c.shadowRoot?.querySelector(".stats-title")?.textContent).toContain("Battery");
    c.remove();
  });

  it("puts the title above a single row with one column per stat", async () => {
    const c = await mountCard({ entity: "ns" }, {
      battery_level: "66",
      battery_voltage: "4123",
      battery_health: "100",
      battery_temperature: "37.2",
    });
    const stats = c.shadowRoot?.querySelector(".stats");
    const children = [...(stats?.children ?? [])].map((e) => e.className);
    expect(children).toEqual(["stats-title", "stats-row"]);
    const row = c.shadowRoot?.querySelector(".stats-row") as HTMLElement;
    expect(row.style.getPropertyValue("--stat-count")).toBe("4");
    expect(row.querySelectorAll(".stat").length).toBe(4);
    c.remove();
  });

  it("shows no title for custom stats unless stats_title is set", async () => {
    const custom = [{ entity: "sensor.ns_battery_health", unit: "%", subtitle: "Health" }];
    const a = await mountCard({ entity: "ns", stats: custom });
    expect(a.shadowRoot?.querySelector(".stats-title")).toBeNull();
    a.remove();
    const b = await mountCard({ entity: "ns", stats: custom, stats_title: "Mine" });
    expect(b.shadowRoot?.querySelector(".stats-title")?.textContent).toContain("Mine");
    b.remove();
  });

  it("caps the default battery health at 100 %", async () => {
    const c = await mountCard({ entity: "ns" }, { battery_health: "101.1" });
    const text = c.shadowRoot?.querySelector(".stats")?.textContent ?? "";
    expect(text).toContain("100 %");
    expect(text).not.toContain("101");
    c.remove();
  });

  it("renders custom stats from config", async () => {
    const c = await mountCard({
      entity: "ns",
      stats: [
        { entity: "sensor.ns_battery_health", unit: "%", subtitle: "Health" },
        { entity: "sensor.ns_audio_output_target", subtitle: "Audio" },
      ],
    });
    const stats = c.shadowRoot?.querySelectorAll(".stat");
    expect(stats?.length).toBe(2);
    const text = c.shadowRoot?.querySelector(".stats")?.textContent ?? "";
    expect(text).toContain("Health");
    expect(text).toContain("Audio");
    expect(text).toContain("speaker");
    c.remove();
  });

  it("hides stats when compact=true", async () => {
    const c = await mountCard({ entity: "ns", compact: true });
    const card = c.shadowRoot?.querySelector("ha-card");
    expect(card?.classList.contains("compact")).toBe(true);
    c.remove();
  });
});
