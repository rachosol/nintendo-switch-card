import { describe, it, expect } from "vitest";
import "../src/nintendo-switch-card";
import { EDITOR_NAME } from "../src/const";

interface CardCtor extends CustomElementConstructor {
  getConfigElement(): HTMLElement;
}

describe("editor", () => {
  it("registers editor element", () => {
    expect(customElements.get(EDITOR_NAME)).toBeTruthy();
  });

  it("getConfigElement returns the editor element", () => {
    const Card = customElements.get("nintendo-switch-card") as CardCtor;
    const el = Card.getConfigElement();
    expect(el.tagName.toLowerCase()).toBe(EDITOR_NAME);
  });
});

import { applyFormValue, buildSchema, fieldLabel } from "../src/editor";
import { THEMES } from "../src/assets/switch-svg";

const base = { type: "custom:nintendo-switch-card", entity: "nintendo_switch" };

describe("editor schema", () => {
  it("offers every theme with a readable label", () => {
    const theme = buildSchema("en").find((s) => s.name === "theme") as {
      selector: { select: { options: Array<{ value: string; label: string }> } };
    };
    const opts = theme.selector.select.options;
    expect(opts.map((o) => o.value)).toEqual(Object.keys(THEMES));
    expect(opts.every((o) => o.label && o.label !== o.value)).toBe(true);
  });

  it("labels fields in the user's language", () => {
    expect(fieldLabel("theme", "es")).toBe("Colores de la consola");
    expect(fieldLabel("left", "es")).toBe("Joy-Con izquierdo");
    expect(fieldLabel("current_game", "es")).toBe("Current game");
  });
});

describe("editor value handling", () => {
  it("sets and removes plain options", () => {
    let c = applyFormValue(base, { theme: "lite_coral", power_switch: "switch.plug", compact: true });
    expect(c).toMatchObject({ theme: "lite_coral", power_switch: "switch.plug", compact: true });
    c = applyFormValue(c, { power_switch: "", compact: false, name: "  " + "Sala" });
    expect(c.power_switch).toBeUndefined();
    expect(c.compact).toBeUndefined();
    expect(c.name).toBe("Sala");
  });

  it("keeps only valid colours and drops an empty colors block", () => {
    let c = applyFormValue(base, { colors: { left: "#ff0000", right: "nope", stripes: "#ffffff" } });
    expect(c.colors).toEqual({ left: "#ff0000" });
    c = applyFormValue(c, { colors: {} });
    expect(c.colors).toBeUndefined();
  });

  it("keeps entity overrides and YAML-only options", () => {
    const withStats = { ...base, stats: [{ entity: "sensor.x", subtitle: "X" }] };
    const c = applyFormValue(withStats, { entities: { current_game: "sensor.game", bogus: "sensor.y", screen: "" } });
    expect(c.entities).toEqual({ current_game: "sensor.game" });
    expect(c.stats).toEqual(withStats.stats);
  });

  it("emits config-changed from the element", () => {
    const el = document.createElement("nintendo-switch-card-editor") as HTMLElement & {
      setConfig(c: unknown): void;
      handleFormValue(v: Record<string, unknown>): void;
    };
    el.setConfig(base);
    let got: unknown;
    el.addEventListener("config-changed", (e) => { got = (e as CustomEvent).detail.config; });
    el.handleFormValue({ theme: "oled_neon" });
    expect(got).toMatchObject({ entity: "nintendo_switch", theme: "oled_neon" });
  });
});
