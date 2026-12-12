import { describe, it, expect, vi, afterEach } from "vitest";
import "../src/nintendo-switch-card";
import { CARD_NAME } from "../src/const";
import { mockHass, mockEntity, type MockHassOpts, type MockHass } from "./fixtures/hass";
import type { NintendoSwitchCardConfig } from "../src/types";

interface CardEl extends HTMLElement {
  setConfig(c: NintendoSwitchCardConfig): void;
  hass: MockHass;
  updateComplete: Promise<boolean>;
}

const CATALOG = "sensor.switch_catalog";
const SCRIPT = "script.save_game";
const UNKNOWN_ID = "0100ABCD00000000";

async function mountCard(
  games: Record<string, string> | null,
  hassOpts: MockHassOpts = {},
  config: Partial<NintendoSwitchCardConfig> = { catalog_entity: CATALOG, catalog_script: SCRIPT },
  withScript = true
): Promise<CardEl> {
  const c = document.createElement(CARD_NAME) as CardEl;
  c.setConfig({ type: `custom:${CARD_NAME}`, entity: "ns", ...config } as NintendoSwitchCardConfig);
  const hass = mockHass({ game_running: "on", current_game: UNKNOWN_ID, current_game_id: UNKNOWN_ID, ...hassOpts });
  if (games !== null) hass.states[CATALOG] = mockEntity(CATALOG, String(Object.keys(games).length), { games });
  if (withScript) hass.states[SCRIPT] = mockEntity(SCRIPT, "off");
  c.hass = hass;
  document.body.appendChild(c);
  await c.updateComplete;
  return c;
}

const q = (c: CardEl, sel: string) => c.shadowRoot!.querySelector(sel) as HTMLElement | null;
const stateEl = (c: CardEl) => q(c, ".state")!;

async function longPress(c: CardEl): Promise<void> {
  vi.useFakeTimers();
  stateEl(c).dispatchEvent(new Event("pointerdown"));
  vi.advanceTimersByTime(600);
  vi.useRealTimers();
  await c.updateComplete;
}

afterEach(() => { vi.useRealTimers(); document.body.innerHTML = ""; });

describe("Home Assistant game catalog", () => {
  it("shows the catalog name instead of the console's title ID", async () => {
    const c = await mountCard({ [UNKNOWN_ID]: "My Port" });
    expect(stateEl(c).textContent).toContain("My Port");
    expect(q(c, ".catalog-hint")).toBeNull();
  });

  it("is read-only and unchanged without catalog configuration", async () => {
    const c = await mountCard(null, {}, {});
    expect(stateEl(c).classList.contains("editable")).toBe(false);
    expect(stateEl(c).textContent).toContain(UNKNOWN_ID);
  });

  it("does not allow editing when the script does not exist", async () => {
    const c = await mountCard({}, {}, undefined, false);
    expect(stateEl(c).classList.contains("editable")).toBe(false);
  });

  it("hints that an unidentified game can be named", async () => {
    const c = await mountCard({}, { language: "es" });
    expect(q(c, ".catalog-hint")!.textContent).toBe("Mantén presionado para nombrar este juego");
  });

  it("a short press does not open the editor", async () => {
    const c = await mountCard({});
    vi.useFakeTimers();
    stateEl(c).dispatchEvent(new Event("pointerdown"));
    vi.advanceTimersByTime(200);
    stateEl(c).dispatchEvent(new Event("pointerup"));
    vi.advanceTimersByTime(1000);
    vi.useRealTimers();
    await c.updateComplete;
    expect(q(c, ".catalog")).toBeNull();
  });

  it("a long press opens the editor and saving calls the script", async () => {
    const c = await mountCard({});
    await longPress(c);
    expect(q(c, ".catalog-id")!.textContent).toBe(UNKNOWN_ID);
    const input = q(c, ".catalog-input") as HTMLInputElement;
    expect(input.value).toBe("");
    expect((q(c, ".catalog-save") as HTMLButtonElement).disabled).toBe(true);
    expect(q(c, ".catalog-delete")).toBeNull();
    input.value = "  Sonic Mania Plus  ";
    input.dispatchEvent(new Event("input"));
    await c.updateComplete;
    (q(c, ".catalog-save") as HTMLButtonElement).click();
    await c.updateComplete;
    expect(c.hass._calls).toEqual([
      { domain: "script", service: "save_game", service_data: { title_id: UNKNOWN_ID, name: "Sonic Mania Plus" }, target: undefined },
    ]);
    await c.updateComplete;
    expect(q(c, ".catalog")).toBeNull();
  });

  it("edits a saved name and can delete it", async () => {
    const c = await mountCard({ [UNKNOWN_ID]: "Typo Nmae" });
    await longPress(c);
    expect((q(c, ".catalog-input") as HTMLInputElement).value).toBe("Typo Nmae");
    (q(c, ".catalog-delete") as HTMLButtonElement).click();
    await c.updateComplete;
    expect(c.hass._calls[0].service_data).toEqual({ title_id: UNKNOWN_ID, name: "" });
  });

  it("lists the catalog so any saved entry can be corrected", async () => {
    const c = await mountCard(
      { "05A56C4960FEF000": "Majora", "05BECF2629B8D000": "Ocarina" },
      { current_game: "Hyrule Warriors", current_game_id: "01002B00111A2000" }
    );
    stateEl(c).dispatchEvent(new Event("contextmenu", { cancelable: true }));
    await c.updateComplete;
    (q(c, ".catalog-toggle") as HTMLButtonElement).click();
    await c.updateComplete;
    const entries = [...c.shadowRoot!.querySelectorAll(".catalog-entry")] as HTMLButtonElement[];
    expect(entries.map((e) => e.querySelector(".entry-name")!.textContent)).toEqual(["Majora", "Ocarina"]);
    entries[1].click();
    await c.updateComplete;
    expect(q(c, ".catalog-id")!.textContent).toBe("05BECF2629B8D000");
    expect((q(c, ".catalog-input") as HTMLInputElement).value).toBe("Ocarina");
  });

  it("the keyboard can open the editor", async () => {
    const c = await mountCard({});
    stateEl(c).dispatchEvent(new KeyboardEvent("keydown", { key: "Enter" }));
    await c.updateComplete;
    expect(q(c, ".catalog")).not.toBeNull();
  });

  it("rejects invalid catalog entity ids in the config", () => {
    const c = document.createElement(CARD_NAME) as CardEl;
    expect(() => c.setConfig({ type: "x", entity: "ns", catalog_script: "sensor.bad" } as NintendoSwitchCardConfig)).toThrow(/catalog_script/);
    expect(() => c.setConfig({ type: "x", entity: "ns", catalog_entity: "Bad Id" } as NintendoSwitchCardConfig)).toThrow(/catalog_entity/);
  });

  it("reports a failed save and keeps the editor open", async () => {
    const c = await mountCard({}, { language: "es" });
    c.hass.callService = async () => { throw new Error("denied"); };
    await longPress(c);
    const input = q(c, ".catalog-input") as HTMLInputElement;
    input.value = "X"; input.dispatchEvent(new Event("input"));
    await c.updateComplete;
    (q(c, ".catalog-save") as HTMLButtonElement).click();
    await new Promise((r) => setTimeout(r, 0));
    await c.updateComplete;
    expect(q(c, ".catalog")).not.toBeNull();
    expect(q(c, ".catalog-hint.error")!.textContent).toBe("No se pudo guardar");
  });
});
