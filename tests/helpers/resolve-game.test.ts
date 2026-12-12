import { describe, it, expect } from "vitest";
import { normaliseTitleId, readCatalog, resolveGame } from "../../src/helpers/resolve-game";

describe("resolveGame", () => {
  const catalog = { "05A56C4960FEF000": "Majora's Mask" };

  it("prefers the Home Assistant catalog over the console name", () => {
    expect(resolveGame("05a56c4960fef000", "05A56C4960FEF000", catalog)).toEqual({
      titleId: "05A56C4960FEF000", name: "Majora's Mask", catalogName: "Majora's Mask", source: "catalog",
    });
  });

  it("catalog also corrects a name the console knows", () => {
    expect(resolveGame("05A56C4960FEF000", "Wrong name", catalog).name).toBe("Majora's Mask");
  });

  it("uses the console name when the catalog has no entry", () => {
    expect(resolveGame("01002B00111A2000", "Hyrule Warriors", catalog)).toEqual({
      titleId: "01002B00111A2000", name: "Hyrule Warriors", source: "console",
    });
  });

  it("marks a title the console only reports by ID as unidentified", () => {
    expect(resolveGame("0100ABCD00000000", "0100ABCD00000000", {}).source).toBe("unidentified");
    expect(resolveGame("0100ABCD00000000", "Unknown", {}).source).toBe("unidentified");
    expect(resolveGame("0100ABCD00000000", "unavailable", {}).name).toBe("0100ABCD00000000");
  });

  it("without a valid title ID nothing is editable", () => {
    expect(resolveGame("0", "Unknown", catalog)).toEqual({ titleId: "", name: "", source: "none" });
    expect(resolveGame("unavailable", "Mario", catalog)).toEqual({ titleId: "", name: "Mario", source: "console" });
  });
});

describe("readCatalog", () => {
  it("normalises keys and drops invalid entries", () => {
    expect(readCatalog({ "05a56c4960fef000": " Majora ", BAD: "x", "0100000000010000": 1942, "0100000000020000": "" }))
      .toEqual({ "05A56C4960FEF000": "Majora", "0100000000010000": "1942" });
  });
  it("tolerates a missing or malformed attribute", () => {
    expect(readCatalog(undefined)).toEqual({});
    expect(readCatalog("text")).toEqual({});
    expect(readCatalog([1, 2])).toEqual({});
  });
  it("normaliseTitleId accepts only 16 hex digits", () => {
    expect(normaliseTitleId(" 05becf2629b8d000 ")).toBe("05BECF2629B8D000");
    expect(normaliseTitleId("0")).toBe("");
  });
});
