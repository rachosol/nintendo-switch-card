<div align="center">

<img src="../../assets/logo.png" alt="Nintendo Switch Card Logo" width="96">

# Nintendo Switch Card

**Eine Home Assistant Lovelace-Karte für eine Nintendo Switch oder Switch 2: Homebrew-Telemetrie über MQTT oder Original-Firmware über die Nintendo-Jugendschutzeinstellungen.**

[![Home Assistant 2024.1+](https://img.shields.io/badge/Home%20Assistant-2024.1%2B-41BDF5?style=for-the-badge&logo=homeassistant&logoColor=white)](https://www.home-assistant.io/)
[![HACS Custom](https://img.shields.io/badge/HACS-Custom-41BDF5?style=for-the-badge&logo=homeassistantcommunitystore&logoColor=white)](https://hacs.xyz/)
[![Lit 3](https://img.shields.io/badge/Lit-3-324FFF?style=for-the-badge&logo=lit&logoColor=white)](https://lit.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![License MIT](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](#autor-und-lizenz)
[![Latest Release](https://img.shields.io/github/v/release/rachosol/nintendo-switch-card?style=for-the-badge)](https://github.com/rachosol/nintendo-switch-card/releases)
[![Tests](https://img.shields.io/github/actions/workflow/status/rachosol/nintendo-switch-card/lint.yml?style=for-the-badge&label=Tests)](https://github.com/rachosol/nintendo-switch-card/actions/workflows/lint.yml)

<p><a href="../../README.md">English</a> · <a href="README.es.md">Español</a> · <a href="README.pt.md">Português</a> · <a href="README.fr.md">Français</a> · <strong>Deutsch</strong> · <a href="README.it.md">Italiano</a> · <a href="README.zh-CN.md">简体中文</a> · <a href="README.ja.md">日本語</a> · <a href="README.ko.md">한국어</a> · <a href="README.ru.md">Русский</a></p>

</div>

Ein Port von [Nintendo Switch Card](https://github.com/hudsonbrendon/nintendo-switch-card) von Hudson Brendon, angepasst an die native MQTT-Telemetrie, die [Switch HA Native](https://github.com/rachosol/switch-ha-native-port) veröffentlicht. Der Kartentyp bleibt aus Kompatibilitätsgründen `custom:nintendo-switch-card`. Die Funktionen für Streaming, Benachrichtigungen, Fernein-/-ausschalten, Audio, Controller und Ladegerättyp aus dem ursprünglichen Switch-Assistant-Setup sind nicht Teil dieses Ports.

---

## Screenshots

<table>
  <tr>
    <td align="center" width="30%">
      <img src="../../assets/card.png" alt="Die Karte mit Ladezustand, Telemetrie, der Ladegerät-Taste, dem aktuellen Spiel und der Akkuzeile" width="100%"><br/>
      <sub><strong>Homebrew-Telemetrie</strong><br/>Ladezustand, Telemetrie und Ladegerät-Taste in der Kopfzeile, die Konsole mit dem Spielsymbol, das aktuelle Spiel und die Akkuzeile</sub>
    </td>
    <td align="center" width="30%">
      <img src="../../assets/card-stock.png" alt="Original-Firmware-Modus auf einer Switch 2: letzte Synchronisierung, aktiver Benutzer, das Spiel auf dem Bildschirm, Bildschirmzeit und heute gespielte Spiele" width="100%"><br/>
      <sub><strong>Original-Firmware</strong><br/>Switch 2 (Thema Zelda 40. Jubiläum): letzte Synchronisierung, aktiver Benutzer, das Spiel auf dem Bildschirm, Bildschirmzeit und die heute gespielten Spiele</sub>
    </td>
    <td align="center" width="40%">
      <img src="../../assets/themes.png" alt="Alle 37 Farbthemen der Konsole" width="100%"><br/>
      <sub><strong>Konsolenfarben</strong><br/>Alle 37 Themen: Originalmodell, OLED-Modell, Lite und Switch 2</sub>
    </td>
  </tr>
</table>

---

## Hauptfunktionen

- **Aufgeräumte Kopfzeile:** Ladezustand und Akkustand in Prozent sowie eine optionale **Ladegerät**-Taste (`power_switch`) oben rechts, die die smarte Steckdose für Dock oder Ladegerät umschaltet.
- **Original-Firmware-Modus:** Ohne Homebrew zeigt die Karte, was die Nintendo-Jugendschutzeinstellungen wissen: genutzte und verbleibende Bildschirmzeit sowie das Limit, die Leistung der Steckdose, den aktiven Benutzer mit Avatar, das laufende Spiel mit seinem Bild auf dem Bildschirm und die heute gespielten Spiele. Benötigt die offizielle Home-Assistant-Integration sowie [ha-nintendo-parental-extras](https://github.com/rachosol/ha-nintendo-parental-extras). Siehe [Original-Firmware](#original-firmware).
- **Hüllen:** zeichnet deine Hülle über die Konsole: Rahmen, Griffe, Kappen für Sticks und Tasten und eine Frontabdeckung, die geschlossen ist, solange die Konsole aus ist. Siehe [Hüllen](#hüllen).
- **Konsole in echten Proportionen:** Die Konsole wird als SVG im realen Maßstab gezeichnet (Originalmodell, OLED-Modell, Lite und Switch 2).
- **37 Farbthemen:** `theme` wählt eine offizielle Edition; `colors` überschreibt die Joy-Con `left` und `right`, den `body` und die `buttons` der Lite mit eigenen Hex-Farben.
- **Visueller Editor:** Das Home-Assistant-eigene Formular (`ha-form`) bearbeitet alle Optionen außer `stats`, `actions` und `notify_action`, die im YAML-Modus bleiben.
- **Spielsymbol auf dem Bildschirm:** `game_icon_url` zeichnet das Symbol des laufenden Spiels auf den Konsolenbildschirm, wie die Kachel im HOME-Menü; Spiele ohne Symbol behalten den schlichten Bildschirm.
- **Spielekatalog in Home Assistant:** Langes Drücken auf das aktuelle Spiel benennt ein Homebrew, einen Port oder einen unbekannten Titel oder korrigiert einen Namen, ohne die SD-Karte zu entnehmen. Offizielle Namen stammen aus der Liste, die mit Switch HA Native ausgeliefert wird, und werden über [`examples/game_catalog.yaml`](../../examples/game_catalog.yaml) nachgeschlagen.
- **Entitäten überschreiben:** Funktioniert mit Entitäts-IDs, die nach einer Bereinigung der MQTT-Discovery ein Suffix wie `_2` tragen.
- **Akkuzeile:** Ladung, Zustand (auf 100 % begrenzt), Temperatur und Spannung des Akkus, dargestellt wie die Kopfzeile (Symbol + Wert, Name beim Überfahren) unter der Überschrift „Akku“. Der Telemetrie-Heartbeat sitzt in der Kopfzeile.
- **Drei Sprachen:** Oberfläche auf Englisch, Spanisch und brasilianischem Portugiesisch.
- **Kein Ballast:** Keine Aktualisieren-Taste, kein Menü und keine Werkzeugleiste, außer Sie konfigurieren `actions` oder eine Audio-Entität ist verfügbar.

---

## Installation und Voraussetzungen

**Voraussetzungen**

- Home Assistant 2024.1 oder neuer (getestet mit 2026.12.0).
- Eine Nintendo Switch mit [Switch HA Native](https://github.com/rachosol/switch-ha-native-port), das die Telemetrie der Konsole per MQTT-Discovery an Home Assistant veröffentlicht. Die Karte liest diese Entitäten nur.

### HACS

1. Öffnen Sie in HACS das Menü → **Custom repositories** und fügen Sie `https://github.com/rachosol/nintendo-switch-card` mit dem Typ **Dashboard** hinzu.
2. Laden Sie **Nintendo Switch Card** herunter und laden Sie den Browser neu.
3. Fügen Sie die Karte einem Dashboard hinzu (**Karte hinzufügen → Nintendo Switch Card** oder das YAML unten).

### Manuell

1. Laden Sie `nintendo-switch-card.js` aus dem [neuesten Release](https://github.com/rachosol/nintendo-switch-card/releases/latest) herunter.
2. Kopieren Sie die Datei nach `/config/www/` in Home Assistant.
3. Fügen Sie `/local/nintendo-switch-card.js` unter **Einstellungen → Dashboards → Ressourcen** als JavaScript-Modul hinzu.
4. Fügen Sie die Karte einem Dashboard hinzu.

---

## Konfiguration

Alles außer `stats`, `actions` und `notify_action` lässt sich im visuellen Editor (**Karte bearbeiten**) einstellen; das YAML unten ist gleichwertig. Erforderlich ist entweder `entity` (das Präfix) oder sowohl `entities.battery_level` als auch `entities.is_charging`.

### Optionen

| Option | Typ | Standard | Beschreibung |
| --- | --- | --- | --- |
| `type` | String | — | `custom:nintendo-switch-card` |
| `mode` | String | automatisch | `telemetry` (Homebrew) oder `stock` (Original-Firmware). Automatisch: `stock`, wenn `entities.screen_time_used` gesetzt ist und kein `battery_level` vorhanden ist. `auto`: folgt `firmware_entity`. |
| `time_format` | String | Benutzerprofil | Original-Firmware: `"12"`- oder `"24"`-Stunden-Format für die Uhrzeit der letzten Synchronisierung. |
| `charging_threshold` | Zahl | `2` | Original-Firmware: Steckdosenleistung (W), ab der die Konsole als ladend gilt, wenn es kein `is_charging` gibt. |
| `firmware_entity` | Entitäts-ID | — | Mit `mode: auto`: Entität mit dem Zustand `stock` oder `cfw`. Siehe [Automatische Firmware-Erkennung](#automatische-firmware-erkennung). |
| `stock_entities` | Map | — | Mit `mode: auto`: Entitäten der Original-Ansicht, genutzt solange die Original-Firmware läuft. |
| `case` | String oder Map | — | Hülle über der Konsole (siehe [Hüllen](#hüllen)). |
| `entity` | String | — | Entitätspräfix, z. B. `nintendo_switch`. Jeder Entitätsschlüssel wird zu `<domain>.<prefix>_<suffix>` aufgelöst (siehe unten). |
| `entities` | Map | — | Explizite Entitäts-IDs pro Entitätsschlüssel; sie haben Vorrang vor dem Präfix. |
| `name` | String | `Nintendo Switch` | Auf der Karte angezeigter Konsolenname. |
| `theme` | String | `oled_white` | Farbthema der Konsole (siehe [Konsolenfarben](#konsolenfarben)). |
| `colors` | Map | — | Hex-Überschreibungen über dem Thema: `left`, `right`, `body`, `buttons`. |
| `power_switch` | Entitäts-ID | — | Ein/Aus-Entität, die als **Ladegerät**-Taste angezeigt wird (ruft `<domain>.toggle` auf). |
| `hold_action` | Map | — | Langes Drücken (oder Rechtsklick) auf die Ladegerät-Taste (`power_switch`; kurzes Tippen schaltet weiter die Steckdose): `action: navigate` + `navigation_path` (z. B. `/lovelace/switch`), `url` + `url_path`, `more-info` + `entity` (Standard: `power_switch`) oder `none`. Nur YAML. |
| `catalog_entity` | Entitäts-ID | — | Sensor, dessen Attribut `games` Title IDs auf Namen abbildet. |
| `catalog_script` | Entitäts-ID | — | `script.*`, das einen Katalogeintrag speichert (Felder `title_id`, `name`; ein leerer Name löscht ihn). |
| `language` | String | Sprache von Home Assistant, sonst `en` | `en`, `es` oder `pt-BR`. |
| `compact` | Boolean | `false` | Blendet die Statistiken und die Werkzeugleiste aus. |
| `game_icon_url` | String | — | Pfad oder URL mit `{title_id}` (16 Hex-Ziffern in Großbuchstaben), z. B. `/local/switch_icons/{title_id}.jpg`. Das Symbol des laufenden Spiels wird auf den Bildschirm gezeichnet; eine fehlende Datei (404) lässt den Bildschirm schlicht. |
| `image` | String | `switch-default` | `switch-default` (die Zeichnung), ein `/local/...`-Pfad oder eine absolute URL, die die Zeichnung ersetzt. |
| `stats` | Liste | Ladung, Zustand, Temperatur, Spannung | Bis zu 4 Einträge: `entity`, `subtitle` (Text oder `stat.voltage`, `stat.temperature`, `stat.health`, `stat.telemetry`…, übersetzt), optional `icon`, `unit`, `multiply`, `precision`, `suffix`, `max` (Obergrenze; der Standard-Akkuzustand nutzt 100, da ein neuer Akku leicht über 100 % melden kann). Nicht verfügbare Statistiken werden ausgeblendet. Nur YAML. |
| `stats_title` | String | `Battery` (Standardstatistiken) | Überschrift der Statistikzeile. Eigene Statistiken haben keine Überschrift, sofern nicht gesetzt. Nur YAML. |
| `actions` | Liste | keine | Tasten der Werkzeugleiste: `service` (`domain.service`), optional `service_data`, `target`, `icon` (Standard `mdi:flash`), `name` oder `name_key`. Nur YAML. |
| `notify_action` | Map | — | `service`, optional `target`, `service_data`. Wird vom Editor akzeptiert und beibehalten; die aktuelle Karte verwendet es nicht. Nur YAML. |

### Entitätsschlüssel

Mit `entity: nintendo_switch` wird jeder Schlüssel zur angegebenen ID aufgelöst. Jeder davon lässt sich unter `entities` überschreiben.

| Schlüssel | Standard-Entitäts-ID | Verwendet für |
| --- | --- | --- |
| `battery_level` | `sensor.nintendo_switch_battery_level` | Akku in der Kopfzeile (erforderlich) |
| `is_charging` | `binary_sensor.nintendo_switch_is_charging` | Ladung in der Kopfzeile und Statuszeile (erforderlich) |
| `battery_voltage` | `sensor.nintendo_switch_battery_voltage` | Standardstatistik |
| `battery_temperature` | `sensor.nintendo_switch_battery_temperature` | Standardstatistik |
| `battery_health` | `sensor.nintendo_switch_battery_health` | Standardstatistik |
| `telemetry_heartbeat` | `sensor.nintendo_switch_telemetry_heartbeat` | Standardstatistik |
| `game_running` | `binary_sensor.nintendo_switch_game_running` | Statuszeile |
| `current_game` | `sensor.nintendo_switch_current_game` | Spielname |
| `current_game_id` | `sensor.nintendo_switch_current_game_id` | Title ID für den Katalog |
| `audio_output` | `sensor.nintendo_switch_audio_output_target` | Lautsprechersymbol in der Werkzeugleiste, sofern verfügbar |
| `telemetry_online` | `binary_sensor.nintendo_switch_telemetry_online` | Nur wenn explizit unter `entities` gesetzt: markiert ein laufendes Spiel als unbestätigt, solange `off` |
| `charger_type` | `sensor.nintendo_switch_charger_type` | Aus Kompatibilitätsgründen beibehalten; nicht angezeigt |
| `screen_brightness` | `sensor.nintendo_switch_screen_brightness` | Aus Kompatibilitätsgründen beibehalten; nicht angezeigt |
| `screen` | `sensor.nintendo_switch_screen` | Aus Kompatibilitätsgründen beibehalten; nicht angezeigt |
| `volume` | `sensor.nintendo_switch_volume` | Aus Kompatibilitätsgründen beibehalten; nicht angezeigt |
| `player_count` | `sensor.nintendo_switch_player_count` | Aus Kompatibilitätsgründen beibehalten; nicht angezeigt |

Schlüssel für die Original-Firmware (unter `entities` setzen; siehe [Original-Firmware](#original-firmware)): `screen_time_used` (erforderlich), `screen_time_remaining`, `screen_time_limit`, `last_sync`, `plug_power`, `active_player`, `in_use`, `last_game`, `games_today`, dazu `game_running`, `current_game` und `current_game_id`.

### Beispiele

Minimal, für eine saubere MQTT-Discovery:

```yaml
type: custom:nintendo-switch-card
entity: nintendo_switch
name: Nintendo Switch
language: en                  # or es, pt-BR
```

Entitäts-IDs mit dem Suffix `_2` (verwenden Sie die IDs aus **Einstellungen → Geräte & Dienste → Entitäten**):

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

Ladegerät-Taste:

```yaml
type: custom:nintendo-switch-card
entity: nintendo_switch
power_switch: switch.nintendo_switch
```

Thema und Farben:

```yaml
type: custom:nintendo-switch-card
entity: nintendo_switch
theme: standard_neon          # the original card's look
colors:                       # optional
  right: "#ff3278"
```

Spielekatalog (siehe [Spielekatalog in Home Assistant](#spielekatalog-in-home-assistant)):

```yaml
type: custom:nintendo-switch-card
entity: nintendo_switch
entities:
  current_game: sensor.nintendo_switch_current_game_name
catalog_entity: sensor.nintendo_switch_game_catalog
catalog_script: script.nintendo_switch_catalog_save
```

---

## Konsolenfarben

`theme` wählt die Farben einer offiziellen Edition (Standard `oled_white`). `colors` überschreibt beliebige davon mit Hex-Werten: Joy-Con `left` und `right`, `body` (die Vorderseite der Konsole bzw. das gesamte Gehäuse der Lite) und `buttons` (Tasten und Sticks der Lite). Sondereditionen werden nur mit einfachen Formen angedeutet, ohne Logos oder Artwork. Ein `image` ersetzt die Zeichnung vollständig.

**Nintendo Switch**

| Thema | Name |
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

**Nintendo Switch – OLED-Modell**

| Thema | Name |
| --- | --- |
| `oled_white` | OLED · White |
| `oled_neon` | OLED · Neon Blue / Neon Red |
| `oled_splatoon_3` | OLED · Splatoon 3 |
| `oled_pokemon_scarlet_violet` | OLED · Pokémon Scarlet & Violet |
| `oled_zelda_totk` | OLED · Zelda: Tears of the Kingdom |
| `oled_mario_red` | OLED · Mario Red |

**Nintendo Switch 2** (die Joy-Con 2 werden magnetisch befestigt: Die Editionen unterscheiden sich im Ring unter jedem Stick und im inneren Anschluss; die Farben sind Näherungen nach Pressefotos)

| Thema | Name |
| --- | --- |
| `switch2_black` | Switch 2 · Standard (Light Blue / Light Red) |
| `switch2_zelda_40th` | Switch 2 · The Legend of Zelda 40th Anniversary (green Joy-Con 2, gold rings and Triforce) |
| `switch2_light_purple_green` | Switch 2 · Joy-Con 2 Light Purple / Light Green |
| `switch2_deep_cut` | Switch 2 · Joy-Con 2 Blue / Light Yellow (Deep Cut) |

**Nintendo Switch Lite**

| Thema | Name |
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

## Original-Firmware

Eine Konsole mit Original-Firmware (ohne Homebrew) liefert keine Akku- oder Spieltelemetrie. Die Karte kann trotzdem anzeigen, was der Nintendo-Jugendschutzdienst meldet, und zwar über die offizielle Home-Assistant-Integration [Nintendo Switch parental controls](https://www.home-assistant.io/integrations/nintendo_parental_controls) und [ha-nintendo-parental-extras](https://github.com/rachosol/ha-nintendo-parental-extras) (aktuelles Spiel, aktiver Benutzer, heutige Spiele). Das funktioniert für eine Switch 2 und für eine Switch 1 mit Original-Firmware.

- **Kopfzeile:** Zeitpunkt der letzten Synchronisierung mit Nintendo, der aktive Benutzer mit Avatar und die Ladegerät-Taste.
- **Laden:** `Charging` / `Not charging` über der Synchronisierungszeit. Kommt von `is_charging`, falls gesetzt, sonst von der Steckdose: lädt, solange `plug_power` mindestens `charging_threshold` Watt erreicht und der `power_switch` an ist.
- **Bildschirm:** das Bild des laufenden Spiels (das Bild von Nintendo oder Ihr eigenes Symbol über `game_icon_url`).
- **Bildschirmzeit-Zeile:** heute genutzt, verbleibend, Tageslimit und Leistung der Steckdose (`plug_power`, zum Beispiel die smarte Steckdose des Docks).
- **Heute gespielt:** Bild und Minuten jedes heute gespielten Spiels.

Nintendo lädt die Nutzung während des Spielens etwa alle 10 Minuten hoch, daher erscheint das Spiel mit dieser Verzögerung.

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

Die Entitäts-IDs hängen vom Namen und von der Sprache Ihrer Konsole ab: Wählen Sie sie im visuellen Editor oder unter **Einstellungen → Geräte & Dienste** aus.

---

## Hüllen

`case` zeichnet eine Hülle über jedes Modell, ohne die Konsolenfarben zu ändern. Nur Formen, keine Logos.

<p align="center"><img src="../../assets/cases.png" alt="Die Hülle Savage Raven FissionGrip Zelda über einer Switch 2, einer OLED, einer Switch und einer Lite" width="100%"></p>

| Vorgabe | Hülle |
| --- | --- |
| `savage_raven_fissiongrip_zelda` | Savage Raven FissionGrip · The Legend of Zelda: bernsteinfarbener Rahmen, glitzernde blaugrüne Griffe, grüne Frontabdeckung mit diagonalen Rippen |

| Schlüssel | Standard | Beschreibung |
| --- | --- | --- |
| `preset` | — | Name der Vorgabe. `case: <Vorgabe>` ist die Kurzform. |
| `cover` | `auto` | Frontabdeckung: `auto` (geschlossen, solange die Konsole aus ist: keine Telemetrie bzw. auf Original-Firmware nicht in Benutzung), `open` oder `closed`. Eine geschlossene Abdeckung verdeckt den Bildschirm. |
| `grips` | `true` | Griffe hinter den unteren Ecken. |
| `thumb_grips` | `false` | Kappen auf den Sticks. |
| `button_caps` | `false` | Kappen auf den Tasten. |
| `colors` | — | Hex-Farben: `bumper`, `grip`, `cover`, `caps`. |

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

### Automatische Firmware-Erkennung

Eine Konsole, die eine Custom-Firmware und auch ihre Original-Firmware startet, kann eine einzige Karte nutzen: `mode: auto` zeigt die Original-Ansicht, solange `firmware_entity` `stock` ist, sonst die Telemetrie-Ansicht. Konfiguriere die Entitäten beider Ansichten.

Die Firmware-Entität darf sich nur bei einem positiven Nachweis ändern. Eine ausgeschaltete Konsole sendet nichts, und Stille bedeutet nicht Original-Firmware. Eine Vorlage mit Auslösern behält ihren letzten Zustand; diese zwei Signale funktionieren gut:

- **Custom-Firmware:** der Heartbeat-Zähler des Homebrews wechselt von einer Zahl zur nächsten. Ein gespeicherter MQTT-Wert nach einem Neustart (`unknown` → Wert) zählt nicht.
- **Original-Firmware:** die Zeit der letzten Synchronisierung mit Nintendo rückt vor. Eine Custom-Firmware, die Nintendos Server blockiert, synchronisiert nie.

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

## Ladegerät-Taste

Wenn Dock oder Ladegerät über eine smarte Steckdose versorgt werden, setzen Sie `power_switch` auf deren Entität (`switch`, `input_boolean` oder `light` im Editor). Die Karte zeigt dann oben rechts in der Kopfzeile eine **Ladegerät**-Taste. Sie ruft `<domain>.toggle` für diese Entität auf (zum Beispiel `switch.toggle`), wird grün, solange die Steckdose eingeschaltet ist, und ist deaktiviert, solange die Steckdose `unavailable` oder `unknown` ist. Ohne `power_switch` zeigt die Kopfzeile nur Ladung und Akku.

---

## Spielekatalog in Home Assistant

Bewahren Sie alle Spielnamen in Home Assistant statt in `titles.txt` auf der SD-Karte auf. Andernfalls werden Homebrews, Ports und Forwarder mit ihrer 16-stelligen Title ID angezeigt, und zum Bearbeiten der SD-Karte muss sie entnommen werden.

1. Kopieren Sie `home-assistant/titles.txt` aus [Switch HA Native](https://github.com/rachosol/switch-ha-native-port) nach `/config/nintendo_switch/titles.txt` (die offizielle Liste, rund 17.700 Titel).
2. Kopieren Sie [`examples/game_catalog.yaml`](../../examples/game_catalog.yaml) nach `/config/packages/` (Packages müssen aktiviert sein), passen Sie die beiden Konsolen-Entitäts-IDs am Anfang an, prüfen Sie die Konfiguration und starten Sie Home Assistant einmal neu. Dadurch entstehen:
   - `script.nintendo_switch_catalog_save` (Felder `title_id` und `name`; ein leerer Name löscht den Eintrag);
   - `sensor.nintendo_switch_game_catalog` (Attribut `games`, wird nach einem Neustart wiederhergestellt);
   - die Suche in der offiziellen Liste;
   - `sensor.nintendo_switch_current_game_name`: der Katalogname, dann die offizielle Liste, dann der Name der Konsole, dann die Title ID.
3. Verweisen Sie die Karte mit `entities.current_game`, `catalog_entity` und `catalog_script` darauf (siehe das [Beispiel](#beispiele)).

Meldet die Konsole einen Titel nur über seine ID, zeigt die Karte „Press and hold to name this game“. Drücken Sie lange auf die Spielzeile (Rechtsklick oder Enter funktionieren ebenfalls), um den Editor zu öffnen, geben Sie den Namen ein und klicken Sie auf **Save**. Derselbe Editor korrigiert oder löscht einen gespeicherten Namen, und **Catalog** listet alle Einträge auf, sodass jeder davon bearbeitet werden kann, nicht nur das aktuelle Spiel. Ein Katalogname hat auch Vorrang vor einem Namen, den die Konsole bereits kennt. Ohne diese beiden Optionen ist die Karte schreibgeschützt.

### Ein unbekanntes Spiel hinzufügen

Ein Homebrew, ein Port, ein sphaira-Forwarder oder ein Spiel, das in der offiziellen Liste fehlt, erscheint als 16-stellige Title ID (zum Beispiel `05D9D711F4910000`). So geben Sie ihm einen Namen:

1. **Starten Sie das Spiel auf der Konsole** und warten Sie, bis die Karte es anzeigt: In der Spielzeile steht „Press and hold to name this game“.
2. **Drücken Sie lange auf diese Zeile** (am Computer per Rechtsklick, oder fokussieren und Enter drücken). Der Editor öffnet sich mit bereits eingetragener Title ID.
3. **Geben Sie den Namen ein**, wie er angezeigt werden soll (Einfügen ist möglich; Akzente und Symbole wie ™ sind erlaubt), und klicken Sie auf **Save**. Der Name erscheint sofort und bleibt über Neustarts hinweg erhalten.
4. **Optional, das Symbol hinzufügen:** Speichern Sie ein quadratisches Bild als `/config/www/switch_icons/<TITLE ID>.jpg` (siehe [Spielsymbole](#spielsymbole)). Es erscheint innerhalb einer Minute auf dem Konsolenbildschirm, ohne Neuladen.

Gut zu wissen:

- **Korrigieren oder löschen:** Drücken Sie erneut lange auf das Spiel, oder öffnen Sie **Catalog**, um jeden Eintrag zu bearbeiten, auch wenn das Spiel gerade nicht läuft. Das Speichern eines leeren Namens löscht den Eintrag.
- **Forwarder:** Die Title ID eines sphaira-Forwarders wird aus dem NRO-Pfad abgeleitet, und der Pfad unterscheidet Groß- und Kleinschreibung. Umbenennen oder Verschieben des NRO (`dusk.nro` → `Dusk.nro`) ergibt eine neue ID, sodass das Spiel erneut benannt werden muss; halten Sie den Pfad stabil.
- **Ohne die Karte:** Rufen Sie `script.nintendo_switch_catalog_save` unter *Entwicklerwerkzeuge → Aktionen* mit `title_id` und `name` auf.
- Bietet die Zeile nie an, das Spiel zu benennen, prüfen Sie, ob `catalog_entity` und `catalog_script` gesetzt sind; ohne sie ist die Karte schreibgeschützt.

### Spielsymbole

Legen Sie pro Titel ein quadratisches Bild in `/config/www/switch_icons/` ab, benannt nach seiner Title ID (`05D9D711F4910000.jpg`; 256 x 256 wie im HOME-Menü), und setzen Sie `game_icon_url: /local/switch_icons/{title_id}.jpg`. Bei einem sphaira-Forwarder leitet sich die Title ID aus dem NRO-Pfad ab, daher funktioniert dieselbe Symboldatei weiter, wenn der Forwarder für diesen Pfad neu erstellt wird. Ein Homebrew-NRO enthält in seinem ASET-Abschnitt bereits ein JPEG-Symbol mit 256 x 256, ein guter Ausgangspunkt. Titel ohne Datei behalten einfach den schlichten Bildschirm. Ein fehlendes Symbol wird nach einer Minute erneut angefordert (mit einem Cache-umgehenden Query-Parameter, da Home Assistant Browser anweist, einen 404 von `/local/` einen Monat lang zu cachen), sodass ein später hinzugefügtes Symbol ohne Neuladen erscheint.

---

## Architektur und Technologien

- **[Lit 3](https://lit.dev/) + TypeScript:** Die Karte (`src/nintendo-switch-card.ts`) und ihr Editor (`src/editor.ts`) sind Lit-Elemente.
- **Rollup:** Bündelt alles in eine einzige Datei, `dist/nintendo-switch-card.js`.
- **Vitest + jsdom:** Unit- und Rendertests in `tests/`.
- **Visueller Editor:** Basiert auf `ha-form` von Home Assistant und wird bei Bedarf über `loadCardHelpers` geladen, wenn er noch nicht registriert ist.
- **Konsolenzeichnung:** Das SVG wird aus dem Thema im realen Maßstab erzeugt (`src/assets/switch-svg.ts`, 1 mm = 2,5 Einheiten).
- **Screenshots:** `scripts/screenshot.mjs` rendert die README-Bilder mit Headless Chrome und einem simulierten Home Assistant.
- **GitHub Actions:** Lint, Typprüfung und Tests (`lint.yml`), HACS-Validierung (`hacs.yml`) und ein Release-Build bei `v*`-Tags (`release.yml`).

---

## Entwicklung

```bash
npm install
npm test
npm run typecheck
npm run lint
npm run build
npm run screenshot
```

`npm run screenshot` erzeugt `assets/card.png`, `assets/card-stock.png` und `assets/themes.png` aus dem gebauten Bundle mit Headless Chrome und einem simulierten Home Assistant neu (setzen Sie `CHROME`, wenn Chrome nicht am Standardpfad liegt). Führen Sie es bei jeder visuellen Änderung nach `npm run build` aus. Release-Schritte und Dokumentationsregeln stehen in [docs/MAINTAINING.md](../MAINTAINING.md) (auf Englisch).

---

## Autor und Lizenz

Gepflegt von **Ramiro Choperena** — [github.com/rachosol](https://github.com/rachosol)

Dies ist ein abgeleiteter Port von [Nintendo Switch Card von Hudson Brendon](https://github.com/hudsonbrendon/nintendo-switch-card). Dessen Quellcode, Design und MIT-Lizenz bilden die Grundlage dieser Arbeit; der ursprüngliche Copyright-Hinweis ist in [LICENSE](../../LICENSE) erhalten, und die Port-Attribution steht in [NOTICE.md](../../NOTICE.md).
