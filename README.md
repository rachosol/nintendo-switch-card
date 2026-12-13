<div align="center">

<img src="assets/logo.png" alt="Nintendo Switch Card logo" width="96">

# Nintendo Switch Card

**A Home Assistant Lovelace card for a Nintendo Switch or Switch 2: homebrew telemetry over MQTT, or stock firmware through Nintendo parental controls.**

[![Home Assistant 2024.1+](https://img.shields.io/badge/Home%20Assistant-2024.1%2B-41BDF5?style=for-the-badge&logo=homeassistant&logoColor=white)](https://www.home-assistant.io/)
[![HACS Custom](https://img.shields.io/badge/HACS-Custom-41BDF5?style=for-the-badge&logo=homeassistantcommunitystore&logoColor=white)](https://hacs.xyz/)
[![Lit 3](https://img.shields.io/badge/Lit-3-324FFF?style=for-the-badge&logo=lit&logoColor=white)](https://lit.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![License MIT](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](#author--license)
[![Latest Release](https://img.shields.io/github/v/release/rachosol/nintendo-switch-card?style=for-the-badge)](https://github.com/rachosol/nintendo-switch-card/releases)
[![Tests](https://img.shields.io/github/actions/workflow/status/rachosol/nintendo-switch-card/lint.yml?style=for-the-badge&label=Tests)](https://github.com/rachosol/nintendo-switch-card/actions/workflows/lint.yml)

<p><strong>English</strong> · <a href="docs/i18n/README.es.md">Español</a> · <a href="docs/i18n/README.pt.md">Português</a> · <a href="docs/i18n/README.fr.md">Français</a> · <a href="docs/i18n/README.de.md">Deutsch</a> · <a href="docs/i18n/README.it.md">Italiano</a> · <a href="docs/i18n/README.zh-CN.md">简体中文</a> · <a href="docs/i18n/README.ja.md">日本語</a> · <a href="docs/i18n/README.ko.md">한국어</a> · <a href="docs/i18n/README.ru.md">Русский</a></p>

</div>

A port of [Nintendo Switch Card](https://github.com/hudsonbrendon/nintendo-switch-card) by Hudson Brendon, adapted to the native MQTT telemetry published by [Switch HA Native](https://github.com/rachosol/switch-ha-native-port). The card type is still `custom:nintendo-switch-card` for compatibility. The streaming, notification, remote power, audio, controller and charger-type features of the original Switch Assistant setup are not part of this port.

---

## Screenshots

<table>
  <tr>
    <td align="center" width="30%">
      <img src="assets/card.png" alt="The card with the charging state, telemetry, the Charger button, the current game and the battery row" width="100%"><br/>
      <sub><strong>Homebrew telemetry</strong><br/>Charging state, telemetry and Charger button in the header, the console with the game icon, the current game and the battery row</sub>
    </td>
    <td align="center" width="30%">
      <img src="assets/card-stock.png" alt="Stock-firmware mode on a Switch 2: last sync, active user, the game on screen, screen time and games played today" width="100%"><br/>
      <sub><strong>Stock firmware</strong><br/>Switch 2 (Zelda 40th theme): last sync, active user, the game on screen, screen time and the games played today</sub>
    </td>
    <td align="center" width="40%">
      <img src="assets/themes.png" alt="All 37 console colour themes" width="100%"><br/>
      <sub><strong>Console colours</strong><br/>All 37 themes: original model, OLED model, Lite and Switch 2</sub>
    </td>
  </tr>
</table>

---

## Key Features

- **Clean header:** charging state and battery percentage, plus an optional **Charger** button (`power_switch`) in the top-right corner that toggles the smart plug feeding the dock or charger.
- **Stock firmware mode:** without homebrew, the card shows what Nintendo's parental controls know: screen time used, remaining and limit, the plug power, the active user with their avatar, the game being played with its picture on the screen, and the games played today. It needs the official Home Assistant integration plus [ha-nintendo-parental-extras](https://github.com/rachosol/ha-nintendo-parental-extras). See [Stock Firmware](#stock-firmware).
- **Cases:** draw your case over the console: bumper, grips, stick and button caps, and a front cover that closes while the console is off. See [Cases](#cases).
- **Console at real proportions:** the console is drawn as an SVG at real scale (original model, OLED model, Lite and Switch 2).
- **37 colour themes:** `theme` picks an official edition; `colors` overrides the `left` and `right` Joy-Con, the `body` and the Lite `buttons` with your own hex colours.
- **Visual editor:** Home Assistant's own form (`ha-form`) edits every option except `stats`, `actions` and `notify_action`, which stay in YAML mode.
- **Game icon on the screen:** `game_icon_url` draws the running game's icon on the console screen, like the HOME menu tile; games without an icon keep the plain screen.
- **Game catalog in Home Assistant:** press and hold the current game to name a homebrew, port or unknown title, or to correct a name, without removing the SD card. Official names come from the list shipped with Switch HA Native, looked up by [`examples/game_catalog.yaml`](examples/game_catalog.yaml).
- **Entity overrides:** works with entity IDs that carry a suffix such as `_2` after an MQTT discovery cleanup.
- **Battery row:** charge, health (capped at 100 %), temperature and voltage of the battery, shown like the header (icon + value, name on hover) under a "Battery" title. The telemetry heartbeat sits in the header.
- **Three languages:** English, Spanish and Brazilian Portuguese user interface.
- **No clutter:** no refresh button, menu or toolbar unless you configure `actions` or an audio entity is available.

---

## Installation & Requirements

**Requirements**

- Home Assistant 2024.1 or later (tested on 2026.12.0).
- A Nintendo Switch running [Switch HA Native](https://github.com/rachosol/switch-ha-native-port), which publishes the console telemetry to Home Assistant through MQTT discovery. The card only reads those entities.

### HACS

1. In HACS, open the menu → **Custom repositories**, add `https://github.com/rachosol/nintendo-switch-card` with type **Dashboard**.
2. Download **Nintendo Switch Card** and reload the browser.
3. Add the card to a dashboard (**Add card → Nintendo Switch Card**, or the YAML below).

### Manual

1. Download `nintendo-switch-card.js` from the [latest release](https://github.com/rachosol/nintendo-switch-card/releases/latest).
2. Copy it to `/config/www/` in Home Assistant.
3. Add `/local/nintendo-switch-card.js` under **Settings → Dashboards → Resources** as a JavaScript module.
4. Add the card to a dashboard.

---

## Configuration

Everything except `stats`, `actions` and `notify_action` can be set from the visual editor (**Edit card**); the YAML below is equivalent. Either `entity` (the prefix) or both `entities.battery_level` and `entities.is_charging` are required.

### Options

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `type` | string | — | `custom:nintendo-switch-card` |
| `mode` | string | automatic | `telemetry` (homebrew) or `stock` (stock firmware). Automatic: `stock` when `entities.screen_time_used` is set and there is no `battery_level`. `auto`: follows `firmware_entity`. |
| `time_format` | string | user profile | Stock firmware: `"12"` or `"24"` hour clock for the last-sync time. |
| `charging_threshold` | number | `2` | Stock firmware: plug power (W) from which the console counts as charging, when there is no `is_charging`. |
| `firmware_entity` | entity ID | — | With `mode: auto`: an entity whose state is `stock` or `cfw`. See [Automatic firmware detection](#automatic-firmware-detection). |
| `stock_entities` | map | — | With `mode: auto`: entities of the stock view, used while the firmware is stock. |
| `case` | string or map | — | Case drawn over the console (see [Cases](#cases)). |
| `entity` | string | — | Entity prefix, e.g. `nintendo_switch`. Each entity key resolves to `<domain>.<prefix>_<suffix>` (see below). |
| `entities` | map | — | Explicit entity IDs per entity key; they take priority over the prefix. |
| `name` | string | `Nintendo Switch` | Console name shown on the card. |
| `theme` | string | `oled_white` | Console colour theme (see [Console Colours](#console-colours)). |
| `colors` | map | — | Hex overrides on top of the theme: `left`, `right`, `body`, `buttons`. |
| `power_switch` | entity ID | — | On/off entity shown as the **Charger** button (calls `<domain>.toggle`). |
| `hold_action` | map | — | Long press (or right click) on the Charger button (`power_switch`; a tap still toggles the plug): `action: navigate` + `navigation_path` (e.g. `/lovelace/switch`), `url` + `url_path`, `more-info` + `entity` (default: `power_switch`) or `none`. YAML only. |
| `catalog_entity` | entity ID | — | Sensor whose `games` attribute maps title IDs to names. |
| `catalog_script` | entity ID | — | `script.*` that saves a catalog entry (fields `title_id`, `name`; an empty name deletes). |
| `language` | string | Home Assistant language, else `en` | `en`, `es` or `pt-BR`. |
| `compact` | boolean | `false` | Hides the stats and the toolbar. |
| `game_icon_url` | string | — | Path or URL with `{title_id}` (16 upper-case hex digits), e.g. `/local/switch_icons/{title_id}.jpg`. The icon of the running game is drawn on the screen; a missing file (404) keeps the plain screen. |
| `image` | string | `switch-default` | `switch-default` (the drawing), a `/local/...` path or an absolute URL that replaces the drawing. |
| `stats` | list | charge, health, temperature, voltage | Up to 4 items: `entity`, `subtitle` (text, or `stat.voltage`, `stat.temperature`, `stat.health`, `stat.telemetry`…, translated), optional `icon`, `unit`, `multiply`, `precision`, `suffix`, `max` (upper bound; the default battery health uses 100, because a new battery can report slightly over 100 %). Unavailable stats are hidden. YAML only. |
| `stats_title` | string | `Battery` (default stats) | Title of the stats row. Custom stats have no title unless set. YAML only. |
| `actions` | list | none | Toolbar buttons: `service` (`domain.service`), optional `service_data`, `target`, `icon` (default `mdi:flash`), `name` or `name_key`. YAML only. |
| `notify_action` | map | — | `service`, optional `target`, `service_data`. Accepted and preserved by the editor; the current card does not use it. YAML only. |

### Entity keys

With `entity: nintendo_switch`, each key resolves to the ID shown. Override any of them under `entities`.

| Key | Default entity ID | Used for |
| --- | --- | --- |
| `battery_level` | `sensor.nintendo_switch_battery_level` | Header battery (required) |
| `is_charging` | `binary_sensor.nintendo_switch_is_charging` | Header charge and state line (required) |
| `battery_voltage` | `sensor.nintendo_switch_battery_voltage` | Default stat |
| `battery_temperature` | `sensor.nintendo_switch_battery_temperature` | Default stat |
| `battery_health` | `sensor.nintendo_switch_battery_health` | Default stat |
| `telemetry_heartbeat` | `sensor.nintendo_switch_telemetry_heartbeat` | Default stat |
| `game_running` | `binary_sensor.nintendo_switch_game_running` | State line |
| `current_game` | `sensor.nintendo_switch_current_game` | Game name |
| `current_game_id` | `sensor.nintendo_switch_current_game_id` | Title ID for the catalog |
| `audio_output` | `sensor.nintendo_switch_audio_output_target` | Speaker icon in the toolbar when available |
| `telemetry_online` | `binary_sensor.nintendo_switch_telemetry_online` | Only when set explicitly under `entities`: marks a running game as unconfirmed while `off` |
| `charger_type` | `sensor.nintendo_switch_charger_type` | Kept for compatibility; not displayed |
| `screen_brightness` | `sensor.nintendo_switch_screen_brightness` | Kept for compatibility; not displayed |
| `screen` | `sensor.nintendo_switch_screen` | Kept for compatibility; not displayed |
| `volume` | `sensor.nintendo_switch_volume` | Kept for compatibility; not displayed |
| `player_count` | `sensor.nintendo_switch_player_count` | Kept for compatibility; not displayed |

Stock firmware keys (set them under `entities`; see [Stock Firmware](#stock-firmware)): `screen_time_used` (required), `screen_time_remaining`, `screen_time_limit`, `last_sync`, `plug_power`, `active_player`, `in_use`, `last_game`, `games_today`, plus `game_running`, `current_game` and `current_game_id`.

### Examples

Minimal, for a clean MQTT discovery:

```yaml
type: custom:nintendo-switch-card
entity: nintendo_switch
name: Nintendo Switch
language: en                  # or es, pt-BR
```

Entity IDs with a `_2` suffix (use the IDs listed in **Settings → Devices & services → Entities**):

```yaml
type: custom:nintendo-switch-card
name: Nintendo Switch
entities:
  battery_level: sensor.nintendo_switch_battery_level_2
  battery_voltage: sensor.nintendo_switch_battery_voltage_2
  battery_health: sensor.nintendo_switch_battery_health_2
  battery_temperature: sensor.nintendo_switch_battery_temperature_2
  is_charging: binary_sensor.nintendo_switch_is_charging_2
  game_running: binary_sensor.nintendo_switch_game_running_2
  current_game: sensor.nintendo_switch_current_game_2
  current_game_id: sensor.nintendo_switch_current_game_id
  telemetry_heartbeat: sensor.nintendo_switch_telemetry_heartbeat_2
```

Charger button:

```yaml
type: custom:nintendo-switch-card
entity: nintendo_switch
power_switch: switch.nintendo_switch
```

Theme and colours:

```yaml
type: custom:nintendo-switch-card
entity: nintendo_switch
theme: standard_neon          # the original card's look
colors:                       # optional
  right: "#ff3278"
```

Game catalog (see [Game Catalog in Home Assistant](#game-catalog-in-home-assistant)):

```yaml
type: custom:nintendo-switch-card
entity: nintendo_switch
entities:
  current_game: sensor.nintendo_switch_current_game_name
catalog_entity: sensor.nintendo_switch_game_catalog
catalog_script: script.nintendo_switch_catalog_save
```

---

## Console Colours

`theme` picks the colours of an official edition (default `oled_white`). `colors` overrides any of them with hex values: `left` and `right` Joy-Con, `body` (the console front, or the whole Lite shell) and `buttons` (Lite buttons and sticks). Special editions are suggested with simple shapes only, without logos or artwork. An `image` replaces the drawing entirely.

**Nintendo Switch**

| Theme | Name |
| --- | --- |
| `standard_gray` | Switch · Gray |
| `standard_neon` | Switch · Neon Blue / Neon Red |
| `standard_mario_red` | Switch · Super Mario Odyssey (red) |
| `standard_splatoon_2` | Switch · Splatoon 2 |
| `standard_neon_blue_yellow` | Switch · Neon Blue / Neon Yellow |
| `standard_neon_purple_orange` | Switch · Neon Purple / Neon Orange |
| `standard_monster_hunter_xx` | Switch · Monster Hunter XX |
| `standard_pokemon_lets_go` | Switch · Pokémon: Let's Go |
| `standard_smash_ultimate` | Switch · Super Smash Bros. Ultimate |
| `standard_diablo_iii` | Switch · Diablo III |
| `standard_dragon_quest_xi_s` | Switch · Dragon Quest XI S |
| `standard_tsum_tsum` | Switch · Disney Tsum Tsum Festival |
| `standard_animal_crossing` | Switch · Animal Crossing: New Horizons |
| `standard_fortnite_wildcat` | Switch · Fortnite Wildcat |
| `standard_fortnite_fleet_force` | Switch · Fortnite Fleet Force |
| `standard_mario_red_blue` | Switch · Mario Red & Blue |
| `standard_monster_hunter_rise` | Switch · Monster Hunter Rise |

**Nintendo Switch – OLED model**

| Theme | Name |
| --- | --- |
| `oled_white` | OLED · White |
| `oled_neon` | OLED · Neon Blue / Neon Red |
| `oled_splatoon_3` | OLED · Splatoon 3 |
| `oled_pokemon_scarlet_violet` | OLED · Pokémon Scarlet & Violet |
| `oled_zelda_totk` | OLED · Zelda: Tears of the Kingdom |
| `oled_mario_red` | OLED · Mario Red |

**Nintendo Switch 2** (Joy-Con 2 attach with magnets: the editions differ in the ring under each stick and the inner connector; colours are approximations from press photos)

| Theme | Name |
| --- | --- |
| `switch2_black` | Switch 2 · Standard (Light Blue / Light Red) |
| `switch2_zelda_40th` | Switch 2 · The Legend of Zelda 40th Anniversary (green Joy-Con 2, gold rings and Triforce) |
| `switch2_light_purple_green` | Switch 2 · Joy-Con 2 Light Purple / Light Green |
| `switch2_deep_cut` | Switch 2 · Joy-Con 2 Blue / Light Yellow (Deep Cut) |

**Nintendo Switch Lite**

| Theme | Name |
| --- | --- |
| `lite_turquoise` | Lite · Turquoise |
| `lite_yellow` | Lite · Yellow |
| `lite_gray` | Lite · Gray |
| `lite_coral` | Lite · Coral |
| `lite_blue` | Lite · Blue |
| `lite_pokemon_sword_shield` | Lite · Pokémon Sword & Shield |
| `lite_pokemon_dialga_palkia` | Lite · Pokémon Dialga & Palkia |
| `lite_animal_crossing_isabelle` | Lite · Animal Crossing (Isabelle) |
| `lite_animal_crossing_timmy_tommy` | Lite · Animal Crossing (Timmy & Tommy) |
| `lite_zelda_hyrule` | Lite · Zelda: Hyrule Edition |

---

## Stock Firmware

A console on its original firmware (no homebrew) has no battery or game telemetry. The card can still show what Nintendo's parental controls service reports, through Home Assistant's official [Nintendo Switch parental controls](https://www.home-assistant.io/integrations/nintendo_parental_controls) integration and [ha-nintendo-parental-extras](https://github.com/rachosol/ha-nintendo-parental-extras) (current game, active user, games today). It works for a Switch 2 and for a Switch 1 that runs stock firmware.

- **Header:** time of the last sync with Nintendo, the active user with their avatar, and the Charger button.
- **Charge:** `Charging` / `Not charging` above the sync time. It comes from `is_charging` if set, otherwise from the plug: charging while `plug_power` is at least `charging_threshold` watts and the `power_switch` is on.
- **Screen:** the picture of the game being played (Nintendo's picture, or your own icon through `game_icon_url`).
- **Screen time row:** used today, remaining, daily limit and plug power (`plug_power`, for example the smart plug of the dock).
- **Played today:** the picture and minutes of each game played today.

Nintendo uploads usage about every 10 minutes while a game is played, so the game appears with that delay.

```yaml
type: custom:nintendo-switch-card
name: Nintendo Switch 2
theme: switch2_zelda_40th
power_switch: switch.switch_2_plug
entities:
  screen_time_used: sensor.switch_2_used_screen_time
  screen_time_remaining: sensor.switch_2_screen_time_remaining
  screen_time_limit: number.switch_2_max_screen_time_today
  last_sync: sensor.switch_2_last_sync
  plug_power: sensor.switch_2_plug_power
  game_running: binary_sensor.switch_2_game_running
  in_use: binary_sensor.switch_2_in_use
  current_game: sensor.switch_2_current_game
  current_game_id: sensor.switch_2_current_game_id
  last_game: sensor.switch_2_last_game
  active_player: sensor.switch_2_active_player
  games_today: sensor.switch_2_games_today
```

The entity IDs depend on your console name and language: pick them in the visual editor or under **Settings → Devices & services**.

---

## Cases

`case` draws a case over any model without changing the console colours. Shapes only: no logos.

<p align="center"><img src="assets/cases.png" alt="The Savage Raven FissionGrip Zelda case over a Switch 2, an OLED, a Switch and a Lite" width="100%"></p>

| Preset | Case |
| --- | --- |
| `savage_raven_fissiongrip_zelda` | Savage Raven FissionGrip · The Legend of Zelda: amber bumper, glittery teal grips, green front cover with diagonal ribs |

| Key | Default | Description |
| --- | --- | --- |
| `preset` | — | Preset name. `case: <preset>` is the short form. |
| `cover` | `auto` | Front cover: `auto` (closed while the console is off: no telemetry, or not in use on stock firmware), `open` or `closed`. A closed cover hides the screen. |
| `grips` | `true` | Grips behind the bottom corners. |
| `thumb_grips` | `false` | Caps on the sticks. |
| `button_caps` | `false` | Caps on the buttons. |
| `colors` | — | Hex overrides: `bumper`, `grip`, `cover`, `caps`. |

```yaml
type: custom:nintendo-switch-card
theme: switch2_zelda_40th
case: savage_raven_fissiongrip_zelda
# or, with options:
# case:
#   preset: savage_raven_fissiongrip_zelda
#   cover: auto        # auto | open | closed
#   grips: true
#   thumb_grips: true
#   button_caps: true
#   colors: { caps: "#2f8f6b" }
```

### Automatic firmware detection

A console that boots both a custom firmware and its original firmware can use one card for both: `mode: auto` shows the stock view while `firmware_entity` is `stock`, and the telemetry view otherwise. Configure the entities of both views.

The firmware entity must change only on positive evidence. A console that is off sends nothing, and silence does not mean stock firmware. A trigger-based template keeps its last state, and two signals work well:

- **Custom firmware:** the homebrew heartbeat counter moves between two numbers. A retained MQTT value after a restart (`unknown` → value) does not count.
- **Stock firmware:** Nintendo's last-sync time moves forward. A custom firmware that blocks Nintendo's servers never syncs.

```yaml
template:
  - triggers:
      - trigger: state
        entity_id: sensor.nintendo_switch_telemetry_heartbeat
        id: cfw
      - trigger: state
        entity_id: sensor.switch_1_last_sync
        id: stock
    sensor:
      - name: Switch 1 firmware
        unique_id: switch_1_firmware
        state: >-
          {% set f = trigger.from_state.state if trigger.from_state else '' %}
          {% set t = trigger.to_state.state if trigger.to_state else '' %}
          {% if trigger.id == 'cfw' and f | is_number and t | is_number and f != t %}cfw
          {% elif trigger.id == 'stock' and as_datetime(f, none) is not none
               and as_datetime(t, none) is not none
               and as_datetime(t, none) > as_datetime(f, none) %}stock
          {% else %}{{ this.state }}{% endif %}
```

```yaml
type: custom:nintendo-switch-card
mode: auto
firmware_entity: sensor.switch_1_firmware
entity: nintendo_switch            # homebrew telemetry
stock_entities:                    # stock firmware (Nintendo), used while stock
  screen_time_used: sensor.switch_1_used_screen_time
  screen_time_remaining: sensor.switch_1_screen_time_remaining
  screen_time_limit: number.switch_1_max_screen_time_today
  last_sync: sensor.switch_1_last_sync
  game_running: binary_sensor.switch_1_game_running
  in_use: binary_sensor.switch_1_in_use
  current_game: sensor.switch_1_current_game
  active_player: sensor.switch_1_active_player
  games_today: sensor.switch_1_games_today
```

---

## Charger Button

If the dock or charger is powered through a smart plug, set `power_switch` to its entity (`switch`, `input_boolean` or `light` in the editor). The card then shows a **Charger** button in the top-right corner of the header. It calls `<domain>.toggle` on that entity (for example `switch.toggle`), turns green while the plug is on, and is disabled while the plug is `unavailable` or `unknown`. Without `power_switch` the header shows only charge and battery.

---

## Game Catalog in Home Assistant

Keep every game name in Home Assistant instead of `titles.txt` on the SD card. Homebrew, ports and forwarders are otherwise shown by their 16-digit title ID, and editing the SD card means removing it.

1. Copy `home-assistant/titles.txt` from [Switch HA Native](https://github.com/rachosol/switch-ha-native-port) to `/config/nintendo_switch/titles.txt` (the official list, about 17,700 titles).
2. Copy [`examples/game_catalog.yaml`](examples/game_catalog.yaml) to `/config/packages/` (packages must be enabled), adjust the two console entity IDs at its top, check the configuration and restart Home Assistant once. It creates:
   - `script.nintendo_switch_catalog_save` (fields `title_id` and `name`; an empty name deletes the entry);
   - `sensor.nintendo_switch_game_catalog` (attribute `games`, restored after a restart);
   - the official-list lookup;
   - `sensor.nintendo_switch_current_game_name`: the catalog name, then the official list, then the console's name, then the title ID.
3. Point the card at them with `entities.current_game`, `catalog_entity` and `catalog_script` (see the [example](#examples)).

When the console reports a title only by its ID, the card shows "Press and hold to name this game". Press and hold the game line (right click or Enter also work) to open the editor, type the name and **Save**. The same editor corrects or deletes a saved name, and **Catalog** lists every entry so any of them can be edited, not only the current game. A catalog name also overrides a name the console already knows. Without these two options the card is read-only.

### Adding an unidentified game

A homebrew, a port, a sphaira forwarder or a game missing from the official list appears as a 16-digit title ID (for example `05D9D711F4910000`). To give it a name:

1. **Start the game on the console** and wait until the card shows it: the game line reads "Press and hold to name this game".
2. **Press and hold that line** (on a computer, right click it, or focus it and press Enter). The editor opens with the title ID already filled in.
3. **Type the name** as you want to see it (paste it if you like; accents and symbols such as ™ are fine) and press **Save**. The name appears at once and is kept across restarts.
4. **Optional, add its icon:** save a square image as `/config/www/switch_icons/<TITLE ID>.jpg` (see [Game icons](#game-icons)). It shows on the console screen within a minute, without reloading.

Good to know:

- **Correcting or deleting:** press and hold the game again, or open **Catalog** to edit any entry even when that game is not running. Saving an empty name deletes the entry.
- **Forwarders:** the title ID of a sphaira forwarder is derived from the NRO path, and the path is case-sensitive. Renaming or moving the NRO (`dusk.nro` → `Dusk.nro`) gives a new ID, so the game needs to be named again; keep the path stable.
- **Without the card:** call `script.nintendo_switch_catalog_save` from *Developer tools → Actions* with `title_id` and `name`.
- If the line never offers to name the game, check that `catalog_entity` and `catalog_script` are set; without them the card is read-only.

### Game icons

Put one square image per title in `/config/www/switch_icons/` named after its title ID (`05D9D711F4910000.jpg`; 256 x 256 like the HOME menu) and set `game_icon_url: /local/switch_icons/{title_id}.jpg`. For a sphaira forwarder the title ID derives from the NRO path, so the same icon file keeps working when the forwarder is re-created for that path. A homebrew NRO already carries a 256 x 256 JPEG icon in its ASET section, which is a good starting point. Titles without a file just keep the plain screen. A missing icon is requested again after a minute (with a cache-busting query, because Home Assistant tells browsers to cache a `/local/` 404 for a month), so an icon added later appears without reloading.

---

## Architecture & Tech Stack

- **[Lit 3](https://lit.dev/) + TypeScript:** the card (`src/nintendo-switch-card.ts`) and its editor (`src/editor.ts`) are Lit elements.
- **Rollup:** bundles everything into a single file, `dist/nintendo-switch-card.js`.
- **Vitest + jsdom:** unit and render tests in `tests/`.
- **Visual editor:** built on Home Assistant's `ha-form`, loaded on demand through `loadCardHelpers` when it is not registered yet.
- **Console drawing:** the SVG is generated from the theme at real scale (`src/assets/switch-svg.ts`, 1 mm = 2.5 units).
- **Screenshots:** `scripts/screenshot.mjs` renders the README images with headless Chrome and a mock Home Assistant.
- **GitHub Actions:** lint, typecheck and tests (`lint.yml`), HACS validation (`hacs.yml`) and a release build on `v*` tags (`release.yml`).

---

## Development

```bash
npm install
npm test
npm run typecheck
npm run lint
npm run build
npm run screenshot
```

`npm run screenshot` regenerates `assets/card.png`, `assets/card-stock.png` and `assets/themes.png` from the built bundle with headless Chrome and a mock Home Assistant (set `CHROME` if Chrome is not in its default path). Run it after `npm run build` with every visual change. Release steps and documentation rules are in [docs/MAINTAINING.md](docs/MAINTAINING.md).

---

## Author & License

Maintained by **Ramiro Choperena** — [github.com/rachosol](https://github.com/rachosol)

This is a derivative port of [Nintendo Switch Card by Hudson Brendon](https://github.com/hudsonbrendon/nintendo-switch-card). Its source, design and MIT license are the foundation of this work; the original copyright notice is kept in [LICENSE](LICENSE) and the port attribution is in [NOTICE.md](NOTICE.md).
