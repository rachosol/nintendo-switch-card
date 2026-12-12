/* Game name resolution with an optional Home Assistant catalog.
 *
 * The console publishes its own name (resolved from titles.txt on the SD) and
 * falls back to the 16-digit title ID when it does not know the title, which
 * is the usual case for homebrew and ports. A catalog stored in Home Assistant
 * takes precedence, so names can be added or corrected without the SD card. */

const TITLE_ID = /^[0-9A-F]{16}$/;
const NO_NAME = new Set(["", "unknown", "unavailable", "none", "0"]);

export type GameSource = "catalog" | "console" | "unidentified" | "none";

export interface GameInfo {
  /** Normalised title ID, or "" when the console reports none. */
  titleId: string;
  /** Name to display ("" when there is no usable name). */
  name: string;
  /** Name stored in the catalog, if any. */
  catalogName?: string;
  source: GameSource;
}

export function normaliseTitleId(raw: string | undefined): string {
  const id = (raw ?? "").trim().toUpperCase();
  return TITLE_ID.test(id) ? id : "";
}

export function readCatalog(attr: unknown): Record<string, string> {
  if (!attr || typeof attr !== "object" || Array.isArray(attr)) return {};
  const out: Record<string, string> = {};
  for (const [k, v] of Object.entries(attr as Record<string, unknown>)) {
    const id = normaliseTitleId(k);
    if (id && (typeof v === "string" || typeof v === "number") && String(v).trim()) {
      out[id] = String(v).trim();
    }
  }
  return out;
}

export function resolveGame(
  rawTitleId: string | undefined,
  consoleName: string | undefined,
  catalog: Record<string, string>
): GameInfo {
  const titleId = normaliseTitleId(rawTitleId);
  const consoleValue = (consoleName ?? "").trim();
  if (!titleId) {
    const usable = !NO_NAME.has(consoleValue.toLowerCase()) && !TITLE_ID.test(consoleValue.toUpperCase());
    return { titleId: "", name: usable ? consoleValue : "", source: usable ? "console" : "none" };
  }
  const catalogName = catalog[titleId];
  if (catalogName) return { titleId, name: catalogName, catalogName, source: "catalog" };
  const unidentified =
    NO_NAME.has(consoleValue.toLowerCase()) || TITLE_ID.test(consoleValue.toUpperCase());
  return unidentified
    ? { titleId, name: titleId, source: "unidentified" }
    : { titleId, name: consoleValue, source: "console" };
}
