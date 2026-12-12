# Maintaining Nintendo Switch Card

## Releasing

1. Bump the version in both places, to the same value:
   - `CARD_VERSION` in `src/const.ts`;
   - `version` in `package.json` (and `package-lock.json` through `npm install`).
2. Check and build:

   ```bash
   npm test
   npm run lint
   npm run typecheck
   npm run build
   ```

3. Run `npm run screenshot` and review `assets/card.png` and `assets/themes.png` before committing them.
4. Deploy `dist/nintendo-switch-card.js` to a real Home Assistant dashboard and test it there (card, editor, charger button, catalog) with a cache-busting resource query such as `/local/nintendo-switch-card.js?v=X.Y.Z`.
5. Commit and push to `main`.
6. Create the release with the built file attached:

   ```bash
   gh release create vX.Y.Z --title "vX.Y.Z" --notes-file notes.md dist/nintendo-switch-card.js
   ```

   `.github/workflows/release.yml` also runs on every `v*` tag: it runs `npm ci`, the tests and the build, and uploads its own `dist/nintendo-switch-card.js` to the same release, replacing the asset. The build is reproducible, so the published asset must still be byte-identical to the local `dist`. Verify it after the workflow finishes:

   ```bash
   gh release download vX.Y.Z --pattern nintendo-switch-card.js --dir /tmp/nsc-check
   sha256sum /tmp/nsc-check/nintendo-switch-card.js dist/nintendo-switch-card.js
   ```

   If the hashes differ, find out why (dependency drift, uncommitted source) before announcing the release.

Release notes (`notes.md`) contain:

- what's new, in user terms;
- a screenshot link pinned to the tag, e.g. `https://github.com/rachosol/nintendo-switch-card/blob/vX.Y.Z/assets/card.png`;
- install: HACS custom repository (Dashboard) or manual download of `nintendo-switch-card.js`;
- the Home Assistant version it was tested on;
- **all ten languages:** English first, then `## Español`, `## Português`, `## Français`, `## Deutsch`, `## Italiano`, `## 简体中文`, `## 日本語`, `## 한국어` and `## Русский` sections with the full text (not a summary), separated by `---`, like the README.

## Updating the README

### Languages

- `README.md` (English) is the source.
- Ten languages, like [HyperShield](https://github.com/rachosol/HyperShield): English, Spanish (`es`), Portuguese (`pt`), French (`fr`), German (`de`), Italian (`it`), Simplified Chinese (`zh-CN`), Japanese (`ja`), Korean (`ko`) and Russian (`ru`). `docs/i18n/README.<code>.md` are full translations, not summaries, with the same sections, order, tables and examples.
- Update all ten in the same commit. The language switcher lists them in that order in every README, with the current one in `<strong>`.
- **Icon:** every README (English and all translations) starts with the project icon centred above the title (`<img src="…" width="96">`). The icon is `assets/logo.png`, rendered by `npm run logo` after `npm run build`.
- Code identifiers, option names, theme ids, entity IDs and YAML are never translated (YAML comments may be). In-page anchors must match the translated headings (GitHub slug rules).
- To add a language: create `docs/i18n/README.<code>.md` and add it to the language switcher of every README. The card's own UI languages (`src/localize/languages/`) are listed separately in Key Features; keep that line current when one is added.

### Badges

Order: Home Assistant minimum · HACS Custom · Lit 3 · TypeScript · License MIT · Latest Release · Tests.

- Automatic: Latest Release (`github/v/release`) and Tests (`github/actions/workflow/status/.../lint.yml`).
- Static: Home Assistant, HACS, Lit, TypeScript, License. Update the Home Assistant minimum whenever `homeassistant` in `hacs.json` changes, and Lit when the major version in `package.json` changes.
- Only shields.io or GitHub badges, all with `?style=for-the-badge`, each linked to its source (project site, releases, workflow, or the license section).

### Screenshots

- Regenerate them with `npm run build && npm run screenshot` on every visual change (`CHROME` overrides the Chrome path).
- Review the images before committing; the script uses mock states, so check that they look like a real dashboard.
- They are referenced from all ten languages (`assets/...` from the root, `../../assets/...` from `docs/i18n/`).

### Content rules

- The options table must match `NintendoSwitchCardConfig` in `src/types.ts`, and the entity keys table must match `ENTITY_SUFFIXES` in `src/const.ts`.
- The theme tables must match `THEMES` and `THEME_LABELS` in `src/assets/switch-svg.ts`, grouped by model.
- No real hosts, credentials or personal entity names; only generic examples such as `nintendo_switch` and `switch.nintendo_switch`.
- Keep the upstream attribution (Hudson Brendon) and the links to `LICENSE` and `NOTICE.md`.
- Check every relative link and image from the root and from `docs/i18n/` before committing.

## Continuous integration

| Workflow | Trigger | What it does |
| --- | --- | --- |
| `.github/workflows/lint.yml` (Lint and Test) | push and pull request to `main` | `npm ci`, `npm run lint`, `npm run typecheck`, `npm test` on Node 20 |
| `.github/workflows/hacs.yml` (HACS Validation) | push and pull request to `main`, daily schedule | `hacs/action` with category `plugin` |
| `.github/workflows/release.yml` (Release) | push of a `v*` tag | `npm ci`, `npm test`, `npm run build`, then attaches `dist/nintendo-switch-card.js` to the tag's release (generated notes if it creates the release) |
