import { describe, it, expect } from "vitest";
import { render } from "lit";
import {
  DEFAULT_THEME,
  THEMES,
  isHexColor,
  renderHandheld,
  resolveTheme,
  shade,
  svgHandheld,
} from "../../src/assets/switch-svg";

function mount(t = svgHandheld): SVGSVGElement {
  const host = document.createElement("div");
  render(t, host);
  return host.querySelector("svg")!;
}

const stops = (svg: SVGSVGElement, id: string) =>
  [...svg.querySelectorAll(`#${id} stop`)].map((s) => s.getAttribute("stop-color"));

describe("handheld artwork", () => {
  it("uses the real-scale viewBox", () => {
    expect(mount().getAttribute("viewBox")).toBe("0 0 600 264");
  });

  it("defaults to the white OLED model", () => {
    expect(DEFAULT_THEME).toBe("oled_white");
    const svg = mount();
    expect(svg.dataset.model).toBe("oled");
    expect(stops(svg, "nscPaintL")).toEqual(["#ffffff", "#ffffff"]);
    expect(stops(svg, "nscPaintR")).toEqual(["#ffffff", "#ffffff"]);
  });

  it("paints the neon Joy-Con of the original model", () => {
    const svg = mount(renderHandheld(THEMES.standard_neon));
    expect(svg.dataset.model).toBe("standard");
    expect(stops(svg, "nscPaintL")[0]).toBe("#0ab9e6");
    expect(stops(svg, "nscPaintR")[0]).toBe("#ff3c28");
  });

  it("draws gradient Joy-Con (Splatoon 3)", () => {
    const svg = mount(renderHandheld(THEMES.oled_splatoon_3));
    expect(stops(svg, "nscPaintL")).toEqual(["#2850ff", "#8c3cdc"]);
  });

  it("draws a one-piece Lite with its own button colours", () => {
    const svg = mount(renderHandheld(THEMES.lite_pokemon_sword_shield));
    expect(svg.dataset.model).toBe("lite");
    expect(svg.querySelector(".body")?.getAttribute("fill")).toBe("#cfd2d6");
    expect(svg.querySelector(".joycon-left")).toBeNull();
    const fills = [...svg.querySelectorAll("circle")].map((c) => c.getAttribute("fill"));
    expect(fills).toContain("#00c3e3");
    expect(fills).toContain("#e6007e");
  });

  it("adds the leaf on Animal Crossing Lites only", () => {
    expect(mount(renderHandheld(THEMES.lite_animal_crossing_isabelle)).querySelector(".leaf")).not.toBeNull();
    expect(mount(renderHandheld(THEMES.lite_coral)).querySelector(".leaf")).toBeNull();
  });

  it("renders every preset", () => {
    for (const [name, theme] of Object.entries(THEMES)) {
      const svg = mount(renderHandheld(theme));
      expect(svg, name).not.toBeNull();
      expect(svg.querySelector(".body"), name).not.toBeNull();
    }
  });
});

describe("theme helpers", () => {
  it("applies colour overrides on top of a preset", () => {
    const t = resolveTheme("standard_neon", { right: "#00ff00", body: "#333333" });
    expect(t.left).toBe("#0ab9e6");
    expect(t.right).toBe("#00ff00");
    expect(t.body).toBe("#333333");
  });

  it("uses the body override as the Lite shell", () => {
    const t = resolveTheme("lite_yellow", { body: "#123456" });
    expect(t.left).toBe("#123456");
    expect(t.right).toBe("#123456");
  });

  it("falls back to the default for unknown presets", () => {
    expect(resolveTheme("nope")).toEqual(THEMES[DEFAULT_THEME]);
  });

  it("validates hex colours and shades them", () => {
    expect(isHexColor("#fff")).toBe(true);
    expect(isHexColor("#a1b2c3")).toBe(true);
    expect(isHexColor("red")).toBe(false);
    expect(shade("#ffffff", -0.5)).toBe("#808080");
    expect(shade("#000000", 0.5)).toBe("#808080");
  });
});
