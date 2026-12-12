# Nintendo Switch Card port

## Objective

Maintain a user-owned port of `hudsonbrendon/nintendo-switch-card` for the
native MQTT telemetry produced by Switch HA Native.

## Current state

- Keeps the compatible card type `custom:nintendo-switch-card`.
- Shows only charging state and battery percentage in the header; voltage is
  shown once as the first lower statistic.
- Uses a white Joy-Con illustration by default.
- Uses native telemetry for game, console state, heartbeat, health and
  temperature; the four default statistics are voltage, temperature, health
  and telemetry heartbeat. Retired Switch Assistant-only features are not
  presented.
- Supports manual entity overrides, including Home Assistant IDs with `_2`
  suffixes after MQTT discovery cleanup.
- Carries the upstream MIT license and port attribution.

## Deployment status (2026-08-03)

Version `0.1.5` implements the white Joy-Con visual variant and replaces the
unused charger-type statistic with the native MQTT telemetry heartbeat. It was
verified with 79 tests, TypeScript type checking and a Rollup build. The built
asset SHA-256 is
`e398438323c296994b6b7d6ed17d847075a4fdec6b269eb88f67352893530fb5`.

It is deployed to Home Assistant at
`/config/www/nintendo-switch-card.js`; the Lovelace resource is
`/local/nintendo-switch-card.js?v=0.1.5-white-telemetry`. Backups of both the
previous JavaScript file and `lovelace_resources` were created before the
switch, and `ha core check` passed after Core restarted.

## Freshness correction (2026-08-03)

Version `0.1.6` fixes a visual stale-state edge case: retained MQTT telemetry
may stop when the console sleeps, but Home Assistant emits no later state
change to trigger a card render. The card now reevaluates the heartbeat age
once per minute and changes to possible sleep after three minutes without a
publication. The verified build SHA-256 is
`04239ec2f0910e9b70207a15336abd96ba9dcbb79f869a5a95f3335fd8a1aea8`; it is
deployed with the resource query
`v=0.1.6-heartbeat-refresh`, with pre-deployment backups and a successful
`ha core check`.

## Sleep heartbeat cadence (2026-08-03)

Version `0.1.7` adds an optional `telemetry_online` binary-entity override.
When supplied, it is authoritative for the state line; otherwise the card
keeps the generic heartbeat-age fallback. In this Home Assistant installation
it is bound to `binary_sensor.nintendo_switch_telemetry_online`, whose package
requires a heartbeat train for at least 45 seconds with gaps below one minute.
This filters isolated sleep pulses sent roughly every three minutes. The build
SHA-256 is
`84aa42ebe67f8f503b3b18adb923ec9f30537daf6cbf8dafba8310cbd753fb52`; it is
deployed as `v=0.1.7-telemetry-cadence` after backing up the card, Lovelace
resource registry and dashboard. `ha core check` passed.

## Telemetry cadence neutralization (2026-08-28)

The owner verified that telemetry continues in sleep, but at a lower cadence;
the same lower cadence also occurs while the console runs only on battery.
Cadence therefore cannot establish either sleep or active use. Version `0.1.8`
removes the heartbeat-age timer and the optional `telemetry_online` override
from the card's state line. It now reports only the game and charging states,
while actual unavailable essential entities still show an error. The verified
build SHA-256 is
`40a37471d818715e7362a8c337a4fdb9d3594915d4302479d0f39615be3630d3`.

It is deployed at `/config/www/nintendo-switch-card.js`; the Lovelace resource
is `/local/nintendo-switch-card.js?v=0.1.8-cadence-neutral`. A pre-change
backup is in Home Assistant at
`.codex-backups/nintendo-switch-card-v0.1.8-20260828-214054`, and `ha core
check` completed successfully.

The change is published on GitHub `main` as commit `5feec9d`.

## Header cleanup (2026-10-21)

Version `0.1.10` removes the duplicate battery-voltage indicator from the
header. Voltage remains the first item in the statistics row, so no telemetry
or entity mapping was removed. The v0.1.9 activity-confidence correction is
preserved.

The built asset SHA-256 is
`ec788224d124c4f519dcfe3142440c39c33830885e1da291a4fe65fff60bd3d1`.
It is deployed at `/config/www/nintendo-switch-card.js`; the Lovelace resource
is `/local/nintendo-switch-card.js?v=0.1.10-no-header-voltage`. The replaced
asset and resource registry are backed up under
`.codex-backups/nintendo-switch-card-v0.1.10-20261021`. TypeScript, ESLint,
80 tests, the Rollup build, deployed SHA-256 and `ha core check` passed. To
roll back, restore both backup files and return the resource query to
`v=0.1.9-activity-confidence`.

## Charger button (2026-11-21)

Version `0.1.11` adds the optional `power_switch` setting. When set, the lower
bar shows a **Charger** button that calls `<domain>.toggle` on that entity,
is green while it is `on` and is disabled while it is `unavailable` or
`unknown`. Without `power_switch` the rendered markup is unchanged (the four
render snapshots differ only by the added CSS). Labels are localized (en, es,
pt-BR). In this installation it is bound to the Zigbee plug
`switch.nintendo_switch` (TS011F). The charger automations
(`nintendo_switch_power.yaml`, persistent shutdown) still act on that plug: a
manual off while a game is running can be turned back on by "Keep charger on
while playing", which is expected.

Verified: TypeScript, ESLint, 87 tests (6 new in `tests/card.power.test.ts`),
Rollup build. Built asset SHA-256
`82de62011ed8c45498e7859b10b154bdaed4dbb6fd10b7d339c561e19e19d9db`, deployed
at `/config/www/nintendo-switch-card.js` (same hash) with the resource
`/local/nintendo-switch-card.js?v=0.1.11-charger-button` (HTTP 200). The
dashboard card gained `power_switch: switch.nintendo_switch` through the
WebSocket `lovelace/config/save` (live config equal to the file before, only
that key changed, re-read equal). `ha core check` passed. Backups of the
previous asset, `lovelace_resources` and `lovelace.lovelace` are in Home
Assistant under `.codex-backups/nintendo-switch-card-v0.1.11-20261121`; to
roll back, restore them and return the resource query to
`v=0.1.10-no-header-voltage`.

## README reference capture (2026-10-21)

`assets/example-native-mqtt.png` is a user-supplied capture of the deployed
Home Assistant card, not a mockup. It documents the default configuration
shown in this installation: a charge indicator and battery percentage in the
header, the white-console hero, the state line, and the four lower statistics.
It deliberately contains no refresh button, overflow menu, submenu or action
toolbar because no actions are configured for that card. The README points
directly to this PNG.

## Activity confidence correction (2026-08-28)

Version `0.1.9` distinguishes a current game from retained game state when
the configured optional `telemetry_online` helper is `off`. Rather than
claiming that the console is playing, it renders `Activity not confirmed ·
Last session: <game>` (localized), which correctly represents the observed
sleep case where Horizon still exposes the suspended game's process. It does
not infer that the console is definitively asleep, because low telemetry
cadence can also occur during battery-powered use.

The card is deployed at `/config/www/nintendo-switch-card.js` with SHA-256
`7237413295546bf7bf624342c940d040b960733ea78cb931ec263c958daadfe1`; the
Lovelace resource is `/local/nintendo-switch-card.js?v=0.1.9-activity-confidence`.
A pre-deployment copy is stored in Home Assistant under
`.codex-backups/nintendo-switch-card-v0.1.9-20260828-2310`. The 80 tests,
TypeScript type check, Rollup build, deployed hash and `ha core check` all
passed. This local implementation has not yet been published to GitHub.

## Publication status (2026-08-03)

Published at https://github.com/rachosol/nintendo-switch-card as root commit
`5e2a2db` on `main`. The repository uses an independent root history, avoiding
the incomplete object ancestry from the upstream local clone. The upstream
license and attribution remain included. Commit `a11c148` adds an explicit
English and Spanish reference to the original Hudson Brendon repository in the
README.

Commit `4f3d5c1` replaces the README example image with a native-telemetry
mockup that shows charging state, voltage, battery percentage, current game,
temperature, health and telemetry heartbeat.

GitHub serves the new image with the verified hash, but the README URL was
cached by browsers. Commit `6a7e89f` appends the image revision query string
to force the refreshed preview.

For clients that retained the old URL despite that query, commit `94f703d`
adds `assets/example-native-mqtt.png` and points the README to this new path.

## Home Assistant game catalog (2026-12-11, v0.1.12)

The owner uses ports and homebrew that `titles.txt` does not know, and adding
them required removing the SD card. Version `0.1.12` adds the optional
`catalog_entity` and `catalog_script` settings: the card resolves the name
from the catalog first (`src/helpers/resolve-game.ts`), hints "Press and hold
to name this game" for titles reported only by their ID, and opens an inline
editor on a long press (550 ms; right click and Enter also work) to save,
correct or delete a name. **Catalog** lists every entry for later edits.

Home Assistant side (owner's installation): package
`/config/packages/nintendo_switch_catalogo.yaml` with
`script.nintendo_switch_catalogo_guardar`, the trigger-based
`sensor.nintendo_switch_catalogo` (attribute `games`, restored after reloads
and restarts) and `sensor.nintendo_switch_juego_actual` for automations. It
was seeded with the two hand-added SD entries (Majora's Mask and Ocarina of
Time ports). `examples/game_catalog.yaml` is the generic English version.

106 tests (19 new: 8 for the name resolution, 11 for the card), the TypeScript check and the Rollup build passed; the four
render snapshots only changed in their stylesheet. Deployed at
`/config/www/nintendo-switch-card.js` (SHA-256 prefix `74ca30eb3e91`) with the
resource `/local/nintendo-switch-card.js?v=0.1.12-catalog`; backups of the
previous JavaScript, the dashboard and the resources are in
`.codex-backups/*pre-0.1.12*` / `*pre-nsc-0.1.12*`.

### Official list moved to Home Assistant (same day)

At the owner's request the official list also left the SD card:
`/config/nintendo_switch/titles.txt` (17,745 titles, `TitleID;Name`, SHA-256
prefix `6537b0f9addf`) is looked up with an `awk` `shell_command` when the game
changes, and `sensor.nintendo_switch_juego_actual` resolves catalog → official
list → console name → Title ID. The card's `current_game` now points to that
sensor. `examples/game_catalog.yaml` includes the same lookup with English
names (`sensor.nintendo_switch_current_game_name`). The SD's `titles.txt` was
deleted after a byte-for-byte backup, and the Switch HA Native installer 1.1.0
no longer recreates it.

## v0.1.13 - Console colours, charger button in the header (2026-12-11)

- The **Charger** button (`power_switch`) moved to the free top-right slot of
  the header (charge | battery | charger), so the card is symmetric; the lower
  toolbar now appears only for `actions` or audio.
- New `theme` option with 33 presets (17 original model, 6 OLED, 10 Lite;
  default `oled_white`) and `colors` overrides (`left`, `right`, `body`,
  `buttons`). The SVG is generated from the theme: OLED has a slimmer bezel,
  the Lite is a one-piece shell with a D-pad; special editions use simple shapes.
- `npm run screenshot` (scripts/screenshot.mjs) renders `assets/card.png` and
  `assets/themes.png` with headless Chrome and a mock hass; README now uses them.
- Tests: 117/117.

## v0.1.14 - Visual editor (2026-12-12)

- `src/editor.ts` now renders Home Assistant's `<ha-form>` (lazy-loaded through
  `loadCardHelpers` when needed): entity prefix, name, theme dropdown with the
  33 edition names (`THEME_LABELS`), custom colours (colour pickers, with a
  reset button), charger plug, catalog sensor/script, entity overrides,
  language, compact and image. Empty values are removed from the YAML;
  `stats`, `actions` and `notify_action` are preserved for YAML mode.
- Editor strings in en/es/pt-BR. Tests: 123/123. Screenshots unchanged (the
  card itself did not change).
- First GitHub release: v0.1.14 with `nintendo-switch-card.js` attached.

## v0.1.15 - Real proportions (2026-12-12)

The owner found the console too stretched (the drawing was 3.4:1). The SVG is
now drawn at real scale (1 mm = 2.5 units, viewBox 600 x 264): Switch with
Joy-Con 239 x 102 mm, Joy-Con 35.9 mm wide, 6.2" panel (137 x 77 mm), OLED 7"
panel (155 x 87 mm), Lite 208 x 91.1 mm with a 5.5" panel. Sticks, buttons and
decorations were re-placed at that scale. Screenshots regenerated; 123/123 tests.

## v0.1.16 - Game icon on the screen (2026-12-12)

New option `game_icon_url` (path or URL with `{title_id}`). While a game runs,
the card draws its icon on the console screen: a blurred, dimmed copy fills the
16:9 panel and the square icon sits in the middle with rounded corners (all
three models). A failed load (404, e.g. an official game without an icon) is
remembered and the plain screen stays. Editor field and strings in en/es/pt-BR;
README section "Game icons" in the three languages. The README screenshot uses a
neutral placeholder icon (no game art in the repository). Tests: 128/128.


## v0.1.17 (2026-12-12)

- The "Health" stat is the battery age that the console reports (full-charge capacity / design capacity). A new battery can read slightly over 100 % (101.1 % on the Switch 1), so the default stat now caps it at 100 % and is labelled "Battery health" / "Estado batería" / "Saúde bateria".
- New stat option `max` (upper bound).
- Battery row redesigned: charge (moved from the header), health, temperature and voltage, shown like the header (icon + value, name as tooltip) under a "Battery" title (`stats_title`). The telemetry heartbeat moved to the header. New stat option `icon`.
- No divider line above the battery row. README: guide "Adding an unidentified game" (en/es/pt-BR), icon retry text updated.
- Screenshot script: the `ha-icon` stand-in renders into a shadow root, like the real one (writing into its light DOM broke Lit's text bindings next to it). 131 tests.
