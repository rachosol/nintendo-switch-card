# Nintendo Switch Card

<p align="center">
  <img src="assets/example-native-mqtt.png" alt="Nintendo Switch Card shown in Home Assistant with charge, battery and telemetry" width="500">
</p>

An independent Home Assistant Lovelace port of [Nintendo Switch Card](https://github.com/hudsonbrendon/nintendo-switch-card), adapted by [rachosol](https://github.com/rachosol) for the native MQTT telemetry published by [Switch HA Native](https://github.com/rachosol/switch-ha-native-port).

The custom card name remains `custom:nintendo-switch-card` for compatibility. This port intentionally omits the retired streaming, notification, remote power, audio, controller and charger-type presentation from the original Switch Assistant-oriented setup.

## Original project

This port is based on the original [Nintendo Switch Card by Hudson Brendon](https://github.com/hudsonbrendon/nintendo-switch-card). Its source, design and MIT license are the foundation for this derivative work; the original copyright notice is preserved in [LICENSE](LICENSE).

## Features

- Header with only charging state and battery percentage; voltage is shown once in the lower metrics.
- White Joy-Con illustration, matching a white-console setup.
- Current game, including title IDs resolved by Switch HA Native.
- Optional **game catalog in Home Assistant** (`catalog_entity` + `catalog_script`): press and hold the current game to name a homebrew, port or unknown title, or to correct a name, without removing the SD card. The catalog takes priority over the console's name and lists every saved entry for later edits.
- Console state derived from the reported game and charging entities. Telemetry
  cadence is intentionally not used to infer whether the console is asleep:
  it is lower both in sleep and while running only on battery.
- Default stats for voltage, battery temperature, battery health and telemetry heartbeat.
- No controls, refresh button or overflow menu unless an installation explicitly configures an action or a charger switch.
- Optional **Charger** button (`power_switch`) that toggles the smart plug feeding the dock or charger, and turns green while it is on.
- English, Spanish and Brazilian Portuguese user interface.
- Explicit entity overrides for installations whose Home Assistant entity IDs include a suffix such as `_2` after a prior MQTT discovery cleanup.

## Install

1. Copy `dist/nintendo-switch-card.js` to `/config/www/` in Home Assistant.
2. Add `/local/nintendo-switch-card.js` under **Settings → Dashboards → Resources** as a JavaScript module.
3. Add the card to a dashboard.

## Configuration

For a standard clean MQTT discovery, the prefix is enough:

```yaml
type: custom:nintendo-switch-card
entity: nintendo_switch
name: Nintendo Switch
language: en
```

If Home Assistant has assigned suffixes to the entities, configure the actual entity IDs explicitly. The following is the layout used by the native port after its first legacy-device cleanup:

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

Use the IDs listed in **Settings → Devices & services → Entities** for your own installation. The card needs `battery_level` and `is_charging`; the remaining entries are optional but enable their respective display features.

### Charger button

If the dock or charger is powered through a smart plug, add its entity as `power_switch`. The card then shows a **Charger** button in its lower bar: it calls `<domain>.toggle` on that entity (for example `switch.toggle`), is highlighted while the plug is on, and is disabled while the plug is unavailable. Without `power_switch` the card layout is unchanged.

```yaml
type: custom:nintendo-switch-card
entity: nintendo_switch
power_switch: switch.nintendo_switch
```

### Game catalog in Home Assistant

Keep every game name in Home Assistant instead of `titles.txt` on the SD card
(homebrew, ports and forwarders are otherwise shown by their 16-digit title
ID, and editing the SD card means removing it):

1. Copy `home-assistant/titles.txt` of
   [Switch HA Native](https://github.com/rachosol/switch-ha-native-port) to
   `/config/nintendo_switch/titles.txt` (official list, about 17,700 titles).
2. Copy [`examples/game_catalog.yaml`](examples/game_catalog.yaml) to
   `/config/packages/`, adjust the two console entity IDs at its top, check
   the configuration and restart Home Assistant once. It creates
   `script.nintendo_switch_catalog_save` (fields `title_id` and `name`; an
   empty name deletes the entry), `sensor.nintendo_switch_game_catalog`
   (attribute `games`, restored after a restart), the official-list lookup and
   `sensor.nintendo_switch_current_game_name` (catalog, then official list,
   then the console's name, then the Title ID).
3. Point the card at them:

```yaml
type: custom:nintendo-switch-card
entity: nintendo_switch
entities:
  current_game: sensor.nintendo_switch_current_game_name
catalog_entity: sensor.nintendo_switch_game_catalog
catalog_script: script.nintendo_switch_catalog_save
```

When the console reports a title only by its ID, the card shows "Press and
hold to name this game". Press and hold the game line (right click or Enter
also work) to open the editor: type the name and **Save**. The same editor
corrects or deletes a saved name, and **Catalog** lists every entry so any of
them can be edited, not only the current game. A catalog name also overrides a
name the console already knows. Without these two options the card is
read-only, as before.

## Development

```bash
npm install
npm test
npm run typecheck
npm run build
```

## Attribution and license

This is a derivative port of Hudson Brendon's Nintendo Switch Card. The upstream MIT license is retained in [LICENSE](LICENSE); see [NOTICE.md](NOTICE.md) for the port attribution.

---

# Nintendo Switch Card (Español)

Port independiente de la tarjeta Lovelace [Nintendo Switch Card](https://github.com/hudsonbrendon/nintendo-switch-card), adaptado por [rachosol](https://github.com/rachosol) para la telemetría MQTT nativa de [Switch HA Native](https://github.com/rachosol/switch-ha-native-port).

Conserva el nombre `custom:nintendo-switch-card` para compatibilidad. El encabezado muestra únicamente estado de carga y porcentaje de batería; el voltaje se muestra una sola vez en las métricas inferiores. Además presenta juego actual, estado de consola, temperatura, salud y pulso de telemetría. La cadencia de telemetría no se usa para inferir reposo: es menor tanto en reposo como cuando la consola funciona sólo con batería. La ilustración predeterminada usa Joy-Con blancos. Sin acciones configuradas, la tarjeta no muestra botón de recarga, menú, submenú ni barra de controles. Con la opción `power_switch` (por ejemplo `power_switch: switch.nintendo_switch`, el enchufe inteligente que alimenta la base o el cargador) muestra un botón **Cargador** que lo enciende y apaga (`<dominio>.toggle`), se resalta en verde mientras está encendido y queda deshabilitado si el enchufe no está disponible. Las funciones retiradas del esquema antiguo (streaming, notificaciones, controles remotos, audio, mandos y tipo de cargador) no forman parte de este port.

## Proyecto original

Este port se basa en el proyecto original [Nintendo Switch Card de Hudson Brendon](https://github.com/hudsonbrendon/nintendo-switch-card). Su código, diseño y licencia MIT son la base de este trabajo derivado; el aviso de copyright original se conserva en [LICENSE](LICENSE).

Para instalarla, copia `dist/nintendo-switch-card.js` a `/config/www/`, añade `/local/nintendo-switch-card.js` como recurso JavaScript y agrega una tarjeta al dashboard. La configuración de ejemplo en inglés es válida también en español. Si Home Assistant añade el sufijo `_2` tras una limpieza MQTT, usa los IDs reales de tu registro de entidades en la sección `entities`.

**Nombres de juegos en Home Assistant.** Para no depender de `titles.txt` en la SD, copia la lista oficial (`home-assistant/titles.txt` de [Switch HA Native](https://github.com/rachosol/switch-ha-native-port)) a `/config/nintendo_switch/titles.txt` y [`examples/game_catalog.yaml`](examples/game_catalog.yaml) a `/config/packages/`, reinicia Home Assistant una vez y configura en la tarjeta `entities.current_game: sensor.nintendo_switch_current_game_name`, `catalog_entity` y `catalog_script` (ver la sección en inglés). Mantén presionado el juego para nombrarlo o corregirlo; **Catálogo** lista todas las entradas para editarlas o borrarlas. El nombre del catálogo tiene prioridad sobre el de la consola.

La licencia MIT original se conserva en [LICENSE](LICENSE) y la atribución del port está en [NOTICE.md](NOTICE.md).
